/* Shapes mirror the MongoDB collections: users, crops, batches, orders, payments.
   Dates are ISO strings because that is what a JSON API returns. */

export type Role = "user" | "operator" | "admin";

export type CropCategory =
  | "Fruit"
  | "Vegetable"
  | "Rice & Grain"
  | "Fish"
  | "Honey & Dairy"
  | "Spice";

export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "failed"
  | "cancelled";
export type PaymentStatus = "unpaid" | "paid" | "refund_pending";
export type GatewayStatus = "VALID" | "FAILED" | "CANCELLED";

export interface User {
  _id: string;
  name: string;
  email: string;
  image: string;
  role: Role;
  phone: string;
  district: string;
  address: string;
  farmName?: string;
  isVerified?: boolean;
  createdAt: string;
}

export interface Crop {
  _id: string;
  name: string;
  category: CropCategory;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
  createdAt: string;
}

export interface Batch {
  _id: string;
  cropId: string;
  cropName: string;
  category: CropCategory;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
  operatorName: string;
  operatorEmail: string;
  farmName: string;
  createdAt: string;
}

export interface Order {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  operatorEmail: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  tranId: string;
  createdAt: string;
}

export interface Payment {
  _id: string;
  orderId: string;
  batchId: string;
  tranId: string;
  valId?: string;
  amount: number;
  currency: "BDT";
  status: GatewayStatus;
  cardType: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  createdAt: string;
}

/* ---------- API contracts ---------- */

export interface ListMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
export interface ApiResponse<T> {
  data: T;
}
export interface ApiListResponse<T> extends ApiResponse<T[]> {
  meta: ListMeta;
}

export type BatchSort =
  | "latest"
  | "harvest"
  | "price_asc"
  | "price_desc"
  | "available";

export interface BatchQuery {
  q?: string;
  category?: CropCategory;
  search?: string;
  district?: string;
  sort?: BatchSort;
  page?: number;
  limit?: number;
  /** Defaults to "open". */
  status?: BatchStatus;
  /** Only batches that still have kilos left. */
  inStock?: boolean;
}

export interface CreateOrderPayload {
  batchId: string;
  phone: string;
  deliveryDistrict: string;
  deliveryAddress: string;
  quantityKg: number;
}

export interface CreateOrderResult {
  orderId: string;
  tranId: string;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  gatewayUrl: string;
}
