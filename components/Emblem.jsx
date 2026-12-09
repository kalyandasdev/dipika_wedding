"use client";

import { motion } from "framer-motion";

export default function Emblem({ className = "" }) {
  return (
    <div className={`relative ${className}`} style={{ perspective: 600 }}>
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full border-2 border-gold flex items-center justify-center bg-gradient-to-br from-maroon-dark to-black/40 shadow-lg"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span className="font-display text-gold-light text-2xl">ॐ</span>
      </motion.div>
    </div>
  );
}
