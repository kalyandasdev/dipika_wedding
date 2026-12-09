"use client";

import { content } from "@/lib/content";
import { CornerMotif } from "./Motifs";
import Reveal3D from "./Reveal3D";

export default function Footer() {
  return (
    <footer className="relative px-6 py-12 text-center overflow-hidden">
      <CornerMotif className="absolute top-4 left-4 w-16 h-16 opacity-70" />
      <CornerMotif className="absolute top-4 right-4 w-16 h-16 opacity-70 -scale-x-100" />

      <Reveal3D>
        <p className="font-body text-3xl text-gold-light mb-2">{content.blessingWord.as}</p>
        <p className="font-display uppercase tracking-[0.3em] text-sm text-gold/80 mb-10">
          {content.blessingWord.en}
        </p>

        <p className="font-body text-base text-cream/80 max-w-md mx-auto mb-2">
          {content.signOff.as}
        </p>
        <p className="font-display italic text-sm text-cream/50 max-w-md mx-auto mb-8">
          {content.signOff.en}
        </p>

        <p className="font-body text-lg text-gold-light">{content.signOff.signature_as}</p>
        <p className="font-display italic text-sm text-cream/50">
          {content.signOff.signature_en}
        </p>
      </Reveal3D>
    </footer>
  );
}
