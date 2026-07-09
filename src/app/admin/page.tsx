import { StatCard, Card } from "@/components/ui/card";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { formatPrice } from "@/lib/utils";

async function getAdminStats() {
  if (!isSupabaseConfigured()) {
    return {
      totalUsers: 0,
      totalBookings: 0,
      pendingBookings: 0,
      completedBookings: 0,
      cancelledBookings: 0,
      totalRevenue: 0,
      couponsGenerated: 0,
      scratchCardsIssued: 0,
      recentBookings: [] as Array<Record<string, unknown>>,
    };
  }

  try {
    const supabase = await createServiceClient();
    const [users, bookings, rewards, recent] = await Promise.all([
      supabase.from("profiles").select("id", { count: "exact", head: true }),
      supabase.from("bookings").select("*"),
      supabase.from("scratch_rewards").select("id", { count: "exact", head: true }),
      supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(5),
    ]);

    const allBookings = bookings.data ?? [];
    const paid = allBookings.filter((b) => b.payment_status === "paid");

    return {
      totalUsers: users.count ?? 0,
      totalBookings: allBookings.length,
      pendingBookings: allBookings.filter((b) => b.status === "pending").length,
      completedBookings: allBookings.filter((b) => b.status === "completed").length,
      cancelledBookings: allBookings.filter((b) => b.status === "cancelled").length,
      totalRevenue: paid.reduce((sum, b) => sum + b.total_price, 0),
      couponsGenerated: rewards.count ?? 0,
      scratchCardsIssued: rewards.count ?? 0,
      recentBookings: recent.data ?? [],
    };
  } catch {
    return {
      totalUsers: 0,
      totalBookings: 0,
      pendingBookings: 0,
      completedBookings: 0,
      cancelledBookings: 0,
      totalRevenue: 0,
      couponsGenerated: 0,
      scratchCardsIssued: 0,
      recentBookings: [],
    };
  }
}

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-3xl text-forest md:text-4xl">Admin Dashboard</h1>
      <p className="mt-2 text-slate/65">Platform overview and recent activity</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Users" value={stats.totalUsers} />
        <StatCard label="Total Bookings" value={stats.totalBookings} />
        <StatCard label="Pending" value={stats.pendingBookings} />
        <StatCard label="Revenue" value={formatPrice(stats.totalRevenue)} />
        <StatCard label="Completed" value={stats.completedBookings} />
        <StatCard label="Cancelled" value={stats.cancelledBookings} />
        <StatCard label="Coupons" value={stats.couponsGenerated} />
        <StatCard label="Scratch Cards" value={stats.scratchCardsIssued} />
      </div>

      <Card glass className="mt-8">
        <h2 className="font-display text-xl text-forest">Recent Bookings</h2>
        {stats.recentBookings.length === 0 ? (
          <p className="mt-4 text-sm text-slate/60">No bookings yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {stats.recentBookings.map((b) => (
              <li key={String(b.id)} className="flex justify-between rounded-xl border border-sand px-4 py-3">
                <div>
                  <p className="font-medium text-forest">{String(b.tour_name)}</p>
                  <p className="text-xs text-slate/55">{String(b.email)} · {String(b.status)}</p>
                </div>
                <p className="font-display text-forest">{formatPrice(Number(b.total_price))}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
