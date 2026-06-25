"use client";

import { motion } from "framer-motion";
import { heroVideos } from "@/content/site.content";

export function LandingVideos() {
  return (
    <section className="border-b border-sand bg-forest py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 md:mb-8"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-cream/50">From the trail</p>
          <h2 className="font-display mt-2 text-2xl text-cream md:text-3xl">
            Real moments from our trips
          </h2>
        </motion.div>

        <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
          {heroVideos.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="w-[72vw] shrink-0 overflow-hidden rounded-2xl border border-cream/10 bg-black/20 md:w-auto"
            >
              <video
                src={item.src}
                poster={item.poster}
                autoPlay
                muted
                loop
                playsInline
                className="aspect-[9/16] w-full object-cover md:aspect-[3/4]"
              />
              <p className="px-4 py-3 text-sm text-cream/75">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
