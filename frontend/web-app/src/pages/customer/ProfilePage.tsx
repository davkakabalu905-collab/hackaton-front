import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { LoadingState, ErrorState } from '../../components/States';
import { Badge } from '../../components/Badge';
import { ButtonLink } from '../../components/Button';
import { useAsync } from '../../hooks/useAsync';
import { customerTwinService } from '../../services/customerTwin';
import { ProfileWizard } from '../../features/customer-twin/ProfileWizard';
import { ProfilePhotoEditor } from '../../features/customer-twin/ProfilePhotoEditor';
import { useAuth } from '../../app/AuthContext';
import { useToast } from '../../components/Toast';
import { ApiError } from '../../services/http';
import type { CustomerTwinUpdate } from '../../types/api';
import { formatDate } from '../../app/media';
import { humanize } from '../../app/constants';

export function ProfilePage() {
  const { user } = useAuth();
  const { push } = useToast();
  const twin = useAsync(() => customerTwinService.getMine(), []);
  const [saving, setSaving] = useState(false);

  const save = async (update: CustomerTwinUpdate) => {
    setSaving(true);
    try {
      await customerTwinService.update(update);
      push('Profil enregistré par le backend.', 'success');
      twin.reload();
    } catch (caught) {
      push(caught instanceof ApiError ? caught.message : "L'enregistrement a échoué.", 'error');
    } finally {
      setSaving(false);
    }
  };

  const initials = (user?.full_name ?? '?')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Profil"
        title="Mon profil beauté"
        description="Vos déclarations alimentent le jumeau client. Elles restent modifiables à tout moment."
        actions={<ButtonLink to="/customer/twin" size="sm" variant="secondary">Voir le jumeau</ButtonLink>}
      />

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="space-y-3">
          <section className="card">
            <div className="flex items-center gap-3">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-or bg-vert font-display text-[19px] text-ivoire">
                {initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[15.5px] font-semibold text-vert">{user?.full_name}</p>
                <p className="truncate text-[12.5px] text-charbon/60">{user?.email}</p>
                <div className="mt-1">
                  <Badge tone="green">{user?.role}</Badge>
                </div>
              </div>
            </div>
            {twin.status === 'success' && twin.data && (
              <p className="mt-3 text-[11.5px] text-charbon/50">Dernière actualisation : {formatDate(twin.data.updated_at)}</p>
            )}
          </section>
          <ProfilePhotoEditor consent={twin.data?.photo_consent ?? false} onConsentChange={() => undefined} />
        </div>

        <div>
          {twin.status === 'loading' && <LoadingState label="Chargement du profil…" rows={3} />}
          {twin.status === 'error' && <ErrorState message={twin.error ?? ''} onRetry={twin.reload} />}
          {twin.status === 'success' && twin.data && (
            <>
              {!twin.data.hair_profile.hair_type && !twin.data.skin_profile.skin_type && (
                <p className="mb-3 rounded-xl border border-or/40 bg-or/10 px-3 py-2 text-[12.5px] text-[#7A6528]">
                  Profil non renseigné pour l'instant. Les champs vides restent <strong>non renseignés</strong> : ils ne valent ni
                  compatibilité ni preuve d'innocuité.
                </p>
              )}
              <ProfileWizard twin={twin.data} onSave={save} saving={saving} />
              <section className="card mt-3">
                <h2 className="text-[17px]">Historique et préférences déclarées</h2>
                <dl className="mt-2 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Préoccupations capillaires</dt>
                    <dd className="text-[13px] text-charbon/80">
                      {twin.data.hair_profile.concerns.length ? twin.data.hair_profile.concerns.map(humanize).join(', ') : 'Aucune déclarée'}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Préoccupations cutanées</dt>
                    <dd className="text-[13px] text-charbon/80">
                      {twin.data.skin_profile.concerns.length ? twin.data.skin_profile.concerns.map(humanize).join(', ') : 'Aucune déclarée'}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Budget déclaré</dt>
                    <dd className="text-[13px] text-charbon/80">
                      {twin.data.preferences.budget
                        ? `${twin.data.preferences.budget.min ?? '—'} → ${twin.data.preferences.budget.max ?? '—'} ${twin.data.preferences.budget.currency ?? ''}`
                        : 'Non renseigné'}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">Consentement photo</dt>
                    <dd className="text-[13px] text-charbon/80">{twin.data.photo_consent ? 'Accordé' : 'Non accordé'}</dd>
                  </div>
                </dl>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
