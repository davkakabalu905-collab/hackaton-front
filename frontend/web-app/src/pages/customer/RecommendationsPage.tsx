import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Button } from '../../components/Button';
import { LoadingState, ErrorState, EmptyState } from '../../components/States';
import { RecommendationCard } from '../../features/recommendations/RecommendationCard';
import { recommendationsService } from '../../services/recommendations';
import { ApiError } from '../../services/http';
import type { RecommendationResponse } from '../../types/api';
import { formatDate } from '../../app/media';
import { CATEGORY_OPTIONS, humanize } from '../../app/constants';

export function RecommendationsPage() {
  const [category, setCategory] = useState('');
  const [limit, setLimit] = useState(10);
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await recommendationsService.generate({
        ...(category ? { category } : {}),
        limit,
      });
      setData(result);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Génération impossible.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Moteur IA"
        title="Recommandations expliquées"
        description="Le backend lit votre jumeau client et les jumeaux produits, puis renvoie score, composantes, raisons, avertissements et informations inconnues. Rien n'est recalculé ici."
      />

      <section className="card mb-4">
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[170px]">
            <label htmlFor="rec-category" className="label">
              Catégorie (facultatif)
            </label>
            <select id="rec-category" value={category} onChange={(event) => setCategory(event.target.value)} className="field">
              <option value="">Toutes</option>
              {CATEGORY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-[110px]">
            <label htmlFor="rec-limit" className="label">
              Résultats
            </label>
            <input
              id="rec-limit"
              type="number"
              min={1}
              max={50}
              value={limit}
              onChange={(event) => setLimit(Math.max(1, Math.min(50, Number(event.target.value) || 1)))}
              className="field"
            />
          </div>
          <Button onClick={generate} loading={loading}>
            Générer mes recommandations
          </Button>
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-charbon/55">
          Le frontend n'envoie ni score, ni profil arbitraire : uniquement <code className="rounded bg-sable/60 px-1">category</code> et{' '}
          <code className="rounded bg-sable/60 px-1">limit</code>, conformément à <code className="rounded bg-sable/60 px-1">POST /recommendations</code>.
        </p>
      </section>

      {loading && <LoadingState label="Le moteur analyse votre profil…" rows={3} />}
      {error && <ErrorState message={error} onRetry={generate} />}

      {!loading && !error && !data && (
        <EmptyState
          title="Aucune recommandation générée"
          description="Lancez la génération pour interroger le moteur. Les produits indisponibles et les incompatibilités connues sont exclus par le backend."
          action={<Button onClick={generate}>Générer maintenant</Button>}
        />
      )}

      {data && !loading && (
        <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
          <div className="space-y-3">
            {data.items.length === 0 ? (
              <EmptyState title="Aucun produit éligible" description="Tous les candidats ont été exclus. Consultez les motifs d'exclusion ci-contre." />
            ) : (
              data.items.map((item, index) => <RecommendationCard key={item.product.id} item={item} rank={index + 1} />)
            )}
          </div>
          <aside className="space-y-3">
            <div className="card">
              <h2 className="text-[15.5px]">Métadonnées</h2>
              <p className="mt-1 text-[11.5px] text-charbon/55">Généré le {formatDate(data.generated_at)}</p>
              <p className="mt-1 break-all font-mono text-[10.5px] text-charbon/45">twin : {data.customer_twin_id}</p>
              <p className="mt-2 text-[12.5px] text-charbon/70">
                {data.items.length} produit{data.items.length > 1 ? 's' : ''} éligible{data.items.length > 1 ? 's' : ''} ·{' '}
                {data.excluded.length} exclu{data.excluded.length > 1 ? 's' : ''}
              </p>
            </div>
            {data.excluded.length > 0 && (
              <div className="card">
                <h2 className="text-[15.5px]">Produits exclus</h2>
                <ul className="mt-2 space-y-2">
                  {data.excluded.map((excluded) => (
                    <li key={excluded.product_id} className="rounded-xl border border-sable bg-ivoire/60 px-2.5 py-2">
                      <p className="break-all font-mono text-[10.5px] text-charbon/45">{excluded.product_id}</p>
                      <ul className="mt-0.5 text-[12px] text-charbon/75">
                        {excluded.reasons.map((reason, index) => (
                          <li key={index}>• {reason}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card border-or/40 bg-or/10">
              <p className="text-[11.5px] leading-relaxed text-[#7A6528]">
                Les pondérations et règles du moteur appartiennent au backend et au moteur IA. Les {humanize('unknown')}s informations ne
                sont jamais interprétées comme une innocuité.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
