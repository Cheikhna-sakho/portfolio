"use client";

import { useEffect, useSyncExternalStore } from "react";
import styles from "./Footer.module.css";

const KEY = "motion-paused";
const root = () => document.documentElement;

// The paused state lives on <html data-paused>, where CSS animations and the
// globe read it; this button only mirrors and flips it.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-paused"] });
  return () => observer.disconnect();
}
const isPaused = () => root().hasAttribute("data-paused");

function setPaused(paused: boolean) {
  if (paused) root().dataset.paused = "";
  else delete root().dataset.paused;
  try {
    localStorage.setItem(KEY, paused ? "1" : "0");
  } catch {
    // Storage can be unavailable (private mode): the choice holds for this visit only.
  }
}

/**
 * WCAG 2.2.2 (Pause, Stop, Hide): anything that moves on its own for more than
 * five seconds (globe, marquee, pulsing dot) can be paused, and the choice is remembered.
 */
export function PauseMotion({ pause, resume }: { pause: string; resume: string }) {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "1") root().dataset.paused = "";
    } catch {
      // No stored preference available.
    }
  }, []);

  return (
    <button type="button" className={styles.pause} aria-pressed={paused} onClick={() => setPaused(!paused)}>
      <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span> {paused ? resume : pause}
    </button>
  );
}
