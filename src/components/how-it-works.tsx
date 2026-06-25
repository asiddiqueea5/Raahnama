"use client";

import { motion } from "framer-motion";
import { howItWorks } from "@/content/site.content";

export function HowItWorks() {
  return (
    <section className="section-pad bg-forest text-cream">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-cream/60">Simple process</p>
          <h2 className="font-display mt-3 text-3xl md:text-5xl">How booking works</h2>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {howItWorks.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
            >
              <p className="font-display text-5xl text-cream/15">{item.step}</p>
              <h3 className="font-display mt-2 text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
