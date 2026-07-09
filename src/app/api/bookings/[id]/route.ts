import { NextResponse } from "next/server";
import { getBookingById } from "@/lib/database/bookings";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const booking = await getBookingById(id);

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(booking);
  } catch (error) {
    console.error("Booking fetch failed:", error);
    return NextResponse.json({ error: "Failed to fetch booking" }, { status: 500 });
  }
}
