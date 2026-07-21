"use client";

import { useEffect, useState } from "react";

function getKarachiHourMinute() {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
  const parts = fmt.formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === "hour").value);
  const minute = Number(parts.find((p) => p.type === "minute").value);
  return { hour, minute };
}

export default function OpenBadge({ className = "" }) {
  const [isOpen, setIsOpen] = useState(null);

  useEffect(() => {
    const check = () => {
      const { hour } = getKarachiHourMinute();
      // Open 3 PM (15) through 1 AM (01) the next day.
      const open = hour >= 15 || hour < 1;
      setIsOpen(open);
    };
    check();
    const id = setInterval(check, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  if (isOpen === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest border ${
        isOpen
          ? "border-ember-bright/50 text-ember-bright bg-ember-bright/10"
          : "border-smoke/40 text-smoke bg-smoke/5"
      } ${className}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isOpen ? "bg-ember-bright animate-pulse" : "bg-smoke"
        }`}
      />
      {isOpen ? "Open Now" : "Closed Now"} · Daily 3 PM – 1 AM
    </span>
  );
}
