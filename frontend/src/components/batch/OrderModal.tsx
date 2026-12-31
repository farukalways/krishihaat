"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  createOrder,
  payOrder,
  type PaidOrder,
  type PlacedOrder,
} from "@/api/orders";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/context/AuthContext";
import { useMutation } from "@/hooks/useMutation";
import { DISTRICTS } from "@/lib/constants";
import { formatNumber, taka } from "@/lib/format";
import type { Batch } from "@/types";

const PHONE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;

interface Props {
  batch: Batch;
  open: boolean;
  onClose: () => void;
}

/** The pre-order form. The server recalculates the total, so the client never sends one. */
export function OrderModal({ batch: b, open, onClose }: Props) {
  const router = useRouter();
  const [created, setCreated] = useState<PlacedOrder | null>(null);
  const [paid, setPaid] = useState<PaidOrder | null>(null);
  const payingRef = useRef(false);
  const stockMayHaveChanged = useRef(false);

  // Start every opening from a blank form.
  useEffect(() => {
    if (open) {
      setCreated(null);
      setPaid(null);
    }
  }, [open]);

  if (!open) return null;

  const close = () => {
    // Keep the modal open while a payment is in progress.
    if (payingRef.current) return;
    onClose();
    // Refresh on close, not right after payment, so the success screen
    // is not lost if the batch sells out and the parent re-renders.
    if (stockMayHaveChanged.current) {
      stockMayHaveChanged.current = false;
      router.refresh();
    }
  };

  return (
    <FullScreenModal onClose={close}>
      {paid ? (
        <PaymentSuccess order={paid} onClose={close} />
      ) : created ? (
        <OrderCreated
          order={created}
          onClose={close}
          payingRef={payingRef}
          stockMayHaveChanged={stockMayHaveChanged}
          onPaid={setPaid}
        />
      ) : (
        <OrderForm batch={b} onClose={close} onCreated={setCreated} />
      )}
    </FullScreenModal>
  );
}

