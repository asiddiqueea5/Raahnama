"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CouponPicker } from "@/components/coupon-picker";
import type { Trip } from "@/content/site.content";
import { getStoredGuestEmail, storeGuestEmail } from "@/lib/booking-client";
import { cn, formatPrice } from "@/lib/utils";

type BookingFormProps = {
  trip: Trip;
};

export function BookingForm({ trip }: BookingFormProps) {
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState(() => getStoredGuestEmail() ?? "");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const baseTotal = useMemo(() => trip.priceFrom * travelers, [trip.priceFrom, travelers]);
  const totalPrice = Math.max(baseTotal - discount, 0);

  const minDate = new Date().toISOString().split("T")[0];

  const handleCouponSelect = (code: string | null, amount: number) => {
    setSelectedCoupon(code);
    setDiscount(amount);
  };

  const clearCoupon = () => {
    setSelectedCoupon(null);
    setDiscount(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripId: trip.id,
          customerName,
          email,
          phone,
          travelDate,
          travelers,
          couponCode: selectedCoupon,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Booking failed");

      storeGuestEmail(email);
      router.push(`/book/confirmation/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_380px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-3xl border border-sand bg-white"
      >
        <div className="relative aspect-[16/7]">
          <Image src={trip.image} alt={trip.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/80 to-transparent" />
          <div className="absolute bottom-0 p-6 text-cream">
            <p className="text-xs uppercase tracking-[0.2em] text-cream/70">{trip.location}</p>
            <h1 className="font-display mt-2 text-3xl md:text-4xl">{trip.name}</h1>
            <p className="mt-1 text-sm text-cream/80">{trip.duration} · {trip.difficulty}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.16em] text-slate/55">Full name</span>
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm outline-none focus:border-pine"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-[0.16em] text-slate/55">Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => {
                  clearCoupon();
                  setEmail(e.target.value);
                }}
                className="mt-2 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm outline-none focus:border-pine"
                placeholder="you@example.com"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-[0.16em] text-slate/55">Phone</span>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-2 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm outline-none focus:border-pine"
                placeholder="+91 98765 43210"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-[0.16em] text-slate/55">Travel date</span>
              <input
                required
                type="date"
                min={minDate}
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="mt-2 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm outline-none focus:border-pine"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs uppercase tracking-[0.16em] text-slate/55">Travelers</span>
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  clearCoupon();
                  setTravelers((n) => Math.max(1, n - 1));
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-sand bg-cream text-lg text-forest"
              >
                −
              </button>
              <span className="min-w-[3rem] text-center text-lg font-medium text-forest">{travelers}</span>
              <button
                type="button"
                onClick={() => {
                  clearCoupon();
                  setTravelers((n) => Math.min(50, n + 1));
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-sand bg-cream text-lg text-forest"
              >
                +
              </button>
              <span className="text-sm text-slate/55">person{travelers > 1 ? "s" : ""}</span>
            </div>
          </label>

          <CouponPicker
            key={`${email}-${baseTotal}`}
            email={email}
            baseTotal={baseTotal}
            selectedCoupon={selectedCoupon}
            onSelect={handleCouponSelect}
          />

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className={cn(
              "w-full rounded-full bg-forest py-4 text-sm font-medium tracking-wide text-cream transition hover:bg-pine",
              submitting && "opacity-70"
            )}
          >
            {submitting ? "Confirming booking…" : "Confirm booking"}
          </button>
        </form>
      </motion.div>

      <motion.aside
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="h-fit rounded-3xl border border-sand bg-cream p-6 lg:sticky lg:top-24"
      >
        <p className="text-xs uppercase tracking-[0.18em] text-pine">Price summary</p>
        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between text-slate/70">
            <span>{formatPrice(trip.priceFrom)} × {travelers}</span>
            <span>{formatPrice(baseTotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-pine">
              <span>Coupon discount</span>
              <span>−{formatPrice(discount)}</span>
            </div>
          )}
          <div className="border-t border-sand pt-3">
            <div className="flex items-end justify-between">
              <span className="text-slate/60">Total</span>
              <span className="font-display text-3xl text-forest">{formatPrice(totalPrice)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-white p-4 text-sm text-slate/65">
          <p className="font-medium text-forest">Scratch & Win reward</p>
          <p className="mt-2">
            Complete this booking to unlock a scratch card with an exclusive coupon for your next
            trip.
          </p>
        </div>

        <Link
          href="/#trips"
          className="mt-6 inline-block text-sm text-pine underline-offset-2 hover:underline"
        >
          ← Back to all trips
        </Link>
      </motion.aside>
    </div>
  );
}
