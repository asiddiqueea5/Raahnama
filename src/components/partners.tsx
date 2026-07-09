"use client";

import { motion } from "framer-motion";

const partners = [
  "Himalayan Guides Association",
  "Incredible India",
  "Adventure Tour Operators",
  "Safe Trek Initiative",
  "Youth Travel Network",
];

export function Partners() {
  return (
    <section className="section-pad bg-forest py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-[0.28em] text-cream/50"
        >
          Trusted partners
        </motion.p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {partners.map((partner, i) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ scale: 1.05 }}
              className="rounded-full border border-cream/15 bg-cream/5 px-6 py-3 text-sm text-cream/75 backdrop-blur-sm transition hover:border-cream/30 hover:bg-cream/10"
            >
              {partner}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
