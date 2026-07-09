import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { forgotPassword } from "@/lib/auth/actions";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-cream via-sand/30 to-cream px-5 py-20">
      <AuthForm
        title="Reset password"
        subtitle="Enter your email and we'll send you a reset link"
        action={forgotPassword}
        fields={[
          { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
        ]}
        submitLabel="Send reset link"
        footer={
          <Link href="/auth/login" className="text-pine hover:underline">
            Back to sign in
          </Link>
        }
      />
    </div>
  );
}
