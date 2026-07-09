import { isSupabaseConfigured } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase/server";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { calculateDiscount, generateInvoiceNumber } from "@/lib/rewards";
import { trips } from "@/content/site.content";

export type CreateBookingInput = {
  tripId: string;
  customerName: string;
  email: string;
  phone: string;
  travelDate: string;
  travelers: number;
  couponCode?: string;
  userId?: string;
};

export async function createBooking(input: CreateBookingInput) {
  const trip = trips.find((t) => t.id === input.tripId);
  if (!trip) throw new Error("Trip not found");

  const normalizedEmail = input.email.trim().toLowerCase();
  const basePrice = trip.priceFrom * input.travelers;
  let discount = 0;
  let appliedCouponCode: string | null = null;

  if (input.couponCode) {
    const validation = await validateCoupon(input.couponCode, normalizedEmail, basePrice);
    if (!validation.valid) throw new Error(validation.error);
    discount = validation.discount!;
    appliedCouponCode = validation.couponCode!;
  }

  const totalPrice = Math.max(basePrice - discount, 0);
  const invoiceNumber = generateInvoiceNumber();

  if (isSupabaseConfigured()) {
    const supabase = await createServiceClient();

    const { data: booking, error } = await supabase
      .from("bookings")
      .insert({
        user_id: input.userId ?? null,
        tour_slug: trip.id,
        tour_name: trip.name,
        customer_name: input.customerName.trim(),
        email: normalizedEmail,
        phone: input.phone.trim(),
        travel_date: input.travelDate,
        travelers: input.travelers,
        base_price: basePrice,
        discount,
        total_price: totalPrice,
        coupon_code: appliedCouponCode,
        status: "pending",
        payment_status: "unpaid",
        invoice_number: invoiceNumber,
      })
      .select()
      .single();

    if (error) throw error;

    if (appliedCouponCode) {
      await supabase
        .from("scratch_rewards")
        .update({
          used: true,
          used_at: new Date().toISOString(),
          used_on_booking_id: booking.id,
        })
        .eq("coupon_code", appliedCouponCode);
    }

    return formatBookingResponse(booking);
  }

  const booking = await db.$transaction(async (tx) => {
    const created = await tx.booking.create({
      data: {
        tripId: trip.id,
        tripName: trip.name,
        customerName: input.customerName.trim(),
        email: normalizedEmail,
        phone: input.phone.trim(),
        travelDate: input.travelDate,
        travelers: input.travelers,
        basePrice,
        discount,
        totalPrice,
        couponCode: appliedCouponCode,
        status: "confirmed",
      },
    });

    if (appliedCouponCode) {
      await tx.reward.update({
        where: { couponCode: appliedCouponCode },
        data: { used: true, usedAt: new Date(), usedOnBookingId: created.id },
      });
    }

    return created;
  });

  return {
    id: booking.id,
    tripId: booking.tripId,
    tripName: booking.tripName,
    customerName: booking.customerName,
    email: booking.email,
    travelers: booking.travelers,
    basePrice: booking.basePrice,
    discount: booking.discount,
    totalPrice: booking.totalPrice,
    couponCode: booking.couponCode,
    status: booking.status,
    paymentStatus: "unpaid",
    invoiceNumber: null,
    createdAt: booking.createdAt.toISOString(),
  };
}

export async function getBookingById(id: string) {
  if (isSupabaseConfigured()) {
    const supabase = await createServiceClient();
    const { data, error } = await supabase
  .from("bookings")
  .select("*, scratch_rewards(*)")
  .eq("id", id)
  .single();

console.log("BOOKING:", data);
console.log("ERROR:", error);
    if (error || !data) return null;
    return {
      ...formatBookingResponse(data),
      hasReward: Boolean(data.scratch_rewards),
    };
  }

  const booking = await db.booking.findUnique({ where: { id }, include: { reward: true } });
  if (!booking) return null;

  return {
    id: booking.id,
    tripId: booking.tripId,
    tripName: booking.tripName,
    customerName: booking.customerName,
    email: booking.email,
    travelers: booking.travelers,
    basePrice: booking.basePrice,
    discount: booking.discount,
    totalPrice: booking.totalPrice,
    couponCode: booking.couponCode,
    status: booking.status,
    paymentStatus: "unpaid",
    invoiceNumber: null,
    createdAt: booking.createdAt.toISOString(),
    hasReward: Boolean(booking.reward),
  };
}

