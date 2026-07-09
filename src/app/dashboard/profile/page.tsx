import { CardHeader } from "@/components/ui/card";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { getSessionUser } from "@/lib/auth/actions";

export default async function ProfilePage() {
  const session = await getSessionUser();

  return (
    <div className="mx-auto max-w-2xl">
      <CardHeader title="My Profile" description="Update your personal information" />
      <ProfileForm
        fullName={session?.profile?.full_name ?? ""}
        phone={session?.profile?.phone ?? ""}
        email={session?.user?.email ?? ""}
      />
    </div>
  );
}
