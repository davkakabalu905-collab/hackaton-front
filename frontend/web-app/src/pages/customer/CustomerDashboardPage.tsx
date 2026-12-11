import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { LoadingState, ErrorState, EmptyState } from '../../components/States';
import { Badge } from '../../components/Badge';
import { ButtonLink } from '../../components/Button';
import { useAsync } from '../../hooks/useAsync';
import { customerTwinService } from '../../services/customerTwin';
import { ordersService } from '../../services/orders';
import { useAuth } from '../../app/AuthContext';
import { formatDateShort, formatMoney } from '../../app/media';
import { humanize } from '../../app/constants';

export function CustomerDashboardPage() {
  const { user } = useAuth();
  const twin = useAsync(() => customerTwinService.getMine(), []);
  const orders = useAsync(() => ordersService.list(), []);

  const filled = (() => {
    if (twin.status !== 'success' || !twin.data) return 0;
    const t = twin.data;
    const checks = [
      t.hair_profile.hair_type,
      t.hair_profile.texture,
      t.hair_profile.porosity,
      t.skin_profile.skin_type,
      t.preferences.preferred_categories.length > 0 ? 'x' : null,
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  })();

  return (
    <div className="container-page">
      <PageHeader
        eyebrow={`Bonjour ${user?.full_name.split(' ')[0] ?? ''}`}
        title="Votre espace beauté"
        description="Profil déclaré, jumeau client et commandes récentes — toutes les valeurs proviennent du backend."
        actions={<ButtonLink to="/customer/recommendations" size="sm">Mes recommandations</ButtonLink>}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="card lg:col-span-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[17px]">Complétude du jumeau client</h2>
            <Badge tone={filled >= 80 ? 'green' : 'gold'}>{filled} %</Badge>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-sable">
            <div className="h-full rounded-full bg-gradient-to-r from-vert2 to-or" style={{ width: `${filled}%` }} />
          </div>
          {twin.status === 'loading' && <div className="mt-3"><LoadingState rows={1} label="Chargement du jumeau…" /></div>}
          {twin.status === 'error' && <div className="mt-3"><ErrorState message={twin.error ?? ''} onRetry={twin.reload} /></div>}
          {twin.status === 'success' && twin.data && (
            <>
              <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  ['Type de cheveux', humanize(twin.data.hair_profile.hair_type)],
                  ['Texture', humanize(twin.data.hair_profile.texture)],
                  ['Porosité', humanize(twin.data.hair_profile.porosity)],
                  ['Type de peau', humanize(twin.data.skin_profile.skin_type)],
                  ['Sensibilités', twin.data.skin_profile.sensitivities.length ? twin.data.skin_profile.sensitivities.map(humanize).join(', ') : 'Aucune déclarée'],
                  ['Dernière actualisation', formatDateShort(twin.data.updated_at)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-ivoire/70 px-2.5 py-2">
                    <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-vert2/70">{label}</dt>
                    <dd className="mt-0.5 truncate text-[13px] font-medium text-charbon/80">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 flex flex-wrap gap-2">
                <ButtonLink to="/customer/profile" size="sm" variant="secondary">
                  Compléter mon profil
                </ButtonLink>
                <ButtonLink to="/customer/twin" size="sm" variant="secondary">
                  Voir le jumeau
                </ButtonLink>
              </div>
            </>
          )}
        </section>

        <section className="card">
          <h2 className="text-[17px]">Commandes récentes</h2>
          {orders.status === 'loading' && <div className="mt-2"><LoadingState rows={2} label="Chargement des commandes…" /></div>}
          {orders.status === 'error' && <p className="mt-2 text-[12.5px] text-[#7A2E27]">{orders.error}</p>}
          {orders.status === 'success' && orders.data.items.length === 0 && (
            <p className="mt-2 text-[13px] text-charbon/60">Aucune commande pour le moment.</p>
          )}
          {orders.status === 'success' && orders.data.items.length > 0 && (
            <ul className="mt-2 space-y-2">
              {orders.data.items.slice(0, 3).map((order) => (
                <li key={order.id} className="rounded-xl border border-sable px-2.5 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-charbon/50">{order.id.slice(-6)}</span>
                    <Badge tone={order.status === 'CONFIRMED' ? 'green' : 'muted'}>{order.status}</Badge>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold text-vert">{formatMoney(order.total)}</p>
                  <p className="text-[11px] text-charbon/50">{formatDateShort(order.created_at)}</p>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3">
            <Link to="/customer/orders" className="text-[12.5px] font-semibold text-vert2 hover:text-vert">
              Toutes mes commandes →
            </Link>
          </div>
        </section>

        <section className="card lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[17px]">Recommandations expliquées</h2>
            <ButtonLink to="/customer/recommendations" size="sm" variant="secondary">
              Générer
            </ButtonLink>
          </div>
          <EmptyState title="Aucune recommandation affichée ici" description="La page Recommandations interroge POST /recommendations et affiche scores, raisons, avertissements et informations inconnues." />
        </section>
      </div>
    </div>
  );
}
