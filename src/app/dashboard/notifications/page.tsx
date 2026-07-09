import { Card, CardHeader } from "@/components/ui/card";
import { getSessionUser } from "@/lib/auth/actions";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export default async function NotificationsPage() {
  const session = await getSessionUser();
  let notifications: Array<Record<string, unknown>> = [];

  if (isSupabaseConfigured() && session?.user) {
    const supabase = await createServiceClient();
    const { data } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });
    notifications = data ?? [];
  }

  return (
    <div className="mx-auto max-w-4xl">
      <CardHeader title="Notifications" description="Booking updates and reward alerts" />
      {notifications.length === 0 ? (
        <Card glass className="text-center text-slate/60">No notifications yet.</Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <Card key={String(n.id)} glass>
              <p className="font-medium text-forest">{String(n.title)}</p>
              <p className="mt-1 text-sm text-slate/65">{String(n.message)}</p>
              <p className="mt-2 text-xs text-slate/45">
                {new Date(String(n.created_at)).toLocaleString("en-IN")}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
