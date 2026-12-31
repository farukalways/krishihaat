import type { Order, OrderStatus, PaymentStatus } from "@/types";
import { batches } from "./batches";
import { mockId } from "./ids";
import { findUser } from "./users";

type Row = [
  batch: number,
  buyer: string,
  kg: number,
  status: OrderStatus,
  paymentStatus: PaymentStatus,
  district: string,
  address: string,
  created: string,
];

const NUSRAT = "nusrat@krishihaat.com.bd";
const TANVIR = "tanvir.hasan@gmail.com";
const MALIHA = "maliha.rahman@gmail.com";
const IMRAN = "imran.hossain@yahoo.com";
const SADIA = "sadia.islam@gmail.com";
const RAKIB = "rakib.uddin@outlook.com";

const rows: Row[] = [
  [1, NUSRAT, 10, "confirmed", "paid", "Dhaka", "House 21, Road 9, Mohammadpur", "2026-12-19T08:12:00.000Z"],
  [1, TANVIR, 20, "confirmed", "paid", "Chattogram", "Flat 4B, Agrabad Commercial Area", "2026-12-19T10:40:00.000Z"],
  [2, MALIHA, 6, "confirmed", "paid", "Sylhet", "Block C, Upashahar", "2026-12-18T14:05:00.000Z"],
  [3, IMRAN, 50, "confirmed", "paid", "Khulna", "Road 3, Sonadanga R/A", "2026-12-18T09:30:00.000Z"],
  [3, NUSRAT, 25, "confirmed", "paid", "Dhaka", "House 21, Road 9, Mohammadpur", "2026-12-17T16:22:00.000Z"],
  [4, SADIA, 2, "confirmed", "paid", "Rajshahi", "Greater Road, Boalia", "2026-12-17T11:48:00.000Z"],
  [5, RAKIB, 4, "confirmed", "paid", "Gazipur", "Sector 6, Uttara Extension, Tongi", "2026-12-16T13:15:00.000Z"],
  [6, TANVIR, 3, "confirmed", "paid", "Chattogram", "Flat 4B, Agrabad Commercial Area", "2026-12-16T07:55:00.000Z"],
  [8, MALIHA, 15, "confirmed", "paid", "Sylhet", "Block C, Upashahar", "2026-12-15T12:00:00.000Z"],
  [9, NUSRAT, 12, "confirmed", "paid", "Dhaka", "House 21, Road 9, Mohammadpur", "2026-12-15T17:34:00.000Z"],
  [10, SADIA, 30, "confirmed", "paid", "Rajshahi", "Greater Road, Boalia", "2026-12-14T10:10:00.000Z"],
  [12, IMRAN, 5, "confirmed", "paid", "Khulna", "Road 3, Sonadanga R/A", "2026-12-14T15:42:00.000Z"],
  [15, RAKIB, 100, "confirmed", "paid", "Gazipur", "Sector 6, Uttara Extension, Tongi", "2026-12-13T09:05:00.000Z"],
  [18, TANVIR, 40, "cancelled", "refund_pending", "Chattogram", "Flat 4B, Agrabad Commercial Area", "2026-12-12T08:20:00.000Z"],
  [19, MALIHA, 60, "dispatched", "paid", "Sylhet", "Block C, Upashahar", "2026-11-02T11:11:00.000Z"],
  [20, NUSRAT, 35, "delivered", "paid", "Dhaka", "House 21, Road 9, Mohammadpur", "2026-10-20T09:45:00.000Z"],
  [16, IMRAN, 3, "failed", "unpaid", "Khulna", "Road 3, Sonadanga R/A", "2026-12-12T19:30:00.000Z"],
  [17, SADIA, 20, "failed", "unpaid", "Rajshahi", "Greater Road, Boalia", "2026-12-11T18:02:00.000Z"],
  [14, RAKIB, 8, "cancelled", "unpaid", "Gazipur", "Sector 6, Uttara Extension, Tongi", "2026-12-11T10:26:00.000Z"],
  [11, NUSRAT, 2, "pending", "unpaid", "Dhaka", "House 21, Road 9, Mohammadpur", "2026-12-20T20:15:00.000Z"],
];

const tranIdFor = (n: number) =>
  `KH-${(1_790_000_000_000 + n * 86_400_000 * 0.37).toString(36).toUpperCase().slice(0, 7)}-${(n * 7919 + 1297)
    .toString(36)
    .toUpperCase()
    .padStart(4, "0")
    .slice(-4)}`;

export const orders: Order[] = rows.map(
  ([batchNo, buyerEmail, kg, status, paymentStatus, district, address, created], i): Order => {
    const batch = batches[batchNo - 1];
    const buyer = findUser(buyerEmail)!;
    return {
      _id: mockId("order", i + 1),
      batchId: batch._id,
      batchTitle: batch.title,
      cropName: batch.cropName,
      image: batch.image,
      harvestDate: batch.harvestDate,
      operatorEmail: batch.operatorEmail,
      farmName: batch.farmName,
      buyerName: buyer.name,
      buyerEmail: buyer.email,
      buyerPhone: buyer.phone,
      deliveryAddress: address,
      deliveryDistrict: district,
      quantityKg: kg,
      pricePerKg: batch.pricePerKg,
      deliveryCharge: batch.deliveryCharge,
      totalAmount: kg * batch.pricePerKg + batch.deliveryCharge,
      status,
      paymentStatus,
      tranId: tranIdFor(i + 1),
      createdAt: created,
    };
  },
);
