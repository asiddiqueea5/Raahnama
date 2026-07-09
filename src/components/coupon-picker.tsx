"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { formatPrice, cn } from "@/lib/utils";
import type { CouponSummary } from "@/lib/booking-client";
import { storeGuestEmail } from "@/lib/booking-client";

type CouponPickerProps = {
  email: string;
  baseTotal: number;
  selectedCoupon: string | null;
  onSelect: (couponCode: string | null, discount: number) => void;
};

export function CouponPicker({ email, baseTotal, selectedCoupon, onSelect }: CouponPickerProps) {
  const normalizedEmail = email.trim().toLowerCase();
  const emailIsValid = normalizedEmail.includes("@");
  

  const [coupons, setCoupons] = useState<CouponSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [manualCode, setManualCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [validating, setValidating] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const autoApplied = useRef(false);
  const requestId = useRef(0);

  const applyCoupon = useCallback(
    async (code: string, userEmail?: string) => {
      const targetEmail = (userEmail ?? normalizedEmail).trim().toLowerCase();
      if (!targetEmail.includes("@")) {
        setError("Enter your email first to apply a coupon");
        return;
      }

      setValidating(true);
      setError(null);

      try {
        const res = await fetch("/api/coupons", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            couponCode: code,
            email: targetEmail,
            baseTotal,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Invalid coupon");

        onSelect(data.couponCode, data.discount);
        setAppliedDiscount(data.discount);
        setManualCode("");
      } catch (err) {
        onSelect(null, 0);
        setAppliedDiscount(0);
        setError(err instanceof Error ? err.message : "Could not apply coupon");
      } finally {
        setValidating(false);
      }
    },
    [baseTotal, normalizedEmail, onSelect]
  );

  useEffect(() => {
    autoApplied.current = false;

    if (!emailIsValid) {
      return;
    }

    const currentRequest = ++requestId.current;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/coupons?email=${encodeURIComponent(normalizedEmail)}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed to load coupons");
        if (currentRequest !== requestId.current) return;

        setCoupons(data.coupons);
        storeGuestEmail(normalizedEmail);

        if (data.coupons.length === 1 && !autoApplied.current) {
          autoApplied.current = true;
          await applyCoupon(data.coupons[0].couponCode, normalizedEmail);
        }
      } catch (err) {
        if (currentRequest !== requestId.current) return;
        setCoupons([]);
        setError(err instanceof Error ? err.message : "Could not load coupons");
      } finally {
        if (currentRequest === requestId.current) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      window.clearTimeout(timer);
    };
  }, [applyCoupon, emailIsValid, normalizedEmail]);

  const handleSelectCoupon = (code: string) => {
    if (selectedCoupon === code) {
      onSelect(null, 0);
      setAppliedDiscount(0);
      return;
    }
    applyCoupon(code);
  };

  const statusMessage = !emailIsValid
    ? "Enter your email to detect saved coupons"
    : loading
      ? "Checking for your rewards…"
      : coupons.length > 0
        ? `${coupons.length} valid coupon${coupons.length > 1 ? "s" : ""} found`
        : "No valid coupons for this email yet";

  return (
    <div className="rounded-2xl border border-sand bg-white/80 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-pine">Rewards & coupons</p>
          <p className="mt-1 text-sm text-slate/65">{statusMessage}</p>
        </div>
        {loading && (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-pine/20 border-t-pine" />
        )}
      </div>

      {emailIsValid && coupons.length > 0 && (
        <ul className="mt-4 space-y-2">
          {coupons.map((coupon) => {
            const isSelected = selectedCoupon === coupon.couponCode;
            return (
              <li key={coupon.id}>
                <button
                  type="button"
                  onClick={() => handleSelectCoupon(coupon.couponCode)}
                  disabled={validating}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition",
                    isSelected
                      ? "border-pine bg-pine/10 ring-1 ring-pine/30"
                      : "border-sand bg-cream hover:border-pine/40"
                  )}
                >
                  <div>
                    <p className="text-sm font-medium text-forest">{coupon.rewardLabel}</p>
                    <p className="mt-0.5 font-mono text-xs text-slate/55">{coupon.couponCode}</p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-medium",
                      isSelected ? "bg-pine text-cream" : "bg-sand text-forest"
                    )}
                  >
                    {isSelected ? "Applied" : "Apply"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={manualCode}
          onChange={(e) => setManualCode(e.target.value.toUpperCase())}
          placeholder="Enter coupon code"
          className="flex-1 rounded-xl border border-sand bg-cream px-4 py-2.5 text-sm uppercase tracking-wide outline-none focus:border-pine"
        />
        <button
          type="button"
          onClick={() => manualCode && applyCoupon(manualCode)}
          disabled={!manualCode || validating}
          className="rounded-xl bg-forest px-4 py-2.5 text-sm font-medium text-cream transition hover:bg-pine disabled:opacity-50"
        >
          Apply
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {selectedCoupon && appliedDiscount > 0 && (
        <p className="mt-3 text-sm text-pine">
          Coupon applied — you save {formatPrice(appliedDiscount)} on this booking.
        </p>
      )}
    </div>
  );
}
