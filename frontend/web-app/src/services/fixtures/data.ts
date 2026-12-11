/**
 * Jeux de données de DÉMONSTRATION (mode fixtures), séparés des services API.
 * Contenu migré du frontend statique d'origine (js/data.js), converti au contrat V3.
 * Ces données ne sont jamais présentées comme des données réelles : l'interface
 * affiche un bandeau « mode démonstration » tant que VITE_API_MODE=fixtures.
 */
import type { InventoryItem, Product, Supplier } from '../../types/api';

const C = 'EUR';
const money = (amount: string) => ({ amount, currency: C });

export const DEMO_USER_ID = '00000000-0000-4000-8000-000000000001';
export const DEMO_TWIN_ID = '00000000-0000-4000-8000-000000000010';
export const DEMO_STAFF_ID = '00000000-0000-4000-8000-000000000002';
export const DEMO_ADMIN_ID = '00000000-0000-4000-8000-000000000003';

export const FIXTURE_PRODUCTS: Product[] = [
  {
    id: '00000000-0000-4000-8000-000000000101',
    name: 'Beurre de Karité Pur',
    brand: 'Maison Karité Kadiogo',
    category: 'oils_butters',
    description:
      "Beurre de karité 100 % pur, non raffiné, récolté à la main par des coopératives de femmes au Burkina Faso. Nourrit intensément les cheveux secs et la peau.",
    ingredients: [
      { name: 'Butyrospermum parkii (karité)', is_known: true },
      { name: 'Vitamine E', is_known: true },
    ],
    intended_use: ['nourishing', 'moisturizing'],
    evidence: [
      {
        description:
          "Le karité est largement documenté pour ses propriétés émollientes ; peu d'essais cliniques contrôlés existent.",
        source: 'Littérature cosmétique traditionnelle',
        quality: 'moderate',
      },
    ],
    warnings: ['Usage externe uniquement', 'Test dans le pli du coude 24 h avant la première utilisation'],
    price: money('24.90'),
    availability: { in_stock: true, quantity: 42 },
    updated_at: '2026-12-01T09:00:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000102',
    name: 'Huile de Baobab',
    brand: 'Baobab Sénégal',
    category: 'oils_butters',
    description:
      "Huile précieuse pressée à froid des graines de baobab, aux oméga 3, 6 et 9. Régénère les cheveux et illumine la peau.",
    ingredients: [{ name: 'Adansonia digitata (baobab)', is_known: true }],
    intended_use: ['nourishing', 'brightening'],
    evidence: [
      {
        description: 'Composition en acides gras bien documentée ; bénéfices cosmétiques issus surtout des usages traditionnels.',
        source: 'Études de composition',
        quality: 'limited',
      },
    ],
    warnings: ['Déconseillé en cas d’allergie aux fruits du baobab', 'Usage externe uniquement'],
    price: money('19.90'),
    availability: { in_stock: true, quantity: 35 },
    updated_at: '2026-11-28T10:20:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000103',
    name: 'Crème Hydratante Africaine',
    brand: 'Green Côte Cosmétiques',
    category: 'skin_care',
    description:
      "Crème riche à l'aloé véra et au karité, conçue pour les peaux noires et métissées. Hydratation 24 h.",
    ingredients: [
      { name: 'Aloe barbadensis (aloé véra)', is_known: true },
      { name: 'Butyrospermum parkii (karité)', is_known: true },
      { name: 'Glycérine végétale', is_known: true },
      { name: 'Huile de coco vierge', is_known: true },
    ],
    intended_use: ['moisturizing'],
    evidence: [
      {
        description: "Hydratation cutanée de l'aloé véra et de la glycérine étayée par des études cliniques.",
        source: 'Essais cliniques (aloé véra)',
        quality: 'high',
      },
    ],
    warnings: ['Contient de l’huile de coco : allergène rare mais possible', 'Usage externe uniquement'],
    price: money('29.90'),
    availability: { in_stock: true, quantity: 28 },
    updated_at: '2026-12-05T08:15:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000104',
    name: 'Shampoing Nourrissant',
    brand: 'Maison AfroBeauty',
    category: 'hair_care',
    description: "Shampoing doux sans sulfate à l'aloé véra, pour cheveux bouclés, frisés et crépus.",
    ingredients: [
      { name: 'Aloe barbadensis (aloé véra)', is_known: true },
      { name: 'Tensioactifs doux de coco', is_known: true },
      { name: 'Protéines de riz', is_known: true },
      { name: 'Panthénol (provitamine B5)', is_known: true },
    ],
    intended_use: ['cleansing', 'strengthening'],
    evidence: [
      {
        description: "Tolérance et douceur validées par des tests d'usage ; peu d'études publiées sur la formule complète.",
        source: "Tests d'usage consommateur",
        quality: 'limited',
      },
    ],
    warnings: ['Éviter le contact avec les yeux'],
    price: money('16.90'),
    availability: { in_stock: true, quantity: 51 },
    updated_at: '2026-11-20T14:40:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000105',
    name: 'Brume Capillaire Naturelle',
    brand: 'Maison AfroBeauty',
    category: 'hair_care',
    description: "Brume hydratante à l'hibiscus et à la glycérine, pour réveiller les boucles entre deux lavages.",
    ingredients: [
      { name: "Hydrolat d'Hibiscus sabdariffa", is_known: true },
      { name: 'Glycérine végétale', is_known: true },
      { name: 'Huile de baobab', is_known: true },
      { name: 'Panthénol', is_known: true },
    ],
    intended_use: ['moisturizing', 'detangling'],
    evidence: [
      {
        description: "L'hibiscus est traditionnellement utilisé en Afrique pour les cheveux ; données cliniques limitées.",
        source: 'Usages traditionnels',
        quality: 'limited',
      },
    ],
    warnings: ['Ne pas appliquer sur cuir chevelu irrité'],
    price: money('14.90'),
    availability: { in_stock: true, quantity: 8 },
    updated_at: '2026-12-08T16:05:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000106',
    name: 'Masque Capillaire Karité & Hibiscus',
    brand: 'Maison Karité Kadiogo',
    category: 'hair_care',
    description: "Masque nourrissant profond au karité et aux pétales d'hibiscus, pour cheveux très secs ou cassants.",
    ingredients: [
      { name: 'Beurre de karité', is_known: true },
      { name: "Extrait d'hibiscus", is_known: true },
      { name: 'Huile de baobab', is_known: true },
      { name: 'Protéines de blé hydrolysées', is_known: true },
    ],
    intended_use: ['nourishing', 'strengthening'],
    evidence: [
      {
        description: "Chaque ingrédient dispose de données traditionnelles solides ; le masque complet n'a pas fait l'objet d'essais publiés.",
        source: 'Traditionnel + études de composition',
        quality: 'moderate',
      },
    ],
    warnings: ['Contient des protéines de blé (gluten) : éviter en cas d’allergie de contact'],
    price: money('22.90'),
    availability: { in_stock: true, quantity: 23 },
    updated_at: '2026-10-30T11:00:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000107',
    name: 'Sérum Éclat Moringa',
    brand: 'Moringa Bénin',
    category: 'skin_care',
    description: "Sérum visage concentré en huile de moringa et vitamine C naturelle, pour un teint lumineux.",
    ingredients: [
      { name: 'Moringa oleifera (moringa)', is_known: true },
      { name: 'Extrait de baobab', is_known: true },
      { name: 'Vitamine E', is_known: true },
      { name: 'Squalane végétal', is_known: true },
    ],
    intended_use: ['brightening', 'nourishing'],
    evidence: [
      {
        description: "Études précliniques sur l'effet antioxydant ; bénéfices cosmétiques chez l'humain peu étudiés.",
        source: 'Études préliminaires du moringa',
        quality: 'limited',
      },
    ],
    warnings: ['Grossesse : demander un avis professionnel', 'Usage externe uniquement'],
    price: money('27.50'),
    availability: { in_stock: true, quantity: 17 },
    updated_at: '2026-12-09T07:30:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000108',
    name: 'Savon Noir Africain Exfoliant',
    brand: 'Black Soap Ghana',
    category: 'natural_cosmetics',
    description:
      "Savon noir traditionnel à base de peaux de plantain brûlées et d'huile de palmier, exfoliant et purifiant.",
    ingredients: [
      { name: 'Cendres de peaux de plantain', is_known: true },
      { name: 'Huile de palmier non raffinée', is_known: true },
      { name: 'Huile de coco', is_known: true },
      { name: 'Beurre de karité', is_known: true },
    ],
    intended_use: ['cleansing'],
    evidence: [
      {
        description: "Usage ancestral bien documenté ; sa teneur élevée en glycérine naturelle explique sa douceur relative.",
        source: 'Usage traditionnel documenté',
        quality: 'moderate',
      },
    ],
    warnings: ['Peut être desséchant pour peaux sensibles : espacer les utilisations', 'Usage externe uniquement'],
    price: money('9.90'),
    availability: { in_stock: true, quantity: 64 },
    updated_at: '2026-11-12T09:45:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000109',
    name: 'Beurre de Mangue Vierge',
    brand: 'Green Côte Cosmétiques',
    category: 'oils_butters',
    description: "Beurre de mangue fondant, émollient intense pour peaux très sèches et cheveux crépus.",
    ingredients: [{ name: 'Mangifera indica (beurre de mangue)', is_known: true }],
    intended_use: ['nourishing', 'moisturizing'],
    evidence: [
      {
        description: 'Richesse en acides gras et insaponifiables documentée ; bénéfices cliniques à confirmer.',
        source: 'Études de composition',
        quality: 'limited',
      },
    ],
    warnings: ['Ne convient pas aux personnes allergiques à la mangue', 'Usage externe uniquement'],
    price: money('18.50'),
    availability: { in_stock: true, quantity: 30 },
    updated_at: '2026-09-18T12:00:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000110',
    name: 'Huile de Coco Vierge',
    brand: 'Baobab Sénégal',
    category: 'oils_butters',
    description: "Huile de coco vierge, pressée à froid, multi-usage : cheveux, corps, démaquillage.",
    ingredients: [{ name: 'Cocos nucifera (coco)', is_known: true }],
    intended_use: ['nourishing', 'cleansing'],
    evidence: [
      {
        description: "Des essais publiés montrent que l'huile de coco réduit la perte de protéines capillaires.",
        source: 'Essais cliniques (capillaire)',
        quality: 'high',
      },
    ],
    warnings: ['Comédogène sur le visage : éviter si peau à tendance acnéique', 'Usage externe uniquement'],
    price: money('12.90'),
    availability: { in_stock: false, quantity: 0 },
    updated_at: '2026-08-22T10:10:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000111',
    name: "Gel d'Aloe Vera Pur",
    brand: 'Maison AfroBeauty',
    category: 'skin_care',
    description: "Gel d'aloé véra 99 %, apaisant immédiat pour le visage, le corps et le cuir chevelu.",
    ingredients: [
      { name: 'Aloe barbadensis 99 %', is_known: true },
      { name: 'Sorbate de potassium', is_known: true },
    ],
    intended_use: ['moisturizing', 'cleansing'],
    evidence: [
      {
        description: "L'aloé véra figure parmi les ingrédients végétaux les mieux étudiés pour l'hydratation et l'apaisement cutané.",
        source: 'Essais cliniques (aloé véra)',
        quality: 'high',
      },
    ],
    warnings: ['Ne remplace pas un traitement en cas de brûlure importante'],
    price: money('11.50'),
    availability: { in_stock: true, quantity: 47 },
    updated_at: '2026-12-03T15:25:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000112',
    name: 'Huile de Moringa Bio',
    brand: 'Moringa Bénin',
    category: 'oils_butters',
    description: "Huile de moringa biologique, antioxydante, pour la peau mature et les cheveux fragilisés.",
    ingredients: [{ name: 'Moringa oleifera bio', is_known: true }],
    intended_use: ['nourishing', 'brightening'],
    evidence: [
      {
        description: 'Propriétés antioxydantes documentées in vitro ; données cosmétiques cliniques limitées.',
        source: 'Études préliminaires',
        quality: 'limited',
      },
    ],
    warnings: ['Usage externe uniquement', 'Stock limité : dernier lot de la récolte'],
    price: money('21.00'),
    availability: { in_stock: true, quantity: 5 },
    updated_at: '2026-11-05T13:35:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000113',
    name: 'Peigne Afro en Bois',
    brand: 'Artisanat local',
    category: 'accessories',
    description: "Peigne à dents larges en bois de poirier, démêle sans casser ni générer d'électricité statique.",
    ingredients: [{ name: 'Bois de poirier huilé', is_known: true }],
    intended_use: ['detangling'],
    evidence: [
      {
        description: 'Bénéfice lié à la structure matérielle (absence de statique, dents larges) ; peu d’études formelles.',
        source: 'Raisonnement mécanique',
        quality: 'limited',
      },
    ],
    warnings: ['Ne pas laisser tremper dans l’eau'],
    price: money('8.90'),
    availability: { in_stock: true, quantity: 88 },
    updated_at: '2026-07-14T10:00:00Z',
  },
  {
    id: '00000000-0000-4000-8000-000000000114',
    name: 'Kit Découverte Karité & Baobab',
    brand: 'Maison Karité Kadiogo',
    category: 'natural_cosmetics',
    description: "Coffret cadeau : beurre de karité pur 100 g, huile de baobab 30 ml et savon noir 100 g.",
    ingredients: [
      { name: 'Beurre de karité pur', is_known: true },
      { name: 'Huile de baobab', is_known: true },
      { name: 'Savon noir traditionnel', is_known: true },
    ],
    intended_use: ['nourishing', 'cleansing'],
    evidence: [
      {
        description: 'Reprend les preuves des produits individuels du coffret.',
        source: 'Fiches produits individuelles',
        quality: 'moderate',
      },
    ],
    warnings: ['Chaque produit du coffret conserve ses propres avertissements'],
    price: money('34.90'),
    availability: { in_stock: true, quantity: 12 },
    updated_at: '2026-12-10T09:20:00Z',
  },
];

