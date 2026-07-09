"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScratchCard } from "@/components/scratch-card";
import { siteConfig } from "@/config/site.config";
import type { BookingResponse, RewardResponse } from "@/lib/booking-client";
import { formatPrice } from "@/lib/utils";

type BookingConfirmationProps = {
  bookingId: string;
};

export function BookingConfirmation({ bookingId }: BookingConfirmationProps) {
  const [booking, setBooking] = useState<BookingResponse | null>(null);
  const [reward, setReward] = useState<RewardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const bookingRes = await fetch(`/api/bookings/${bookingId}`);
        const bookingData = await bookingRes.json();
        if (!bookingRes.ok) throw new Error(bookingData.error ?? "Booking not found");
        setBooking(bookingData);

        const rewardRes = await fetch("/api/rewards", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookingId }),
        });
        const rewardData = await rewardRes.json();
        if (!rewardRes.ok) throw new Error(rewardData.error ?? "Could not generate reward");
        setReward(rewardData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-pine/20 border-t-pine" />
        <p className="text-sm text-slate/60">Preparing your reward…</p>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="mx-auto max-w-md rounded-3xl border border-sand bg-white p-8 text-center">
        <p className="text-red-600">{error ?? "Booking not found"}</p>
        <Link href="/#trips" className="mt-4 inline-block text-sm text-pine hover:underline">
          Back to trips
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 rounded-3xl border border-sand bg-white p-6 text-center md:p-8"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pine/15 text-2xl">
          ✓
        </div>
        <h1 className="font-display mt-4 text-3xl text-forest md:text-4xl">Booking confirmed!</h1>
        <p className="mt-2 text-slate/65">
          {booking.tripName} · {booking.travelers} traveler{booking.travelers > 1 ? "s" : ""}
        </p>
        <p className="mt-1 font-display text-2xl text-forest">{formatPrice(booking.totalPrice)}</p>
        {booking.discount > 0 && (
          <p className="mt-1 text-sm text-pine">
            You saved {formatPrice(booking.discount)} with coupon {booking.couponCode}
          </p>
        )}
        <p className="mt-4 text-sm text-slate/55">
          Confirmation sent to {booking.email}. Our team will reach out on WhatsApp shortly.
        </p>
        <a
          href={siteConfig.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-full bg-forest px-6 py-3 text-sm font-medium text-cream transition hover:bg-pine"
        >
          Message us on WhatsApp
        </a>
      </motion.div>

      {reward && <ScratchCard reward={reward} />}

      <div className="mt-10 text-center">
        <Link
          href="/#trips"
          className="text-sm text-pine underline-offset-2 hover:underline"
        >
          Book another adventure →
        </Link>
      </div>
    </div>
  );
}
