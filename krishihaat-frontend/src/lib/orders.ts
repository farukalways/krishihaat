const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export interface CreateOrderInput {
  batchId: string;
  phone: string;
  deliveryDistrict: string;
  deliveryAddress: string;
  quantityKg: number;
}

export interface PlacedOrder {
  orderId: string;
  tranId: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
}

export interface PaidOrder extends PlacedOrder {
  cardType: string;
  paidAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/** Called from the browser, so the auth cookie is sent with the request. */
async function post<T>(
  path: string,
  fallbackMessage: string,
  body?: unknown,
): Promise<ApiResponse<T>> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined,
  });

  const json = await res.json().catch(() => null);

  if (!res.ok || !json?.success) {
    throw new Error(json?.message ?? `${fallbackMessage}: ${res.status}`);
  }

  return json;
}

export function createOrder(input: CreateOrderInput) {
  return post<PlacedOrder>("/api/v1/orders", "Failed to create order", input);
}

/** Fake payment for now. The server waits 2-3 seconds before it responds. */
export function payOrder(orderId: string) {
  return post<PaidOrder>(
    `/api/v1/orders/${encodeURIComponent(orderId)}/pay`,
    "Payment failed",
  );
}
