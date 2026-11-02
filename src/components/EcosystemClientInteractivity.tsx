"use client";

import { useEffect } from "react";
import gsap, { ScrollTrigger } from "@/lib/gsap";

/**
 * EcosystemClientInteractivity handles:
 * 1. Desktop pinned horizontal scroll process track & progress rail for
 *    "A clear path from interest to engagement" ([data-ecosystem-how-it-works])
 * 2. 3D perspective folding wings scroll animation for
 *    "Your next stage" ([data-wings="true"]) using GSAP ScrollTrigger
 * 3. Interactive pinned fold scene animation for
 *    [data-motion-scene="fold"] in ecosystem programs
 *
 * Reverse-engineered from https://visualsoftglobal.com/ecosystem/growth-enablement-program
 * Target chunk: /_next/static/chunks/4912-a6886664ebec2b99.js
 */
export default function EcosystemClientInteractivity() {
  useEffect(() => {
    // --------------------------------------------------------------------------
    // 1. "A clear path from interest to engagement" Pinned Process Scroll Track
    // --------------------------------------------------------------------------
    let section = document.querySelector<HTMLElement>("[data-ecosystem-how-it-works]");
    let track = section?.querySelector<HTMLElement>(
      ".ecosystem-process-track, [data-horizontal-scroll-track]"
    );
    let pTrack = section?.querySelector<HTMLElement>(".ecosystem-process-progress-track");
    let line = pTrack?.querySelector<HTMLElement>(".origin-left");
    let activeDot = pTrack?.querySelector<HTMLElement>(
      "span.bg-\\[\\#1554ff\\], span:last-child"
    );

    const updateProcessScroll = () => {
      if (!section || !track) {
        section = document.querySelector<HTMLElement>("[data-ecosystem-how-it-works]");
        track = section?.querySelector<HTMLElement>(
          ".ecosystem-process-track, [data-horizontal-scroll-track]"
        );
        pTrack = section?.querySelector<HTMLElement>(".ecosystem-process-progress-track");
        line = pTrack?.querySelector<HTMLElement>(".origin-left");
        activeDot = pTrack?.querySelector<HTMLElement>(
          "span.bg-\\[\\#1554ff\\], span:last-child"
        );
      }
      if (!section || !track) return;

      const isDesktop = window.innerWidth >= 768;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!isDesktop || prefersReduced) {
        track.style.setProperty("--process-track-x", "0%");
        if (pTrack) pTrack.style.setProperty("--process-track-x", "0%");
        if (line) line.style.transform = "scaleX(0.1)";
        if (activeDot) activeDot.style.left = "10%";
        return;
      }

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrollDistance = sectionHeight - viewportHeight;

      if (scrollDistance <= 0) return;

      // Progress ranges from 0 (section top aligns with viewport top) to 1 (scrolled through)
      const progress = Math.min(1, Math.max(0, -rect.top / scrollDistance));

      // Track shift: 0% to -40%
      const trackX = -progress * 40;
      const trackXStr = `${trackX.toFixed(5)}%`;
      track.style.setProperty("--process-track-x", trackXStr);
      if (pTrack) pTrack.style.setProperty("--process-track-x", trackXStr);

      // Active progress line scale: scaleX(0.10) to scaleX(0.90)
      if (line) {
        const scaleX = 0.1 + progress * 0.8;
        line.style.transform = `scaleX(${scaleX.toFixed(5)})`;
      }

      // Active milestone dot position: left 10% to 90%
      if (activeDot) {
        const dotLeft = 10 + progress * 80;
        activeDot.style.left = `${dotLeft.toFixed(5)}%`;
      }
    };

    let ticking = false;
    const onScrollOrResize = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateProcessScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    updateProcessScroll();

    // --------------------------------------------------------------------------
    // 2. GSAP ScrollTrigger Suite for Ecosystem Programs
    //    Reverse engineered from target chunk 4912-a6886664ebec2b99.js
    // --------------------------------------------------------------------------
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const conceptsRoot = document.getElementById("program-concepts");
      if (conceptsRoot) {
        conceptsRoot.dataset.motion = "on";
      }

      // --- "Your next stage" 3D Perspective Wings Animation ---
      const wings = document.querySelector<HTMLElement>("[data-wings]");
      if (wings) {
        const leftWing = wings.querySelector<HTMLElement>("[data-wing-left]");
        const rightWing = wings.querySelector<HTMLElement>("[data-wing-right]");

        if (leftWing && rightWing) {
          const wingsTl = gsap.timeline({
            scrollTrigger: {
              trigger: wings,
              start: "top 90%",
              end: "top 20%",
              scrub: 0.6,
            },
          });

          wingsTl
            .from(
              leftWing,
              {
                rotationY: 40,
                transformOrigin: "right center",
                ease: "none",
              },
              0
            )
            .from(
              rightWing,
              {
                rotationY: -40,
                transformOrigin: "left center",
                ease: "none",
              },
              0
            );
        }
      }

      // --- [data-motion-scene="fold"] Pinned Multi-Page Flip ---
      const foldScene = document.querySelector<HTMLElement>('[data-motion-scene="fold"]');
      if (foldScene) {
        const pinStage = foldScene.querySelector<HTMLElement>("[data-pin-stage]");
        const panels = Array.from(foldScene.querySelectorAll<HTMLElement>("[data-panel]"));
        if (pinStage && panels.length > 1) {
          const sceneTl = gsap.timeline({
            scrollTrigger: {
              trigger: foldScene,
              start: "top top",
              end: () => `+=${window.innerHeight * 2.8}`,
              pin: true,
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          });

          panels.forEach((panel, idx) => {
            gsap.set(panel, { zIndex: idx + 1 });
            if (idx === 0) return;
            const at = 0.7 + (idx - 1) * 1.8;
            sceneTl.fromTo(
              panel,
              { rotationY: -80, xPercent: 105, transformOrigin: "left center" },
              { rotationY: 0, xPercent: 0, duration: 1, ease: "power1.inOut" },
              at
            );
            sceneTl.to(
              panels[idx - 1],
              {
                scale: 0.94,
                autoAlpha: 0,
                duration: 0.9,
                ease: "power1.inOut",
              },
              at + 0.1
            );
          });
          sceneTl.to({}, { duration: 0.8 });
        }
      }

      return () => {
        if (conceptsRoot) {
          delete conceptsRoot.dataset.motion;
        }
      };
    });

    // Refresh ScrollTrigger calculations after initial render and when fonts are ready
    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    let isCancelled = false;
    document.fonts?.ready?.then(() => {
      if (!isCancelled) ScrollTrigger.refresh();
    });

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      mm.revert();
    };
  }, []);

  return null;
}
