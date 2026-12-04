"use client";

import { useEffect, useRef } from "react";

export default function LeadershipScrollInteractivity() {
  const currentStepRef = useRef<number>(-1);

  useEffect(() => {
    const section = document.getElementById("leadership");
    if (!section) return;

    const card1 = section.querySelector<HTMLElement>('[data-leadership-card="1"]');
    const card2 = section.querySelector<HTMLElement>('[data-leadership-card="2"]');

    const applyStep = (stepIdx: number) => {
      if (stepIdx === currentStepRef.current) return;
      currentStepRef.current = stepIdx;

      // Clip-path wipe state transitions
      if (stepIdx === 0) {
        if (card1) card1.classList.remove("is-wiped-in");
        if (card2) card2.classList.remove("is-wiped-in");
      } else if (stepIdx === 1) {
        if (card1) card1.classList.add("is-wiped-in");
        if (card2) card2.classList.remove("is-wiped-in");
      } else if (stepIdx === 2) {
        if (card1) card1.classList.add("is-wiped-in");
        if (card2) card2.classList.add("is-wiped-in");
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = section.getBoundingClientRect();
          const totalScrollable = section.offsetHeight - window.innerHeight;
          if (totalScrollable <= 0) {
            applyStep(0);
            ticking = false;
            return;
          }

          const scrolled = -rect.top;
          const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

          // 3 cards threshold:
          // Step 0: 0.00 to 0.33 (Leader 1: Muhammad Rafiq Durrani)
          // Step 1: 0.33 to 0.67 (Leader 2: Amer Bashir wipes in)
          // Step 2: 0.67 to 1.00 (Leader 3: Shahid Yasin wipes in)
          let step = 0;
          if (progress >= 0.67) {
            step = 2;
          } else if (progress >= 0.33) {
            step = 1;
          } else {
            step = 0;
          }

          applyStep(step);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
