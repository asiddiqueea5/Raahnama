import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validations";
import { createBooking, getAuthenticatedUserId } from "@/lib/database/bookings";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("BODY RECEIVED:", body);
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
  console.log("========= ZOD ERROR =========");
  console.log(parsed.error.issues);
  console.log("=============================");

  return NextResponse.json(
    {
      error: parsed.error.issues[0]?.message ?? "Invalid input",
    },
    { status: 400 }
  );
}

    const userId = await getAuthenticatedUserId();

    const booking = await createBooking({
      ...parsed.data,
      couponCode: parsed.data.couponCode ?? undefined,
      userId: userId ?? undefined,
    });

    return NextResponse.json(booking);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create booking";
    const status = message === "Trip not found" ? 404 : message.includes("coupon") || message.includes("Coupon") ? 400 : 500;
    console.error("Booking creation failed:", error);
    return NextResponse.json({ error: message }, { status });
  }
}
