"use client";

import { motion } from "framer-motion";
import { Shield, Award, Users, Headphones } from "lucide-react";

const badges = [
  { icon: Shield, label: "Safe & Verified", desc: "Licensed guides & insured trips" },
  { icon: Award, label: "500+ Happy Travellers", desc: "Rated 4.9 on Instagram" },
  { icon: Users, label: "Expert Team", desc: "10+ experienced trek leaders" },
  { icon: Headphones, label: "24/7 Support", desc: "WhatsApp assistance anytime" },
];

export function TrustBadges() {
  return (
    <section className="border-y border-sand bg-white py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 md:grid-cols-4 md:px-10">
        {badges.map((badge, i) => {
          const Icon = badge.icon;
          return (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-sand bg-cream/50 p-5 text-center transition hover:border-pine/30 hover:shadow-lg hover:shadow-forest/5"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pine/10 text-pine transition group-hover:bg-pine group-hover:text-cream">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 text-sm font-medium text-forest">{badge.label}</p>
              <p className="mt-1 text-xs text-slate/55">{badge.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
