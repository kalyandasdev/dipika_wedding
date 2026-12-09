"use client";

import { useEffect, useRef, useState } from "react";
import Envelope from "./Envelope";
import Petals from "./Petals";
import Sparkles from "./Sparkles";
import Hero from "./Hero";
import InviteText from "./InviteText";
import Venue from "./Venue";
import Family from "./Family";
import Footer from "./Footer";

export default function InvitationExperience() {
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = opened ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [opened]);

  function handlePlayMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/bgm.mp3" loop preload="auto" />

      <Envelope onOpen={() => setOpened(true)} onPlayMusic={handlePlayMusic} />
      <Petals />
      <Sparkles />
      <main className="relative z-10 bg-paper">
        <Hero />
        <InviteText />
        <Venue />
        <Family />
        <Footer />
      </main>

      {opened && (
        <button
          onClick={toggleMute}
          aria-label={muted ? "Unmute music" : "Mute music"}
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full border border-gold/60 bg-black/30 backdrop-blur-sm flex items-center justify-center text-gold-light text-lg shadow-lg"
        >
          {muted ? "🔇" : "🔊"}
        </button>
      )}
    </>
  );
}
