/**
 * Correspondance produit → visuel local, reprise des ressources du frontend
 * d'origine (aucune URL externe). Le contrat API V3 ne transporte pas d'image
 * produit : ce mapping est purement décoratif et documenté comme tel.
 */
const PRODUCT_IMAGES: Record<string, string> = {
  'Beurre de Karité Pur': '/assets/images/products/beurre-karite-pur.png',
  'Huile de Baobab': '/assets/images/products/huile-baobab.png',
  'Crème Hydratante Africaine': '/assets/images/products/creme-hydratante-africaine.png',
  'Shampoing Nourrissant': '/assets/images/products/shampoing-nourrissant.png',
  'Brume Capillaire Naturelle': '/assets/images/products/brume-capillaire-naturelle.png',
  'Masque Capillaire Karité & Hibiscus': '/assets/images/products/masque-capillaire-karite.png',
  'Sérum Éclat Moringa': '/assets/images/products/serum-eclat-moringa.png',
  'Savon Noir Africain Exfoliant': '/assets/images/products/savon-noir-africain.png',
  'Beurre de Mangue Vierge': '/assets/images/products/beurre-mangue.png',
  'Huile de Coco Vierge': '/assets/images/products/huile-coco-vierge.png',
  "Gel d'Aloe Vera Pur": '/assets/images/products/gel-aloe-vera.png',
  'Huile de Moringa Bio': '/assets/images/products/huile-moringa.png',
  'Peigne Afro en Bois': '/assets/images/products/peigne-afro-bois.png',
  'Kit Découverte Karité & Baobab': '/assets/images/products/kit-decouverte-karite-baobab.png',
};

const CATEGORY_FALLBACK: Record<string, string> = {
  hair_care: '/assets/images/categories/cat-soins-capillaires.png',
  skin_care: '/assets/images/categories/cat-soins-cutanes.png',
  natural_cosmetics: '/assets/images/categories/cat-cosmetiques-naturels.png',
  oils_butters: '/assets/images/categories/cat-huiles-beurres.png',
  accessories: '/assets/images/categories/cat-accessoires-beaute.png',
};

export function productImage(name: string, category: string): string {
  return PRODUCT_IMAGES[name] ?? CATEGORY_FALLBACK[category] ?? '/assets/logos/logo-embleme-or.png';
}

export const HERO_IMAGE = '/assets/images/hero/hero-femme-headwrap.png';
export const BANNER_IMAGE = '/assets/images/banners/banniere-ingredients.png';
export const LOGO = '/assets/logos/logo-embleme-or.png';
export const TWIN_IMAGES = {
  customer: '/assets/images/twins/jumeau-client.png',
  product: '/assets/images/twins/jumeau-produit.png',
  commercial: '/assets/images/twins/jumeau-commercial.png',
};
export const CUSTOMER_AVATARS = [
  '/assets/images/customers/cliente-1.png',
  '/assets/images/customers/cliente-2.png',
  '/assets/images/customers/cliente-3.png',
];

export function formatMoney(money: { amount: string; currency: string } | null | undefined): string {
  if (!money) return '—';
  const value = Number(money.amount);
  const formatted = Number.isFinite(value)
    ? new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
    : money.amount;
  return `${formatted} ${money.currency}`;
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return 'Non renseigné';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export function formatDateShort(iso: string | null | undefined): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium' }).format(date);
}
