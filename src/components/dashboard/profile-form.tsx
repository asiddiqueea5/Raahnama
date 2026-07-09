"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { updateProfile } from "@/lib/auth/actions";

type ProfileFormProps = {
  fullName: string;
  phone: string;
  email: string;
};

export function ProfileForm({ fullName, phone, email }: ProfileFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setMessage(null);
    const result = await updateProfile(formData);
    setLoading(false);
    if (result.error) setMessage(result.error);
    if (result.success) setMessage(result.success);
  }

  return (
    <Card glass>
      <form action={handleSubmit} className="space-y-4">
        <Input name="fullName" label="Full name" defaultValue={fullName} />
        <Input name="phone" label="Phone" type="tel" defaultValue={phone} />
        <Input label="Email" value={email} disabled className="opacity-60" />
        {message && (
          <p className={`text-sm ${message.includes("success") ? "text-pine" : "text-red-600"}`}>
            {message}
          </p>
        )}
        <Button type="submit" loading={loading}>Save changes</Button>
      </form>
    </Card>
  );
}
