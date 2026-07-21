"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiTrash2, FiPlus, FiMinus } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { priceMap, restaurant } from "@/lib/data";
import Link from "next/link";

const deliveryMethods = [
  { id: "delivery", label: "Home Delivery", icon: "🏠" },
  { id: "pickup", label: "Self Pickup", icon: "🚶" },
];

const paymentMethods = [
  { id: "cod", label: "Cash on Delivery", icon: "💵", desc: "Pay when your order arrives" },
  { id: "jazzcash", label: "JazzCash", icon: "📱", desc: "Send to 0313-9990008" },
  { id: "easypaisa", label: "EasyPaisa", icon: "📱", desc: "Send to 0313-9990008" },
  { id: "bank", label: "Bank Transfer", icon: "🏦", desc: "Transfer before delivery" },
];

export default function OrderPage() {
  const router = useRouter();
  const [cart, setCart] = useState({});
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [delivery, setDelivery] = useState("delivery");
  const [payment, setPayment] = useState("cod");
  const [step, setStep] = useState(1); // 1=cart, 2=details, 3=payment, 4=confirm

  useEffect(() => {
    const saved = localStorage.getItem("bolan_cart");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Object.keys(parsed).length === 0) {
        router.push("/#menu");
      } else {
        setCart(parsed);
      }
    } else {
      router.push("/#menu");
    }
  }, [router]);

  const updateQty = (name, delta) => {
    setCart((prev) => {
      const next = { ...prev };
      const qty = (next[name] || 0) + delta;
      if (qty <= 0) delete next[name];
      else next[name] = qty;
      localStorage.setItem("bolan_cart", JSON.stringify(next));
      return next;
    });
  };

  const removeItem = (name) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[name];
      localStorage.setItem("bolan_cart", JSON.stringify(next));
      return next;
    });
  };

  const subtotal = Object.entries(cart).reduce(
    (sum, [name, qty]) => sum + (priceMap[name] || 0) * qty,
    0
  );
  const deliveryFee = delivery === "delivery" ? 100 : 0;
  const total = subtotal + deliveryFee;
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const buildWhatsAppMessage = () => {
    const lines = Object.entries(cart).map(([name, qty]) => {
      const price = priceMap[name] || 0;
      return `• ${name} x${qty}  =  Rs. ${(price * qty).toLocaleString()}`;
    });

    return [
      `🍽️ *New Order — Bolan Sajji House*`,
      ``,
      `👤 *Customer:* ${form.name}`,
      `📱 *Phone:* ${form.phone}`,
      delivery === "delivery" ? `🏠 *Delivery Address:* ${form.address}` : `🚶 *Pickup: Self Pickup*`,
      form.notes ? `📝 *Notes:* ${form.notes}` : ``,
      ``,
      `📋 *Order Items:*`,
      ...lines,
      ``,
      `💰 *Subtotal:* Rs. ${subtotal.toLocaleString()}`,
      delivery === "delivery" ? `🚗 *Delivery Fee:* Rs. ${deliveryFee}` : ``,
      `🧾 *Total:* Rs. ${total.toLocaleString()}`,
      ``,
      `💳 *Payment:* ${paymentMethods.find((p) => p.id === payment)?.label}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const placeOrder = () => {
    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;
    localStorage.removeItem("bolan_cart");
    window.open(url, "_blank");
    router.push("/#menu");
  };

  if (Object.keys(cart).length === 0) return null;

  return (
    <div className="min-h-screen bg-coal text-bone">
      {/* header */}
      <header className="sticky top-0 z-50 bg-coal/95 backdrop-blur-md border-b border-coal-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-5 py-4">
          <Link
            href="/#menu"
            className="flex items-center gap-2 text-smoke hover:text-bone transition-colors"
          >
            <FiArrowLeft /> <span className="text-sm">Back to Menu</span>
          </Link>
          <h1 className="font-display text-xl tracking-wide">
            YOUR <span className="text-ember-bright">ORDER</span>
          </h1>
          <div className="w-20" />
        </div>
      </header>

      {/* step indicator */}
      <div className="max-w-3xl mx-auto px-5 pt-6">
        <div className="flex items-center gap-2">
          {["Cart", "Details", "Payment", "Confirm"].map((label, i) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-300 ${
                  step > i + 1
                    ? "bg-ember text-bone"
                    : step === i + 1
                    ? "bg-ember-bright text-coal"
                    : "bg-coal-3 text-smoke"
                }`}
              >
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span className={`text-xs hidden sm:block ${step === i + 1 ? "text-bone" : "text-smoke"}`}>
                {label}
              </span>
              {i < 3 && <div className={`flex-1 h-0.5 ${step > i + 1 ? "bg-ember" : "bg-coal-3"}`} />}
            </div>
          ))}
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-5 py-8">
        <AnimatePresence mode="wait">
          {/* STEP 1: Cart Review */}
          {step === 1 && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="font-display text-2xl mb-6">Review Your Order</h2>
              <div className="space-y-3">
                {Object.entries(cart).map(([name, qty]) => (
                  <div
                    key={name}
                    className="flex items-center gap-4 bg-coal-2 border border-coal-3 rounded-xl p-4"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg text-bone">{name}</h3>
                      <p className="text-ember-bright text-sm font-semibold">
                        Rs. {((priceMap[name] || 0) * qty).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => updateQty(name, -1)}
                        className="h-8 w-8 flex items-center justify-center rounded-full border border-bone/20 text-bone hover:border-ember-bright hover:text-ember-bright transition"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="w-6 text-center font-semibold">{qty}</span>
                      <button
                        onClick={() => updateQty(name, 1)}
                        className="h-8 w-8 flex items-center justify-center rounded-full bg-ember hover:bg-ember-bright transition text-bone"
                      >
                        <FiPlus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(name)}
                        className="h-8 w-8 flex items-center justify-center rounded-full text-smoke hover:text-red-500 hover:bg-red-500/10 transition ml-1"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* totals */}
              <div className="mt-6 bg-coal-2 border border-coal-3 rounded-xl p-5 space-y-2">
                <div className="flex justify-between text-smoke text-sm">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-smoke text-sm">
                  <span>Delivery Fee</span>
                  <span>Rs. {deliveryFee}</span>
                </div>
                <div className="border-t border-coal-3 pt-2 mt-2 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-ember-bright">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="mt-6 w-full bg-ember hover:bg-ember-bright transition text-bone font-bold py-4 rounded-xl text-lg shadow-[0_4px_20px_rgba(200,31,31,0.3)]"
              >
                Continue to Details →
              </button>
            </motion.div>
          )}

          {/* STEP 2: Customer Details */}
          {step === 2 && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="font-display text-2xl mb-6">Your Details</h2>

              {/* delivery method */}
              <div className="mb-6">
                <label className="text-sm text-smoke mb-3 block">How do you want your order?</label>
                <div className="grid grid-cols-2 gap-3">
                  {deliveryMethods.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDelivery(d.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                        delivery === d.id
                          ? "border-ember-bright bg-ember-bright/10"
                          : "border-coal-3 bg-coal-2 hover:border-coal-3/80"
                      }`}
                    >
                      <span className="text-2xl">{d.icon}</span>
                      <span className="font-semibold text-sm">{d.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* form fields */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-smoke mb-1.5 block">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ahmed Khan"
                    className="w-full bg-coal-2 border border-coal-3 rounded-xl px-4 py-3 text-bone placeholder:text-smoke/50 focus:border-ember-bright focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="text-sm text-smoke mb-1.5 block">Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 0300 1234567"
                    className="w-full bg-coal-2 border border-coal-3 rounded-xl px-4 py-3 text-bone placeholder:text-smoke/50 focus:border-ember-bright focus:outline-none transition"
                  />
                </div>
                {delivery === "delivery" && (
                  <div>
                    <label className="text-sm text-smoke mb-1.5 block">Delivery Address *</label>
                    <textarea
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="House #, Street, Area, Landmark..."
                      rows={3}
                      className="w-full bg-coal-2 border border-coal-3 rounded-xl px-4 py-3 text-bone placeholder:text-smoke/50 focus:border-ember-bright focus:outline-none transition resize-none"
                    />
                  </div>
                )}
                <div>
                  <label className="text-sm text-smoke mb-1.5 block">Order Notes (optional)</label>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Extra spicy, no onions, etc."
                    className="w-full bg-coal-2 border border-coal-3 rounded-xl px-4 py-3 text-bone placeholder:text-smoke/50 focus:border-ember-bright focus:outline-none transition"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-4 rounded-xl border border-coal-3 text-smoke hover:text-bone hover:border-bone/30 transition"
                >
                  ← Back
                </button>
                <button
                  onClick={() => {
                    if (!form.name.trim() || !form.phone.trim()) {
                      alert("Name aur phone number zaroori hai!");
                      return;
                    }
                    if (delivery === "delivery" && !form.address.trim()) {
                      alert("Delivery address zaroori hai!");
                      return;
                    }
                    setStep(3);
                  }}
                  className="flex-1 bg-ember hover:bg-ember-bright transition text-bone font-bold py-4 rounded-xl text-lg shadow-[0_4px_20px_rgba(200,31,31,0.3)]"
                >
                  Choose Payment →
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Payment */}
          {step === 3 && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="font-display text-2xl mb-6">Payment Method</h2>
              <div className="space-y-3">
                {paymentMethods.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPayment(p.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                      payment === p.id
                        ? "border-ember-bright bg-ember-bright/10"
                        : "border-coal-3 bg-coal-2 hover:border-coal-3/80"
                    }`}
                  >
                    <span className="text-3xl">{p.icon}</span>
                    <div>
                      <span className="font-semibold block">{p.label}</span>
                      <span className="text-smoke text-xs">{p.desc}</span>
                    </div>
                    {payment === p.id && (
                      <div className="ml-auto h-5 w-5 rounded-full bg-ember-bright flex items-center justify-center">
                        <span className="text-coal text-xs font-bold">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* order summary mini */}
              <div className="mt-6 bg-coal-2 border border-coal-3 rounded-xl p-5">
                <h3 className="font-display text-lg mb-3">Order Summary</h3>
                <div className="space-y-1.5 text-sm">
                  {Object.entries(cart).map(([name, qty]) => (
                    <div key={name} className="flex justify-between text-smoke">
                      <span>{name} x{qty}</span>
                      <span>Rs. {((priceMap[name] || 0) * qty).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="border-t border-coal-3 pt-2 mt-2 flex justify-between font-bold text-ember-bright">
                    <span>Total</span>
                    <span>Rs. {total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-4 rounded-xl border border-coal-3 text-smoke hover:text-bone hover:border-bone/30 transition"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="flex-1 bg-ember hover:bg-ember-bright transition text-bone font-bold py-4 rounded-xl text-lg shadow-[0_4px_20px_rgba(200,31,31,0.3)]"
                >
                  Review Order →
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Confirm */}
          {step === 4 && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="font-display text-2xl mb-6">Confirm Your Order</h2>

              <div className="bg-coal-2 border border-coal-3 rounded-xl p-5 space-y-4">
                {/* customer info */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-ember-bright mb-2">Customer</h3>
                  <p className="text-bone font-semibold">{form.name}</p>
                  <p className="text-smoke text-sm">{form.phone}</p>
                </div>

                {/* delivery info */}
                <div className="border-t border-coal-3 pt-3">
                  <h3 className="text-xs uppercase tracking-widest text-ember-bright mb-2">
                    {delivery === "delivery" ? "Delivery Address" : "Pickup"}
                  </h3>
                  {delivery === "delivery" ? (
                    <p className="text-smoke text-sm">{form.address}</p>
                  ) : (
                    <p className="text-smoke text-sm">Self pickup from restaurant</p>
                  )}
                </div>

                {/* payment info */}
                <div className="border-t border-coal-3 pt-3">
                  <h3 className="text-xs uppercase tracking-widest text-ember-bright mb-2">Payment</h3>
                  <p className="text-smoke text-sm">
                    {paymentMethods.find((p) => p.id === payment)?.icon}{" "}
                    {paymentMethods.find((p) => p.id === payment)?.label}
                  </p>
                </div>

                {/* items */}
                <div className="border-t border-coal-3 pt-3">
                  <h3 className="text-xs uppercase tracking-widest text-ember-bright mb-2">Items</h3>
                  <div className="space-y-1.5">
                    {Object.entries(cart).map(([name, qty]) => (
                      <div key={name} className="flex justify-between text-sm text-smoke">
                        <span>{name} x{qty}</span>
                        <span>Rs. {((priceMap[name] || 0) * qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* total */}
                <div className="border-t border-coal-3 pt-3 flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span className="text-ember-bright">Rs. {total.toLocaleString()}</span>
                </div>

                {form.notes && (
                  <div className="border-t border-coal-3 pt-3">
                    <h3 className="text-xs uppercase tracking-widest text-ember-bright mb-1">Notes</h3>
                    <p className="text-smoke text-sm">{form.notes}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-4 rounded-xl border border-coal-3 text-smoke hover:text-bone hover:border-bone/30 transition"
                >
                  ← Back
                </button>
                <button
                  onClick={placeOrder}
                  className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] hover:brightness-110 transition text-coal font-bold py-4 rounded-xl text-lg shadow-[0_4px_20px_rgba(37,211,102,0.3)] cursor-pointer"
                >
                  <FaWhatsapp size={22} /> Place Order on WhatsApp
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
