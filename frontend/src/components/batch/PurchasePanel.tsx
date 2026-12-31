"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TubeProgress } from "@/components/ui/ProgressBar";
import { useAuth } from "@/context/AuthContext";
import { bookedKg, formatNumber, isSoldOut, percentBooked, taka } from "@/lib/format";
import { delay } from "@/lib/style";
import type { Batch } from "@/types";
import { OrderModal } from "./OrderModal";

/** Right column of the detail page: price, stock gauge and the Pre-Order button. */
export function PurchasePanel({ batch: b }: { batch: Batch }) {
  const { isLoggedIn } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [askedToLogin, setAskedToLogin] = useState(false);

  const sold = isSoldOut(b);
  const booked = bookedKg(b);
  const pct = percentBooked(b);

  const onOrder = () => (isLoggedIn ? setModalOpen(true) : setAskedToLogin(true));

  return (
    <aside className="enter lg:sticky lg:top-24" style={delay(140)} aria-label="Purchase box">
      <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-slate">Price per kg</p>
        <p className="mt-1 flex items-baseline gap-1.5">
          <span className="num font-display text-4xl font-bold text-pg">{taka(b.pricePerKg)}</span>
          <span className="text-slate">/ kg</span>
        </p>

        <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
          <div className="flex justify-between py-3">
            <dt className="text-slate">Minimum order</dt>
            <dd className="num font-bold">{b.minOrderKg} kg</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="text-slate">Delivery charge</dt>
            <dd className="num font-bold">{taka(b.deliveryCharge)}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <div className="flex items-end justify-between text-sm">
            <span className="num">
              <b className="text-lg text-ink">{formatNumber(b.availableKg)}</b>
              <span className="text-slate"> / {formatNumber(b.totalKg)} kg available</span>
            </span>
            <span className="num font-semibold text-[#8A6204]">{pct}% booked</span>
          </div>
          <TubeProgress booked={booked} total={b.totalKg} percent={pct} />
          <p className="num mt-2 text-xs text-slate">
            <b className="text-pg">{formatNumber(booked)} kg</b> booked by other buyers
          </p>
        </div>

        <Button
          variant={sold ? "muted" : "gold"}
          size="block"
          raised={!sold}
          className={sold ? "mt-6" : "mt-6 shadow-md"}
          disabled={sold}
          aria-disabled={sold}
          onClick={onOrder}
        >
          {sold ? "Sold Out" : "Pre-Order"}
        </Button>

        {askedToLogin && !isLoggedIn && (
          <p className="mt-3 rounded-lg bg-gold/10 px-3 py-2 text-sm text-[#6B4A04]" role="alert">
            Please{" "}
            <Link className="font-bold underline" href="/login">
              log in
            </Link>{" "}
            to place a pre-order. New here?{" "}
            <Link className="font-bold underline" href="/register">
              Register
            </Link>
            .
          </p>
        )}

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate">
          <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-pg" />
          Secure payment with SSLCommerz. Delivered after harvest. Refunded in full if the harvest fails.
        </p>
      </div>

      <OrderModal batch={b} open={modalOpen} onClose={() => setModalOpen(false)} />
    </aside>
  );
}
