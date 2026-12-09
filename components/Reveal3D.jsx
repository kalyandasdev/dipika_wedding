"use client";

import { motion } from "framer-motion";

export default function Reveal3D({ children, className = "", delay = 0 }) {
  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        initial={{ opacity: 0, rotateX: -35, y: 50 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d", transformOrigin: "top center" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
