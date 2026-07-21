"use client";

import { motion } from "framer-motion";
import { FaStar, FaRegStar, FaGoogle, FaQuoteLeft } from "react-icons/fa";
import { restaurant } from "@/lib/data";

export default function Reviews() {
  const full = Math.floor(restaurant.rating);
  const stars = Array.from({ length: 5 }, (_, i) => i < full);

  return (
    <section id="reviews" className="relative py-24 sm:py-32 bg-coal-2 overflow-hidden">
      {/* decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,rgba(216,166,78,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-body text-xs uppercase tracking-[0.35em] text-ember-bright">
              What Karachi Says
            </span>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 text-bone">
              Rated by the neighbourhood
            </h2>
            <p className="mt-5 text-smoke text-base sm:text-lg max-w-md">
              Our rating comes straight from Google — real visits, real
              plates. Read the full reviews before you come, or leave your
              own after.
            </p>
            <a
              href={restaurant.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 border border-bone/25 hover:border-ember-bright hover:text-ember-bright transition text-bone px-6 py-3 rounded-sm text-sm tracking-wide hover:shadow-[0_0_20px_rgba(255,90,54,0.1)]"
            >
              <FaGoogle /> Read Reviews on Google Maps
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="justify-self-center md:justify-self-end"
          >
            <div className="relative rounded-xl border border-coal-3 bg-coal px-10 py-12 text-center w-full max-w-xs shadow-[0_8px_40px_rgba(0,0,0,0.3)]">
              <FaQuoteLeft className="absolute top-5 left-5 text-ember-bright/15 text-4xl" />
              <div className="font-display text-6xl text-bone">
                {restaurant.rating.toFixed(1)}
              </div>
              <div className="flex justify-center gap-1 mt-3 text-brass text-xl">
                {stars.map((filled, i) =>
                  filled ? <FaStar key={i} /> : <FaRegStar key={i} />
                )}
              </div>
              <p className="mt-4 text-smoke text-xs uppercase tracking-widest">
                Aggregate rating on Google
              </p>
              <div className="mt-4 pt-4 border-t border-coal-3">
                <p className="text-smoke text-xs">
                  Based on real customer visits
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
