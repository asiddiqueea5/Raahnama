"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryPhotos } from "@/content/site.content";

export function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-cream">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <p className="text-xs uppercase tracking-[0.24em] text-pine">Real moments</p>
          <h2 className="font-display mt-3 text-3xl text-forest md:text-5xl">
            From our recent trips
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate/70">
            Every photo below is from our Instagram. No stock images. Just mountains,
            friends, and the trips we actually run.
          </p>
        </motion.div>

        <div className="mt-12 columns-2 gap-3 md:columns-3 md:gap-4">
          {galleryPhotos.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.5 }}
              className="mb-3 break-inside-avoid overflow-hidden rounded-2xl md:mb-4"
            >
              <div className="relative aspect-[3/4] md:aspect-auto">
                <Image
                  src={src}
                  alt={`Raahnama Trips gallery photo ${i + 1}`}
                  width={600}
                  height={800}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
