"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";
import { MandalaRing, CornerMotif } from "./Motifs";
import Countdown from "./Countdown";
import TiltCard from "./TiltCard";
import Emblem from "./Emblem";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <CornerMotif className="absolute top-4 left-4 w-20 h-20 sm:w-28 sm:h-28" />
      <CornerMotif className="absolute top-4 right-4 w-20 h-20 sm:w-28 sm:h-28 -scale-x-100" />
      <CornerMotif className="absolute bottom-4 left-4 w-20 h-20 sm:w-28 sm:h-28 -scale-y-100" />
      <CornerMotif className="absolute bottom-4 right-4 w-20 h-20 sm:w-28 sm:h-28 -scale-x-100 -scale-y-100" />

      <MandalaRing className="absolute w-[140%] max-w-none sm:w-[90%] opacity-40 animate-spinSlow" />
      <MandalaRing className="absolute w-[95%] max-w-none sm:w-[55%] opacity-25 animate-spinSlow [animation-direction:reverse] [animation-duration:22s]" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative mb-2"
      >
        <Emblem />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative font-body text-cream/80 text-base sm:text-lg tracking-wide"
      >
        {content.invocation.as}
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative font-display italic text-cream/50 text-sm mb-6"
      >
        {content.invocation.en}
      </motion.p>

      <TiltCard className="relative" maxTilt={8}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="relative px-4 py-2 sm:px-10 sm:py-6"
        >
          <p className="font-body text-xl sm:text-2xl text-gold-light tracking-[0.2em] uppercase">
            {content.heading.as} • {content.heading.en}
          </p>

          <h1 className="gold-text animate-shimmer font-display font-semibold text-6xl sm:text-8xl mt-4 mb-2 leading-tight">
            {content.brideName.en}
          </h1>
          <p className="font-body text-gold-light text-2xl sm:text-3xl mb-6">
            {content.brideName.as}
          </p>

          <div className="flex items-center justify-center gap-3 my-6 w-full max-w-xs mx-auto divider-motif" />

          <p className="font-display text-xl sm:text-2xl text-cream mb-1">
            {content.dateLine.en}
          </p>
          <p className="font-body text-base sm:text-lg text-cream/80">
            {content.dateLine.as}
          </p>
        </motion.div>
      </TiltCard>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="relative mt-10 w-full"
      >
        <Countdown />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 text-gold-light/70 text-xs tracking-widest uppercase"
      >
        Scroll down ↓
      </motion.div>
    </section>
  );
}
