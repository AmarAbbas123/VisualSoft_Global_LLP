"use client";

import { useEffect, useState, useRef } from "react";

export default function BeforeAfterComparisonInteractivity() {
  const [activeTab, setActiveTab] = useState<"before" | "after" | "vs">("before");
  const [isPaused, setIsPaused] = useState(false);
  const scrollProgressRef = useRef(0);

  // 1. Auto-transition loop (only when scrolled into docked view)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      // Only auto-flip if user has scrolled down into the docked comparison cards
      if (scrollProgressRef.current >= 0.6) {
        setActiveTab((prev) => (prev === "before" ? "after" : "before"));
      }
    }, 5500);

    return () => clearInterval(interval);
  }, [isPaused]);

  // 2. Active Tab UI Sync (Elevation, Borders, Ring Glow, Mobile Track & Bottom Progress Pill)
  useEffect(() => {
    const section = document.getElementById("before-vs-after-wrapper");
    if (!section) return;

    const beforeCard = section.querySelector<HTMLElement>("[data-card-before]");
    const afterCard = section.querySelector<HTMLElement>("[data-card-after]");
    const btnBefore = section.querySelector<HTMLButtonElement>("[data-tab-before]");
    const btnVs = section.querySelector<HTMLButtonElement>("[data-tab-vs]");
    const btnAfter = section.querySelector<HTMLButtonElement>("[data-tab-after]");
    const progressBar = section.querySelector<HTMLElement>("[data-progress-handle]");
    const track = section.querySelector<HTMLElement>("[data-comparison-track]");

    const isDocked = scrollProgressRef.current >= 0.6;

    // Header tab styling
    if (btnBefore && btnAfter && btnVs) {
      if (!isDocked) {
        // At start or while scrolling down: both are crisp #152333 text
        btnBefore.style.opacity = "1";
        btnBefore.style.color = "#152333";
        btnAfter.style.opacity = "1";
        btnAfter.style.color = "#152333";
        btnVs.style.opacity = "1";
        btnVs.style.color = "#94a3b8";
      } else {
        // When cards are docked in view: highlight active side
        if (activeTab === "before") {
          btnBefore.style.opacity = "1";
          btnBefore.style.color = "#152333";
          btnAfter.style.opacity = "0.4";
          btnAfter.style.color = "#152333";
          btnVs.style.color = "#94a3b8";
        } else if (activeTab === "after") {
          btnAfter.style.opacity = "1";
          btnAfter.style.color = "#233DFF";
          btnBefore.style.opacity = "0.4";
          btnBefore.style.color = "#152333";
          btnVs.style.color = "#94a3b8";
        } else {
          btnBefore.style.opacity = "1";
          btnBefore.style.color = "#152333";
          btnAfter.style.opacity = "1";
          btnAfter.style.color = "#233DFF";
          btnVs.style.color = "#233DFF";
        }
      }
    }

    // Card highlight styling (Application box colors: #ecf1fb for before, #233dff for after)
    if (beforeCard && afterCard) {
      if (activeTab === "before") {
        beforeCard.style.borderColor = "#233DFF";
        beforeCard.style.boxShadow = "0 24px 48px -12px rgba(21, 35, 51, 0.16), 0 0 0 2px rgba(35, 61, 255, 0.25)";
        afterCard.style.borderColor = "#233dff";
        afterCard.style.boxShadow = "0 12px 30px -10px rgba(35, 61, 255, 0.25)";
      } else if (activeTab === "after") {
        afterCard.style.borderColor = "#1D35DD";
        afterCard.style.boxShadow = "0 28px 56px -12px rgba(35, 61, 255, 0.45), 0 0 0 2px #52B7FF";
        beforeCard.style.borderColor = "#ccd5e5";
        beforeCard.style.boxShadow = "0 12px 32px rgba(0, 0, 0, 0.05)";
      } else {
        beforeCard.style.borderColor = "#ccd5e5";
        beforeCard.style.boxShadow = "0 16px 36px -10px rgba(21, 35, 51, 0.12)";
        afterCard.style.borderColor = "#233dff";
        afterCard.style.boxShadow = "0 20px 45px -12px rgba(35, 61, 255, 0.35)";
      }
    }

    // Mobile swipe/tab track sync
    if (track && window.innerWidth < 1024) {
      if (activeTab === "before") {
        track.style.transform = "translateX(0%)";
      } else if (activeTab === "after") {
        track.style.transform = "translateX(-50%)";
      } else {
        track.style.transform = "translateX(-25%)";
      }
    }

    // Bottom progress pill
    if (progressBar) {
      if (activeTab === "before") {
        progressBar.style.transform = "translateX(0%)";
      } else if (activeTab === "after") {
        progressBar.style.transform = "translateX(100%)";
      } else {
        progressBar.style.transform = "translateX(50%)";
      }
    }
  }, [activeTab]);

  // 3. Scroll-Linked Motion Scrubbing:
  // - START (p = 0): Natural centered layout "Before vs After", crisp #152333 text, normal spacing. Cards hidden below.
  // - SCROLL DOWN (p: 0 -> 1):
  //   * "Before" glides smoothly to the left over left card
  //   * "After" glides smoothly to the right over right card
  //   * "vs" remains centered
  //   * Both cards rise up smoothly from the bottom with opacity fade-in
  useEffect(() => {
    const wrapper = document.getElementById("before-vs-after-wrapper");
    if (!wrapper) return;

    const motionBefore = wrapper.querySelector<HTMLElement>("[data-motion-before]");
    const motionAfter = wrapper.querySelector<HTMLElement>("[data-motion-after]");
    const motionVs = wrapper.querySelector<HTMLElement>("[data-motion-vs]");
    const motionCards = wrapper.querySelector<HTMLElement>("[data-motion-cards]");
    const btnBefore = wrapper.querySelector<HTMLButtonElement>("[data-tab-before]");
    const btnAfter = wrapper.querySelector<HTMLButtonElement>("[data-tab-after]");
    const btnVs = wrapper.querySelector<HTMLButtonElement>("[data-tab-vs]");

    if (!motionBefore || !motionAfter || !motionCards) return;

    let targetProgress = 0;
    let currentProgress = 0;
    let rafId: number;

    const getSpreadX = () => {
      const w = window.innerWidth;
      if (w < 640) return 0; // Center title on mobile
      if (w < 768) return 60; // Small tablet
      if (w < 1024) return 140; // Medium tablet
      if (w < 1280) return 210; // Small desktop
      return 250; // Large desktop (aligns over center of cards)
    };

    const calculateTargetProgress = () => {
      const rect = wrapper.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Scrollable distance inside the sticky container
      const totalScrollable = rect.height - viewportHeight;
      if (totalScrollable <= 0) {
        targetProgress = 1;
        return;
      }

      // How far we have scrolled past the start of the section
      const scrolled = -rect.top;
      const rawProgress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);

      // The motion animation completes in the first 65% of scroll, leaving the remaining 35% docked & readable
      targetProgress = Math.min(rawProgress / 0.65, 1);
    };

    const updateMotion = () => {
      // Smooth lerp interpolation for silky 60fps/120fps motion
      currentProgress += (targetProgress - currentProgress) * 0.14;
      if (Math.abs(targetProgress - currentProgress) < 0.001) {
        currentProgress = targetProgress;
      }

      // Clamped progress between 0 and 1
      const p = Math.max(0, Math.min(1, currentProgress));
      scrollProgressRef.current = p;

      const spreadX = getSpreadX();
      const cardYDistance = window.innerWidth < 1024 ? 140 : 180;

      // 1. "Before" glides to the left from center
      const currentBeforeOffset = -spreadX * p;
      motionBefore.style.transform = `translate3d(${currentBeforeOffset}px, 0, 0)`;

      // 2. "After" glides to the right from center
      const currentAfterOffset = spreadX * p;
      motionAfter.style.transform = `translate3d(${currentAfterOffset}px, 0, 0)`;

      // 3. "vs" stays centered
      if (motionVs) {
        motionVs.style.transform = "translate3d(0, 0, 0)";
      }

      // 4. Two comparison cards rise up smoothly from the bottom
      const yOffset = cardYDistance * (1 - p);
      const cardScale = 0.93 + 0.07 * p;
      const cardOpacity = Math.min(1, Math.max(0, p * 1.4));
      motionCards.style.transform = `translate3d(0, ${yOffset}px, 0) scale(${cardScale})`;
      motionCards.style.opacity = `${cardOpacity}`;
      motionCards.style.pointerEvents = p > 0.6 ? "auto" : "none";

      // 5. Header text legibility sync:
      // While p < 0.65 (before docked), keep both Before and After crisp #152333
      if (p < 0.65 && btnBefore && btnAfter && btnVs) {
        btnBefore.style.opacity = "1";
        btnBefore.style.color = "#152333";
        btnAfter.style.opacity = "1";
        btnAfter.style.color = "#152333";
        btnVs.style.opacity = "1";
        btnVs.style.color = "#94a3b8";
      }

      rafId = requestAnimationFrame(updateMotion);
    };

    // Initial calculation
    calculateTargetProgress();
    currentProgress = targetProgress;
    rafId = requestAnimationFrame(updateMotion);

    const onScroll = () => {
      calculateTargetProgress();
    };

    const onResize = () => {
      calculateTargetProgress();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // 4. Click, hover & touch events
  useEffect(() => {
    const wrapper = document.getElementById("before-vs-after-wrapper");
    if (!wrapper) return;

    const btnBefore = wrapper.querySelector<HTMLButtonElement>("[data-tab-before]");
    const btnVs = wrapper.querySelector<HTMLButtonElement>("[data-tab-vs]");
    const btnAfter = wrapper.querySelector<HTMLButtonElement>("[data-tab-after]");
    const beforeCard = wrapper.querySelector<HTMLElement>("[data-card-before]");
    const afterCard = wrapper.querySelector<HTMLElement>("[data-card-after]");

    const handleBefore = (e: Event) => {
      e.preventDefault();
      setActiveTab("before");
    };

    const handleAfter = (e: Event) => {
      e.preventDefault();
      setActiveTab("after");
    };

    const handleVs = (e: Event) => {
      e.preventDefault();
      setActiveTab("vs");
    };

    const onMouseEnter = () => setIsPaused(true);
    const onMouseLeave = () => setIsPaused(false);

    btnBefore?.addEventListener("click", handleBefore);
    btnAfter?.addEventListener("click", handleAfter);
    btnVs?.addEventListener("click", handleVs);
    beforeCard?.addEventListener("click", handleBefore);
    afterCard?.addEventListener("click", handleAfter);

    wrapper.addEventListener("mouseenter", onMouseEnter);
    wrapper.addEventListener("mouseleave", onMouseLeave);

    return () => {
      btnBefore?.removeEventListener("click", handleBefore);
      btnAfter?.removeEventListener("click", handleAfter);
      btnVs?.removeEventListener("click", handleVs);
      beforeCard?.removeEventListener("click", handleBefore);
      afterCard?.removeEventListener("click", handleAfter);

      wrapper.removeEventListener("mouseenter", onMouseEnter);
      wrapper.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return null;
}