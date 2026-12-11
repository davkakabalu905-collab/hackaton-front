# AfroBeautyTwin-AI — frontend React & TypeScript

Application web (React 18 + TypeScript + Vite + Tailwind) du projet **AfroBeautyTwin-AI**,
migrée depuis le frontend HTML/CSS/JS natif présent à la racine du dépôt.

## Installation

```bash
cd frontend/web-app
npm install
cp .env.example .env
npm run dev        # http://localhost:5173
```

## Variables d'environnement

| Variable | Défaut | Rôle |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:8000/api/v1` | Base URL du backend FastAPI |
| `VITE_API_MODE` | `fixtures` | `fixtures` = faux backend local clairement signalé ; `live` = appels réels |
| `VITE_FIXTURE_LATENCY_MS` | `220` | Latence simulée du mode démonstration |

En mode `fixtures`, un bandeau « Mode démonstration » est affiché sur toutes les pages.
Aucune donnée de démonstration n'est présentée comme réelle.

## Scripts

```bash
npm run dev        # serveur de développement
npm run build      # build de production (tsc + vite build)
npm run preview    # prévisualisation du build
npm run test       # Vitest (une passe)
npm run test:watch # Vitest en surveillance
npm run typecheck  # npx tsc --noEmit
```

## Comptes de démonstration (mode fixtures uniquement)

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| CUSTOMER | client@demo.test | Demo1234! |
| STAFF | staff@demo.test | Demo1234! |
| ADMIN | admin@demo.test | Demo1234! |

## Architecture

```text
src/
├── app/          # AuthContext, constants (libellés FR), media (visuels/formatage)
├── components/   # Button, Input, Select, SearchBar, ProductCard, Badge, Modal,
│                 # Drawer, Toast, LoadingState, EmptyState, ErrorState, Pagination,
│                 # PageHeader, WaveDivider
├── layouts/      # PublicLayout, CustomerLayout, AdminLayout, SiteHeader/Footer, RouteGuards
├── pages/        # auth/, customer/, shop/, admin/ + pages publiques
├── features/     # customer-twin, product-twin, commercial-twin, recommendations,
│                 # orders (panier), assistant
├── services/     # http (client centralisé), tokenStore, 9 services API, fixtures/
├── hooks/        # useAsync, useDebouncedValue
├── types/        # api.ts — typage aligné sur le contrat API V3
└── styles/       # index.css (Tailwind + primitives)
```

## Routes

Publiques : `/`, `/about`, `/contact`, `/shop`, `/shop/products/:id`, `/cart`, `/login`, `/register`
Client : `/customer/dashboard`, `/customer/profile`, `/customer/twin`, `/customer/recommendations`,
`/customer/orders`, `/customer/feedback`
Administration : `/admin/dashboard`, `/admin/products`, `/admin/inventory`, `/admin/orders`,
`/admin/clients`, `/admin/suppliers`, `/admin/twins`

## Endpoints réellement consommés

`POST /auth/register` · `POST /auth/login` · `GET /auth/me` · `GET|PUT /customer-twins/me` ·
`GET /products` · `GET /products/{id}` · `POST /products` · `PUT /products/{id}` ·
`POST /recommendations` · `POST /orders` · `GET /orders` · `GET /orders/{id}` ·
`POST /orders/{id}/cancel` · `POST /feedback` · `GET /commercial-twin` ·
`GET /inventory` · `PUT /inventory/{product_id}` · `GET /suppliers` · `POST /suppliers`

Aucune route hors contrat n'est inventée.

## Règles métier respectées côté frontend

- Aucun score de recommandation ni aucune raison n'est calculé dans React.
- Aucune preuve scientifique n'est inventée ; `unknown` n'est jamais traité comme innocuité.
- Le stock n'est jamais décrémenté côté navigateur ; le total de commande vient du backend.
- Les permissions serveur restent seules juges : `AuthGate` ne fait que masquer l'affichage.
- Le téléversement de photo de profil reste **désactivé** (aucun endpoint au contrat).

## Tests

5 fichiers, 18 tests Vitest (tous verts) : filtres/tri boutique (6), panier (2), garde
d'accès par rôle (3), validation de connexion (2), faux backend de démonstration (5 :
authentification, recommandations, refus de stock insuffisant, annulation + restauration
du stock).

## Limites connues

- `GET /product-twins/{id}` est déclaré mais son corps n'est pas décrit : la vue produit
  utilise `GET /products`.
- Aucun endpoint de liste des clientes (`/admin/clients` reste volontairement vide).
- Aucun endpoint d'assistant conversationnel (`features/assistant` inactif).
- Aucun endpoint de photo de profil.
- `low_stock_products` est lu de façon défensive (schéma non détaillé).

## Ressources

Images, logo et favicon repris du frontend d'origine sous `public/assets/` (28 visuels + logo
+ favicon). Polices Playfair Display et DM Sans via Google Fonts.
