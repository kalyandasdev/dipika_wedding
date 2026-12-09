"use client";

import { useEffect, useState } from "react";
import { WEDDING_DATE_ISO } from "@/lib/content";

function getTimeParts() {
  const target = new Date(WEDDING_DATE_ISO).getTime();
  const now = Date.now();
  const diff = Math.max(target - now, 0);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, done: diff <= 0 };
}

export default function Countdown() {
  const [parts, setParts] = useState(null);

  useEffect(() => {
    setParts(getTimeParts());
    const timer = setInterval(() => setParts(getTimeParts()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!parts) {
    return <div className="h-24" />;
  }

  if (parts.done) {
    return (
      <p className="font-display text-2xl text-gold-light text-center">
        The wedding day has arrived!
      </p>
    );
  }

  const units = [
    { label: "Days", labelAs: "দিন", value: parts.days },
    { label: "Hours", labelAs: "ঘণ্টা", value: parts.hours },
    { label: "Minutes", labelAs: "মিনিট", value: parts.minutes },
    { label: "Seconds", labelAs: "ছেকেণ্ড", value: parts.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-6 flex-wrap">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-gold/50 bg-black/20 backdrop-blur-sm shadow-[0_0_0_1px_rgba(201,162,39,0.15)]"
        >
          <span className="font-display text-xl sm:text-2xl text-gold-light font-semibold tabular-nums">
            {String(u.value).padStart(2, "0")}
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-wide text-cream/60 uppercase">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
