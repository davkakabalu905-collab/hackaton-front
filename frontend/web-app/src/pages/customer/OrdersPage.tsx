import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button, ButtonLink } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { LoadingState, ErrorState, EmptyState } from '../../components/States';
import { useAsync } from '../../hooks/useAsync';
import { ordersService } from '../../services/orders';
import { useToast } from '../../components/Toast';
import { ApiError } from '../../services/http';
import { formatDate, formatMoney } from '../../app/media';

export function OrdersPage() {
  const orders = useAsync(() => ordersService.list(), []);
  const { push } = useToast();
  const [pendingId, setPendingId] = useState<string | null>(null);

  const cancel = async (orderId: string) => {
    setPendingId(orderId);
    try {
      await ordersService.cancel(orderId);
      push('Commande annulée. Le backend restaure le stock une seule fois.', 'success');
      orders.reload();
    } catch (caught) {
      push(caught instanceof ApiError ? caught.message : "L'annulation a échoué.", 'error');
    } finally {
      setPendingId(null);
    }
  };

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Commandes"
        title="Mes commandes"
        description="Statut, lignes et total proviennent du backend. Aucun prix n'est recalculé dans le navigateur."
        actions={<ButtonLink to="/shop" size="sm" variant="secondary">Commander à nouveau</ButtonLink>}
      />
      {orders.status === 'loading' && <LoadingState label="Chargement des commandes…" rows={3} />}
      {orders.status === 'error' && <ErrorState message={orders.error ?? ''} onRetry={orders.reload} />}
      {orders.status === 'success' && orders.data.items.length === 0 && (
        <EmptyState
          title="Aucune commande"
          description="Vos commandes apparaîtront ici après validation du panier."
          action={<ButtonLink to="/shop">Explorer la boutique</ButtonLink>}
        />
      )}
      {orders.status === 'success' && orders.data.items.length > 0 && (
        <ul className="space-y-3">
          {orders.data.items.map((order) => (
            <li key={order.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="break-all font-mono text-[11px] text-charbon/45">{order.id}</p>
                  <p className="mt-0.5 text-[13px] text-charbon/70">{formatDate(order.created_at)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={order.status === 'CONFIRMED' ? 'green' : 'muted'}>{order.status}</Badge>
                  <span className="font-display text-[17px] text-vert">{formatMoney(order.total)}</span>
                </div>
              </div>
              <ul className="mt-2 space-y-1 border-t border-sable pt-2">
                {order.items.map((item) => (
                  <li key={item.product_id} className="flex justify-between gap-3 text-[12.5px]">
                    <span className="min-w-0 truncate text-charbon/75">
                      {item.product_name} × {item.quantity}
                    </span>
                    <span className="shrink-0 font-medium text-vert">{formatMoney(item.line_total)}</span>
                  </li>
                ))}
              </ul>
              {order.status === 'CONFIRMED' && (
                <div className="mt-2">
                  <Button variant="danger" size="sm" loading={pendingId === order.id} onClick={() => cancel(order.id)}>
                    Annuler la commande
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-[11.5px] text-charbon/50">
        Une seconde annulation renvoie <code className="rounded bg-sable/60 px-1">409 CONFLICT</code> et ne restaure jamais le stock deux fois.
      </p>
    </div>
  );
}
