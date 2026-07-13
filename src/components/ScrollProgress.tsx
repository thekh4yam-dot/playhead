"use client";

import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { useState } from "react";

// Scene markers matching the landing page's own sections, roughly by scroll
// fraction. This is what makes the scroll bar read as a "timeline" instead of
// a generic progress indicator — the corner label is the tell.
const scenes = [
  { at: 0, label: "INTRO" },
  { at: 0.1, label: "PROBLEM" },
  { at: 0.27, label: "WHAT YOU GET" },
  { at: 0.45, label: "TEMPLATES" },
  { at: 0.58, label: "HOW IT WORKS" },
  { at: 0.72, label: "PRICING" },
  { at: 0.88, label: "FAQ" },
  { at: 0.97, label: "GET STARTED" },
];

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });
  const dotX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });
  const dotLeft = useTransform(dotX, (v) => `${v * 100}%`);

  const [sceneIndex, setSceneIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let idx = 0;
    for (let i = 0; i < scenes.length; i++) {
      if (latest >= scenes[i].at) idx = i;
    }
    setSceneIndex(idx);
  });

  return (
    <>
      {/* Timeline track */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-[--color-fg]/10">
        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="h-full w-full bg-[--color-fg]"
        />
        {/* Playhead / scrubber handle */}
        <motion.div
          style={{ left: dotLeft }}
          className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[--color-fg] shadow-[0_0_0_3px_var(--color-bg)]"
        />
      </div>

      {/* Live scene-marker readout, like an editing app's timecode label */}
      <div className="fixed top-4 left-4 z-50 hidden items-center gap-2 font-mono text-[10px] tracking-widest text-[--color-fg]/60 sm:flex">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[--color-fg]/70 animate-pulse" />
        <span>
          SC.0{sceneIndex + 1} — {scenes[sceneIndex].label}
        </span>
      </div>
    </>
  );
}
