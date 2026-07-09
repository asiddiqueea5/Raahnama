"use client";

import { motion } from "framer-motion";
import { stats } from "@/content/site.content";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function StatsBar() {
  return (
    <section className="border-y border-sand bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4 md:px-10 md:py-12">
        {stats.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="text-center md:text-left"
          >
            <p className="font-display text-3xl text-forest md:text-4xl">
              <AnimatedCounter value={item.value} />
            </p>
            <p className="mt-1 text-sm text-slate/65">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
