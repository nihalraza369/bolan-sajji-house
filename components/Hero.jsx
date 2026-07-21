"use client";

import { motion } from "framer-motion";
import { FiPhoneCall, FiMapPin } from "react-icons/fi";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { restaurant } from "@/lib/data";
import OpenBadge from "./OpenBadge";

const embers = Array.from({ length: 18 }, (_, i) => i);

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden min-h-[100svh] flex items-center pt-28 pb-20"
    >
      {/* background image — mobile */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat sm:hidden"
        style={{ backgroundImage: "url('/bolan.png')" }}
      />

      {/* background image — desktop & tablet */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden sm:block"
        style={{ backgroundImage: "url('/bolan  sajji.png')" }}
      />

      {/* dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-coal/80 via-coal/70 to-coal/95" />

     

      {/* rising embers */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 overflow-hidden">
        {embers.map((i) => {
          const left = 4 + ((i * 71) % 92);
          const delay = (i % 7) * 0.6;
          const duration = 2.6 + (i % 5) * 0.5;
          const size = 2 + (i % 3);
          const drift = i % 2 === 0 ? "18px" : "-14px";
          return (
            <span
              key={i}
              className="absolute rounded-full bg-ember-bright animate-ember"
              style={{
                left: `${left}%`,
                bottom: "-10px",
                width: size,
                height: size,
                boxShadow: "0 0 6px 2px rgba(255,90,54,0.8)",
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                ["--drift"]: drift,
              }}
            />
          );
        })}
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <OpenBadge className="mb-6 bg-" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="font-display leading-[0.92] text-bone"
        >
          <span className="block text-[15vw] sm:text-7xl md:text-8xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            BOLAN SAJJI HOUSE
          </span>

        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.25 }}
          className="mt-6 max-w-xl text-smoke text-base sm:text-lg font-body drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
        >
          {restaurant.tagline}. Whole cuts of chicken and mutton, marinated and
          fired slow over open charcoal — Gulshan-e-Iqbal, Karachi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href={`https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(
              "Assalam-o-Alaikum, mujhe order karna hai Bolan Sajji House se."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:brightness-110 transition text-coal font-bold px-6 py-3.5 rounded-sm text-sm sm:text-base tracking-wide shadow-[0_4px_20px_rgba(37,211,102,0.3)]"
          >
            <FaWhatsapp size={20} /> Order on WhatsApp
          </a>
          <a
            href={`tel:${restaurant.phoneTel}`}
            className="inline-flex items-center gap-2 border border-bone/25 hover:border-ember-bright hover:text-ember-bright transition text-bone px-6 py-3.5 rounded-sm text-sm sm:text-base tracking-wide backdrop-blur-sm bg-coal/30"
          >
            <FiPhoneCall /> {restaurant.phoneDisplay}
          </a>
          <a
            href={restaurant.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-smoke hover:text-bone transition px-2 py-3.5 text-sm sm:text-base tracking-wide"
          >
            <FiMapPin /> Get Directions
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex items-center gap-3 text-bone/80"
        >
          <div className="flex text-brass">
            {[1, 2, 3, 4].map((n) => (
              <FaStar key={n} />
            ))}
            <FaStar className="opacity-40" />
          </div>
          <span className="font-semibold">{restaurant.rating.toFixed(1)}</span>
          <span className="text-smoke text-sm">rated by regulars in Gulshan-e-Iqbal</span>
        </motion.div>
      </div>
    </section>
  );
}
