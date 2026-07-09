import Link from "next/link";
import { BookingConfirmation } from "@/components/booking-confirmation";

type PageProps = {
  params: Promise<{ bookingId: string }>;
};

export async function generateMetadata() {
  return {
    title: "Booking confirmed | Raahnamatrips",
    description: "Your trip is booked. Scratch to reveal your exclusive reward.",
  };
}

export default async function BookingConfirmationPage({ params }: PageProps) {
  const { bookingId } = await params;

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-pine hover:underline"
        >
          ← Home
        </Link>
        <BookingConfirmation bookingId={bookingId} />
      </div>
    </div>
  );
}
