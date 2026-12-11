import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { LoadingState, ErrorState, EmptyState } from '../../components/States';
import { useAsync } from '../../hooks/useAsync';
import { ordersService } from '../../services/orders';
import { useToast } from '../../components/Toast';
import { ApiError } from '../../services/http';
import { formatDate, formatMoney } from '../../app/media';

export function AdminOrdersPage() {
  const orders = useAsync(() => ordersService.list(), []);
  const { push } = useToast();
  const [filter, setFilter] = useState<'ALL' | 'CONFIRMED' | 'CANCELLED'>('ALL');
  const [pending, setPending] = useState<string | null>(null);

  const cancel = async (orderId: string) => {
    setPending(orderId);
    try {
      await ordersService.cancel(orderId);
      push('Commande annulée. Le stock est restauré une seule fois par le backend.', 'success');
      orders.reload();
    } catch (caught) {
      push(caught instanceof ApiError ? caught.message : "L'annulation a échoué.", 'error');
    } finally {
      setPending(null);
    }
  };

  const visible = orders.status === 'success' ? orders.data.items.filter((order) => filter === 'ALL' || order.status === filter) : [];

  return (
    <div>
      <PageHeader
        eyebrow="Commandes"
        title="Toutes les commandes"
        description="GET /orders renvoie toutes les commandes pour un compte ADMIN ou STAFF. Le total affiché est celui du backend."
      />
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(['ALL', 'CONFIRMED', 'CANCELLED'] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition ${
              filter === value ? 'border-vert bg-vert text-ivoire' : 'border-sable bg-white text-vert hover:border-or'
            }`}
          >
            {value === 'ALL' ? 'Toutes' : value === 'CONFIRMED' ? 'Confirmées' : 'Annulées'}
          </button>
        ))}
      </div>
      {orders.status === 'loading' && <LoadingState label="Chargement des commandes…" rows={3} />}
      {orders.status === 'error' && <ErrorState message={orders.error ?? ''} onRetry={orders.reload} />}
      {orders.status === 'success' && visible.length === 0 && <EmptyState title="Aucune commande" description="Aucune commande ne correspond à ce filtre." />}
      <div className="space-y-2">
        {visible.map((order) => (
          <section key={order.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="break-all font-mono text-[11px] text-charbon/45">{order.id}</p>
                <p className="mt-0.5 text-[12.5px] text-charbon/60">{formatDate(order.created_at)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={order.status === 'CONFIRMED' ? 'green' : 'muted'}>{order.status}</Badge>
                <span className="font-display text-[17px] text-vert">{formatMoney(order.total)}</span>
              </div>
            </div>
            <ul className="mt-2 space-y-1 border-t border-sable pt-2">
              {order.items.map((item) => (
                <li key={item.product_id} className="flex justify-between gap-3 text-[12.5px]">
                  <span className="min-w-0 truncate text-charbon/75">{item.product_name} × {item.quantity}</span>
                  <span className="shrink-0 font-medium text-vert">{formatMoney(item.line_total)}</span>
                </li>
              ))}
            </ul>
            {order.status === 'CONFIRMED' && (
              <div className="mt-2">
                <Button size="sm" variant="danger" loading={pending === order.id} onClick={() => cancel(order.id)}>
                  Annuler
                </Button>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
