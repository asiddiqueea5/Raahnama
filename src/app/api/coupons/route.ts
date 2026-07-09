import { NextResponse } from "next/server";
import { getCouponsByEmail, validateCoupon } from "@/lib/database/bookings";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email")?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const coupons = await getCouponsByEmail(email);
    return NextResponse.json({ coupons });
  } catch (error) {
    console.error("Coupon fetch failed:", error);
    return NextResponse.json({ error: "Failed to fetch coupons" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { couponCode, email, baseTotal } = body as {
      couponCode?: string;
      email?: string;
      baseTotal?: number;
    };

    if (!couponCode || !email || baseTotal == null) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const result = await validateCoupon(couponCode, email, baseTotal);
    if (!result.valid) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      couponCode: result.couponCode,
      rewardLabel: result.rewardLabel,
      discountType: result.discountType,
      discountValue: result.discountValue,
      discount: result.discount,
      totalAfterDiscount: result.totalAfterDiscount,
      expiryDate: result.expiryDate,
    });
  } catch (error) {
    console.error("Coupon validation failed:", error);
    return NextResponse.json({ error: "Failed to validate coupon" }, { status: 500 });
  }
}
