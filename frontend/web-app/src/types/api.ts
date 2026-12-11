/**
 * Types alignés sur le contrat API V3 (annexe commune, version 1.0).
 * Aucun champ, route ou payload n'est inventé ici.
 */

export type Role = 'CUSTOMER' | 'STAFF' | 'ADMIN';

export interface Money {
  amount: string;
  currency: string;
}

export interface User {
  id: string;
  full_name: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface ApiErrorField {
  field: string;
  message: string;
}

export interface ApiErrorPayload {
  code: string;
  message: string;
  fields?: ApiErrorField[];
}

export interface HairProfile {
  hair_type: string | null;
  texture: string | null;
  porosity: string | null;
  scalp_condition: string | null;
  concerns: string[];
}

export interface SkinProfile {
  skin_type: string | null;
  concerns: string[];
  sensitivities: string[];
}

export interface Budget {
  min: string | null;
  max: string | null;
  currency: string | null;
}

export interface Preferences {
  preferred_categories: string[];
  preferred_ingredients: string[];
  avoided_ingredients: string[];
  fragrance_preference: string | null;
  budget: Budget | null;
}

export interface CustomerTwin {
  id: string;
  customer_id: string;
  hair_profile: HairProfile;
  skin_profile: SkinProfile;
  preferences: Preferences;
  photo_consent: boolean;
  updated_at: string;
}

export type CustomerTwinUpdate = Pick<
  CustomerTwin,
  'hair_profile' | 'skin_profile' | 'preferences' | 'photo_consent'
>;

export type EvidenceQuality = 'high' | 'moderate' | 'limited' | 'unknown';

export interface Ingredient {
  name: string;
  is_known: boolean;
}

export interface Evidence {
  description: string;
  source: string | null;
  quality: EvidenceQuality;
}

export interface Availability {
  in_stock: boolean;
  quantity: number | null;
}

export interface Product {
  id: string;
  name: string;
  brand: string | null;
  category: string;
  description: string | null;
  ingredients: Ingredient[];
  intended_use: string[];
  evidence: Evidence[];
  warnings: string[];
  price: Money;
  availability: Availability;
  updated_at: string;
}

export interface ProductWrite {
  name: string;
  brand: string | null;
  category: string;
  description: string | null;
  ingredients: Ingredient[];
  intended_use: string[];
  evidence: Evidence[];
  warnings: string[];
  price: Money;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface ScoreComponents {
  compatibility: number;
  evidence: number;
  preference: number;
}

export interface RecommendationProduct {
  id: string;
  name: string;
  price: Money;
  availability: Availability;
}

export interface RecommendationItem {
  product: RecommendationProduct;
  score: number;
  components: ScoreComponents;
  reasons: string[];
  unknown_information: string[];
  warnings: string[];
  eligible: boolean;
}

export interface ExcludedProduct {
  product_id: string;
  reasons: string[];
}

export interface RecommendationResponse {
  customer_twin_id: string;
  generated_at: string;
  items: RecommendationItem[];
  excluded: ExcludedProduct[];
}

export interface RecommendationRequest {
  category?: string;
  limit?: number;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: Money;
  line_total: Money;
}

export type OrderStatus = 'CONFIRMED' | 'CANCELLED';

export interface Order {
  id: string;
  status: OrderStatus;
  items: OrderItem[];
  total: Money;
  created_at: string;
}

export interface OrderCreateItem {
  product_id: string;
  quantity: number;
}

export interface InventoryItem {
  product_id: string;
  quantity: number;
  updated_at: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact_name: string | null;
  email: string | null;
  phone: string | null;
}

export interface SupplierWrite {
  name: string;
  contact_name: string | null;
  email: string | null;
  phone: string | null;
}

/** Le contrat ne détaille pas le contenu de low_stock_products : champs lus de façon défensive. */
export interface LowStockEntry {
  product_id?: string;
  name?: string;
  quantity?: number;
}

export interface CommercialTwin {
  updated_at: string;
  inventory_items_count: number;
  low_stock_products: LowStockEntry[];
  open_orders_count: number;
  suppliers_count: number;
}

export interface Feedback {
  id: string;
  product_id: string;
  order_id?: string | null;
  rating: number;
  feedback_type: string;
  comment?: string | null;
  created_at: string;
}

export interface FeedbackWrite {
  product_id: string;
  order_id?: string | null;
  rating: number;
  feedback_type: string;
  comment?: string | null;
}
