import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/env";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured()) {
      const supabase = await createServiceClient();
      const { error } = await supabase.from("contact_requests").insert({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone ?? null,
        subject: parsed.data.subject ?? null,
        message: parsed.data.message,
      });

      if (error) throw error;
    }

    return NextResponse.json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.error("Contact form failed:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
