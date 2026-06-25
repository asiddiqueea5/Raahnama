"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { testimonials } from "@/content/site.content";

export function Testimonials() {
  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs uppercase tracking-[0.24em] text-pine">Traveller stories</p>
          <h2 className="font-display mt-3 text-3xl text-forest md:text-5xl">
            What people say after the trip
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.source}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col overflow-hidden rounded-3xl border border-sand bg-cream"
            >
              <div className="relative aspect-[16/10]">
                <Image src={t.image} alt="" fill className="object-cover" sizes="33vw" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-display text-lg leading-snug text-forest">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-auto pt-4 text-sm text-slate/55">{t.source}</footer>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
