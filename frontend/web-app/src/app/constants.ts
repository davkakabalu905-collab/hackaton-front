/** Libellés d'affichage. Les valeurs d'API restent celles du contrat V3 (snake_case). */

export const CATEGORY_LABELS: Record<string, string> = {
  hair_care: 'Soins capillaires',
  skin_care: 'Soins cutanés',
  natural_cosmetics: 'Cosmétiques naturels',
  oils_butters: 'Huiles & beurres',
  accessories: 'Accessoires beauté',
};

export const CATEGORY_OPTIONS = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({ value, label }));

export const HAIR_TYPES = ['straight', 'wavy', 'curly', 'coily'];
export const TEXTURES = ['fine', 'medium', 'thick'];
export const POROSITIES = ['low', 'medium', 'high'];
export const SCALP_CONDITIONS = ['normal', 'dry', 'oily', 'sensitive'];
export const HAIR_CONCERNS = ['dryness', 'breakage', 'frizz', 'dandruff', 'volume_loss', 'slow_growth'];
export const SKIN_TYPES = ['dry', 'combination', 'oily', 'normal', 'sensitive'];
export const SKIN_CONCERNS = ['dryness', 'dullness', 'uneven_tone', 'acne', 'aging'];
export const SENSITIVITIES = ['fragrance', 'coconut', 'wheat_protein', 'essential_oils'];
export const FRAGRANCE_PREFERENCES = ['fragrance_free', 'light', 'rich'];
export const INTENDED_USES = ['moisturizing', 'nourishing', 'cleansing', 'strengthening', 'brightening', 'detangling'];
export const EVIDENCE_QUALITIES = ['high', 'moderate', 'limited', 'unknown'] as const;
export const FEEDBACK_TYPES = ['preference', 'experience', 'other'];

/** Traduction lisible des valeurs techniques du contrat (jamais utilisée pour du calcul). */
export const VALUE_LABELS: Record<string, string> = {
  straight: 'Raides / lisses',
  wavy: 'Ondulés',
  curly: 'Bouclés',
  coily: 'Crépus',
  fine: 'Fins',
  medium: 'Moyens',
  thick: 'Épais',
  low: 'Faible',
  high: 'Élevée',
  normal: 'Normal',
  dry: 'Sec',
  oily: 'Gras',
  combination: 'Mixte',
  sensitive: 'Sensible',
  dryness: 'Sécheresse',
  breakage: 'Casse',
  frizz: 'Frisottis',
  dandruff: 'Pellicules',
  volume_loss: 'Perte de volume',
  slow_growth: 'Pousse lente',
  dullness: 'Teint terne',
  uneven_tone: 'Teint irrégulier',
  acne: 'Imperfections',
  aging: 'Signes du temps',
  fragrance: 'Parfums',
  coconut: 'Huile de coco',
  wheat_protein: 'Protéines de blé',
  essential_oils: "Huiles essentielles",
  fragrance_free: 'Sans parfum ajouté',
  light: 'Parfum léger',
  rich: 'Parfum marqué',
  moisturizing: 'Hydratation',
  nourishing: 'Nutrition',
  cleansing: 'Nettoyage',
  strengthening: 'Fortifiant',
  brightening: 'Éclat',
  detangling: 'Démêlage',
  high_quality: 'Preuve élevée',
  moderate: 'Preuve modérée',
  limited: 'Preuve limitée',
  unknown: 'Inconnue',
  preference: 'Préférence',
  experience: 'Expérience',
  other: 'Autre',
  hair_care: 'Soins capillaires',
  skin_care: 'Soins cutanés',
  natural_cosmetics: 'Cosmétiques naturels',
  oils_butters: 'Huiles & beurres',
  accessories: 'Accessoires beauté',
};

export function humanize(value: string | null | undefined): string {
  if (!value) return 'Non renseigné';
  return VALUE_LABELS[value] ?? value.replace(/_/g, ' ');
}

export const DISCLAIMER =
  "La plateforme aide à choisir des produits cosmétiques. Elle ne pose aucun diagnostic et ne propose aucun traitement médical.";
