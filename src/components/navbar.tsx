"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site.config";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-nav fixed inset-x-0 top-0 z-50 border-b border-black/5"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-10 md:py-4">
        <a href="#" className="flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-full border border-sand md:h-11 md:w-11">
            <Image
              src={siteConfig.logo}
              alt=""
              fill
              className="object-cover"
              sizes="44px"
            />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-base tracking-tight text-forest md:text-lg">
              {siteConfig.name}
            </span>
            <span className="hidden text-[10px] tracking-wide text-pine/70 sm:block">
              {siteConfig.tagline}
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-slate/80 md:flex">
          <a href="#trips" className="transition hover:text-forest">
            Trips
          </a>
          <a href="#gallery" className="transition hover:text-forest">
            Gallery
          </a>
          <a href="#about" className="transition hover:text-forest">
            About
          </a>
          <a href="#faq" className="transition hover:text-forest">
            FAQ
          </a>
        </nav>
        <a
          href={siteConfig.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-forest px-4 py-2.5 text-xs font-medium tracking-wide text-cream transition hover:bg-pine md:px-5 md:text-sm"
        >
          Plan a trip
        </a>
      </div>
    </motion.header>
  );
}
