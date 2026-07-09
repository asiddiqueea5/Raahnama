import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { getSessionUser } from "@/lib/auth/actions";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export default async function ScratchCardsPage() {
  const session = await getSessionUser();
  let cards: Array<Record<string, unknown>> = [];

  if (isSupabaseConfigured() && session?.user?.email) {
    const supabase = await createServiceClient();
    const { data } = await supabase
      .from("scratch_rewards")
      .select("*")
      .eq("email", session.user.email)
      .order("created_at", { ascending: false });
    cards = data ?? [];
  }

  return (
    <div className="mx-auto max-w-4xl">
      <CardHeader title="Scratch Cards Won" description="Your earned rewards from completed bookings" />
      {cards.length === 0 ? (
        <Card glass className="text-center text-slate/60">No scratch cards yet. Book a trip to earn one!</Card>
      ) : (
        <div className="space-y-4">
          {cards.map((c) => (
            <Card key={String(c.id)} glass>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-lg text-forest">{String(c.reward_label)}</p>
                  <p className="font-mono text-sm text-pine">{String(c.coupon_code)}</p>
                </div>
                <Link href={`/book/confirmation/${c.booking_id}`} className="text-sm text-pine hover:underline">
                  View card
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
