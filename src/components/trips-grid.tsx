"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { trips } from "@/content/site.content";
import { cn, formatPrice } from "@/lib/utils";

export function TripsGrid() {
  return (
    <section id="trips" className="section-pad bg-white">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-pine">Upcoming adventures</p>
            <h2 className="font-display mt-3 text-3xl text-forest md:text-5xl">
              Popular trips & treks
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate/65">
            Prices below are starting estimates. Message us for exact dates, group
            rates, and current offers.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip, i) => (
            <motion.article
              key={trip.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.55 }}
              className="group overflow-hidden rounded-3xl border border-sand bg-cream"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={trip.image}
                  alt={trip.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute left-4 top-4 rounded-full bg-forest/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-cream">
                  {trip.difficulty}
                </div>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-pine/80">
                  {trip.location}
                </p>
                <h3 className="font-display mt-2 text-2xl text-forest">{trip.name}</h3>
                <p className="mt-1 text-sm text-slate/60">{trip.duration}</p>
                <ul className="mt-4 space-y-1.5">
                  {trip.highlights.slice(0, 2).map((h) => (
                    <li key={h} className="text-sm text-slate/70 before:mr-2 before:content-['·']">
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate/50">From</p>
                    <p className="font-display text-2xl text-forest">
                      {formatPrice(trip.priceFrom)}
                      <span className="text-sm font-normal text-slate/50"> / person</span>
                    </p>
                    {trip.priceGuessed && (
                      <p className="mt-1 text-[11px] text-amber">Estimated price, confirm with us</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`/book/${trip.id}`}
                      className={cn(
                        "shrink-0 rounded-full bg-forest px-4 py-2.5 text-xs font-medium text-cream",
                        "transition hover:bg-pine"
                      )}
                    >
                      Book now
                    </a>
                    <a
                      href={`https://wa.me/${siteConfig.phonePrimary.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi Raahnamatrips! I am interested in ${trip.name}. Can you share dates and pricing?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "shrink-0 rounded-full border border-forest/20 px-4 py-2.5 text-xs font-medium text-forest",
                        "transition hover:border-pine hover:text-pine"
                      )}
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
