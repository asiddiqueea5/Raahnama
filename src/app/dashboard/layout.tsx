import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { getSessionUser } from "@/lib/auth/actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSessionUser();

  return (
    <div className="flex min-h-screen bg-cream">
      <DashboardSidebar userName={session?.profile?.full_name ?? session?.user?.email ?? undefined} />
      <main className="flex-1 overflow-y-auto p-6 md:p-10">{children}</main>
    </div>
  );
}
