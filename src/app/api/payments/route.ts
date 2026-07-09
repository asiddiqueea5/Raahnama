import { NextResponse } from "next/server";
import { createRazorpayOrder, getRazorpayKeyId, verifyRazorpaySignature } from "@/lib/razorpay";
import { isSupabaseConfigured, isRazorpayConfigured } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { bookingId } = await request.json();
    if (!bookingId) {
      return NextResponse.json({ error: "Booking ID required" }, { status: 400 });
    }

    if (!isRazorpayConfigured()) {
      return NextResponse.json({
        skipPayment: true,
        message: "Razorpay not configured — booking confirmed without payment",
      });
    }

    let totalPrice = 0;
    let receipt = bookingId;

    if (isSupabaseConfigured()) {
      const supabase = await createServiceClient();
      const { data: booking } = await supabase
        .from("bookings")
        .select("total_price")
        .eq("id", bookingId)
        .single();
      if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
      totalPrice = booking.total_price;
    } else {
      const booking = await db.booking.findUnique({ where: { id: bookingId } });
      if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });
      totalPrice = booking.totalPrice;
      receipt = booking.id;
    }

    const order = await createRazorpayOrder(totalPrice * 100, receipt);

    if (isSupabaseConfigured()) {
      const supabase = await createServiceClient();
      await supabase.from("bookings").update({ razorpay_order_id: order.id }).eq("id", bookingId);
      await supabase.from("payments").insert({
        booking_id: bookingId,
        amount: totalPrice,
        razorpay_order_id: order.id,
        status: "created",
      });
    }

    return NextResponse.json({
      orderId: order.id,
      amount: totalPrice * 100,
      currency: "INR",
      keyId: getRazorpayKeyId(),
    });
  } catch (error) {
    console.error("Payment order creation failed:", error);
    return NextResponse.json({ error: "Failed to create payment order" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { bookingId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!bookingId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    const valid = verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!valid) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      const supabase = await createServiceClient();
      await supabase
        .from("bookings")
        .update({
          status: "confirmed",
          payment_status: "paid",
          razorpay_payment_id,
          updated_at: new Date().toISOString(),
        })
        .eq("id", bookingId);

      await supabase
        .from("payments")
        .update({
          status: "paid",
          razorpay_payment_id,
          razorpay_signature,
        })
        .eq("razorpay_order_id", razorpay_order_id);
    } else {
      await db.booking.update({
        where: { id: bookingId },
        data: { status: "confirmed" },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Payment verification failed:", error);
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 });
  }
}
