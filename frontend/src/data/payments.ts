import type { GatewayStatus, Payment } from "@/types";
import { mockId } from "./ids";
import { orders } from "./orders";

const METHODS = ["bKash", "Nagad", "VISA", "Mastercard", "Rocket"];

/** One payment record per order that reached the gateway (anything that is not still pending). */
export const payments: Payment[] = orders
  .filter((o) => o.status !== "pending")
  .map((o, i): Payment => {
    const status: GatewayStatus =
      o.status === "failed" ? "FAILED" : o.status === "cancelled" && o.paymentStatus === "unpaid" ? "CANCELLED" : "VALID";
    const stamp = o.createdAt.replace(/\D/g, "").slice(2, 12); // yyMMddHHmm
    return {
      _id: mockId("payment", i + 1),
      orderId: o._id,
      batchId: o.batchId,
      tranId: o.tranId,
      valId: status === "VALID" ? `${stamp}${["aB3cD", "xY7zQ", "mN4pR", "kL9wT"][i % 4]}` : undefined,
      amount: o.totalAmount,
      currency: "BDT",
      status,
      cardType: METHODS[i % METHODS.length],
      buyerEmail: o.buyerEmail,
      operatorEmail: o.operatorEmail,
      cropName: o.cropName,
      createdAt: new Date(new Date(o.createdAt).getTime() + 3 * 60_000).toISOString(),
    };
  });
