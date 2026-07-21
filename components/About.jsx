"use client";

import { motion } from "framer-motion";
import { GiFireBowl, GiMeat, GiChopsticks } from "react-icons/gi";
import Image from "next/image";

const pillars = [
  {
    icon: GiFireBowl,
    title: "Charcoal, not shortcuts",
    text: "Every Sajji goes on the skewer raw and comes off hours later — no ovens, no grills, just open coal the Balochi way.",
  },
  {
    icon: GiMeat,
    title: "Whole cuts only",
    text: "Chicken and mutton are roasted whole, then carved fresh at your table so nothing dries out on the way to you.",
  },
  {
    icon: GiChopsticks,
    title: "Karachi's late-night table",
    text: "Doors open at 3 PM and stay lit past midnight — for lunch crowds, dinner families, and the 1 AM Kata Kat run.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-coal-2 overflow-hidden">
      {/* subtle ember glow in the background */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-40 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,90,54,0.06),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-body text-xs uppercase tracking-[0.35em] text-ember-bright">
              Our Fire
            </span>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 text-bone">
              Sajji is not fast food.
              <br /> We never treat it like one.
            </h2>
            <p className="mt-5 text-smoke text-base sm:text-lg">
              Bolan Sajji House brings the open-fire tradition of Balochistan onto
              University Road — whole birds and legs of mutton, rubbed simple,
              skewered, and left to the coal until the meat gives on its own.
            </p>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden border border-coal-3 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
              <Image
                src="/bolan  sajji.png"
                alt="Bolan Sajji House — authentic Balochi Sajji"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal/60 via-transparent to-transparent" />
            </div>
            {/* decorative ember dot */}
            <div className="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-ember-bright shadow-[0_0_20px_4px_rgba(255,90,54,0.5)]" />
          </motion.div>
        </div>

        <div className="divider-skewer my-14 relative">
          <span className="absolute -top-[7px] left-6 h-4 w-4 rounded-full bg-ember-bright shadow-[0_0_16px_4px_rgba(255,90,54,0.6)]" />
        </div>

        <div className="grid sm:grid-cols-3 gap-8 sm:gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative p-6 rounded-xl border border-coal-3 bg-coal/40 hover:border-ember-bright/20 hover:bg-coal-3/30 transition-all duration-300"
            >
              <p.icon className="text-3xl text-ember-bright mb-4 group-hover:animate-flicker" />
              <h3 className="font-display text-xl text-bone tracking-wide">
                {p.title}
              </h3>
              <p className="mt-2 text-smoke text-sm leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
