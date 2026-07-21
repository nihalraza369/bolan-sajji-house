"use client";

import { motion } from "framer-motion";
import { FiMapPin, FiPhoneCall, FiClock } from "react-icons/fi";
import { restaurant } from "@/lib/data";
import OpenBadge from "./OpenBadge";

export default function Location() {
  return (
    <section id="visit" className="relative py-24 sm:py-32 bg-coal overflow-hidden">
      {/* decorative ember glow */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(200,31,31,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-body text-xs uppercase tracking-[0.35em] text-ember-bright">
            Visit Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl mt-3 text-bone">
            Find the fire
          </h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <OpenBadge />

            <div className="flex gap-4 items-start group">
              <div className="h-10 w-10 rounded-lg bg-ember-bright/10 border border-ember-bright/20 flex items-center justify-center shrink-0 group-hover:bg-ember-bright/20 transition-colors">
                <FiMapPin className="text-ember-bright text-lg" />
              </div>
              <div>
                <h3 className="font-display text-lg tracking-wide text-bone">
                  Address
                </h3>
                <p className="text-smoke text-sm mt-1 leading-relaxed">
                  {restaurant.address}
                </p>
                <a
                  href={restaurant.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ember-bright text-sm mt-2 inline-block hover:underline"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start group">
              <div className="h-10 w-10 rounded-lg bg-ember-bright/10 border border-ember-bright/20 flex items-center justify-center shrink-0 group-hover:bg-ember-bright/20 transition-colors">
                <FiPhoneCall className="text-ember-bright text-lg" />
              </div>
              <div>
                <h3 className="font-display text-lg tracking-wide text-bone">
                  Phone
                </h3>
                <a
                  href={`tel:${restaurant.phoneTel}`}
                  className="text-smoke text-sm mt-1 inline-block hover:text-bone transition-colors"
                >
                  {restaurant.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="h-10 w-10 rounded-lg bg-ember-bright/10 border border-ember-bright/20 flex items-center justify-center shrink-0">
                <FiClock className="text-ember-bright text-lg" />
              </div>
              <div className="w-full">
                <h3 className="font-display text-lg tracking-wide text-bone mb-2">
                  Hours
                </h3>
                <ul className="text-sm divide-y divide-coal-3 border-t border-b border-coal-3 rounded-lg overflow-hidden">
                  {restaurant.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex justify-between py-2.5 px-3 text-smoke bg-coal/40 hover:bg-coal-3/30 transition-colors"
                    >
                      <span>{h.day}</span>
                      <span className="text-bone/80">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3 rounded-xl overflow-hidden border border-coal-3 min-h-[340px] shadow-[0_8px_40px_rgba(0,0,0,0.3)]"
          >
            <iframe
              title="Bolan Sajji House location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                restaurant.address
              )}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 340, filter: "grayscale(0.3) contrast(1.1)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
