import { PageHeader } from '../components/PageHeader';
import { DISCLAIMER } from '../app/constants';
import { TWIN_IMAGES } from '../app/media';
import { ButtonLink } from '../components/Button';

export function AboutPage() {
  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Le projet"
        title="Un salon, trois jumeaux numériques, aucune promesse médicale"
        description="AfroBeautyTwin-AI est une plateforme de soins capillaires et cutanés africains. Elle aide à choisir des cosmétiques adaptés à un profil déclaré."
        breadcrumb={[{ label: 'Accueil', to: '/' }, { label: 'À propos' }]}
      />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5">
          <section className="card">
            <h2 className="text-[19px]">Le problème</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-charbon/75">
              Les produits capillaires et cutanés africains sont nombreux, leurs compositions inégalement documentées, et les conseils
              disponibles rarement reliés à un profil réel. Le salon, lui, dispose de l'observation mais pas d'un outil pour la
              transformer en recommandation traçable.
            </p>
          </section>
          <section className="card">
            <h2 className="text-[19px]">Notre réponse</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-charbon/75">
              Trois jumeaux numériques reliés : le jumeau client conserve ce que la personne déclare, le jumeau produit conserve
              formulation, preuves et avertissements, le jumeau commercial conserve stocks, commandes et fournisseurs. Un moteur de
              règles explicable croise ces états et renvoie un score, ses composantes et ses raisons.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { image: TWIN_IMAGES.customer, title: 'Client', text: 'Profil déclaré, préférences, sensibilités.' },
                { image: TWIN_IMAGES.product, title: 'Produit', text: 'Ingrédients, preuves, avertissements.' },
                { image: TWIN_IMAGES.commercial, title: 'Commercial', text: 'Stocks, commandes, fournisseurs.' },
              ].map((item) => (
                <li key={item.title} className="rounded-xl border border-sable bg-ivoire/60 p-3">
                  <img src={item.image} alt="" className="mb-2 h-14 w-14 rounded-lg object-cover" />
                  <p className="text-[13.5px] font-semibold text-vert">{item.title}</p>
                  <p className="text-[12px] leading-snug text-charbon/65">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="card border-or/40 bg-or/10">
            <h2 className="text-[19px]">Ce que nous ne faisons pas</h2>
            <ul className="mt-2 space-y-1.5 text-[14px] leading-relaxed text-charbon/80">
              <li>• Aucun diagnostic médical, aucune prescription, aucun traitement.</li>
              <li>• Aucun score calculé dans le navigateur : le frontend affiche les résultats du backend.</li>
              <li>• Aucune donnée inconnue présentée comme une preuve d'innocuité.</li>
              <li>• Aucun stock décrémenté côté client.</li>
            </ul>
            <p className="mt-3 text-[13px] font-medium text-[#7A6528]">{DISCLAIMER}</p>
          </section>
        </div>
        <aside className="space-y-4">
          <div className="card">
            <h2 className="text-[17px]">Éthique des données</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-charbon/70">
              Les données de profil et de sensibilité sont privées, accessibles au propriétaire. Les photographies sont facultatives et
              subordonnées à un consentement explicite ; leur téléversement reste désactivé tant que le backend n'a pas fourni de
              contrat de stockage.
            </p>
          </div>
          <div className="card">
            <h2 className="text-[17px]">Transparence sur les preuves</h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-charbon/70">
              Les niveaux de preuve (<em>high</em>, <em>moderate</em>, <em>limited</em>, <em>unknown</em>) sont des étiquettes de
              données documentées, pas une validation scientifique automatique.
            </p>
          </div>
          <ButtonLink to="/shop" className="w-full">
            Découvrir la boutique
          </ButtonLink>
        </aside>
      </div>
    </div>
  );
}
