import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { LoadingState, ErrorState } from '../../components/States';
import { useAsync } from '../../hooks/useAsync';
import { inventoryService } from '../../services/inventory';
import { productsService } from '../../services/products';
import { useToast } from '../../components/Toast';
import { ApiError } from '../../services/http';
import { formatDateShort } from '../../app/media';

export function AdminInventoryPage() {
  const inventory = useAsync(() => inventoryService.list(), []);
  const products = useAsync(() => productsService.list({ limit: 100 }), []);
  const { push } = useToast();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [pending, setPending] = useState<string | null>(null);

  const nameOf = (productId: string) => products.data?.items.find((product) => product.id === productId)?.name ?? productId;

  const save = async (productId: string) => {
    const raw = drafts[productId];
    const quantity = Number(raw);
    const reason = (reasons[productId] ?? '').trim();
    if (!Number.isInteger(quantity) || quantity < 0) {
      push('Quantité invalide : entier positif attendu.', 'error');
      return;
    }
    if (reason.length < 3) {
      push('Un motif est obligatoire : tout ajustement crée un mouvement traçable.', 'error');
      return;
    }
    setPending(productId);
    try {
      await inventoryService.update(productId, quantity, reason);
      push('Stock mis à jour. Le backend a enregistré un mouvement.', 'success');
      inventory.reload();
      setDrafts((current) => ({ ...current, [productId]: '' }));
      setReasons((current) => ({ ...current, [productId]: '' }));
    } catch (caught) {
      push(caught instanceof ApiError ? caught.message : 'La mise à jour a échoué.', 'error');
    } finally {
      setPending(null);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Stocks"
        title="Inventaire"
        description="Lecture via GET /inventory, ajustement via PUT /inventory/{product_id} avec un motif obligatoire. Le stock n'est jamais décrémenté côté navigateur."
      />
      {inventory.status === 'loading' && <LoadingState label="Chargement de l'inventaire…" rows={3} />}
      {inventory.status === 'error' && <ErrorState message={inventory.error ?? ''} onRetry={inventory.reload} />}
      {inventory.status === 'success' && (
        <div className="space-y-2">
          {inventory.data.items.map((item) => (
            <section key={item.product_id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-vert">{nameOf(item.product_id)}</p>
                  <p className="break-all font-mono text-[10.5px] text-charbon/45">{item.product_id}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={item.quantity <= 10 ? 'gold' : 'green'}>Quantité : {item.quantity}</Badge>
                  <span className="text-[11.5px] text-charbon/50">{formatDateShort(item.updated_at)}</span>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-end gap-2">
                <div className="w-[120px]">
                  <label htmlFor={`q-${item.product_id}`} className="label">Nouvelle quantité</label>
                  <input
                    id={`q-${item.product_id}`}
                    type="number"
                    min={0}
                    step={1}
                    className="field"
                    value={drafts[item.product_id] ?? ''}
                    onChange={(event) => setDrafts({ ...drafts, [item.product_id]: event.target.value })}
                  />
                </div>
                <div className="min-w-[180px] flex-1">
                  <label htmlFor={`r-${item.product_id}`} className="label">Motif (obligatoire)</label>
                  <input
                    id={`r-${item.product_id}`}
                    className="field"
                    placeholder="Réception fournisseur, casse, inventaire…"
                    value={reasons[item.product_id] ?? ''}
                    onChange={(event) => setReasons({ ...reasons, [item.product_id]: event.target.value })}
                  />
                </div>
                <Button size="sm" loading={pending === item.product_id} onClick={() => save(item.product_id)}>
                  Enregistrer
                </Button>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
