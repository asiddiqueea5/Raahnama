import { NextResponse } from "next/server";
import { generateScratchReward } from "@/lib/database/bookings";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { bookingId } = body as { bookingId?: string };

    if (!bookingId) {
      return NextResponse.json({ error: "Booking ID is required" }, { status: 400 });
    }

    const reward = await generateScratchReward(bookingId);
    return NextResponse.json(reward);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to generate reward";
    console.error("Reward generation failed:", error);
    return NextResponse.json({ error: message }, { status: message === "Booking not found" ? 404 : 500 });
  }
}
