"use client";

import { motion } from "framer-motion";
import { content } from "@/lib/content";
import { DividerFlourish } from "./Motifs";

export default function Family() {
  return (
    <section className="relative px-6 py-12 max-w-2xl mx-auto text-center">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-body text-2xl text-gold-light mb-1"
      >
        {content.invitedByLabel.as}
      </motion.p>
      <p className="font-display uppercase tracking-[0.25em] text-sm text-cream/60 mb-8">
        {content.invitedByLabel.en}
      </p>

      <DividerFlourish className="w-40 mx-auto mb-6" />

      <div className="flex flex-col items-center max-w-md mx-auto">
        {content.family.map((member, i) => (
          <motion.div
            key={member.en}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={`w-full py-5 ${i !== 0 ? "border-t border-gold/20" : ""}`}
          >
            <p className="font-body text-lg text-cream">
              {member.as}{" "}
              <span className="text-gold-light/90 text-sm">· {member.rel_as}</span>
            </p>
            <p className="font-display italic text-sm text-cream/50 mt-1">
              {member.en} <span className="text-cream/30">· {member.rel_en}</span>
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
