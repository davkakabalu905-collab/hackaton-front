/* ============================================================
   AfroBeautyTwin-AI — Données de démonstration (simulent un futur backend / API)
   Toutes les données sont simulées ; l'architecture est prête
   pour un branchement sur une vraie API de jumeaux numériques.
   ============================================================ */

const DATA = {
  categories: [
    { id: 'capillaires', nom: 'Soins Capillaires', image: 'assets/images/categories/cat-soins-capillaires.png' },
    { id: 'cutanes', nom: 'Soins Cutanés', image: 'assets/images/categories/cat-soins-cutanes.png' },
    { id: 'cosmetiques', nom: 'Cosmétiques Naturels', image: 'assets/images/categories/cat-cosmetiques-naturels.png' },
    { id: 'huiles', nom: 'Huiles & Beurres', image: 'assets/images/categories/cat-huiles-beurres.png' },
    { id: 'accessoires', nom: 'Accessoires Beauté', image: 'assets/images/categories/cat-accessoires-beaute.png' }
  ],

  products: [
    {
      id: 'p1', nom: 'Beurre de Karité Pur', categorie: 'huiles', prix: 24.90,
      image: 'assets/images/products/beurre-karite-pur.png',
      note: 4.8, nbAvis: 1200, badge: 'Nouveau', stock: 42, stockMin: 10,
      description: "Beurre de karité 100 % pur, non raffiné, récolté à la main par des coopératives de femmes au Burkina Faso. Nourrit intensément les cheveux secs et la peau.",
      descriptionLongue: "Notre beurre de karité est obtenu par pressage à froid, sans additif ni conservateur. Riche en acides gras essentiels et en vitamines A, D, E et F, il restaure l'élasticité des cheveux, scelle l'hydratation et apaise les peaux sèches. Idéal en soin sans rinçage, en masque avant-shampoing ou en hydratant corps.",
      ingredients: ['Butyrospermum parkii (karité) 100 %'],
      usage: "Prélever une petite quantité, faire fondre entre les paumes puis appliquer sur cheveux humides ou peau propre. 2 à 3 fois par semaine.",
      preuves: { niveau: ' Traditionnel + études observationnelles', score: 70, detail: "Le karité est largement documenté pour ses propriétés émollientes ; peu d'essais cliniques contrôlés existent." },
      avertissements: ['Usage externe uniquement', 'Effectuer un test dans le pli du coude 24 h avant la première utilisation'],
      origine: 'Burkina Faso', contenance: '200 g'
    },
    {
      id: 'p2', nom: 'Huile de Baobab', categorie: 'huiles', prix: 19.90,
      image: 'assets/images/products/huile-baobab.png',
      note: 4.8, nbAvis: 856, badge: 'Nouveau', stock: 35, stockMin: 10,
      description: "Huile précieuse pressée à froid des graines de baobab, aux oméga 3, 6 et 9. Régénère les cheveux et illumine la peau.",
      descriptionLongue: "L'huile de baobab est réputée pour sa teneur élevée en vitamines A, D, E et F et en acides gras insaturés. Elle pénètre rapidement sans laisser de film gras, renforce les cheveux fragilisés et améliore l'élasticité de la peau.",
      ingredients: ['Adansonia digitata (baobab) 100 %, pression à froid'],
      usage: "Quelques gouttes sur les pointes sèches ou en sérum visage le soir. Peut s'ajouter à un masque capillaire.",
      preuves: { niveau: 'Études de composition + usages traditionnels', score: 60, detail: "La composition en acides gras est bien documentée ; les bénéfices cosmétiques reposent surtout sur des données traditionnelles." },
      avertissements: ['Déconseillé aux personnes allergiques aux fruits du baobab', 'Usage externe uniquement'],
      origine: 'Sénégal', contenance: '50 ml'
    },
    {
      id: 'p3', nom: 'Crème Hydratante Africaine', categorie: 'cutanes', prix: 29.90,
      image: 'assets/images/products/creme-hydratante-africaine.png',
      note: 4.8, nbAvis: 743, badge: 'Nouveau', stock: 28, stockMin: 10,
      description: "Crème riche à l'aloé véra et au karité, conçue pour les peaux noires et métissées. Hydratation 24 h.",
      descriptionLongue: "Une formule onctueuse qui associe l'aloé véra hydratant, le karité nourrissant et la glycérine végétale humectante. Sa texture fondante pénètre sans effet gras et laisse la peau souple et lumineuse toute la journée.",
      ingredients: ['Aloe barbadensis (aloé véra)', 'Butyrospermum parkii (karité)', 'Glycérine végétale', 'Huile de coco vierge', 'Vitamine E'],
      usage: "Appliquer matin et/ou soir sur une peau nettoyée, en mouvements circulaires.",
      preuves: { niveau: 'Aloé véra : essais cliniques ; formule : tests d\'hydratation instrumentale', score: 80, detail: "L'hydratation cutanée de l'aloé véra et de la glycérine est étayée par des études cliniques." },
      avertissements: ['Contient du coco : allergène rare mais possible', 'Usage externe uniquement'],
      origine: 'Côte d\'Ivoire', contenance: '150 ml'
    },
    {
      id: 'p4', nom: 'Shampoing Nourrissant', categorie: 'capillaires', prix: 16.90,
      image: 'assets/images/products/shampoing-nourrissant.png',
      note: 4.8, nbAvis: 620, badge: 'Nouveau', stock: 51, stockMin: 12,
      description: "Shampoing doux sans sulfate à l'aloé véra, pour cheveux bouclés, frisés et crépus.",
      descriptionLongue: "Une base lavante douce sans sulfate ni silicone, enrichie en aloé véra et en protéines de riz pour nettoyer sans décaper et redonner de la force aux longueurs. Respecte le cuir chevelu sensible.",
      ingredients: ['Aloe barbadensis (aloé véra)', 'Tensioactifs doux de coco', 'Protéines de riz', 'Panthénol (provitamine B5)'],
      usage: "Masser sur cheveux mouillés, laisser agir 2 minutes puis rincer. Suivre d'un après-shampoing.",
      preuves: { niveau: 'Tests d\'usage consommateur', score: 55, detail: "La tolérance et la douceur sont validées par des tests d'usage ; peu d'études publiées sur la formule complète." },
      avertissements: ['Éviter le contact avec les yeux'],
      origine: 'Afrique du Sud', contenance: '250 ml'
    },
    {
      id: 'p5', nom: 'Brume Capillaire Naturelle', categorie: 'capillaires', prix: 14.90,
      image: 'assets/images/products/brume-capillaire-naturelle.png',
      note: 4.8, nbAvis: 512, badge: 'Nouveau', stock: 8, stockMin: 12,
      description: "Brume hydratante à l'hibiscus et à la glycérine, pour réveiller les boucles entre deux lavages.",
      descriptionLongue: "Un mélange léger d'hydrolat d'hibiscus, de glycérine végétale et d'huile de baobab qui réhydrate les cheveux secs au fil de la journée, redonne de la définition aux boucles et parfume délicatement.",
      ingredients: ['Hydrolat d\'Hibiscus sabdariffa', 'Glycérine végétale', 'Huile de baobab', 'Panthénol'],
      usage: "Vaporiser à 20 cm sur cheveux secs ou humides, puis froisser les mèches. Utiliser quotidiennement si besoin.",
      preuves: { niveau: 'Usages traditionnels de l\'hibiscus', score: 45, detail: "L'hibiscus est traditionnellement utilisé en Afrique pour les cheveux ; les données cliniques restent limitées." },
      avertissements: ['Ne pas appliquer sur cuir chevelu irrité'],
      origine: 'Ghana', contenance: '150 ml'
    },
    {
      id: 'p6', nom: 'Masque Capillaire Karité & Hibiscus', categorie: 'capillaires', prix: 22.90,
      image: 'assets/images/products/masque-capillaire-karite.png',
      note: 4.7, nbAvis: 389, badge: null, stock: 23, stockMin: 10,
      description: "Masque nourrissant profond au karité et aux pétales d'hibiscus, pour cheveux très secs ou cassants.",
      descriptionLongue: "Un soin intense hebdomadaire qui associe le karité non raffiné, connu pour sa richesse en acides gras, et l'hibiscus, traditionnellement utilisé pour renforcer les cheveux. Laisse les cheveux souples, brillants et faciles à démêler.",
      ingredients: ['Beurre de karité', 'Extrait d\'hibiscus', 'Huile de baobab', 'Protéines de blé hydrolysées'],
      usage: "Appliquer sur cheveux humides, laisser poser 20 à 30 minutes sous une serviette chaude, puis rincer abondamment. 1 fois par semaine.",
      preuves: { niveau: 'Traditionnel + études de composition', score: 60, detail: "Chaque ingrédient bénéficie de données traditionnelles solides ; le masque complet n'a pas fait l'objet d'essais publiés." },
      avertissements: ['Contient des protéines de blé (gluten) : éviter en cas d\'allergie de contact'],
      origine: 'Ghana', contenance: '250 ml'
    },
    {
      id: 'p7', nom: 'Sérum Éclat Moringa', categorie: 'cutanes', prix: 27.50,
      image: 'assets/images/products/serum-eclat-moringa.png',
      note: 4.9, nbAvis: 291, badge: null, stock: 17, stockMin: 8,
      description: "Sérum visage concentré en huile de moringa et vitamine C naturelle, pour un teint lumineux.",
      descriptionLongue: "L'huile de moringa, riche en antioxydants et en acide oléique, s'associe à l'extrait de baobab pour raviver l'éclat du teint et protéger la peau des agressions quotidiennes. Texture légère, absorption rapide.",
      ingredients: ['Moringa oleifera (moringa)', 'Extrait de baobab', 'Vitamine E', 'Squalane végétal'],
      usage: "3 à 4 gouttes sur le visage nettoyé, matin et/ou soir, avant la crème hydratante.",
      preuves: { niveau: 'Études préliminaires du moringa', score: 55, detail: "Des études précliniques suggèrent un effet antioxydant ; les bénéfices cosmétiques chez l'homme sont peu étudiés." },
      avertissements: ['Grossesse : demander un avis professionnel', 'Usage externe uniquement'],
      origine: 'Bénin', contenance: '30 ml'
    },
    {
      id: 'p8', nom: 'Savon Noir Africain Exfoliant', categorie: 'cosmetiques', prix: 9.90,
      image: 'assets/images/products/savon-noir-africain.png',
      note: 4.6, nbAvis: 977, badge: 'Best-seller', stock: 64, stockMin: 15,
      description: "Savon noir traditionnel à base de peaux de plantain brûlées et d'huile de palmier, exfoliant et purifiant.",
      descriptionLongue: "Fabriqué selon la méthode traditionnelle ouest-africaine, ce savon nettoie en profondeur, aide à éliminer les cellules mortes et resserre visiblement le grain de peau. Convient au corps et au visage en évitant le contour des yeux.",
      ingredients: ['Cendres de peaux de plantain', 'Huile de palmier non raffinée', 'Huile de coco', 'Beurre de karité'],
      usage: "Faire mousser sur peau humide 2 à 3 fois par semaine. Ne pas frotter excessivement.",
      preuves: { niveau: 'Traditionnel, largement documenté', score: 65, detail: "Le savon noir africain est un usage ancestral bien documenté ; sa teneur élevée en glycérine naturelle explique sa douceur relative." },
      avertissements: ['Peut être desséchant pour peaux sensibles : espacer les utilisations', 'Usage externe uniquement'],
      origine: 'Ghana', contenance: '150 g'
    },
    {
      id: 'p9', nom: 'Beurre de Mangue Vierge', categorie: 'huiles', prix: 18.50,
      image: 'assets/images/products/beurre-mangue.png',
      note: 4.7, nbAvis: 445, badge: null, stock: 30, stockMin: 10,
      description: "Beurre de mangue fondant, émollient intense pour peaux très sèches et cheveux crépus.",
      descriptionLongue: "Extrait du noyau de mangue, ce beurre végétal fond au contact de la peau et forme un film protecteur qui limite la déshydratation. Particulièrement adapté aux peaux très sèches, aux talons et aux cheveux épais.",
      ingredients: ['Mangifera indica (beurre de mangue) 100 %'],
      usage: "Appliquer sur les zones sèches du corps ou en scellement sur cheveux humides.",
      preuves: { niveau: 'Études de composition', score: 55, detail: "La richesse en acides gras et en insaponifiables est documentée ; les bénéfices cliniques restent à confirmer." },
      avertissements: ['Ne convient pas aux personnes allergiques à la mangue', 'Usage externe uniquement'],
      origine: 'Cameroun', contenance: '150 g'
    },
    {
      id: 'p10', nom: 'Huile de Coco Vierge', categorie: 'huiles', prix: 12.90,
      image: 'assets/images/products/huile-coco-vierge.png',
      note: 4.6, nbAvis: 1104, badge: null, stock: 0, stockMin: 15,
      description: "Huile de coco vierge, pressée à froid, multi-usage : cheveux, corps, démaquillage.",
      descriptionLongue: "Une huile vierge extra, non chauffée, qui conserve son parfum naturel de coco. Nourrit les cheveux en profondeur, démaquille en douceur et laisse la peau satinée.",
      ingredients: ['Cocos nucifera (coco) 100 % vierge'],
      usage: "En bain d'huile avant shampoing (30 min) ou en démaquillant sur un disque de coton.",
      preuves: { niveau: 'Essais cliniques (capillaire)', score: 70, detail: "Des essais publiés montrent que l'huile de coco réduit la perte de protéines capillaires." },
      avertissements: ['Comédogène sur le visage : éviter si peau à tendance acnéique', 'Usage externe uniquement'],
      origine: 'Tanzanie', contenance: '200 ml'
    },
    {
      id: 'p11', nom: "Gel d'Aloe Vera Pur", categorie: 'cutanes', prix: 11.50,
      image: 'assets/images/products/gel-aloe-vera.png',
      note: 4.8, nbAvis: 863, badge: null, stock: 47, stockMin: 12,
      description: "Gel d'aloé véra 99 %, apaisant immédiat pour le visage, le corps et le cuir chevelu.",
      descriptionLongue: "Un gel frais et transparent, extrait de la pulpe d'aloé véra, qui apaise les irritations superficielles, réhydrate et laisse un fini non gras. Multi-usage : visage, corps, cheveux, après-soleil.",
      ingredients: ['Aloe barbadensis 99 %', 'Conservateur naturel (sorbate de potassium)'],
      usage: "Appliquer une fine couche sur la zone concernée, autant de fois que nécessaire.",
      preuves: { niveau: 'Essais cliniques (aloé véra)', score: 85, detail: "L'aloé véra figure parmi les ingrédients végétaux les mieux étudiés pour l'hydratation et l'apaisement cutané." },
      avertissements: ['Ne remplace pas un traitement en cas de brûlure importante'],
      origine: 'Maroc', contenance: '150 ml'
    },
    {
      id: 'p12', nom: 'Huile de Moringa Bio', categorie: 'huiles', prix: 21.00,
      image: 'assets/images/products/huile-moringa.png',
      note: 4.7, nbAvis: 322, badge: null, stock: 5, stockMin: 10,
      description: "Huile de moringa biologique, antioxydante, pour la peau mature et les cheveux fragilisés.",
      descriptionLongue: "Pressée à froid depuis les graines de moringa, cette huile dorée est riche en acide oléique et en vitamine E. Elle nourrit la peau mature, atténue visiblement les marques de fatigue et redonne de la force aux cheveux.",
      ingredients: ['Moringa oleifera 100 % bio'],
      usage: "Quelques gouttes en sérum de nuit ou ajoutées à un masque capillaire.",
      preuves: { niveau: 'Études préliminaires', score: 50, detail: "Les propriétés antioxydantes sont documentées in vitro ; les données cosmétiques cliniques sont limitées." },
      avertissements: ['Usage externe uniquement', 'Stock limité : dernier lot de la récolte'],
      origine: 'Bénin', contenance: '50 ml'
    },
    {
      id: 'p13', nom: 'Peigne Afro en Bois', categorie: 'accessoires', prix: 8.90,
      image: 'assets/images/products/peigne-afro-bois.png',
      note: 4.9, nbAvis: 730, badge: null, stock: 88, stockMin: 20,
      description: "Peigne à dents larges en bois de poirier, démêle sans casser ni générer d'électricité statique.",
      descriptionLongue: "Le bois glisse à travers les boucles sans les déformer et limite la casse, contrairement aux plastiques. Dents larges adaptées aux cheveux crépus et bouclés.",
      ingredients: ['Bois de poirier huilé'],
      usage: "Démêler des pointes vers les racines, sur cheveux humides enduits de soin.",
      preuves: { niveau: 'Raisonnement mécanique', score: 40, detail: "Le bénéfice tient à la structure matérielle (absence de statique, dents larges), peu d'études formelles." },
      avertissements: ['Ne pas laisser tremper dans l\'eau'],
      origine: 'Artisanat local', contenance: '1 pièce'
    },
    {
      id: 'p14', nom: 'Kit Découverte Karité & Baobab', categorie: 'cosmetiques', prix: 34.90,
      image: 'assets/images/products/kit-decouverte-karite-baobab.png',
      note: 4.8, nbAvis: 158, badge: 'Promo', stock: 12, stockMin: 6,
      description: "Coffret cadeau : beurre de karité pur 100 g, huile de baobab 30 ml et savon noir 100 g.",
      descriptionLongue: "L'introduction idéale aux soins africains naturels : trois essentiels réunis dans un coffret élégant, avec un guide d'utilisation imprimé et deux recettes de soins maison.",
      ingredients: ['Beurre de karité pur', 'Huile de baobab', 'Savon noir traditionnel'],
      usage: "Suivre le guide inclus dans le coffret.",
      preuves: { niveau: 'Reprennent les preuves des produits individuels', score: 65, detail: "Voir les fiches des produits individuels pour le niveau de preuve de chaque ingrédient." },
      avertissements: ['Chaque produit conserve ses propres avertissements'],
      origine: 'Afrique de l\'Ouest', contenance: 'Coffret 3 produits'
    }
  ],

  ingredients: [
    { nom: 'Karité', image: 'assets/images/ingredients/ing-karite.png', texte: "Nourrissant et protecteur, riche en vitamines A, D, E et F." },
    { nom: 'Baobab', image: 'assets/images/ingredients/ing-baobab.png', texte: "Antioxydant, riche en oméga 3, 6 et 9." },
    { nom: 'Aloé véra', image: 'assets/images/ingredients/ing-aloe.png', texte: "Hydratant et apaisant, le mieux documenté cliniquement." },
    { nom: 'Hibiscus', image: 'assets/images/ingredients/ing-hibiscus.png', texte: "Traditionnellement utilisé pour fortifier les cheveux." },
    { nom: 'Moringa', image: 'assets/images/ingredients/ing-moringa.png', texte: "Riche en antioxydants, protège du stress oxydatif." },
    { nom: 'Savon noir', image: 'assets/images/ingredients/ing-savon-noir.png', texte: "Purifiant ancestral, exfolie en douceur." }
  ],

  // ---- Données de démonstration pour l'espace administrateur ----
  admin: {
    commandes: [
      { id: 'CMD-1024', client: 'Awa Ndiaye', date: '2026-12-10', articles: 3, total: 64.70, statut: 'En cours' },
      { id: 'CMD-1023', client: 'Fatou Diallo', date: '2026-12-10', articles: 1, total: 24.90, statut: 'Expédiée' },
      { id: 'CMD-1022', client: 'Marc Adjovi', date: '2026-12-09', articles: 5, total: 112.30, statut: 'Livrée' },
      { id: 'CMD-1021', client: 'Lina Kouassi', date: '2026-12-09', articles: 2, total: 44.80, statut: 'Livrée' },
      { id: 'CMD-1020', client: 'Sarah Mensah', date: '2026-12-08', articles: 4, total: 89.60, statut: 'Annulée' },
      { id: 'CMD-1019', client: 'Awa Ndiaye', date: '2026-12-07', articles: 2, total: 39.00, statut: 'Livrée' }
    ],
    clients: [
      { nom: 'Awa Ndiaye', email: 'awa.n@example.com', commandes: 12, panierMoyen: 51.85, profil: 'Cheveux crépus — peau mixte' },
      { nom: 'Fatou Diallo', email: 'fatou.d@example.com', commandes: 8, panierMoyen: 33.40, profil: 'Cheveux bouclés — peau sèche' },
      { nom: 'Marc Adjovi', email: 'marc.a@example.com', commandes: 5, panierMoyen: 61.20, profil: 'Cheveux frisés — peau grasse' },
      { nom: 'Lina Kouassi', email: 'lina.k@example.com', commandes: 9, panierMoyen: 29.15, profil: 'Cheveux tressés — peau normale' },
      { nom: 'Sarah Mensah', email: 'sarah.m@example.com', commandes: 3, panierMoyen: 44.30, profil: 'Cheveux crépus — peau sensible' }
    ],
    fournisseurs: [
      { nom: 'Coopérative Karité Kadiogo', pays: 'Burkina Faso', produits: 'Karité, masques', statut: 'Actif', délai: '12 j' },
      { nom: 'Baobab Senegal SA', pays: 'Sénégal', produits: 'Huile de baobab', statut: 'Actif', délai: '9 j' },
      { nom: 'Green Côte Cosmétiques', pays: "Côte d'Ivoire", produits: 'Crèmes, aloé véra', statut: 'Actif', délai: '7 j' },
      { nom: 'Black Soap Ghana Ltd', pays: 'Ghana', produits: 'Savon noir, hibiscus', statut: 'En pause', délai: '18 j' }
    ],
    ventesMois: [
      { mois: 'Juil', valeur: 38 }, { mois: 'Août', valeur: 45 }, { mois: 'Sept', valeur: 42 },
      { mois: 'Oct', valeur: 55 }, { mois: 'Nov', valeur: 63 }, { mois: 'Déc', valeur: 78 }
    ]
  }
};

/* Compatibilités produit ↔ profil utilisées par le moteur de recommandations simulé */
const COMPATIBILITES = {
  cheveux: {
    'crépus':   ['p1','p4','p5','p6','p10','p13'],
    'bouclés':  ['p4','p5','p6','p2','p13'],
    'frisés':   ['p4','p5','p6','p2','p12'],
    'tressés':  ['p5','p6','p1','p13'],
    'secs':     ['p1','p2','p6','p9','p10'],
    'ojenenne': []
  },
  peau: {
    'sèche':    ['p1','p3','p9','p7'],
    'mixte':    ['p3','p7','p11'],
    'grasse':   ['p8','p11','p7'],
    'normale':  ['p3','p11','p7'],
    'sensible': ['p11','p3']
  },
  objectifs: {
    'hydratation':   ['p3','p11','p5'],
    'nutrition':     ['p1','p9','p10','p6'],
    'éclat':         ['p7','p2'],
    'pousse':        ['p2','p6','p5'],
    'purification':  ['p8','p11'],
    'anti-âge':      ['p7','p12']
  }
};
