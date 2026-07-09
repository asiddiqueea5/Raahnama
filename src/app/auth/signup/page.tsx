import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { signUp } from "@/lib/auth/actions";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-cream via-sand/30 to-cream px-5 py-20">
      <AuthForm
        title="Create account"
        subtitle="Join Raahnamatrips and unlock exclusive travel rewards"
        action={signUp}
        fields={[
          { name: "fullName", label: "Full name", placeholder: "Your name" },
          { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
          { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210" },
          { name: "password", label: "Password", type: "password", placeholder: "Min 6 characters" },
          { name: "confirmPassword", label: "Confirm password", type: "password" },
        ]}
        submitLabel="Create account"
        footer={
          <p>
            Already have an account?{" "}
            <Link href="/auth/login" className="font-medium text-forest hover:underline">
              Sign in
            </Link>
          </p>
        }
      />
    </div>
  );
}
