import { Card, CardHeader } from "@/components/ui/card";
import { getSessionUser } from "@/lib/auth/actions";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { cn } from "@/lib/utils";

export default async function CouponsPage() {
  const session = await getSessionUser();
  let coupons: Array<Record<string, unknown>> = [];

  if (isSupabaseConfigured() && session?.user?.email) {
    const supabase = await createServiceClient();
    const { data } = await supabase
      .from("scratch_rewards")
      .select("*")
      .eq("email", session.user.email)
      .order("created_at", { ascending: false });
    coupons = data ?? [];
  }

  return (
    <div className="mx-auto max-w-4xl">
      <CardHeader title="My Coupons" description="Rewards earned from scratch cards" />
      <div className="grid gap-4 sm:grid-cols-2">
        {coupons.length === 0 ? (
          <Card glass className="col-span-full text-center text-slate/60">
            Complete a booking to earn scratch card rewards.
          </Card>
        ) : (
          coupons.map((c) => {
            const expired = new Date(String(c.expiry_date)) < new Date();
            const used = Boolean(c.used);
            return (
              <Card key={String(c.id)} glass>
                <p className="font-display text-lg text-forest">{String(c.reward_label)}</p>
                <p className="mt-2 font-mono text-sm tracking-wider text-pine">{String(c.coupon_code)}</p>
                <p className="mt-2 text-xs text-slate/55">
                  Expires {new Date(String(c.expiry_date)).toLocaleDateString("en-IN")}
                </p>
                <span
                  className={cn(
                    "mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium",
                    used ? "bg-slate/10 text-slate/60" : expired ? "bg-red-100 text-red-700" : "bg-pine/15 text-pine"
                  )}
                >
                  {used ? "Used" : expired ? "Expired" : "Active"}
                </span>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
