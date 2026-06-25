"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { heroVideos } from "@/content/site.content";

export function Hero() {
  const [activeVideo, setActiveVideo] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveVideo((current) => (current + 1) % heroVideos.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  const video = heroVideos[activeVideo];

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-forest text-cream">
      <div className="absolute inset-0">
        {heroVideos.map((item, index) => (
          <video
            key={item.src}
            src={item.src}
            poster={item.poster}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              index === activeVideo ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-forest/55" />
        <div className="gradient-hero absolute inset-0" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pb-20 pt-28 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="relative mb-6 h-28 w-28 overflow-hidden rounded-full border-4 border-cream/30 shadow-2xl ring-4 ring-amber/25 md:mb-8 md:h-36 md:w-36"
        >
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.name} logo`}
            fill
            priority
            className="object-cover"
            sizes="144px"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="text-sm uppercase tracking-[0.32em] text-cream/70 md:text-base"
        >
          {siteConfig.name}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="font-display mt-3 max-w-4xl text-4xl leading-tight tracking-tight md:text-6xl lg:text-7xl"
        >
          {siteConfig.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.7 }}
          className="mt-5 max-w-lg text-base leading-relaxed text-cream/85 md:text-lg"
        >
          College trips, corporate outings, and Himalayan adventures from{" "}
          {siteConfig.city}. Custom packages, expert guides, affordable plans.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-amber px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Message us on WhatsApp
          </a>
          <a
            href="#trips"
            className="inline-flex items-center justify-center rounded-full border border-cream/30 px-7 py-3.5 text-sm font-medium text-cream transition hover:bg-cream/10"
          >
            Browse upcoming trips
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-8 text-xs uppercase tracking-[0.22em] text-cream/50"
        >
          Now playing: {video.label}
        </motion.p>
      </div>
    </section>
  );
}
