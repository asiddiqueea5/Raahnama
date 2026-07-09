import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { getSessionUser } from "@/lib/auth/actions";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { formatPrice, cn } from "@/lib/utils";

export default async function BookingsPage() {
  const session = await getSessionUser();
  let bookings: Array<Record<string, unknown>> = [];

  if (isSupabaseConfigured() && session?.user) {
    const supabase = await createServiceClient();
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .or(`user_id.eq.${session.user.id},email.eq.${session.user.email}`)
      .order("created_at", { ascending: false });
    bookings = data ?? [];
  }

  const statusColors: Record<string, string> = {
    pending: "bg-amber/15 text-amber",
    confirmed: "bg-pine/15 text-pine",
    completed: "bg-forest/15 text-forest",
    cancelled: "bg-red-100 text-red-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="mx-auto max-w-4xl">
      <CardHeader title="My Bookings" description="View upcoming and past trip bookings" />
      {bookings.length === 0 ? (
        <Card glass className="text-center">
          <p className="text-slate/60">No bookings yet.</p>
          <Link href="/#trips" className="mt-4 inline-block text-sm text-pine hover:underline">
            Browse trips →
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <Card key={String(b.id)} glass>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl text-forest">{String(b.tour_name)}</h3>
                  <p className="mt-1 text-sm text-slate/60">
                    {String(b.travel_date)} · {Number(b.travelers)} travellers
                  </p>
                  {b.invoice_number ? (
                    <p className="mt-1 font-mono text-xs text-slate/50">Invoice: {String(b.invoice_number)}</p>
                  ) : null}
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl text-forest">{formatPrice(Number(b.total_price))}</p>
                  <span className={cn("mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium capitalize", statusColors[String(b.status)] ?? "bg-sand text-forest")}>
                    {String(b.status)}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex gap-3">
                <Link
                  href={`/book/confirmation/${b.id}`}
                  className="text-sm text-pine hover:underline"
                >
                  View details
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
