import EditProfileForm from "@/components/profile/edit-profile-form";
import { getSessionUser } from "@/lib/auth/actions";
import { redirect } from "next/navigation";
export default async function ProfilePage() {
    const session = await getSessionUser();

if (!session?.user) {
  redirect("/login");
}

const fullName =
  session.profile?.full_name ||
  session.user.user_metadata?.full_name ||
  "Traveler";

const firstName = fullName.split(" ")[0];

const email = session.user.email ?? "";

const avatarLetter = firstName.charAt(0).toUpperCase();
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">

      <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600 shadow-2xl">

        {/* Cover */}
        <div className="h-56 w-full" />

        {/* Profile */}
        <div className="relative bg-white px-8 pb-10">

          <div className="-mt-16 flex flex-col items-center">
            <div className="mt-10 grid gap-6 lg:grid-cols-2">

  <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">

    <h2 className="mb-6 text-2xl font-bold text-gray-900">
      Personal Information
    </h2>

    <div className="space-y-5">

      <div>
        <p className="text-sm text-gray-500">Full Name</p>
        <p className="mt-1 font-semibold text-gray-900">
          {fullName}
        </p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Email</p>
        <p className="mt-1 font-semibold text-gray-900">
          {email}
        </p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Membership</p>
        <p className="mt-1 font-semibold text-emerald-600">
          Premium Traveller
        </p>
      </div>

    </div>

  </div>

  <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-600 p-8 text-white shadow-xl">

    <h2 className="text-2xl font-bold">
      Travel Summary
    </h2>
    <div className="mt-8">
  <EditProfileForm />
</div>

    <div className="mt-8 grid grid-cols-2 gap-6">

      <div>
        <p className="text-4xl font-bold">
          0
        </p>
        <p className="mt-2 text-emerald-100">
          Trips
        </p>
      </div>

      <div>
        <p className="text-4xl font-bold">
          0
        </p>
        <p className="mt-2 text-emerald-100">
          Rewards
        </p>
      </div>

      <div>
        <p className="text-4xl font-bold">
          0
        </p>
        <p className="mt-2 text-emerald-100">
          Wishlist
        </p>
      </div>

      <div>
        <p className="text-4xl font-bold">
          ★
        </p>
        <p className="mt-2 text-emerald-100">
          Premium
        </p>
      </div>

    </div>

  </div>

</div>

            <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-gradient-to-r from-emerald-500 to-green-600 text-5xl font-bold text-white shadow-xl">
              {avatarLetter}
            </div>

            <h1 className="mt-5 text-3xl font-bold text-gray-900">
              {firstName}
            </h1>

            <p className="mt-2 text-gray-500">
              {email}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}