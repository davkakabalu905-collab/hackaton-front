import { PageHeader } from '../../components/PageHeader';
import { LoadingState, ErrorState } from '../../components/States';
import { Badge } from '../../components/Badge';
import { useAsync } from '../../hooks/useAsync';
import { customerTwinService } from '../../services/customerTwin';
import { formatDate } from '../../app/media';
import { humanize } from '../../app/constants';
import { TWIN_IMAGES } from '../../app/media';

export function TwinPage() {
  const twin = useAsync(() => customerTwinService.getMine(), []);

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Customer Twin"
        title="Mon jumeau client"
        description="Vue lisible de l'état persisté : profil déclaré, préférences et date de dernière mise à jour renvoyés par le backend."
      />
      {twin.status === 'loading' && <LoadingState label="Chargement du jumeau client…" rows={3} />}
      {twin.status === 'error' && <ErrorState message={twin.error ?? ''} onRetry={twin.reload} />}
      {twin.status === 'success' && twin.data && (
        <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
          <aside className="space-y-3">
            <img src={TWIN_IMAGES.customer} alt="" className="h-40 w-full rounded-2xl object-cover shadow-soft" />
            <div className="card">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Identifiant du jumeau</p>
              <p className="mt-0.5 break-all font-mono text-[11.5px] text-charbon/70">{twin.data.id}</p>
              <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Dernière mise à jour</p>
              <p className="mt-0.5 text-[13px] text-charbon/80">{formatDate(twin.data.updated_at)}</p>
            </div>
          </aside>
          <div className="space-y-3">
            <section className="card">
              <h2 className="text-[17px]">Profil capillaire</h2>
              <dl className="mt-2 grid gap-2 sm:grid-cols-2">
                {[
                  ['Type', humanize(twin.data.hair_profile.hair_type)],
                  ['Texture', humanize(twin.data.hair_profile.texture)],
                  ['Porosité', humanize(twin.data.hair_profile.porosity)],
                  ['Cuir chevelu', humanize(twin.data.hair_profile.scalp_condition)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">{label}</dt>
                    <dd className="text-[13px] text-charbon/80">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {twin.data.hair_profile.concerns.length ? (
                  twin.data.hair_profile.concerns.map((concern) => (
                    <span key={concern} className="chip">
                      {humanize(concern)}
                    </span>
                  ))
                ) : (
                  <span className="text-[12px] text-charbon/50">Aucune préoccupation déclarée.</span>
                )}
              </div>
            </section>
            <section className="card">
              <h2 className="text-[17px]">Profil cutané</h2>
              <dl className="mt-2 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                  <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Type de peau</dt>
                  <dd className="text-[13px] text-charbon/80">{humanize(twin.data.skin_profile.skin_type)}</dd>
                </div>
                <div className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                  <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Sensibilités</dt>
                  <dd className="text-[13px] text-charbon/80">
                    {twin.data.skin_profile.sensitivities.length
                      ? twin.data.skin_profile.sensitivities.map(humanize).join(', ')
                      : 'Aucune déclarée'}
                  </dd>
                </div>
              </dl>
            </section>
            <section className="card">
              <h2 className="text-[17px]">Préférences</h2>
              <div className="mt-2 space-y-2">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Catégories préférées</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {twin.data.preferences.preferred_categories.length ? (
                      twin.data.preferences.preferred_categories.map((category) => (
                        <span key={category} className="chip">
                          {humanize(category)}
                        </span>
                      ))
                    ) : (
                      <span className="text-[12px] text-charbon/50">Aucune déclarée.</span>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="gold">Parfum : {humanize(twin.data.preferences.fragrance_preference)}</Badge>
                  <Badge tone={twin.data.photo_consent ? 'green' : 'muted'}>
                    Photo : {twin.data.photo_consent ? 'consentement accordé' : 'non consentie'}
                  </Badge>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
