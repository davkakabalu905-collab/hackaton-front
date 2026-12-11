import type { Product } from '../../types/api';
import { humanize } from '../../app/constants';
import { Badge } from '../../components/Badge';
import { formatDate } from '../../app/media';

const QUALITY_TONE = { high: 'green', moderate: 'gold', limited: 'neutral', unknown: 'muted' } as const;

/** Vue « jumeau produit » : formulation, preuves, avertissements — données backend uniquement. */
export function ProductTwinPanel({ product }: { product: Product }) {
  return (
    <div className="space-y-3">
      <section className="card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[17px]">Jumeau produit — formulation</h2>
          <span className="text-[11.5px] text-charbon/50">Actualisé le {formatDate(product.updated_at)}</span>
        </div>
        {product.ingredients.length === 0 ? (
          <p className="mt-2 text-[13.5px] text-charbon/60">Aucun ingrédient renseigné. L'absence d'information n'est pas une preuve d'innocuité.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {product.ingredients.map((ingredient) => (
              <li key={ingredient.name} className="chip">
                {ingredient.name}
                {!ingredient.is_known && <span className="text-[10px] font-bold text-[#7A2E27]">inconnu</span>}
              </li>
            ))}
          </ul>
        )}
        {product.intended_use.length > 0 && (
          <p className="mt-3 text-[13px] text-charbon/70">
            <span className="font-semibold text-vert">Usage prévu :</span>{' '}
            {product.intended_use.map((use) => humanize(use)).join(' · ')}
          </p>
        )}
      </section>

      <section className="card">
        <h2 className="text-[17px]">Preuves disponibles</h2>
        {product.evidence.length === 0 ? (
          <p className="mt-2 text-[13.5px] text-charbon/60">Aucune preuve renseignée pour ce produit.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {product.evidence.map((evidence, index) => (
              <li key={index} className="rounded-xl border border-sable bg-ivoire/60 p-2.5">
                <div className="mb-1 flex items-center gap-2">
                  <Badge tone={QUALITY_TONE[evidence.quality]}>Qualité : {humanize(evidence.quality)}</Badge>
                </div>
                <p className="text-[13px] leading-relaxed text-charbon/75">{evidence.description}</p>
                {evidence.source && <p className="mt-1 text-[11.5px] text-charbon/50">Source : {evidence.source}</p>}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-2 text-[11.5px] leading-relaxed text-charbon/50">
          Les niveaux de preuve sont des étiquettes de données, pas une validation scientifique automatique.
        </p>
      </section>

      <section className="card">
        <h2 className="text-[17px]">Avertissements</h2>
        {product.warnings.length === 0 ? (
          <p className="mt-2 text-[13.5px] text-charbon/60">Aucun avertissement renseigné.</p>
        ) : (
          <ul className="mt-2 space-y-1.5">
            {product.warnings.map((warning) => (
              <li key={warning} className="flex gap-2 text-[13px] leading-relaxed text-charbon/75">
                <span aria-hidden="true" className="text-[#7A2E27]">
                  ▲
                </span>
                {warning}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
