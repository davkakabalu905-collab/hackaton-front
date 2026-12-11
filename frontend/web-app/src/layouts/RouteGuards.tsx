import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { ButtonLink } from '../components/Button';
import { LoadingState } from '../components/States';
import type { Role } from '../types/api';

/**
 * Garde d'AFFICHAGE uniquement. Le masquage d'une page ne remplace jamais
 * l'autorisation serveur (mission V3, §2.B et §11).
 */
export function AuthGate({
  children,
  roles = ['CUSTOMER', 'STAFF', 'ADMIN'],
  title = 'Connectez-vous pour continuer',
}: {
  children: ReactNode;
  roles?: Role[];
  title?: string;
}) {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return (
      <div className="container-page py-10">
        <LoadingState label="Vérification de la session…" rows={2} />
      </div>
    );
  }

  if (status === 'anonymous' || !user) {
    return (
      <div className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-md rounded-2xl border border-sable bg-white p-6 shadow-soft sm:p-8">
          <h1 className="text-[24px] leading-tight">{title}</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-charbon/70">
            Cette page affiche vos données personnelles. Connectez-vous avec votre compte pour y accéder — aucun profil vide n'est
            présenté comme s'il vous appartenait.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink to={`/login?from=${encodeURIComponent(location.pathname)}`}>Se connecter</ButtonLink>
            <ButtonLink to="/register" variant="secondary">
              Créer un compte
            </ButtonLink>
          </div>
          <p className="mt-4 text-[12.5px] text-charbon/55">
            Simple visite ? <Link to="/shop" className="link-underline">Explorer la boutique</Link>
          </p>
        </div>
      </div>
    );
  }

  if (!roles.includes(user.role)) {
    return (
      <div className="container-page py-8 sm:py-12">
        <div className="mx-auto max-w-md rounded-2xl border border-[#7A2E27]/25 bg-white p-6 shadow-soft">
          <h1 className="text-[22px] text-[#7A2E27]">Accès non autorisé côté interface</h1>
          <p className="mt-2 text-[14px] text-charbon/70">
            Votre compte ({user.role}) n'a pas le rôle nécessaire pour cet écran. Le backend reste seul juge des autorisations.
          </p>
          <div className="mt-4">
            <ButtonLink to={user.role === 'CUSTOMER' ? '/customer/dashboard' : '/admin/dashboard'} variant="secondary">
              Retour à mon espace
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
