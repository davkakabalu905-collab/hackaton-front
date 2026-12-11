import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { SearchBar } from '../../components/SearchBar';
import { Badge } from '../../components/Badge';
import { LoadingState, ErrorState, EmptyState } from '../../components/States';
import { useAsync } from '../../hooks/useAsync';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { productsService } from '../../services/products';
import { useToast } from '../../components/Toast';
import { ApiError } from '../../services/http';
import { CATEGORY_OPTIONS, humanize } from '../../app/constants';
import { formatDateShort, formatMoney } from '../../app/media';
import type { Product, ProductWrite } from '../../types/api';

const EMPTY_FORM = {
  name: '',
  brand: '',
  category: 'hair_care',
  description: '',
  price: '',
  currency: 'EUR',
  warnings: '',
  intended_use: '',
  ingredients: '',
};

export function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const debounced = useDebouncedValue(search, 320);
  const products = useAsync(() => productsService.list({ limit: 100, search: debounced || undefined }), [debounced]);
  const { push } = useToast();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editing, setEditing] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setError(null);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setError(null);
    setForm({
      name: product.name,
      brand: product.brand ?? '',
      category: product.category,
      description: product.description ?? '',
      price: product.price.amount,
      currency: product.price.currency,
      warnings: product.warnings.join('\n'),
      intended_use: product.intended_use.join(', '),
      ingredients: product.ingredients.map((ingredient) => (ingredient.is_known ? ingredient.name : `${ingredient.name} (?)`)).join(', '),
    });
  };

  const parseIngredients = (raw: string) =>
    raw
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const unknown = entry.endsWith('(?)');
        return { name: entry.replace('(?)', '').trim(), is_known: !unknown };
      });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!form.name.trim()) return setError('Le nom est obligatoire.');
    if (!Number.isFinite(Number(form.price)) || Number(form.price) < 0) return setError('Prix invalide.');

    const body: ProductWrite = {
      name: form.name.trim(),
      brand: form.brand.trim() || null,
      category: form.category,
      description: form.description.trim() || null,
      ingredients: parseIngredients(form.ingredients),
      intended_use: form.intended_use.split(',').map((entry) => entry.trim()).filter(Boolean),
      evidence: editing?.evidence ?? [],
      warnings: form.warnings.split('\n').map((entry) => entry.trim()).filter(Boolean),
      price: { amount: String(Number(form.price).toFixed(2)), currency: form.currency },
    };

    setSaving(true);
    try {
      if (editing) await productsService.update(editing.id, body);
      else await productsService.create(body);
      push(editing ? 'Produit mis à jour par le backend.' : 'Produit créé. La disponibilité initiale est fixée par le backend.', 'success');
      setForm(EMPTY_FORM);
      setEditing(null);
      products.reload();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "L'enregistrement a échoué.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Catalogue"
        title="Produits"
        description="Création et mise à jour via POST /products et PUT /products/{product_id}. Le stock ne se modifie jamais ici : il passe par l'API inventory."
        actions={<Button size="sm" onClick={openCreate}>Nouveau produit</Button>}
      />

      <div className="mb-3 max-w-sm">
        <SearchBar value={search} onChange={setSearch} placeholder="Rechercher un produit" />
      </div>

      {(form.name || editing) && (
        <form onSubmit={submit} className="card mb-4 space-y-2.5">
          <h2 className="text-[16px]">{editing ? `Modifier « ${editing.name} »` : 'Créer un produit'}</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            <div>
              <label htmlFor="p-name" className="label">Nom</label>
              <input id="p-name" className="field" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </div>
            <div>
              <label htmlFor="p-brand" className="label">Marque (facultatif)</label>
              <input id="p-brand" className="field" value={form.brand} onChange={(event) => setForm({ ...form, brand: event.target.value })} />
            </div>
            <div>
              <label htmlFor="p-cat" className="label">Catégorie</label>
              <select id="p-cat" className="field" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="p-price" className="label">Prix</label>
                <input id="p-price" type="number" min="0" step="0.01" className="field" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
              </div>
              <div>
                <label htmlFor="p-cur" className="label">Devise</label>
                <select id="p-cur" className="field" value={form.currency} onChange={(event) => setForm({ ...form, currency: event.target.value })}>
                  {['EUR', 'USD', 'XOF', 'XAF', 'MAD', 'NGN'].map((currency) => (
                    <option key={currency} value={currency}>{currency}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div>
            <label htmlFor="p-desc" className="label">Description</label>
            <textarea id="p-desc" rows={2} className="field resize-y" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div>
              <label htmlFor="p-ing" className="label">Ingrédients (séparés par des virgules, suffixe (?) si inconnu)</label>
              <input id="p-ing" className="field" value={form.ingredients} onChange={(event) => setForm({ ...form, ingredients: event.target.value })} />
            </div>
            <div>
              <label htmlFor="p-use" className="label">Usage prévu (séparé par des virgules)</label>
              <input id="p-use" className="field" value={form.intended_use} onChange={(event) => setForm({ ...form, intended_use: event.target.value })} />
            </div>
          </div>
          <div>
            <label htmlFor="p-warn" className="label">Avertissements (un par ligne)</label>
            <textarea id="p-warn" rows={2} className="field resize-y" value={form.warnings} onChange={(event) => setForm({ ...form, warnings: event.target.value })} />
          </div>
          {error && <p role="alert" className="text-[12.5px] font-medium text-[#7A2E27]">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <Button type="submit" size="sm" loading={saving}>Enregistrer</Button>
            <Button type="button" size="sm" variant="secondary" onClick={() => { setForm(EMPTY_FORM); setEditing(null); setError(null); }}>
              Annuler
            </Button>
          </div>
        </form>
      )}

      {products.status === 'loading' && <LoadingState label="Chargement du catalogue…" rows={3} />}
      {products.status === 'error' && <ErrorState message={products.error ?? ''} onRetry={products.reload} />}
      {products.status === 'success' && products.data.items.length === 0 && (
        <EmptyState title="Aucun produit" description="Aucun produit ne correspond à cette recherche." />
      )}
      {products.status === 'success' && products.data.items.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-sable bg-white">
          <table className="min-w-full text-[13px]">
            <thead className="bg-ivoire/80 text-left text-[11px] uppercase tracking-wide text-vert2/70">
              <tr>
                <th className="px-3 py-2">Produit</th>
                <th className="px-3 py-2">Catégorie</th>
                <th className="px-3 py-2">Prix</th>
                <th className="px-3 py-2">Disponibilité</th>
                <th className="px-3 py-2">Actualisé</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {products.data.items.map((product) => (
                <tr key={product.id} className="border-t border-sable/70">
                  <td className="px-3 py-2 font-medium text-vert">{product.name}</td>
                  <td className="px-3 py-2 text-charbon/70">{humanize(product.category)}</td>
                  <td className="px-3 py-2 text-charbon/80">{formatMoney(product.price)}</td>
                  <td className="px-3 py-2">
                    <Badge tone={product.availability.in_stock ? 'green' : 'muted'}>
                      {product.availability.in_stock ? `En stock${product.availability.quantity !== null ? ` (${product.availability.quantity})` : ''}` : 'Indisponible'}
                    </Badge>
                  </td>
                  <td className="px-3 py-2 text-charbon/60">{formatDateShort(product.updated_at)}</td>
                  <td className="px-3 py-2 text-right">
                    <Button size="sm" variant="secondary" onClick={() => openEdit(product)}>Modifier</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