export async function validateCoupon(couponCode: string, email: string, baseTotal: number) {
  const code = couponCode.toUpperCase();
  const normalizedEmail = email.trim().toLowerCase();

  if (isSupabaseConfigured()) {
    const supabase = await createServiceClient();
    const { data: reward } = await supabase
      .from("scratch_rewards")
      .select("*")
      .eq("coupon_code", code)
      .single();

    if (!reward) return { valid: false as const, error: "Invalid coupon code" };
    if (reward.email !== normalizedEmail) return { valid: false as const, error: "This coupon belongs to a different email address" };
    if (reward.used) return { valid: false as const, error: "This coupon has already been used" };
    if (new Date(reward.expiry_date).getTime() <= Date.now()) return { valid: false as const, error: "This coupon has expired" };

    const discount = calculateDiscount(baseTotal, reward.discount_type, reward.discount_value);
    return {
      valid: true as const,
      couponCode: reward.coupon_code,
      rewardLabel: reward.reward_label,
      discountType: reward.discount_type,
      discountValue: reward.discount_value,
      discount,
      totalAfterDiscount: Math.max(baseTotal - discount, 0),
      expiryDate: reward.expiry_date,
    };
  }

  const reward = await db.reward.findUnique({ where: { couponCode: code } });
  if (!reward) return { valid: false as const, error: "Invalid coupon code" };
  if (reward.email !== normalizedEmail) return { valid: false as const, error: "This coupon belongs to a different email address" };
  if (reward.used) return { valid: false as const, error: "This coupon has already been used" };
  if (reward.expiryDate.getTime() <= Date.now()) return { valid: false as const, error: "This coupon has expired" };

  const discount = calculateDiscount(baseTotal, reward.discountType as "percent" | "flat", reward.discountValue);
  return {
    valid: true as const,
    couponCode: reward.couponCode,
    rewardLabel: reward.rewardLabel,
    discountType: reward.discountType,
    discountValue: reward.discountValue,
    discount,
    totalAfterDiscount: Math.max(baseTotal - discount, 0),
    expiryDate: reward.expiryDate.toISOString(),
  };
}

export async function getCouponsByEmail(email: string) {
  const normalized = email.trim().toLowerCase();
  if (!normalized.includes("@")) return [];

  if (isSupabaseConfigured()) {
    const supabase = await createServiceClient();
    const { data } = await supabase
      .from("scratch_rewards")
      .select("*")
      .eq("email", normalized)
      .eq("used", false)
      .gt("expiry_date", new Date().toISOString())
      .order("expiry_date", { ascending: true });
    return (data ?? []).map((r) => ({
      id: r.id,
      couponCode: r.coupon_code,
      rewardLabel: r.reward_label,
      discountType: r.discount_type,
      discountValue: r.discount_value,
      expiryDate: r.expiry_date,
    }));
  }

  const rewards = await db.reward.findMany({ where: { email: normalized, used: false } });
  return rewards
    .filter((r) => r.expiryDate.getTime() > Date.now())
    .map((r) => ({
      id: r.id,
      couponCode: r.couponCode,
      rewardLabel: r.rewardLabel,
      discountType: r.discountType,
      discountValue: r.discountValue,
      expiryDate: r.expiryDate.toISOString(),
    }));
}

