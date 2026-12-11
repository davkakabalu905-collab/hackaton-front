import { PageHeader } from '../../components/PageHeader';
import { Badge } from '../../components/Badge';
import { LoadingState, ErrorState } from '../../components/States';
import { CommercialTwinPanel } from '../../features/commercial-twin/CommercialTwinPanel';
import { useAsync } from '../../hooks/useAsync';
import { commercialTwinService } from '../../services/commercialTwin';
import { productsService } from '../../services/products';
import { CATEGORY_LABELS, humanize } from '../../app/constants';
import { formatDateShort } from '../../app/media';
import { TWIN_IMAGES } from '../../app/media';

const QUALITY_LABEL: Record<string, string> = { high: 'élevée', moderate: 'modérée', limited: 'limitée', unknown: 'inconnue' };

export function AdminTwinsPage() {
  const commercial = useAsync(() => commercialTwinService.get(), []);
  const products = useAsync(() => productsService.list({ limit: 100 }), []);

  return (
    <div>
      <PageHeader
        eyebrow="Trois jumeaux"
        title="Vue des jumeaux numériques"
        description="Chaque bloc affiche une date de dernière actualisation issue du backend. Aucune donnée n'est déduite côté navigateur."
      />

      {commercial.status === 'loading' && <LoadingState label="Chargement…" rows={2} />}
      {commercial.status === 'error' && <ErrorState message={commercial.error ?? ''} onRetry={commercial.reload} />}
      {commercial.status === 'success' && commercial.data && <CommercialTwinPanel twin={commercial.data} />}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[17px]">Jumeau client</h2>
            <Badge tone="muted">Accès non exposé</Badge>
          </div>
          <img src={TWIN_IMAGES.customer} alt="" className="mt-2 h-28 w-full rounded-xl object-cover" />
          <p className="mt-2 text-[13px] leading-relaxed text-charbon/75">
            Le contrat V3 ne déclare que <code className="rounded bg-sable/60 px-1">GET /customer-twins/me</code> : un compte STAFF ou ADMIN ne peut
            consulter que <em>son propre</em> jumeau, pas celui des clientes. Aucune route d'administration des jumeaux clients n'existe, donc aucun
            agrégat n'est affiché.
          </p>
        </section>

        <section className="card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[17px]">Jumeau produit</h2>
            <Badge tone="neutral">Lecture par produit</Badge>
          </div>
          <img src={TWIN_IMAGES.product} alt="" className="mt-2 h-28 w-full rounded-xl object-cover" />
          {products.status === 'loading' && <div className="mt-2"><LoadingState rows={1} /></div>}
          {products.status === 'error' && <p className="mt-2 text-[12.5px] text-[#7A2E27]">{products.error}</p>}
          {products.status === 'success' && (
            <ul className="mt-2 space-y-1">
              {products.data.items.slice(0, 8).map((product) => (
                <li key={product.id} className="flex items-center justify-between gap-2 border-b border-sable/70 pb-1 last:border-0">
                  <span className="min-w-0 truncate text-[12.5px] text-charbon/75">{product.name}</span>
                  <span className="shrink-0 text-[11px] text-charbon/50">
                    {humanize(product.category)} · {product.evidence.length} preuve(s) · {formatDateShort(product.updated_at)}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-2 text-[11.5px] leading-relaxed text-charbon/50">
            <code className="rounded bg-sable/60 px-1">GET /product-twins/&#123;product_id&#125;</code> est bien prévu par le contrat, mais son corps de
            réponse n'y est pas détaillé : cet écran lit donc <code className="rounded bg-sable/60 px-1">GET /products</code> (ingrédients, preuves,
            avertissements, <code className="rounded bg-sable/60 px-1">updated_at</code>) plutôt que d'inventer un schéma.
          </p>
        </section>
      </div>

      <p className="mt-3 text-[11.5px] text-charbon/50">
        Catégories reconnues : {Object.values(CATEGORY_LABELS).join(' · ')}. Niveaux de preuve : {Object.values(QUALITY_LABEL).join(' · ')}.
      </p>
    </div>
  );
}
