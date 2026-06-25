"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aiImages, tripCategories } from "@/content/site.content";

const icons: Record<string, string> = {
  graduation: "🎓",
  briefcase: "🏢",
  mountain: "⛰️",
};

export function TripCategories() {
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={aiImages.sectionBackground}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-cream/92" />
      </div>

      <div className="section-pad relative">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-pine">What we do</p>
            <h2 className="font-display mt-3 text-3xl text-forest md:text-5xl">
              Trips built for your group
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate/75 md:text-lg">
              Raahnamatrips organises college getaways, corporate retreats, and guided
              Himalayan treks across North India. Every plan is custom. Every group gets a
              dedicated leader.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {tripCategories.map((cat, i) => (
              <motion.article
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-3xl border border-sand bg-white/95 p-7 shadow-sm backdrop-blur-sm"
              >
                <span className="text-3xl" aria-hidden>
                  {icons[cat.icon]}
                </span>
                <h3 className="font-display mt-4 text-xl text-forest">{cat.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate/70">{cat.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
