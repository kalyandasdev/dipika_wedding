"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FlowerOutline, LeafOutline } from "./Motifs";

export default function Petals({ count = 16 }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const arr = Array.from({ length: count }).map((_, i) => ({
      id: i,
      type: Math.random() > 0.5 ? "flower" : "leaf",
      left: Math.random() * 100,
      size: 20 + Math.random() * 22,
      duration: 17 + Math.random() * 15,
      delay: Math.random() * 15,
      drift: (Math.random() - 0.5) * 130,
      opacity: 0.35 + Math.random() * 0.35,
    }));
    setItems(arr);
  }, [count]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden"
      style={{ perspective: 800 }}
      aria-hidden="true"
    >
      {items.map((p) => {
        const Shape = p.type === "flower" ? FlowerOutline : LeafOutline;
        return (
          <motion.div
            key={p.id}
            initial={{ y: "-12vh", opacity: 0, rotateZ: 0, rotateX: 0 }}
            animate={{
              y: "112vh",
              x: [0, p.drift, 0],
              opacity: [0, p.opacity, p.opacity, 0],
              rotateZ: 360,
              rotateX: 360,
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              transformStyle: "preserve-3d",
            }}
          >
            <Shape className="w-full h-full" />
          </motion.div>
        );
      })}
    </div>
  );
}
