/**
 * SIMULATION DE BACKEND — utilisée UNIQUEMENT quand VITE_API_MODE=fixtures.
 *
 * Ce module tient lieu de serveur FastAPI pour permettre le développement et les
 * tests hors ligne. Il est remplacé par les appels HTTP réels dès que
 * VITE_API_MODE=live. Aucune règle métier ne doit être lue ici comme une
 * implémentation frontend : les scores, stocks et totaux sont produits par ce
 * faux backend, jamais par un composant React.
 */
import type {
  AuthResponse,
  CommercialTwin,
  CustomerTwin,
  CustomerTwinUpdate,
  Feedback,
  FeedbackWrite,
  InventoryItem,
  Order,
  OrderCreateItem,
  Paginated,
  Product,
  ProductWrite,
  RecommendationItem,
  RecommendationResponse,
  Role,
  Supplier,
  SupplierWrite,
  User,
} from '../../types/api';
import {
  DEMO_TWIN_ID,
  FIXTURE_INVENTORY,
  FIXTURE_PRODUCTS,
  FIXTURE_SUPPLIERS,
} from './data';
import { ApiError } from '../http';

const LATENCY = Number(import.meta.env.VITE_FIXTURE_LATENCY_MS ?? 220);

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, LATENCY)));

const UUID = (() => {
  let n = 500;
  return () => {
    n += 1;
    return `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
  };
})();

interface DemoUser extends User {
  password: string;
}

interface State {
  users: DemoUser[];
  tokens: Record<string, string>;
  products: Product[];
  inventory: InventoryItem[];
  suppliers: Supplier[];
  orders: Order[];
  twins: Record<string, CustomerTwin>;
  feedback: Feedback[];
}

function emptyTwin(customerId: string): CustomerTwin {
  return {
    id: DEMO_TWIN_ID,
    customer_id: customerId,
    hair_profile: { hair_type: null, texture: null, porosity: null, scalp_condition: null, concerns: [] },
    skin_profile: { skin_type: null, concerns: [], sensitivities: [] },
    preferences: {
      preferred_categories: [],
      preferred_ingredients: [],
      avoided_ingredients: [],
      fragrance_preference: null,
      budget: null,
    },
    photo_consent: false,
    updated_at: '2026-12-01T09:00:00Z',
  };
}

const customer: DemoUser = {
  id: '00000000-0000-4000-8000-000000000001',
  full_name: 'Amina K.',
  email: 'client@demo.test',
  role: 'CUSTOMER',
  password: 'Demo1234!',
};

const state: State = {
  users: [
    customer,
    {
      id: '00000000-0000-4000-8000-000000000002',
      full_name: 'Fatou Diallo',
      email: 'staff@demo.test',
      role: 'STAFF',
      password: 'Demo1234!',
    },
    {
      id: '00000000-0000-4000-8000-000000000003',
      full_name: 'Awa Ndiaye',
      email: 'admin@demo.test',
      role: 'ADMIN',
      password: 'Demo1234!',
    },
  ],
  tokens: {},
  products: FIXTURE_PRODUCTS.map((p) => ({ ...p })),
  inventory: FIXTURE_INVENTORY.map((i) => ({ ...i })),
  suppliers: FIXTURE_SUPPLIERS.map((s) => ({ ...s })),
  orders: [
    {
      id: '00000000-0000-4000-8000-000000000201',
      status: 'CONFIRMED',
      items: [
        {
          product_id: FIXTURE_PRODUCTS[0].id,
          product_name: FIXTURE_PRODUCTS[0].name,
          quantity: 1,
          unit_price: FIXTURE_PRODUCTS[0].price,
          line_total: FIXTURE_PRODUCTS[0].price,
        },
      ],
      total: FIXTURE_PRODUCTS[0].price,
      created_at: '2026-12-09T10:12:00Z',
    },
  ],
  twins: {},
  feedback: [],
};

function publicUser(u: DemoUser): User {
  const { password: _password, ...rest } = u;
  return rest;
}

function roleForEmail(email: string): Role {
  if (email.startsWith('admin@')) return 'ADMIN';
  if (email.startsWith('staff@')) return 'STAFF';
  return 'CUSTOMER';
}

function issueToken(u: DemoUser): AuthResponse {
  const token = `demo-token.${u.id}`;
  state.tokens[token] = u.id;
  return { access_token: token, token_type: 'bearer', user: publicUser(u) };
}

export function userFromToken(token: string | null): DemoUser | null {
  if (!token) return null;
  const userId = state.tokens[token];
  if (!userId) return null;
  return state.users.find((u) => u.id === userId) ?? null;
}

function requireUser(token: string | null): DemoUser {
  const user = userFromToken(token);
  if (!user) throw new ApiError(401, { code: 'UNAUTHENTICATED', message: 'Session expirée. Veuillez vous reconnecter.' });
  return user;
}

function requireStaff(token: string | null): DemoUser {
  const user = requireUser(token);
  if (user.role === 'CUSTOMER')
    throw new ApiError(403, { code: 'FORBIDDEN', message: 'Action réservée au personnel du salon.' });
  return user;
}

function twinFor(user: DemoUser): CustomerTwin {
  if (!state.twins[user.id]) state.twins[user.id] = emptyTwin(user.id);
  return state.twins[user.id];
}

function paginate<T>(items: T[], limit = 20, offset = 0): Paginated<T> {
  return { items: items.slice(offset, offset + limit), total: items.length, limit, offset };
}

const EVIDENCE_SCORE = { high: 100, moderate: 70, limited: 40, unknown: 0 } as const;

/**
 * Simulation déterministe du moteur IA (contrat d'intégration, §5) côté faux backend.
 * En mode `live`, cette fonction n'est jamais appelée : le score vient de FastAPI.
 */
function simulateRecommendations(twin: CustomerTwin, category?: string, limit = 10): RecommendationResponse {
  const candidates = state.products.filter((p) => !category || p.category === category);
  const items: RecommendationItem[] = [];
  const excluded: { product_id: string; reasons: string[] }[] = [];

  for (const product of candidates) {
    if (!product.availability.in_stock) {
      excluded.push({ product_id: product.id, reasons: ['Produit indisponible.'] });
      continue;
    }
    const unknown: string[] = [];
    const reasons: string[] = [];

    const declared = [
      twin.hair_profile.hair_type,
      twin.hair_profile.texture,
      twin.hair_profile.porosity,
      twin.skin_profile.skin_type,
    ].filter(Boolean) as string[];
    if (declared.length === 0) {
      unknown.push('Profil capillaire et cutané non renseigné.');
    }

    const uses = product.intended_use;
    const matchedUses = twin.preferences.preferred_categories.includes(product.category) ? uses : uses.slice(0, 1);
    const preference = touchedPreferences(twin, product, uses);
    const knownIngredients = product.ingredients.filter((i) => i.is_known).length;
    if (knownIngredients < product.ingredients.length) unknown.push('Formulation partiellement renseignée.');
    if (product.evidence.length === 0) unknown.push('Aucune preuve renseignée.');

    const compatibilityBase = declared.length > 0 ? 62 + Math.min(30, matchedUses.length * 12) : 0;
    const evidenceAvg =
      product.evidence.length > 0
        ? product.evidence.reduce((sum, e) => sum + EVIDENCE_SCORE[e.quality], 0) / product.evidence.length
        : 0;
    const preferenceScore = preference.declared ? preference.score : 0;
    if (!preference.declared) unknown.push('Aucune préférence exploitable déclarée.');

    const score = Math.round((0.5 * compatibilityBase + 0.25 * evidenceAvg + 0.25 * preferenceScore) * 10) / 10;

    if (matchedUses.length > 0) reasons.push(`Usage déclaré du produit : ${matchedUses.map((u) => u.replace(/_/g, ' ')).join(', ')}.`);
    if (product.evidence.length > 0) reasons.push(`Niveau de preuve disponible : ${product.evidence[0].quality}.`);
    if (preference.score > 0) reasons.push('Correspond à une préférence déclarée dans votre profil.');

    items.push({
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        availability: product.availability,
      },
      score,
      components: {
        compatibility: Math.round(compatibilityBase * 10) / 10,
        evidence: Math.round(evidenceAvg * 10) / 10,
        preference: Math.round(preferenceScore * 10) / 10,
      },
      reasons,
      unknown_information: unknown,
      warnings: product.warnings,
      eligible: true,
    });
  }

  items.sort((a, b) => (b.score - a.score) || (a.product.id < b.product.id ? -1 : 1));

  return {
    customer_twin_id: twin.id,
    generated_at: new Date().toISOString(),
    items: items.slice(0, limit),
    excluded,
  };
}

function touchedPreferences(
  twin: CustomerTwin,
  product: Product,
  uses: string[],
): { declared: boolean; score: number } {
  const checks: boolean[] = [];
  if (twin.skin_profile.sensitivities.includes('coconut')) {
    if (product.ingredients.some((i) => /coco/i.test(i.name))) checks.push(false);
  }
  if (twin.preferences.preferred_categories.length > 0) {
    checks.push(twin.preferences.preferred_categories.includes(product.category));
  }
  if (twin.preferences.preferred_ingredients.length > 0) {
    checks.push(twin.preferences.preferred_ingredients.some((ing) => product.ingredients.some((i) => i.name.includes(ing))));
  }
  if (checks.length === 0) return { declared: false, score: 0 };
  return { declared: true, score: Math.round((checks.filter(Boolean).length / checks.length) * 1000) / 10 };
}

export const mockBackend = {
  async register(body: { full_name: string; email: string; password: string }): Promise<AuthResponse> {
    await wait();
    if (!body.full_name?.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email ?? '')) {
      throw new ApiError(422, {
        code: 'VALIDATION_ERROR',
        message: 'La requête contient des données invalides.',
        fields: [{ field: 'email', message: 'Adresse e-mail invalide.' }],
      });
    }
    if (state.users.some((u) => u.email.toLowerCase() === body.email.toLowerCase())) {
      throw new ApiError(409, { code: 'CONFLICT', message: 'Un compte existe déjà avec cette adresse e-mail.' });
    }
    const user: DemoUser = {
      id: UUID(),
      full_name: body.full_name.trim(),
      email: body.email,
      role: 'CUSTOMER',
      password: body.password,
    };
    state.users.push(user);
    return issueToken(user);
  },

  async login(body: { email: string; password: string }): Promise<AuthResponse> {
    await wait();
    const found = state.users.find((u) => u.email.toLowerCase() === body.email.toLowerCase());
    if (found) {
      if (found.password !== body.password) {
        throw new ApiError(401, { code: 'UNAUTHENTICATED', message: 'Adresse e-mail ou mot de passe incorrect.' });
      }
      return issueToken(found);
    }
    // Démonstration : tout identifiant valide ouvre une session au rôle déduit du préfixe.
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email ?? '') || (body.password ?? '').length < 8) {
      throw new ApiError(401, { code: 'UNAUTHENTICATED', message: 'Adresse e-mail ou mot de passe incorrect.' });
    }
    const user: DemoUser = {
      id: UUID(),
      full_name: body.email.split('@')[0].replace(/[._]/g, ' '),
      email: body.email,
      role: roleForEmail(body.email),
      password: body.password,
    };
    state.users.push(user);
    return issueToken(user);
  },

  async me(token: string | null): Promise<User> {
    await wait();
    return publicUser(requireUser(token));
  },

  async getTwin(token: string | null): Promise<CustomerTwin> {
    await wait();
    return twinFor(requireUser(token));
  },

  async updateTwin(token: string | null, body: CustomerTwinUpdate): Promise<CustomerTwin> {
    await wait();
    const user = requireUser(token);
    const current = twinFor(user);
    state.twins[user.id] = { ...current, ...body, updated_at: new Date().toISOString() };
    return state.twins[user.id];
  },

  async listProducts(params: { category?: string; search?: string; limit?: number; offset?: number }): Promise<Paginated<Product>> {
    await wait();
    let items = state.products.slice();
    if (params.category) items = items.filter((p) => p.category === params.category);
    if (params.search) {
      const q = params.search.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.brand ?? '').toLowerCase().includes(q) ||
          (p.description ?? '').toLowerCase().includes(q) ||
          p.ingredients.some((i) => i.name.toLowerCase().includes(q)),
      );
    }
    return paginate(items, params.limit ?? 20, params.offset ?? 0);
  },

  async getProduct(id: string): Promise<Product> {
    await wait();
    const product = state.products.find((p) => p.id === id);
    if (!product) throw new ApiError(404, { code: 'NOT_FOUND', message: 'Produit introuvable.' });
    return { ...product };
  },

  async createProduct(token: string | null, body: ProductWrite): Promise<Product> {
    await wait();
    requireStaff(token);
    const product: Product = {
      ...body,
      id: UUID(),
      availability: { in_stock: false, quantity: 0 },
      updated_at: new Date().toISOString(),
    };
    state.products.unshift(product);
    return product;
  },

  async updateProduct(token: string | null, id: string, body: ProductWrite): Promise<Product> {
    await wait();
    requireStaff(token);
    const index = state.products.findIndex((p) => p.id === id);
    if (index < 0) throw new ApiError(404, { code: 'NOT_FOUND', message: 'Produit introuvable.' });
    state.products[index] = { ...state.products[index], ...body, updated_at: new Date().toISOString() };
    return state.products[index];
  },

  async recommendations(token: string | null, body: { category?: string; limit?: number }): Promise<RecommendationResponse> {
    await wait();
    const user = requireUser(token);
    if (user.role !== 'CUSTOMER') {
      throw new ApiError(403, { code: 'FORBIDDEN', message: 'Les recommandations sont réservées aux comptes client.' });
    }
    return simulateRecommendations(twinFor(user), body.category, body.limit ?? 10);
  },

  async createOrder(token: string | null, items: OrderCreateItem[]): Promise<Order> {
    await wait();
    const user = requireUser(token);
    if (items.length === 0) {
      throw new ApiError(422, { code: 'VALIDATION_ERROR', message: 'Le panier est vide.' });
    }
    let total = 0;
    const lines = items.map((item) => {
      const product = state.products.find((p) => p.id === item.product_id);
      if (!product) throw new ApiError(404, { code: 'NOT_FOUND', message: 'Produit introuvable.' });
      const inv = state.inventory.find((i) => i.product_id === item.product_id);
      const available = inv?.quantity ?? 0;
      if (item.quantity > available) {
        throw new ApiError(409, {
          code: 'INSUFFICIENT_STOCK',
          message: `Stock insuffisant pour ${product.name}.`,
        });
      }
      if (inv) {
        inv.quantity = available - item.quantity;
        product.availability = { in_stock: inv.quantity > 0, quantity: inv.quantity };
        const invRow = state.inventory.find((i) => i.product_id === item.product_id);
        if (invRow) invRow.updated_at = new Date().toISOString();
      }
      const amount = Number(product.price.amount);
      total += amount * item.quantity;
      return {
        product_id: product.id,
        product_name: product.name,
        quantity: item.quantity,
        unit_price: product.price,
        line_total: { amount: (amount * item.quantity).toFixed(2), currency: product.price.currency },
      };
    });
    const order: Order = {
      id: UUID(),
      status: 'CONFIRMED',
      items: lines,
      total: { amount: total.toFixed(2), currency: lines[0]?.unit_price.currency ?? 'EUR' },
      created_at: new Date().toISOString(),
    };
    state.orders.unshift(order);
    state.orders = state.orders.map((o) => o);
    void user;
    return order;
  },

  async listOrders(token: string | null): Promise<Paginated<Order>> {
    await wait();
    const user = requireUser(token);
    const items = user.role === 'CUSTOMER' ? state.orders : state.orders;
    return paginate(items, 20, 0);
  },

  async getOrder(token: string | null, id: string): Promise<Order> {
    await wait();
    requireUser(token);
    const order = state.orders.find((o) => o.id === id);
    if (!order) throw new ApiError(404, { code: 'NOT_FOUND', message: 'Commande introuvable.' });
    return order;
  },

  async cancelOrder(token: string | null, id: string): Promise<Order> {
    await wait();
    requireUser(token);
    const order = state.orders.find((o) => o.id === id);
    if (!order) throw new ApiError(404, { code: 'NOT_FOUND', message: 'Commande introuvable.' });
    if (order.status === 'CANCELLED') {
      throw new ApiError(409, { code: 'CONFLICT', message: 'Cette commande est déjà annulée.' });
    }
    order.status = 'CANCELLED';
    order.items.forEach((line) => {
      const inv = state.inventory.find((i) => i.product_id === line.product_id);
      if (inv) {
        inv.quantity += line.quantity;
        inv.updated_at = new Date().toISOString();
        const product = state.products.find((p) => p.id === line.product_id);
        if (product) product.availability = { in_stock: inv.quantity > 0, quantity: inv.quantity };
      }
    });
    return order;
  },

  async createFeedback(token: string | null, body: FeedbackWrite): Promise<Feedback> {
    await wait();
    requireUser(token);
    const feedback: Feedback = {
      id: UUID(),
      product_id: body.product_id,
      order_id: body.order_id ?? null,
      rating: body.rating,
      feedback_type: body.feedback_type,
      comment: body.comment ?? null,
      created_at: new Date().toISOString(),
    };
    state.feedback.unshift(feedback);
    return feedback;
  },

  async listInventory(token: string | null): Promise<Paginated<InventoryItem>> {
    await wait();
    requireStaff(token);
    return paginate(state.inventory, 100, 0);
  },

  async updateInventory(token: string | null, productId: string, quantity: number, reason: string): Promise<InventoryItem> {
    await wait();
    requireStaff(token);
    const item = state.inventory.find((i) => i.product_id === productId);
    if (!item) throw new ApiError(404, { code: 'NOT_FOUND', message: 'Ligne de stock introuvable.' });
    if (quantity < 0) {
      throw new ApiError(422, { code: 'VALIDATION_ERROR', message: 'La quantité ne peut pas être négative.' });
    }
    item.quantity = quantity;
    item.updated_at = new Date().toISOString();
    const product = state.products.find((p) => p.id === productId);
    if (product) product.availability = { in_stock: quantity > 0, quantity };
    void reason;
    return item;
  },

  async listSuppliers(token: string | null): Promise<Paginated<Supplier>> {
    await wait();
    requireStaff(token);
    return paginate(state.suppliers, 100, 0);
  },

  async createSupplier(token: string | null, body: SupplierWrite): Promise<Supplier> {
    await wait();
    requireStaff(token);
    if (!body.name?.trim()) {
      throw new ApiError(422, {
        code: 'VALIDATION_ERROR',
        message: 'La requête contient des données invalides.',
        fields: [{ field: 'name', message: 'Le nom du fournisseur est obligatoire.' }],
      });
    }
    const supplier: Supplier = { ...body, id: UUID() };
    state.suppliers.push(supplier);
    return supplier;
  },

  async commercialTwin(token: string | null): Promise<CommercialTwin> {
    await wait();
    requireStaff(token);
    const low = state.inventory.filter((i) => i.quantity <= 10);
    return {
      updated_at: new Date().toISOString(),
      inventory_items_count: state.inventory.length,
      low_stock_products: low.map((i) => ({
        product_id: i.product_id,
        name: state.products.find((p) => p.id === i.product_id)?.name ?? 'Produit',
        quantity: i.quantity,
      })),
      open_orders_count: state.orders.filter((o) => o.status === 'CONFIRMED').length,
      suppliers_count: state.suppliers.length,
    };
  },

  /** Utilitaire de test : réinitialise l'état de démonstration. */
  __reset(): void {
    state.tokens = {};
    state.orders = state.orders.slice(0, 1);
    state.feedback = [];
    state.twins = {};
    state.products = FIXTURE_PRODUCTS.map((p) => ({ ...p }));
    state.inventory = FIXTURE_INVENTORY.map((i) => ({ ...i }));
    state.suppliers = FIXTURE_SUPPLIERS.map((s) => ({ ...s }));
  },
};
