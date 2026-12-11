import { ButtonLink } from '../components/Button';

export function NotFoundPage() {
  return (
    <div className="container-page py-16 text-center">
      <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-or">Erreur 404</p>
      <h1 className="mt-2 text-[30px]">Cette page n'existe pas</h1>
      <p className="mx-auto mt-2 max-w-md text-[14.5px] text-charbon/70">
        Le lien est peut-être obsolète. Retrouvez le catalogue ou votre espace client.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <ButtonLink to="/">Retour à l'accueil</ButtonLink>
        <ButtonLink to="/shop" variant="secondary">
          Voir la boutique
        </ButtonLink>
      </div>
    </div>
  );
}
