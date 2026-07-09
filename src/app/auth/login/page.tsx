import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { signIn } from "@/lib/auth/actions";

type PageProps = {
  searchParams: Promise<{ redirect?: string; message?: string }>;
};

export default async function LoginPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-cream via-sand/30 to-cream px-5 py-20">
      <div className="w-full max-w-md">
        {params.message && (
          <p className="mb-4 rounded-xl border border-pine/20 bg-pine/5 px-4 py-3 text-center text-sm text-pine">
            {params.message}
          </p>
        )}
        <AuthForm
          title="Welcome back"
          subtitle="Sign in to manage your bookings and rewards"
          action={signIn}
          hiddenFields={params.redirect ? { redirect: params.redirect } : undefined}
          fields={[
            { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
            { name: "password", label: "Password", type: "password", placeholder: "••••••••" },
          ]}
          submitLabel="Sign in"
          footer={
            <>
              <Link href="/auth/forgot-password" className="text-pine hover:underline">
                Forgot password?
              </Link>
              <p className="mt-4">
                Don&apos;t have an account?{" "}
                <Link href="/auth/signup" className="font-medium text-forest hover:underline">
                  Sign up
                </Link>
              </p>
            </>
          }
        />
      </div>
    </div>
  );
}
