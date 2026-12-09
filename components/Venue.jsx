"use client";

import { content } from "@/lib/content";
import { DividerFlourish } from "./Motifs";
import Reveal3D from "./Reveal3D";

export default function Venue() {
  const mapHref = content.venue.mapUrl;

  return (
    <section className="relative px-6 py-12 max-w-2xl mx-auto text-center">
      <Reveal3D>
        <p className="font-body text-2xl text-gold-light mb-1">{content.venue.label.as}</p>
        <p className="font-display uppercase tracking-[0.25em] text-sm text-cream/60 mb-6">
          {content.venue.label.en}
        </p>

        <DividerFlourish className="w-40 mx-auto mb-8" />

        <div className="mb-6">
          {content.venue.lines_as.map((line) => (
            <p key={line} className="font-body text-lg text-cream">
              {line}
            </p>
          ))}
        </div>

        <div className="mb-8">
          {content.venue.lines_en.map((line) => (
            <p key={line} className="font-display italic text-base text-cream/60">
              {line}
            </p>
          ))}
        </div>

        <a
          href={mapHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full border border-gold px-8 py-3 font-body text-gold-light hover:bg-gold hover:text-maroon-dark hover:border-gold transition-colors duration-300"
        >
          View on Google Maps
        </a>

        <div className="mt-10">
          <p className="font-display uppercase tracking-[0.2em] text-xs text-cream/50 mb-4">
            Contact
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {content.contacts.map((number) => (
              <a
                key={number}
                href={`tel:${number}`}
                className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-2.5 font-body text-cream hover:bg-gold hover:text-maroon-dark hover:border-gold transition-colors duration-300"
              >
                <span aria-hidden="true">📞</span>
                {number}
              </a>
            ))}
          </div>
        </div>
      </Reveal3D>
    </section>
  );
}
