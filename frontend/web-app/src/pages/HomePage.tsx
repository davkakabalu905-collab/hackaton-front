import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { WaveDivider } from '../components/WaveDivider';
import { ButtonLink } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { LoadingState } from '../components/States';
import { useAsync } from '../hooks/useAsync';
import { productsService } from '../services/products';
import { useCart } from '../features/orders/CartContext';
import { useToast } from '../components/Toast';
import { BANNER_IMAGE, CUSTOMER_AVATARS, HERO_IMAGE, TWIN_IMAGES } from '../app/media';
import { FIXTURE_CATEGORY_MEDIA, FIXTURE_INGREDIENTS } from '../services/fixtures/data';

const TWINS = [
  { key: 'customer', image: TWIN_IMAGES.customer, title: 'Jumeau Client', text: 'Votre profil capillaire, cutané et vos préférences déclarées.' },
  { key: 'product', image: TWIN_IMAGES.product, title: 'Jumeau Produit', text: 'Formulation, preuves disponibles et avertissements de chaque produit.' },
  { key: 'commercial', image: TWIN_IMAGES.commercial, title: 'Jumeau Commercial', text: 'Stocks, commandes et fournisseurs du salon, tenus à jour côté serveur.' },
];

export function HomePage() {
  const featured = useAsync((signal) => productsService.list({ limit: 4 }), []);
  const { add } = useCart();
  const { push } = useToast();

  useEffect(() => {
    document.title = "AfroBeautyTwin-AI — La beauté africaine, personnalisée par l'intelligence";
  }, []);

  return (
    <div>
      {/* SECTION 1 — hero : image à gauche, texte à droite, séparée par une vague SVG */}
      <section className="container-page">
        <div className="grid items-center gap-6 pt-2 lg:grid-cols-2 lg:gap-10">
          <div className="order-1">
            <div className="group relative">
              <div className="absolute -inset-2 -z-10 rounded-[28px] bg-gradient-to-br from-or/25 via-transparent to-vert2/20 blur-[2px]" aria-hidden="true" />
              <img
                src={HERO_IMAGE}
                alt="Femme africaine élégante portant un foulard vert et or"
                className="aspect-[4/5] w-full rounded-[24px] object-cover shadow-lift transition duration-500 group-hover:-translate-y-1 sm:aspect-[4/4.4]"
              />
              <p className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-xl bg-vert/85 px-3 py-2 font-display text-[13.5px] italic text-ivoire shadow-soft">
                Naturellement belle, intelligemment guidée.
              </p>
            </div>
          </div>

          <div className="order-2 max-w-xl">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-or">AfroBeautyTwin-AI</p>
            <h1 className="mt-2 text-[30px] leading-[1.12] sm:text-[40px] lg:text-[44px]">
              La beauté africaine, personnalisée par l'intelligence.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-charbon/75">
              Trois jumeaux numériques relient votre profil déclaré, la formulation réelle des produits et l'état du salon. Les
              recommandations sont calculées par le backend, puis expliquées : score, raisons, avertissements et informations
              inconnues restent visibles.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink to="/customer/profile">Compléter mon profil</ButtonLink>
              <ButtonLink to="/shop" variant="secondary">
                Explorer la boutique
              </ButtonLink>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {CUSTOMER_AVATARS.map((src) => (
                  <img key={src} src={src} alt="" className="h-9 w-9 rounded-full border-2 border-ivoire object-cover" />
                ))}
              </div>
              <p className="text-[12.5px] leading-tight text-charbon/60">
                Accompagnement du salon
                <br />
                <span className="font-semibold text-vert">conseils personnalisés, sans diagnostic médical</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* SECTION 2 — les trois jumeaux */}
      <section className="bg-white pb-10 pt-2">
        <div className="container-page">
          <div className="mb-5 max-w-2xl">
            <h2 className="text-[24px] sm:text-[30px]">Trois jumeaux, une même vérité de données</h2>
            <p className="mt-1.5 text-[14.5px] text-charbon/70">
              Chaque jumeau est une vue cohérente d'un état métier tenu par le backend. L'interface se contente de l'afficher.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {TWINS.map((twin) => (
              <article key={twin.key} className="flex gap-3 rounded-2xl border border-sable/80 bg-ivoire/60 p-3.5">
                <img src={twin.image} alt="" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0">
                  <h3 className="text-[15px]">{twin.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-charbon/70">{twin.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="container-page py-8">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="text-[22px] sm:text-[26px]">Nos catégories</h2>
          <Link to="/shop" className="text-[13px] font-semibold text-vert2 hover:text-vert">
            Tout voir →
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {FIXTURE_CATEGORY_MEDIA.map((category) => (
            <li key={category.id}>
              <Link
                to={`/shop?category=${category.id}`}
                className="group block overflow-hidden rounded-2xl border border-sable/80 bg-white shadow-soft"
              >
                <img
                  src={category.image}
                  alt={category.label}
                  loading="lazy"
                  className="h-28 w-full object-cover transition duration-500 group-hover:scale-[1.04] sm:h-32"
                />
                <span className="block px-3 py-2 text-[13px] font-semibold text-vert">{category.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Produits phares */}
      <section className="container-page pb-8">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="text-[22px] sm:text-[26px]">Produits phares</h2>
          <Link to="/shop" className="text-[13px] font-semibold text-vert2 hover:text-vert">
            Catalogue complet →
          </Link>
        </div>
        {featured.status === 'loading' && <LoadingState label="Chargement des produits…" rows={2} />}
        {featured.status === 'error' && <p className="text-sm text-[#7A2E27]">{featured.error}</p>}
        {featured.status === 'success' && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {featured.data.items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={(p) => {
                  add({ productId: p.id, name: p.name, unitPriceLabel: p.price.amount }, 1);
                  push(`${p.name} ajouté au panier.`, 'success');
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Bandeau ingrédients */}
      <section className="container-page pb-10">
        <div className="overflow-hidden rounded-3xl border border-sable bg-white shadow-soft">
          <div className="relative">
            <img src={BANNER_IMAGE} alt="Ingrédients africains : karité, baobab, hibiscus, aloé véra" className="h-40 w-full object-cover sm:h-56" />
            <div className="absolute inset-0 bg-gradient-to-r from-vert/90 via-vert/70 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-lg px-5 py-4 sm:px-8">
                <h2 className="text-[20px] leading-tight text-ivoire sm:text-[26px]">La richesse des ingrédients africains</h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ivoire/80 sm:text-[13.5px]">
                  Karité, baobab, hibiscus, moringa, aloé véra : chaque ingrédient est accompagné du niveau de preuve réellement
                  disponible, jamais d'une promesse médicale.
                </p>
              </div>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-6">
            {FIXTURE_INGREDIENTS.map((ingredient) => (
              <li key={ingredient.nom} className="rounded-xl bg-ivoire/70 p-2.5">
                <img src={ingredient.image} alt="" className="mb-1.5 h-12 w-12 rounded-lg object-cover" />
                <p className="text-[12.5px] font-semibold text-vert">{ingredient.nom}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-charbon/65">{ingredient.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
