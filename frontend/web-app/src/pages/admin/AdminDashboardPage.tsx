import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { ButtonLink } from '../../components/Button';
import { LoadingState, ErrorState } from '../../components/States';
import { Badge } from '../../components/Badge';
import { CommercialTwinPanel } from '../../features/commercial-twin/CommercialTwinPanel';
import { useAsync } from '../../hooks/useAsync';
import { commercialTwinService } from '../../services/commercialTwin';
import { ordersService } from '../../services/orders';
import { productsService } from '../../services/products';
import { formatMoney } from '../../app/media';

export function AdminDashboardPage() {
  const twin = useAsync(() => commercialTwinService.get(), []);
  const orders = useAsync(() => ordersService.list(), []);
  const products = useAsync(() => productsService.list({ limit: 100 }), []);

  return (
    <div>
      <PageHeader
        eyebrow="Administration du salon"
        title="Tableau de bord"
        description="Vue opérationnelle : jumeau commercial, catalogue et commandes. Toutes les valeurs proviennent des endpoints du contrat V3."
        actions={<ButtonLink to="/admin/inventory" size="sm" variant="secondary">Ajuster les stocks</ButtonLink>}
      />

      {twin.status === 'loading' && <LoadingState label="Chargement du jumeau commercial…" rows={2} />}
      {twin.status === 'error' && <ErrorState message={twin.error ?? ''} onRetry={twin.reload} />}
      {twin.status === 'success' && twin.data && <CommercialTwinPanel twin={twin.data} />}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px]">Catalogue</h2>
            <Badge tone="neutral">{products.data?.total ?? '—'} références</Badge>
          </div>
          {products.status === 'loading' && <div className="mt-2"><LoadingState rows={1} /></div>}
          {products.status === 'error' && <p className="mt-2 text-[12.5px] text-[#7A2E27]">{products.error}</p>}
          {products.status === 'success' && (
            <ul className="mt-2 space-y-1.5">
              {products.data.items.slice(0, 5).map((product) => (
                <li key={product.id} className="flex items-center justify-between gap-2 border-b border-sable/70 pb-1.5 last:border-0">
                  <span className="min-w-0 truncate text-[13px] text-charbon/75">{product.name}</span>
                  <span className="shrink-0 text-[12.5px] font-semibold text-vert">{formatMoney(product.price)}</span>
                </li>
              ))}
            </ul>
          )}
          <Link to="/admin/products" className="mt-3 inline-block text-[12.5px] font-semibold text-vert2 hover:text-vert">
            Gérer le catalogue →
          </Link>
        </section>

        <section className="card">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px]">Dernières commandes</h2>
            <Badge tone="neutral">{orders.data?.total ?? '—'}</Badge>
          </div>
          {orders.status === 'loading' && <div className="mt-2"><LoadingState rows={1} /></div>}
          {orders.status === 'error' && <p className="mt-2 text-[12.5px] text-[#7A2E27]">{orders.error}</p>}
          {orders.status === 'success' && orders.data.items.length === 0 && <p className="mt-2 text-[13px] text-charbon/60">Aucune commande.</p>}
          {orders.status === 'success' && orders.data.items.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {orders.data.items.slice(0, 5).map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-2 border-b border-sable/70 pb-1.5 last:border-0">
                  <span className="min-w-0 truncate font-mono text-[11px] text-charbon/50">{order.id.slice(-8)}</span>
                  <span className="shrink-0 text-[12.5px] font-semibold text-vert">{formatMoney(order.total)}</span>
                  <Badge tone={order.status === 'CONFIRMED' ? 'green' : 'muted'}>{order.status}</Badge>
                </li>
              ))}
            </ul>
          )}
          <Link to="/admin/orders" className="mt-3 inline-block text-[12.5px] font-semibold text-vert2 hover:text-vert">
            Toutes les commandes →
          </Link>
        </section>
      </div>
    </div>
  );
}
