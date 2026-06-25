"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { aiImages } from "@/content/site.content";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden text-white">
      <div className="absolute inset-0">
        <Image
          src={aiImages.heroAccent}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-forest/78" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-pad relative mx-auto max-w-3xl text-center"
      >
        <p className="text-xs uppercase tracking-[0.24em] text-cream/60">{siteConfig.tagline}</p>
        <h2 className="font-display mt-3 text-3xl md:text-5xl">
          Ready to plan your next trip?
        </h2>
        <p className="mt-4 text-base leading-relaxed text-cream/85 md:text-lg">
          Send us a message with your dates and group size. We reply quickly with
          packages, prices, and upcoming departure dates.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-amber px-8 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            WhatsApp us now
          </a>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-cream/35 px-8 py-3.5 text-sm font-medium text-cream transition hover:bg-cream/10"
          >
            Follow on Instagram
          </a>
        </div>
        <p className="mt-6 text-sm text-cream/70">
          Call: {siteConfig.phonePrimary} · {siteConfig.phoneSecondary}
        </p>
      </motion.div>
    </section>
  );
}
