"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AuthResult } from "@/lib/auth/actions";

type AuthFormProps = {
  title: string;
  subtitle: string;
  action: (formData: FormData) => Promise<AuthResult>;
  fields: Array<{
    name: string;
    label: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
  }>;
  submitLabel: string;
  footer?: React.ReactNode;
  hiddenFields?: Record<string, string>;
};

export function AuthForm({
  title,
  subtitle,
  action,
  fields,
  submitLabel,
  footer,
  hiddenFields,
}: AuthFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setSuccess(null);
    const result = await action(formData);
    setLoading(false);
    if (result.error) setError(result.error);
    if (result.success) setSuccess(result.success);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <div className="rounded-3xl border border-sand bg-white/80 p-8 shadow-xl backdrop-blur-xl">
        <Link href="/" className="font-display text-xl text-forest">
          Raahnamatrips
        </Link>
        <h1 className="font-display mt-6 text-3xl text-forest">{title}</h1>
        <p className="mt-2 text-sm text-slate/65">{subtitle}</p>

        <form action={handleSubmit} className="mt-8 space-y-4">
          {hiddenFields &&
            Object.entries(hiddenFields).map(([key, value]) => (
              <input key={key} type="hidden" name={key} value={value} />
            ))}

          {fields.map((field) => (
            <Input
              key={field.name}
              name={field.name}
              label={field.label}
              type={field.type ?? "text"}
              required={field.required ?? true}
              placeholder={field.placeholder}
            />
          ))}

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}
          {success && (
            <p className="rounded-xl border border-pine/20 bg-pine/5 px-4 py-3 text-sm text-pine">
              {success}
            </p>
          )}

          <Button type="submit" loading={loading} className="w-full">
            {submitLabel}
          </Button>
        </form>

        {footer && <div className="mt-6 text-center text-sm text-slate/65">{footer}</div>}
      </div>
    </motion.div>
  );
}
