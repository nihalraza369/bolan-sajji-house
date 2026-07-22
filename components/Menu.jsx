"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { menu, restaurant } from "@/lib/data";

export default function Menu() {
  const router = useRouter();
  const categories = useMemo(() => ["All", ...menu.map((m) => m.category)], []);
  const [active, setActive] = useState("All");
  const [cart, setCart] = useState({});

  const visibleGroups =
    active === "All" ? menu : menu.filter((m) => m.category === active);

  const updateQty = (name, delta) => {
    setCart((prev) => {
      const next = { ...prev };
      const qty = (next[name] || 0) + delta;
      if (qty <= 0) delete next[name];
      else next[name] = qty;
      return next;
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const goToOrder = () => {
    localStorage.setItem("bolan_cart", JSON.stringify(cart));
    router.push("/order");
  };

  const buildWhatsAppLink = () => {
    const lines = Object.entries(cart).map(([name, qty]) => `• ${name} x${qty}`);
    const message =
      `Assalam-o-Alaikum, mujhe order karna hai:\n` +
      lines.join("\n") +
      `\n\nBolan Sajji House, Gulshan-e-Iqbal.`;
    return `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-coal">
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-coal-2/60 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <span className="font-body text-xs uppercase tracking-[0.35em] text-ember-bright">
              The Menu
            </span>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 text-bone">
              Straight off the coal
            </h2>
          </div>
          <p className="text-smoke text-sm max-w-xs">
            Tap <span className="text-bone">+</span> to build your order, then
            send it straight to us on WhatsApp.
          </p>
        </motion.div>

        {/* category tabs */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 no-scrollbar">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wide border transition-all duration-200 ${
                active === c
                  ? "bg-ember border-ember text-bone shadow-[0_0_16px_rgba(200,31,31,0.3)]"
                  : "border-coal-3 text-smoke hover:border-ember-bright/60 hover:text-bone hover:bg-coal-3/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-14">
          {visibleGroups.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-display text-2xl text-ember-bright tracking-wide">
                  {group.category}
                </h3>
              </div>
              {group.note && (
                <p className="text-smoke text-sm mb-5">{group.note}</p>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                {group.items.map((item) => {
                  const qty = cart[item.name] || 0;
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4 }}
                      className={`relative rounded-xl overflow-hidden border transition-all duration-300 group ${
                        qty > 0
                          ? "border-ember-bright/60 shadow-[0_0_24px_rgba(255,90,54,0.1)]"
                          : "border-coal-3 hover:border-coal-3/80 hover:shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                      }`}
                    >
                      <div className="flex gap-0">
                        {/* food image */}
                        {item.image && (
                          <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-coal/20" />
                          </div>
                        )}

                        {/* item details */}
                        <div className="flex-1 p-4 flex items-center justify-between gap-3 bg-coal-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-display text-base sm:text-lg text-bone tracking-wide">
                                {item.name}
                              </h4>
                              {item.popular && (
                                <span className="text-[10px] uppercase tracking-widest bg-brass/20 text-brass px-2 py-0.5 rounded-full font-semibold border border-brass/20">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="text-smoke text-xs sm:text-sm mt-1 line-clamp-2">{item.desc}</p>
                            <p className="text-ember-bright font-semibold text-sm mt-1.5">Rs. {item.price.toLocaleString()}</p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {qty > 0 && (
                              <button
                                aria-label={`Remove one ${item.name}`}
                                onClick={() => updateQty(item.name, -1)}
                                className="h-7 w-7 flex items-center justify-center rounded-full border border-bone/20 text-bone hover:border-ember-bright hover:text-ember-bright transition"
                              >
                                <FiMinus size={12} />
                              </button>
                            )}
                            {qty > 0 && (
                              <span className="w-4 text-center font-semibold text-bone text-sm">
                                {qty}
                              </span>
                            )}
                            <button
                              aria-label={`Add one ${item.name}`}
                              onClick={() => updateQty(item.name, 1)}
                              className="h-7 w-7 flex items-center justify-center rounded-full bg-ember hover:bg-ember-bright transition text-bone shadow-[0_2px_10px_rgba(200,31,31,0.3)]"
                            >
                              <FiPlus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* floating order bar */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] sm:w-auto"
          >
            <button
              onClick={goToOrder}
              className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-3 bg-[#25D366] text-coal font-bold rounded-full px-5 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(37,211,102,0.2)] sm:min-w-[360px] cursor-pointer"
            >
              <span className="flex items-center gap-2 text-sm sm:text-base">
                {totalItems} item{totalItems > 1 ? "s" : ""} select kiye
              </span>
              <span className="bg-coal text-bone text-xs sm:text-sm px-4 py-2 rounded-full">
                Abhi order karo →
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
