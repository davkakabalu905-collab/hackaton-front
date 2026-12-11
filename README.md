# AfroBeautyTwin-AI — Plateforme frontend complète

Plateforme intelligente de commerce électronique fondée sur les **jumeaux numériques** (client, produit, commercial) pour les soins capillaires et cutanés africains.

> ⚠️ La plateforme aide à choisir des produits cosmétiques. Elle ne pose aucun diagnostic médical et ne propose aucun traitement.

## 🚀 Lancement

Aucune installation nécessaire : ouvrez simplement **`index.html`** dans un navigateur moderne.

Pour une expérience optimale (recommandé) :

```bash
# Avec Python
python -m http.server 8080
# puis ouvrir http://localhost:8080

# Ou avec Node
npx serve .
```

## 📁 Structure

```
AfroBeautyTwin-AI/
├── index.html            Page d'accueil (fidèle à la maquette)
├── boutique.html         Catalogue : filtres, tri, recherche, pagination
├── produit.html          Fiche produit : ingrédients, preuves, avis, similaires
├── profil.html           Questionnaire beauté progressif + résumé du profil
├── recommandations.html  Recommandations expliquées + curseurs de pondération
├── panier.html           Panier avec quantités et total (localStorage)
├── connexion.html        Connexion / création de compte (validation)
├── a-propos.html         Histoire et éthique
├── contact.html          Formulaire de contact avec validation
├── admin/
│   ├── dashboard.html    Statistiques, graphique, alertes stock
│   ├── produits.html     CRUD catalogue (synchronisé avec la boutique)
│   ├── stocks.html       Niveaux, seuils, réapprovisionnement simulé
│   ├── commandes.html    Suivi et changement de statut
│   ├── clients.html      Jumeaux clients (démo)
│   └── fournisseurs.html Réseau de fournisseurs africains
├── assets/
│   ├── images/  hero/ · categories/ · products/ · customers/ · banners/ · twins/
│   └── logos/
├── css/  style.css · components.css · boutique.css · auth.css · dashboard.css · responsive.css
└── js/   data.js · main.js · navigation.js · products.js · cart.js · profile.js · recommendations.js · admin.js
```

## 🧠 Moteur de recommandations (simulation front-end)

Score implémenté dans `js/recommendations.js` :

**R(c, p) = w₁·M(c,p) + w₂·E(p) + w₃·U(c,p)**, p ∈ 𝒫 eligible(c)

- **M** — compatibilité profil/produit (cheveux, peau, objectif, sensibilités déclarées)
- **E** — qualité des preuves scientifiques (0–100)
- **U** — adéquation aux préférences (naturel, textures, artisans africains…)

Les incompatibilités connues (sensibilités déclarées) et les ruptures de stock rendent un produit **non éligible**. Les informations incertaines sont **signalées**, jamais présentées comme des garanties. Les poids w₁/w₂/w₃ sont ajustables depuis la page Recommandations.

## 🔌 Connexion future à un backend

Toutes les données vivent dans `js/data.js` et derrière l'objet `API` (`js/main.js`). Pour brancher un vrai backend (FastAPI/Django), remplacez les méthodes `API.*` par des appels `fetch()` : le reste du code n'a pas besoin d'être modifié.

## 🛠️ Technologies

HTML5 · CSS3 · JavaScript natif (aucun framework) · Lucide Icons · Google Fonts (Playfair Display, DM Sans). Panier et profils persistés via `localStorage`.
