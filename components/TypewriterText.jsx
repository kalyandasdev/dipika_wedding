"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function TypewriterText({
  text,
  speed = 20,
  startDelay = 0,
  className = "",
  as: Tag = "p",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [inView, startDelay]);

  useEffect(() => {
    if (!started || count >= text.length) return;
    const timer = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(timer);
  }, [started, count, text, speed]);

  const done = count >= text.length;

  return (
    <Tag ref={ref} className={className}>
      {text.slice(0, count)}
      {started && !done && (
        <span className="inline-block w-[2px] h-[1em] bg-current align-middle animate-pulse ml-0.5" />
      )}
    </Tag>
  );
}
