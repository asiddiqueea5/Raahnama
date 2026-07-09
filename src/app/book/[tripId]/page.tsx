import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking-form";
import { trips } from "@/content/site.content";

type PageProps = {
  params: Promise<{ tripId: string }>;
};

export async function generateStaticParams() {
  return trips.map((trip) => ({ tripId: trip.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { tripId } = await params;
  const trip = trips.find((t) => t.id === tripId);
  if (!trip) return { title: "Book a trip" };
  return {
    title: `Book ${trip.name} | Raahnamatrips`,
    description: `Book ${trip.name} — ${trip.duration} from ${trip.location}`,
  };
}

export default async function BookTripPage({ params }: PageProps) {
  const { tripId } = await params;
  const trip = trips.find((t) => t.id === tripId);
  if (!trip) notFound();

  return (
    <div className="min-h-screen bg-cream pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-pine hover:underline"
        >
          ← {trip.name}
        </Link>
        <BookingForm trip={trip} />
      </div>
    </div>
  );
}
