import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { LoadingState, ErrorState, EmptyState } from '../../components/States';
import { useAsync } from '../../hooks/useAsync';
import { suppliersService } from '../../services/suppliers';
import { useToast } from '../../components/Toast';
import { ApiError } from '../../services/http';

const EMPTY = { name: '', contact_name: '', email: '', phone: '' };

export function AdminSuppliersPage() {
  const suppliers = useAsync(() => suppliersService.list(), []);
  const { push } = useToast();
  const [form, setForm] = useState(EMPTY);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (form.name.trim().length < 2) return setError('Le nom du fournisseur est obligatoire.');
    setSaving(true);
    try {
      await suppliersService.create({
        name: form.name.trim(),
        contact_name: form.contact_name.trim() || null,
        email: form.email.trim() || null,
        phone: form.phone.trim() || null,
      });
      push('Fournisseur créé par le backend.', 'success');
      setForm(EMPTY);
      setOpen(false);
      suppliers.reload();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "La création a échoué.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Approvisionnement"
        title="Fournisseurs"
        description="GET /suppliers et POST /suppliers (ADMIN/STAFF). Aucune autre opération n'est déclarée dans le contrat."
        actions={<Button size="sm" onClick={() => setOpen((value) => !value)}>{open ? 'Fermer' : 'Nouveau fournisseur'}</Button>}
      />

      {open && (
        <form onSubmit={submit} className="card mb-3 space-y-2.5">
          <div className="grid gap-2 sm:grid-cols-2">
            <div>
              <label htmlFor="s-name" className="label">Nom</label>
              <input id="s-name" className="field" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </div>
            <div>
              <label htmlFor="s-contact" className="label">Contact</label>
              <input id="s-contact" className="field" value={form.contact_name} onChange={(event) => setForm({ ...form, contact_name: event.target.value })} />
            </div>
            <div>
              <label htmlFor="s-email" className="label">Email</label>
              <input id="s-email" type="email" className="field" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            </div>
            <div>
              <label htmlFor="s-phone" className="label">Téléphone</label>
              <input id="s-phone" className="field" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
            </div>
          </div>
          {error && <p role="alert" className="text-[12.5px] font-medium text-[#7A2E27]">{error}</p>}
          <Button type="submit" size="sm" loading={saving}>Créer</Button>
        </form>
      )}

      {suppliers.status === 'loading' && <LoadingState label="Chargement des fournisseurs…" rows={2} />}
      {suppliers.status === 'error' && <ErrorState message={suppliers.error ?? ''} onRetry={suppliers.reload} />}
      {suppliers.status === 'success' && suppliers.data.items.length === 0 && <EmptyState title="Aucun fournisseur" />}
      {suppliers.status === 'success' && suppliers.data.items.length > 0 && (
        <div className="grid gap-2 sm:grid-cols-2">
          {suppliers.data.items.map((supplier) => (
            <section key={supplier.id} className="card">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[15px] font-semibold text-vert">{supplier.name}</h2>
                <Badge tone="neutral">Fournisseur</Badge>
              </div>
              <dl className="mt-1.5 space-y-0.5 text-[12.5px] text-charbon/70">
                <div><dt className="inline font-semibold text-vert2/80">Contact : </dt><dd className="inline">{supplier.contact_name ?? '—'}</dd></div>
                <div><dt className="inline font-semibold text-vert2/80">Email : </dt><dd className="inline break-all">{supplier.email ?? '—'}</dd></div>
                <div><dt className="inline font-semibold text-vert2/80">Téléphone : </dt><dd className="inline">{supplier.phone ?? '—'}</dd></div>
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
