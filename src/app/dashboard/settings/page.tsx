import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <CardHeader title="Settings" description="Account preferences and security" />
      <Card glass className="space-y-4">
        <Link href="/dashboard/profile" className="block rounded-xl border border-sand px-4 py-3 text-sm hover:bg-cream">
          Edit profile →
        </Link>
        <Link href="/auth/reset-password" className="block rounded-xl border border-sand px-4 py-3 text-sm hover:bg-cream">
          Change password →
        </Link>
      </Card>
    </div>
  );
}