export async function generateScratchReward(bookingId: string) {
  if (isSupabaseConfigured()) {
    const supabase = await createServiceClient();
    const { data: booking } = await supabase.from("bookings").select("*").eq("id", bookingId).single();
    if (!booking) throw new Error("Booking not found");

    const { data: existing } = await supabase
      .from("scratch_rewards")
      .select("*")
      .eq("booking_id", bookingId)
      .single();

    if (existing) return formatRewardResponse(existing);

    const { pickRewardTier, generateCouponCode, getRewardExpiryDate } = await import("@/lib/rewards");
    const tier = pickRewardTier();
    let couponCode = generateCouponCode();

    const { data: reward, error } = await supabase
      .from("scratch_rewards")
      .insert({
        booking_id: bookingId,
        user_id: booking.user_id,
        email: booking.email,
        coupon_code: couponCode,
        reward_type: tier.rewardType,
        reward_label: tier.rewardLabel,
        discount_type: tier.discountType,
        discount_value: tier.discountValue,
        special_reward: tier.specialReward ?? null,
        expiry_date: getRewardExpiryDate(30).toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return formatRewardResponse(reward);
  }

  const { pickRewardTier, generateCouponCode, getRewardExpiryDate } = await import("@/lib/rewards");
  const booking = await db.booking.findUnique({ where: { id: bookingId }, include: { reward: true } });
  if (!booking) throw new Error("Booking not found");
  if (booking.reward) {
    return {
      id: booking.reward.id,
      couponCode: booking.reward.couponCode,
      rewardType: booking.reward.rewardType,
      rewardLabel: booking.reward.rewardLabel,
      discountType: booking.reward.discountType,
      discountValue: booking.reward.discountValue,
      expiryDate: booking.reward.expiryDate.toISOString(),
    };
  }

  const tier = pickRewardTier();
  const reward = await db.reward.create({
    data: {
      bookingId: booking.id,
      email: booking.email,
      couponCode: generateCouponCode(),
      rewardType: tier.rewardType,
      rewardLabel: tier.rewardLabel,
      discountType: tier.discountType,
      discountValue: tier.discountValue,
      expiryDate: getRewardExpiryDate(30),
    },
  });

  return {
    id: reward.id,
    couponCode: reward.couponCode,
    rewardType: reward.rewardType,
    rewardLabel: reward.rewardLabel,
    discountType: reward.discountType,
    discountValue: reward.discountValue,
    expiryDate: reward.expiryDate.toISOString(),
  };
}

function formatBookingResponse(b: Record<string, unknown>) {
  return {
    id: String(b.id),
    tripId: String(b.tour_slug ?? b.tripId ?? ""),
    tripName: String(b.tour_name ?? b.tripName ?? ""),
    customerName: String(b.customer_name ?? b.customerName ?? ""),
    email: String(b.email),
    travelers: Number(b.travelers),
    basePrice: Number(b.base_price ?? b.basePrice),
    discount: Number(b.discount),
    totalPrice: Number(b.total_price ?? b.totalPrice),
    couponCode: (b.coupon_code ?? b.couponCode) as string | null,
    status: String(b.status ?? "pending"),
    paymentStatus: String(b.payment_status ?? "unpaid"),
    invoiceNumber: (b.invoice_number as string) ?? null,
    createdAt: String(b.created_at ?? b.createdAt),
  };
}

function formatRewardResponse(r: Record<string, unknown>) {
  return {
    id: String(r.id),
    couponCode: String(r.coupon_code ?? r.couponCode),
    rewardType: String(r.reward_type ?? r.rewardType),
    rewardLabel: String(r.reward_label ?? r.rewardLabel),
    discountType: String(r.discount_type ?? r.discountType),
    discountValue: Number(r.discount_value ?? r.discountValue),
    specialReward: (r.special_reward as string) ?? null,
    expiryDate: String(r.expiry_date ?? r.expiryDate),
  };
}

export async function getAuthenticatedUserId() {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user?.id ?? null;
}
