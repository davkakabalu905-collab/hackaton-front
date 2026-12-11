import type { CommercialTwin } from '../../types/api';
import { Badge } from '../../components/Badge';
import { formatDate } from '../../app/media';

/** Jumeau commercial : inventaire, commandes ouvertes, fournisseurs — lecture seule. */
export function CommercialTwinPanel({ twin }: { twin: CommercialTwin }) {
  const metrics = [
    ['Références en stock', twin.inventory_items_count],
    ['Produits en stock faible', twin.low_stock_products.length],
    ['Commandes ouvertes', twin.open_orders_count],
    ['Fournisseurs', twin.suppliers_count],
  ] as const;

  return (
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[17px]">Jumeau commercial</h2>
        <span className="text-[11.5px] text-charbon/50">Actualisé le {formatDate(twin.updated_at)}</span>
      </div>
      <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {metrics.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-ivoire/70 px-2.5 py-2">
            <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">{label}</dt>
            <dd className="mt-0.5 font-display text-[19px] text-vert">{value}</dd>
          </div>
        ))}
      </dl>
      {twin.low_stock_products.length > 0 && (
        <div className="mt-3">
          <p className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Seuils atteints</p>
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {twin.low_stock_products.map((entry, index) => (
              <li key={entry.product_id ?? index}>
                <Badge tone="gold">
                  {entry.name ?? entry.product_id ?? 'Produit'} · {entry.quantity ?? '—'}
                </Badge>
              </li>
            ))}
          </ul>
          <p className="mt-1.5 text-[11.5px] text-charbon/50">
            Le seuil de stock faible est calculé par le backend ; le champ <code className="rounded bg-sable/60 px-1">low_stock_products</code> est lu de
            façon défensive car son contenu détaillé n'est pas décrit dans le contrat.
          </p>
        </div>
      )}
    </section>
  );
}
