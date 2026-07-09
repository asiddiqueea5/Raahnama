import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { formatPrice, cn } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/card";

export default async function AdminBookingsPage() {
  let bookings: Array<Record<string, unknown>> = [];

  if (isSupabaseConfigured()) {
    const supabase = await createServiceClient();
    const { data } = await supabase.from("bookings").select("*").order("created_at", { ascending: false });
    bookings = data ?? [];
  }

  return (
    <div className="mx-auto max-w-5xl">
      <CardHeader title="Manage Bookings" description="Approve, reject, or update booking status" />
      <div className="space-y-3">
        {bookings.length === 0 ? (
          <Card glass className="text-center text-slate/60">No bookings in database yet.</Card>
        ) : (
          bookings.map((b) => (
            <Card key={String(b.id)} glass>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-forest">{String(b.tour_name)}</p>
                  <p className="text-sm text-slate/60">{String(b.customer_name)} · {String(b.email)}</p>
                  <p className="text-xs text-slate/50">{String(b.travel_date)} · {Number(b.travelers)} pax</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl text-forest">{formatPrice(Number(b.total_price))}</p>
                  <p className={cn("mt-1 text-xs capitalize", b.payment_status === "paid" ? "text-pine" : "text-amber")}>
                    {String(b.payment_status)} · {String(b.status)}
                  </p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
