"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

export function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error ?? "Failed to send");
      setMessage({ type: "success", text: "Message sent! We'll get back to you soon." });
      form.reset();
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="section-pad bg-cream">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-[0.24em] text-pine">Get in touch</p>
            <h2 className="font-display mt-3 text-3xl text-forest md:text-5xl">
              Plan your next adventure
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate/70">
              Have questions about a trip? Want a custom package for your group? Send us a message
              or reach out directly.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3 text-sm text-slate/70">
                <MapPin className="h-4 w-4 text-pine" />
                {siteConfig.city}, {siteConfig.region}
              </li>
              <li className="flex items-center gap-3 text-sm text-slate/70">
                <Phone className="h-4 w-4 text-pine" />
                {siteConfig.phonePrimary}
              </li>
              <li className="flex items-center gap-3 text-sm text-slate/70">
                <Mail className="h-4 w-4 text-pine" />
                hello@raahnamatrips.com
              </li>
            </ul>

            <div className="mt-8 overflow-hidden rounded-2xl border border-sand">
              <iframe
                title="Raahnamatrips location"
                src="https://maps.google.com/maps?q=Delhi%20India&output=embed"
                className="h-48 w-full md:h-56"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-sand bg-white/80 p-8 shadow-xl backdrop-blur-xl"
          >
            <Input name="name" label="Name" placeholder="Your name" required />
            <div className="mt-4">
              <Input name="email" label="Email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="mt-4">
              <Input name="phone" label="Phone" type="tel" placeholder="+91 98765 43210" />
            </div>
            <div className="mt-4">
              <Input name="subject" label="Subject" placeholder="Trip enquiry" />
            </div>
            <div className="mt-4">
              <Textarea name="message" label="Message" rows={4} placeholder="Tell us about your trip plans..." required />
            </div>

            {message && (
              <p className={`mt-4 text-sm ${message.type === "success" ? "text-pine" : "text-red-600"}`}>
                {message.text}
              </p>
            )}

            <Button type="submit" loading={loading} className="mt-6 w-full">
              Send message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
