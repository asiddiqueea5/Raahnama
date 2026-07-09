import Link from "next/link";
import { Calendar, Gift, Ticket, Bell } from "lucide-react";
import { Card, StatCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getSessionUser } from "@/lib/auth/actions";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { formatPrice } from "@/lib/utils";

async function getDashboardData(userId: string, email: string) {
  if (!isSupabaseConfigured()) {
    return { bookings: [], rewards: [], notifications: [] };
  }

  try {
    const supabase = await createServiceClient();
    const [bookings, rewards, notifications] = await Promise.all([
      supabase.from("bookings").select("*").or(`user_id.eq.${userId},email.eq.${email}`).order("created_at", { ascending: false }).limit(5),
      supabase.from("scratch_rewards").select("*").eq("email", email).order("created_at", { ascending: false }).limit(5),
      supabase.from("notifications").select("*").eq("user_id", userId).eq("read", false).limit(5),
    ]);
    return {
      bookings: bookings.data ?? [],
      rewards: rewards.data ?? [],
      notifications: notifications.data ?? [],
    };
  } catch {
    return { bookings: [], rewards: [], notifications: [] };
  }
}

export default async function DashboardPage() {
  const session = await getSessionUser();
  const email = session?.user?.email ?? "";
  const userId = session?.user?.id ?? "";

  const { bookings, rewards, notifications } = await getDashboardData(userId, email);

  const upcoming = bookings.filter((b) =>
    ["pending", "confirmed"].includes(b.status) && new Date(b.travel_date) >= new Date()
  );
  const activeCoupons = rewards.filter((r) => !r.used && new Date(r.expiry_date) > new Date());

  return (
    <div className="mx-auto max-w-6xl">
      

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
  label="Total Bookings"
  value={bookings.length}
  trend="+12% this month"
  icon={<Calendar className="h-5 w-5" />}
/>

<StatCard
  label="Upcoming Trips"
  value={upcoming.length}
  trend="Ready to travel"
  icon={<Calendar className="h-5 w-5" />}
/>

<StatCard
  label="Active Coupons"
  value={activeCoupons.length}
  trend="Available now"
  icon={<Ticket className="h-5 w-5" />}
/>

<StatCard
  label="Scratch Cards"
  value={rewards.length}
  trend="Keep exploring"
  icon={<Gift className="h-5 w-5" />}
/>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card glass>
          <h2 className="font-display text-xl text-forest">Recent Bookings</h2>
          {bookings.length === 0 ? (
            <p className="mt-4 text-sm text-slate/60">No bookings yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {bookings.slice(0, 3).map((b) => (
                <li key={b.id} className="flex items-center justify-between rounded-xl border border-sand bg-cream/50 px-4 py-3">
                  <div>
                    <p className="font-medium text-forest">{b.tour_name}</p>
                    <p className="text-xs text-slate/55">{b.travel_date} · {b.status}</p>
                  </div>
                  <p className="font-display text-forest">{formatPrice(b.total_price)}</p>
                </li>
              ))}
            </ul>
          )}
          <Link href="/dashboard/bookings" className="mt-4 inline-block text-sm text-pine hover:underline">
            View all bookings →
          </Link>
        </Card>

        <Card glass>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-forest">Notifications</h2>
            <Bell className="h-4 w-4 text-pine" />
          </div>
          {notifications.length === 0 ? (
            <p className="mt-4 text-sm text-slate/60">You&apos;re all caught up.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {notifications.map((n) => (
                <li key={n.id} className="rounded-xl border border-sand bg-cream/50 px-4 py-3">
                  <p className="text-sm font-medium text-forest">{n.title}</p>
                  <p className="text-xs text-slate/55">{n.message}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
     

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/#trips"><Button>Browse trips</Button></Link>
        <Link href="/dashboard/coupons"><Button variant="secondary">My coupons</Button></Link>
      </div>
    </div>
  );
}
