import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { resetPassword } from "@/lib/auth/actions";

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-cream via-sand/30 to-cream px-5 py-20">
      <AuthForm
        title="Set new password"
        subtitle="Choose a strong password for your account"
        action={resetPassword}
        fields={[
          { name: "password", label: "New password", type: "password", placeholder: "Min 6 characters" },
          { name: "confirmPassword", label: "Confirm password", type: "password" },
        ]}
        submitLabel="Update password"
        footer={
          <Link href="/auth/login" className="text-pine hover:underline">
            Back to sign in
          </Link>
        }
      />
    </div>
  );
}
