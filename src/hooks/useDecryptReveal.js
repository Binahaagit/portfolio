import { useEffect, useState } from "react";

const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=?/\\\\";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Reveals `text` from cipher noise to its final value.
 * The final text is always present as the initial state,
 * so the animation can never leave the UI blank.
 */
export default function useDecryptReveal(
  text,
  { speed = 28, delay = 200, trigger = true } = {}
) {
  const reducedMotion = prefersReducedMotion();

  // The real text is always present. The animation only decorates it.
  const [display, setDisplay] = useState(text);
  const [done, setDone] = useState(reducedMotion || !trigger);

  useEffect(() => {
    if (!trigger) {
      setDisplay(text);
      setDone(true);
      return;
    }

    if (prefersReducedMotion()) {
      setDisplay(text);
      setDone(true);
      return;
    }

    let frame = 0;
    let timeoutId;

    const chars = text.split("");
    const resolved = new Array(chars.length).fill(false);

    setDisplay(text);
    setDone(false);

    const tick = () => {
      const revealCount = Math.min(chars.length, Math.floor(frame / 2));

      for (let i = 0; i < revealCount; i++) {
        resolved[i] = true;
      }

      const next = chars
        .map((char, index) => {
          if (char === " ") return " ";
          if (resolved[index]) return char;

          return CIPHER_CHARS[
            Math.floor(Math.random() * CIPHER_CHARS.length)
          ];
        })
        .join("");

      setDisplay(next);
      frame++;

      if (revealCount >= chars.length) {
        setDisplay(text);
        setDone(true);
        return;
      }

      timeoutId = setTimeout(tick, speed);
    };

    const startTimeout = setTimeout(tick, delay);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timeoutId);

      // Never leave the UI in a blank/unfinished state.
      setDisplay(text);
      setDone(true);
    };
  }, [text, speed, delay, trigger]);

  return { display, done };
}
