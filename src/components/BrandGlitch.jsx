import { useEffect, useState } from "react";

const WORDS = ["dhruv jha", "dhrxvjhx"];
const HOLD_MS = 3200; // how long each name stays on screen
const GLITCH_MS = 420; // how long the glitch lasts; the name swaps halfway

// Alternates "dhruv jha" and the dhrxvjhx handle with a short glitch.
// Stays on "dhruv jha" for people who prefer reduced motion.
export default function BrandGlitch() {
  const [index, setIndex] = useState(0);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = [];
    const cycle = () => {
      setGlitching(true);
      timers.push(setTimeout(() => setIndex((i) => (i + 1) % WORDS.length), GLITCH_MS / 2));
      timers.push(setTimeout(() => setGlitching(false), GLITCH_MS));
    };
    const interval = setInterval(cycle, HOLD_MS + GLITCH_MS);

    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, []);

  const word = WORDS[index];

  return (
    <span className={`brand-glitch${glitching ? " is-glitching" : ""}`} aria-hidden="true">
      {/* Both names sit underneath, invisible, so the width never jumps. */}
      {WORDS.map((w) => (
        <span key={w} className="brand-sizer">
          {w}
        </span>
      ))}
      <span className="brand-word" data-text={word}>
        {word}
      </span>
    </span>
  );
}
