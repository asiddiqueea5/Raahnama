"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site.config";

export function PickupCities() {
  return (
    <section className="border-y border-sand bg-sand/40 py-12">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-[0.24em] text-pine"
        >
          Departures from
        </motion.p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {siteConfig.pickupPoints.map((city) => (
            <span
              key={city}
              className="rounded-full border border-sand bg-white px-4 py-2 text-sm text-forest"
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