export const FIXTURE_INVENTORY: InventoryItem[] = FIXTURE_PRODUCTS.map((p) => ({
  product_id: p.id,
  quantity: p.availability.quantity ?? 0,
  updated_at: p.updated_at,
}));

export const FIXTURE_SUPPLIERS: Supplier[] = [
  {
    id: '00000000-0000-4000-8000-000000000301',
    name: 'Coopérative Karité Kadiogo',
    contact_name: 'Awa Ouédraogo',
    email: 'contact@karite-kadiogo.example',
    phone: '+226 00 00 00 00',
  },
  {
    id: '00000000-0000-4000-8000-000000000302',
    name: 'Baobab Sénégal SA',
    contact_name: null,
    email: 'ventes@baobab-senegal.example',
    phone: null,
  },
  {
    id: '00000000-0000-4000-8000-000000000303',
    name: 'Green Côte Cosmétiques',
    contact_name: 'Lina Kouassi',
    email: null,
    phone: '+225 00 00 00 00',
  },
  {
    id: '00000000-0000-4000-8000-000000000304',
    name: 'Black Soap Ghana Ltd',
    contact_name: null,
    email: null,
    phone: null,
  },
];

/** Catégories illustrées reprises du frontend d'origine (visuels locaux, hors contrat API). */
export const FIXTURE_CATEGORY_MEDIA: { id: string; label: string; image: string }[] = [
  { id: 'hair_care', label: 'Soins capillaires', image: '/assets/images/categories/cat-soins-capillaires.png' },
  { id: 'skin_care', label: 'Soins cutanés', image: '/assets/images/categories/cat-soins-cutanes.png' },
  { id: 'natural_cosmetics', label: 'Cosmétiques naturels', image: '/assets/images/categories/cat-cosmetiques-naturels.png' },
  { id: 'oils_butters', label: 'Huiles & beurres', image: '/assets/images/categories/cat-huiles-beurres.png' },
  { id: 'accessories', label: 'Accessoires beauté', image: '/assets/images/categories/cat-accessoires-beaute.png' },
];

export const FIXTURE_INGREDIENTS = [
  { nom: 'Karité', image: '/assets/images/ingredients/ing-karite.png', texte: 'Nourrissant et protecteur, riche en vitamines A, D, E et F.' },
  { nom: 'Baobab', image: '/assets/images/ingredients/ing-baobab.png', texte: 'Antioxydant, riche en oméga 3, 6 et 9.' },
  { nom: 'Aloé véra', image: '/assets/images/ingredients/ing-aloe.png', texte: 'Hydratant et apaisant, le mieux documenté cliniquement.' },
  { nom: 'Hibiscus', image: '/assets/images/ingredients/ing-hibiscus.png', texte: 'Traditionnellement utilisé pour fortifier les cheveux.' },
  { nom: 'Moringa', image: '/assets/images/ingredients/ing-moringa.png', texte: 'Riche en antioxydants, protège du stress oxydatif.' },
  { nom: 'Savon noir', image: '/assets/images/ingredients/ing-savon-noir.png', texte: 'Purifiant ancestral, exfolie en douceur.' },
];
