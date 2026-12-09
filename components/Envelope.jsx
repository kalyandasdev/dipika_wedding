"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sparkles from "./Sparkles";

export default function Envelope({ onOpen, onPlayMusic }) {
  const [phase, setPhase] = useState("closed"); // closed | wiping | fading
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);

  function handleOpen(e) {
    if (phase !== "closed") return;
    setOrigin({ x: e.clientX, y: e.clientY });
    setPhase("wiping");
    onPlayMusic?.();

    setTimeout(() => setPhase("fading"), 900);
    setTimeout(() => {
      setVisible(false);
      onOpen?.();
    }, 1500);
  }

  const opening = phase !== "closed";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-maroon-dark px-6"
        >
          <Sparkles />

          <motion.div
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-64 h-44 sm:w-80 sm:h-52"
          >
            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-[#9c7d1a] via-[#c9a227] to-[#9c7d1a] shadow-2xl" />
            <div className="absolute inset-[3px] rounded-[4px] bg-gradient-to-b from-cream to-[#f3e3c3]" />
            <div
              className="absolute left-0 top-0 w-full h-1/2"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                background: "linear-gradient(135deg,#7a0c17,#9e1a26,#7a0c17)",
              }}
            />
            {phase === "closed" && (
              <button
                onClick={handleOpen}
                aria-label="Open invitation"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-[#e4c874] to-[#7a0c17] flex items-center justify-center text-cream font-body text-lg shadow-lg border border-gold/70 animate-pulse"
              >
                দ
              </button>
            )}
          </motion.div>

          <motion.p
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="mt-8 text-cream/80 font-display tracking-[0.25em] text-xs sm:text-sm uppercase text-center"
          >
            Tap the seal to open
          </motion.p>
          <motion.p
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="text-cream/60 font-body text-xs mt-1 text-center"
          >
            নিমন্ত্ৰণ খুলিবলৈ টিপক
          </motion.p>

          {opening && (
            <motion.div
              initial={{
                clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`,
                opacity: 1,
              }}
              animate={
                phase === "fading"
                  ? { opacity: 0 }
                  : {
                      clipPath: `circle(150vmax at ${origin.x}px ${origin.y}px)`,
                      opacity: 1,
                    }
              }
              transition={
                phase === "fading"
                  ? { duration: 0.6, ease: "easeInOut" }
                  : { duration: 0.9, ease: [0.76, 0, 0.24, 1] }
              }
              className="fixed inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-maroon-dark via-[#5c0d14] to-black"
            >
              <motion.span
                initial={{ scale: 0.4, opacity: 0 }}
                animate={
                  phase === "fading"
                    ? { opacity: 0, scale: 1.1 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{
                  duration: 0.6,
                  delay: phase === "fading" ? 0 : 0.25,
                }}
                className="font-display text-gold-light select-none"
                style={{ fontSize: "min(30vw, 200px)" }}
              >
                ॐ
              </motion.span>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