/** Portaled to <body>, so no parent layout can trap it: it covers the whole screen. */
function FullScreenModal({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mTitle"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

function OrderForm({
  batch: b,
  onClose,
  onCreated,
}: {
  batch: Batch;
  onClose: () => void;
  onCreated: (o: PlacedOrder) => void;
}) {
  const { user } = useAuth();
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("Dhaka");
  const [address, setAddress] = useState("");
  const [qty, setQty] = useState(String(b.minOrderKg));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { run, loading, error } = useMutation(createOrder);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => phoneRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, []);

  const q = Number(qty);
  const qtyOk = qty !== "" && Number.isFinite(q) && q > 0;

  const qtyError = (raw: string) => {
    const n = Number(raw);
    if (raw === "" || !Number.isInteger(n))
      return "Enter a whole number of kilograms.";
    if (n < b.minOrderKg) return `Minimum order is ${b.minOrderKg} kg.`;
    if (n > b.availableKg)
      return `Only ${formatNumber(b.availableKg)} kg is available.`;
    return "";
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.trim().replace(/[\s-]/g, "");
    const next = {
      phone: PHONE_RE.test(cleanPhone)
        ? ""
        : "Enter a valid Bangladeshi mobile number, e.g. 01712345678.",
      district: district ? "" : "Choose a delivery district.",
      address:
        address.trim().length >= 10 ? "" : "Enter your full delivery address.",
      qty: qtyError(qty),
    };
    setErrors(next);
    const firstBad = (["phone", "district", "address", "qty"] as const).find(
      (k) => next[k],
    );
    if (firstBad) {
      document
        .getElementById(
          { phone: "fPhone", district: "fDist", address: "fAddr", qty: "fQty" }[
            firstBad
          ],
        )
        ?.focus();
      return;
    }

    const res = await run({
      batchId: b._id,
      phone: cleanPhone,
      deliveryDistrict: district,
      deliveryAddress: address.trim(),
      quantityKg: Number(qty),
    });
    if (res) onCreated(res.data);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2
            id="mTitle"
            className="font-display text-2xl font-semibold text-pg"
          >
            Pre-order
          </h2>
          <p className="mt-0.5 text-sm text-slate">{b.title}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="grid h-9 w-9 place-items-center rounded-lg hover:bg-mist"
          aria-label="Close"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="#4B5563"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {error && (
        <div
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      )}

      <fieldset disabled={loading} className="min-w-0">
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field id="fName" label="Name">
            <Input id="fName" tone="mist" value={user?.name ?? ""} readOnly />
          </Field>
          <Field id="fEmail" label="Email">
            <Input id="fEmail" tone="mist" value={user?.email ?? ""} readOnly />
          </Field>
          <Field id="fPhone" label="Phone" error={errors.phone}>
            <Input
              id="fPhone"
              ref={phoneRef}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-describedby="fPhone-error"
              aria-invalid={Boolean(errors.phone)}
            />
          </Field>
          <Field id="fDist" label="Delivery district" error={errors.district}>
            <Select
              id="fDist"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              aria-invalid={Boolean(errors.district)}
            >
              <option value="">Select district</option>
              {DISTRICTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>
        </div>

        <Field
          id="fAddr"
          label="Delivery address"
          error={errors.address}
          className="mt-1"
        >
          <Textarea
            id="fAddr"
            rows={2}
            placeholder="House, road, area"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            aria-describedby="fAddr-error"
            aria-invalid={Boolean(errors.address)}
          />
        </Field>

        <Field
          id="fQty"
          label="Quantity (kg)"
          error={errors.qty}
          hint={`Minimum ${b.minOrderKg} kg · up to ${formatNumber(b.availableKg)} kg available`}
        >
          <Input
            id="fQty"
            type="number"
            step={1}
            min={b.minOrderKg}
            max={b.availableKg}
            inputMode="numeric"
            value={qty}
            onChange={(e) => {
              setQty(e.target.value);
              setErrors((x) => ({ ...x, qty: qtyError(e.target.value) }));
            }}
            className="num"
            aria-describedby="fQty-error"
            aria-invalid={Boolean(errors.qty)}
          />
        </Field>

        <div
          className="mt-5 rounded-xl border border-line bg-mist p-4 text-sm"
          aria-live="polite"
        >
          <div className="flex justify-between">
            <span className="text-slate">Quantity × price</span>
            <span className="num font-semibold">
              {qtyOk
                ? `${formatNumber(q)} kg × ${taka(b.pricePerKg)} = ${taka(q * b.pricePerKg)}`
                : "-"}
            </span>
          </div>
          <div className="mt-1.5 flex justify-between">
            <span className="text-slate">Delivery charge</span>
            <span className="num font-semibold">{taka(b.deliveryCharge)}</span>
          </div>
          <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
            <span className="font-bold">Total amount</span>
            <span className="num font-display text-2xl font-bold text-pg">
              {qtyOk ? taka(q * b.pricePerKg + b.deliveryCharge) : "-"}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate">
            The final amount is confirmed by our server when you place the
            order.
          </p>
        </div>

        <Button
          type="submit"
          variant="gold"
          size="block"
          className="mt-5 flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70"
        >
          {loading && <Spinner />}
          <span>{loading ? "Creating your order…" : "Place Order"}</span>
        </Button>
      </fieldset>
    </form>
  );
}

function OrderCreated({
  order: o,
  onClose,
  onPaid,
  payingRef,
  stockMayHaveChanged,
}: {
  order: PlacedOrder;
  onClose: () => void;
  onPaid: (o: PaidOrder) => void;
  payingRef: RefObject<boolean>;
  stockMayHaveChanged: RefObject<boolean>;
}) {
  const { run, loading, error } = useMutation(payOrder);

  const onPay = async () => {
    if (payingRef.current) return;
    payingRef.current = true;
    stockMayHaveChanged.current = true;
    try {
      const res = await run(o.orderId);
      if (res) onPaid(res.data);
    } finally {
      payingRef.current = false;
    }
  };

  return (
    <div className="p-7 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-pg text-white">
        <Icon name="check" className="h-7 w-7" />
      </span>
      <h2
        id="mTitle"
        className="mt-4 font-display text-2xl font-semibold text-pg"
      >
        Order created
      </h2>
      <p className="mt-1 text-sm text-slate">
        Complete payment to confirm your pre-order.
      </p>

      {error && (
        <div
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-left text-sm text-red-800"
          role="alert"
        >
          {error}
        </div>
      )}

      <OrderSummary order={o} />

      <Button
        type="button"
        onClick={onPay}
        disabled={loading}
        variant="gold"
        size="block"
        className="mt-5 flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70"
      >
        {loading && <Spinner />}
        <span>
          {loading ? "Processing payment…" : `Pay Now ${taka(o.totalAmount)}`}
        </span>
      </Button>
      <button
        type="button"
        onClick={onClose}
        disabled={loading}
        className="mt-2 w-full rounded-lg py-2.5 text-sm font-semibold text-slate hover:bg-mist disabled:opacity-50"
      >
        Close
      </button>
    </div>
  );
}

function PaymentSuccess({
  order: o,
  onClose,
}: {
  order: PaidOrder;
  onClose: () => void;
}) {
  return (
    <div className="p-7 text-center" role="status">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-pg text-white">
        <Icon name="check" className="h-7 w-7" />
      </span>
      <h2
        id="mTitle"
        className="mt-4 font-display text-2xl font-semibold text-pg"
      >
        Payment successful
      </h2>
      <p className="mt-1 text-sm text-slate">Your pre-order is confirmed.</p>

      <OrderSummary order={o}>
        <div className="flex justify-between p-3">
          <dt className="text-slate">Payment method</dt>
          <dd className="font-bold">{o.cardType}</dd>
        </div>
      </OrderSummary>

      <Button
        type="button"
        onClick={onClose}
        variant="gold"
        size="block"
        className="mt-5"
      >
        Done
      </Button>
    </div>
  );
}

function OrderSummary({
  order: o,
  children,
}: {
  order: PlacedOrder;
  children?: ReactNode;
}) {
  return (
    <dl className="mt-5 divide-y divide-line rounded-xl border border-line text-left text-sm">
      <div className="flex justify-between gap-4 p-3">
        <dt className="text-slate">Transaction ID</dt>
        <dd className="num font-bold">{o.tranId}</dd>
      </div>
      <div className="flex justify-between p-3">
        <dt className="text-slate">Total amount</dt>
        <dd className="num font-bold text-pg">{taka(o.totalAmount)}</dd>
      </div>
      <div className="flex justify-between p-3">
        <dt className="text-slate">Order status</dt>
        <dd className="font-bold">{o.status}</dd>
      </div>
      <div className="flex justify-between p-3">
        <dt className="text-slate">Payment status</dt>
        <dd className="font-bold text-[#8A6204]">{o.paymentStatus}</dd>
      </div>
      {children}
    </dl>
  );
}
