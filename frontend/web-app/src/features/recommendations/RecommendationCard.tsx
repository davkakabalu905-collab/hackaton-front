import type { RecommendationItem } from '../../types/api';
import { formatMoney, productImage } from '../../app/media';
import { CATEGORY_LABELS } from '../../app/constants';
import { Badge } from '../../components/Badge';

function ScoreBar({ label, value }: { label: string; value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11.5px] text-charbon/60">
        <span>{label}</span>
        <span className="font-semibold text-vert">{value.toFixed(1)}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-sable">
        <div className="h-full rounded-full bg-gradient-to-r from-vert2 to-or" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}

/**
 * Affiche STRICTEMENT ce que le backend renvoie : score, composantes, raisons,
 * avertissements, informations inconnues. Aucun recalcul, aucune raison inventée.
 */
export function RecommendationCard({ item, rank }: { item: RecommendationItem; rank: number }) {
  const product = item.product;
  return (
    <article className="overflow-hidden rounded-2xl border border-sable/80 bg-white shadow-soft">
      <div className="flex gap-3 border-b border-sable/70 p-3.5">
        <img
          src={productImage(product.name, 'hair_care')}
          alt=""
          className="h-16 w-16 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-or">Rang {rank}</p>
              <h3 className="truncate text-[15.5px] font-semibold text-vert">{product.name}</h3>
              <p className="mt-0.5 text-[12.5px] text-charbon/60">{formatMoney(product.price)}</p>
            </div>
            <div className="shrink-0 rounded-xl bg-vert px-2.5 py-1 text-center text-ivoire">
              <span className="block font-display text-[18px] leading-none">{item.score.toFixed(1)}</span>
              <span className="text-[9.5px] uppercase tracking-wide">score</span>
            </div>
          </div>
          <div className="mt-1.5">
            <Badge tone={product.availability.in_stock ? 'green' : 'muted'}>
              {product.availability.in_stock ? 'En stock' : 'Indisponible'}
            </Badge>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 p-3.5">
        <div className="grid gap-2 sm:grid-cols-3">
          <ScoreBar label="Compatibilité" value={item.components.compatibility} />
          <ScoreBar label="Preuves" value={item.components.evidence} />
          <ScoreBar label="Préférences" value={item.components.preference} />
        </div>

        {item.reasons.length > 0 && (
          <div>
            <p className="label mb-1">Raisons renvoyées par le moteur</p>
            <ul className="space-y-1 text-[12.5px] leading-relaxed text-charbon/75">
              {item.reasons.map((reason, index) => (
                <li key={index}>• {reason}</li>
              ))}
            </ul>
          </div>
        )}

        {item.unknown_information.length > 0 && (
          <div className="rounded-xl border border-or/40 bg-or/10 px-2.5 py-2">
            <p className="text-[11.5px] font-semibold text-[#7A6528]">Informations inconnues (jamais interprétées comme une preuve)</p>
            <ul className="mt-1 space-y-0.5 text-[12px] text-[#7A6528]">
              {item.unknown_information.map((info, index) => (
                <li key={index}>– {info}</li>
              ))}
            </ul>
          </div>
        )}

        {item.warnings.length > 0 && (
          <div className="rounded-xl border border-[#7A2E27]/20 bg-[#7A2E27]/5 px-2.5 py-2">
            <p className="text-[11.5px] font-semibold text-[#7A2E27]">Avertissements produit</p>
            <ul className="mt-1 space-y-0.5 text-[12px] text-[#7A2E27]">
              {item.warnings.map((warning, index) => (
                <li key={index}>▲ {warning}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
