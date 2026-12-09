"use client";

import { useEffect, useState } from "react";

function randomSparkles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 2 + Math.random() * 3,
    delay: Math.random() * 5,
  }));
}

export default function Sparkles({ count = 32 }) {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    setSparkles(randomSparkles(count));
  }, [count]);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-gold-light"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            boxShadow: "0 0 6px 2px rgba(228,200,116,0.8)",
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
