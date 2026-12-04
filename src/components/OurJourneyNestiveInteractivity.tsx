"use client";

import { useEffect } from "react";

export default function OurJourneyNestiveInteractivity() {
  useEffect(() => {
    const container = document.getElementById("our-journey");
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>(".CompanyStory_sequenceCard__8_N79");
    if (!cards.length) return;

    // Use IntersectionObserver to trigger smooth bottom-right slide up as user scrolls down
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.remove("journey-card-init");
            el.classList.add("journey-card-in");
            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight * 0.85;

      if (inViewport) {
        card.classList.add("journey-card-in");
      } else {
        card.classList.add("journey-card-init");
        observer.observe(card);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
