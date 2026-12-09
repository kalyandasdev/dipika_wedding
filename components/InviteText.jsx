"use client";

import { content } from "@/lib/content";
import { DividerFlourish } from "./Motifs";
import Reveal3D from "./Reveal3D";
import TiltCard from "./TiltCard";
import TypewriterText from "./TypewriterText";

const AS_SPEED = 48;
const EN_SPEED = 42;

export default function InviteText() {
  return (
    <section className="relative px-6 py-12 max-w-2xl mx-auto text-center">
      <Reveal3D>
        <TiltCard className="relative mx-auto" maxTilt={7}>
          <div className="relative" style={{ transformStyle: "preserve-3d" }}>
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl border border-gold/20 bg-cream/30"
              style={{ transform: "translateZ(-36px) rotate(4deg) translate(14px, 18px)" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl border border-gold/30 bg-cream/45"
              style={{ transform: "translateZ(-18px) rotate(-3deg) translate(-10px, 12px)" }}
            />

            <div
              className="relative ornate-border rounded-2xl px-6 py-10 sm:px-12 sm:py-14 bg-cream/95 shadow-2xl"
              style={{ transform: "translateZ(10px)" }}
            >
              <TypewriterText
                text={content.inviteParagraph.as}
                speed={AS_SPEED}
                className="block font-body text-lg sm:text-xl leading-relaxed text-maroon-deep mb-8"
              />
              <DividerFlourish className="w-40 mx-auto mb-8" />
              <TypewriterText
                text={content.inviteParagraph.en}
                speed={EN_SPEED}
                startDelay={content.inviteParagraph.as.length * AS_SPEED + 500}
                className="block font-display italic text-base sm:text-lg leading-relaxed text-maroon-deep/90"
              />
            </div>
          </div>
        </TiltCard>
      </Reveal3D>
    </section>
  );
}
