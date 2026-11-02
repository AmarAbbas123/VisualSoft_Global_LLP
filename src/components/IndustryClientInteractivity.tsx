"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import hubDashboardsData from "@/content/hub-dashboards.json";

const hubDashboards: Record<string, string> = hubDashboardsData;

export default function IndustryClientInteractivity() {
  const pathname = usePathname();

  useEffect(() => {
    // ==========================================
    // 1. DASHBOARD CONTROLLER (.mtb-industry-dashboard)
    // ==========================================
    let dashboardObserver: IntersectionObserver | null = null;

    const animatePanel = (panel: HTMLElement) => {
      if (!panel || panel.hidden || typeof panel.animate !== "function") return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      // Copy fade/slide
      const copyEl = panel.querySelector<HTMLElement>(".mtb__copy, .mtb__panel-copy");
      if (copyEl) {
        copyEl.animate(
          [
            { opacity: 0.3, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 480, easing: "cubic-bezier(.16, 1, .3, 1)" }
        );
      }

      // Bar and indicator grow animations
      panel.querySelectorAll<HTMLElement>("[data-grow]").forEach((el) => {
        const dir = (el.dataset.grow || "y").toLowerCase();
        if (dir === "x") {
          el.animate(
            [
              { transform: "scaleX(0)" },
              { transform: "scaleX(1)" }
            ],
            { duration: 620, delay: 100, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" }
          );
        } else {
          el.animate(
            [
              { transform: "scaleY(0)" },
              { transform: "scaleY(1)" }
            ],
            { duration: 620, delay: 100, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" }
          );
        }
      });
    };

    const setupDashboard = (dashboardSection: HTMLElement) => {
      const mode = dashboardSection.dataset.mode || "hub";

      // A. Center active tabs on initial load
      const centerActiveElements = () => {
        const signalNav = dashboardSection.querySelector<HTMLElement>(".mtb__signal-nav");
        const activeSignalTab = signalNav?.querySelector<HTMLElement>('[aria-selected="true"]');
        if (signalNav && activeSignalTab) {
          signalNav.scrollLeft = Math.max(
            0,
            activeSignalTab.offsetLeft - signalNav.offsetLeft - (signalNav.clientWidth - activeSignalTab.offsetWidth) / 2
          );
        }

        const industryNav = dashboardSection.querySelector<HTMLElement>(".mtb__nav");
        const activeIndustryTab = industryNav?.querySelector<HTMLElement>('[aria-pressed="true"]');
        if (industryNav && activeIndustryTab) {
          industryNav.scrollLeft = Math.max(
            0,
            activeIndustryTab.offsetLeft - industryNav.offsetLeft - (industryNav.clientWidth - activeIndustryTab.offsetWidth) / 2
          );
        }
      };

      centerActiveElements();

      // B. Signal tabs click & keyboard
      const handleSignalTabClick = (tab: HTMLButtonElement, index: number) => {
        const signalTabs = dashboardSection.querySelectorAll<HTMLButtonElement>(".mtb__signal-tab");
        const signalPanels = dashboardSection.querySelectorAll<HTMLElement>(".mtb__signal-panel");

        signalTabs.forEach((t, i) => {
          const isSelected = i === index;
          t.setAttribute("aria-selected", isSelected ? "true" : "false");
          t.tabIndex = isSelected ? 0 : -1;
          if (isSelected) {
            const nav = t.parentElement;
            if (nav) {
              nav.scrollLeft = Math.max(
                0,
                t.offsetLeft - nav.offsetLeft - (nav.clientWidth - t.offsetWidth) / 2
              );
            }
          }
        });

        signalPanels.forEach((p, i) => {
          const isTarget = i === index;
          p.hidden = !isTarget;
          if (isTarget) {
            animatePanel(p);
          }
        });
      };

      const signalTabs = dashboardSection.querySelectorAll<HTMLButtonElement>(".mtb__signal-tab");
      signalTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const idx = Number(tab.dataset.signalIndex ?? Array.from(signalTabs).indexOf(tab));
          handleSignalTabClick(tab, idx);
        });
      });

      const signalNav = dashboardSection.querySelector<HTMLElement>(".mtb__signal-nav");
      if (signalNav) {
        signalNav.addEventListener("keydown", (e: KeyboardEvent) => {
          if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
          e.preventDefault();
          const tabs = Array.from(dashboardSection.querySelectorAll<HTMLButtonElement>(".mtb__signal-tab"));
          const currentIdx = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
          const total = tabs.length;
          let nextIdx = currentIdx;

          if (e.key === "Home") nextIdx = 0;
          else if (e.key === "End") nextIdx = total - 1;
          else if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (currentIdx + 1) % total;
          else if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (currentIdx - 1 + total) % total;

          if (tabs[nextIdx]) {
            tabs[nextIdx].focus();
            handleSignalTabClick(tabs[nextIdx], nextIdx);
          }
        });
      }

      // C. Industry tabs switching (on Hub page)
      if (mode === "hub") {
        const industryTabs = dashboardSection.querySelectorAll<HTMLButtonElement>(".mtb__tab");
        industryTabs.forEach((indTab) => {
          indTab.addEventListener("click", () => {
            const selectedIndustry = indTab.dataset.industry;
            if (!selectedIndustry || !hubDashboards[selectedIndustry]) return;

            // Replace dashboard with the authentic rendered markup for this industry
            const parent = dashboardSection.parentElement;
            if (!parent) return;

            const temp = document.createElement("div");
            temp.innerHTML = hubDashboards[selectedIndustry];
            const newDashboard = temp.firstElementChild as HTMLElement;

            if (newDashboard) {
              parent.replaceChild(newDashboard, dashboardSection);
              setupDashboard(newDashboard);

              // Focus the selected tab
              const activeBtn = newDashboard.querySelector<HTMLButtonElement>(
                `.mtb__tab[data-industry="${selectedIndustry}"]`
              );
              activeBtn?.focus({ preventScroll: true });

              // Animate active panel
              const activePanel = newDashboard.querySelector<HTMLElement>(".mtb__signal-panel:not([hidden])");
              if (activePanel) {
                animatePanel(activePanel);
              }
            }
          });
        });
      }
    };

    const dashboards = document.querySelectorAll<HTMLElement>(".mtb-industry-dashboard, #industry-priorities");
    dashboards.forEach((d) => setupDashboard(d));

    // ==========================================
    // 2. INDUSTRY EXPLORER CONTROLLER (#industries-serve-5)
    // ==========================================
    const explorerSection = document.getElementById("industries-serve-5");
    let explorerObserver: IntersectionObserver | null = null;

    if (explorerSection) {
      const chapters = Array.from(
        explorerSection.querySelectorAll<HTMLElement>("article.IndustryExplorer_chapter__9omeE, [data-chapter-index]")
      );
      const navLinks = Array.from(
        explorerSection.querySelectorAll<HTMLAnchorElement>(".IndustryExplorer_chapterNav__MpIQ1 a")
      );
      const selectPicker = explorerSection.querySelector<HTMLSelectElement>("#mobile-industry-picker");
      const countEl = explorerSection.querySelector<HTMLElement>(
        ".IndustryExplorer_mobileControls__kMD09 span, [aria-live='polite']"
      );
      const prevBtn = explorerSection.querySelector<HTMLButtonElement>(
        "button[aria-label^='Previous'], .IndustryExplorer_mobileControls__kMD09 button:first-child"
      );
      const nextBtn = explorerSection.querySelector<HTMLButtonElement>(
        "button[aria-label^='Next'], .IndustryExplorer_mobileControls__kMD09 button:last-child"
      );

      let currentChapterIdx = 0;

      const setActiveChapter = (idx: number, scrollIntoView = false) => {
        if (idx < 0 || idx >= chapters.length) return;
        currentChapterIdx = idx;

        // Update nav links
        navLinks.forEach((link, i) => {
          link.setAttribute("data-active", i === idx ? "true" : "false");
        });

        // Update mobile select
        if (selectPicker && selectPicker.value !== String(idx)) {
          selectPicker.value = String(idx);
        }

        // Update mobile counter
        if (countEl) {
          countEl.textContent = `${idx + 1} / ${chapters.length}`;
        }

        // Update prev/next button states
        if (prevBtn) {
          prevBtn.disabled = idx === 0;
        }
        if (nextBtn) {
          nextBtn.disabled = idx === chapters.length - 1;
        }

        // Scroll into view if requested
        if (scrollIntoView && chapters[idx]) {
          chapters[idx].scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };

      // IntersectionObserver for scroll spy
      explorerObserver = new IntersectionObserver(
        (entries) => {
          const intersecting = entries.find((e) => e.isIntersecting);
          if (intersecting) {
            const idx = Number(
              (intersecting.target as HTMLElement).dataset.chapterIndex ??
                chapters.indexOf(intersecting.target as HTMLElement)
            );
            if (!isNaN(idx)) {
              setActiveChapter(idx, false);
            }
          }
        },
        {
          rootMargin: "-20% 0px -45% 0px",
          threshold: 0
        }
      );

      chapters.forEach((ch) => explorerObserver?.observe(ch));

      // Nav links click
      navLinks.forEach((link, i) => {
        link.addEventListener("click", (e) => {
          // If on the hub page, smooth scroll to the chapter
          if (chapters[i]) {
            e.preventDefault();
            setActiveChapter(i, true);
          }
        });
      });

      // Mobile picker change
      if (selectPicker) {
        selectPicker.addEventListener("change", (e) => {
          const val = Number((e.target as HTMLSelectElement).value);
          setActiveChapter(val, true);
        });
      }

      // Mobile Prev/Next buttons
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (currentChapterIdx > 0) {
            setActiveChapter(currentChapterIdx - 1, true);
          }
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (currentChapterIdx < chapters.length - 1) {
            setActiveChapter(currentChapterIdx + 1, true);
          }
        });
      }
    }

    // ==========================================
    // 3. SERVICE SPOTLIGHT CONTROLLER (#how-we-help / .IndustryServiceSpotlight_root__ZrLLo)
    // ==========================================
    const spotlightSection =
      document.getElementById("how-we-help") ||
      document.querySelector<HTMLElement>(".IndustryServiceSpotlight_root__ZrLLo");
    let spotlightTimer: any = null;
    let spotlightObserver: IntersectionObserver | null = null;

    if (spotlightSection) {
      const tabs = Array.from(
        spotlightSection.querySelectorAll<HTMLButtonElement>(
          ".IndustryServiceSpotlight_tabs__IaVvh button[role='tab']"
        )
      );
      const artSlides = Array.from(
        spotlightSection.querySelectorAll<HTMLElement>(".IndustryServiceSpotlight_artSlide__2fLjH")
      );
      const copyCards = Array.from(
        spotlightSection.querySelectorAll<HTMLElement>(".IndustryServiceSpotlight_copy__9QKbb")
      );
      const spotlightContainer = spotlightSection.querySelector<HTMLElement>(
        ".IndustryServiceSpotlight_spotlight__daHFE"
      );
      const panel = spotlightSection.querySelector<HTMLElement>("[role='tabpanel']");

      if (tabs.length > 0) {
        let activeIndex = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
        if (activeIndex === -1) activeIndex = 0;
        let previousIndex: number | null = null;
        let isInteracted = false;
        let isIntersecting = false;

        const setTab = (targetIndex: number, direction?: number) => {
          if (targetIndex === activeIndex || targetIndex < 0 || targetIndex >= tabs.length) return;

          const effectiveDirection = direction ?? (targetIndex > activeIndex ? 1 : -1);
          previousIndex = activeIndex;
          activeIndex = targetIndex;

          if (spotlightContainer) {
            spotlightContainer.style.setProperty("--slide-direction", String(effectiveDirection));
            spotlightContainer.setAttribute("data-rotating", isInteracted ? "false" : "true");
          }

          // 1. Update tab buttons
          tabs.forEach((tab, i) => {
            const isActive = i === activeIndex;
            tab.setAttribute("aria-selected", isActive ? "true" : "false");
            tab.tabIndex = isActive ? 0 : -1;
            const prog = tab.querySelector(".IndustryServiceSpotlight_progress__Y4ZFx");
            if (isActive && !isInteracted) {
              if (!prog) {
                const p = document.createElement("i");
                p.className = "IndustryServiceSpotlight_progress__Y4ZFx";
                p.setAttribute("aria-hidden", "true");
                tab.appendChild(p);
              }
            } else if (prog) {
              prog.remove();
            }
          });

          // 2. Update art slides (images)
          artSlides.forEach((slide, i) => {
            if (i === activeIndex) {
              slide.setAttribute("data-state", "active");
              slide.setAttribute("aria-hidden", "false");
            } else if (i === previousIndex) {
              slide.setAttribute("data-state", "outgoing");
              slide.setAttribute("aria-hidden", "true");
            } else {
              slide.setAttribute("data-state", "standby");
              slide.setAttribute("aria-hidden", "true");
            }
          });

          // 3. Update copy cards (content text & links)
          copyCards.forEach((card, i) => {
            if (i === activeIndex) {
              card.setAttribute("data-state", "active");
              card.setAttribute("aria-hidden", "false");
              card.removeAttribute("inert");
            } else if (i === previousIndex) {
              card.setAttribute("data-state", "outgoing");
              card.setAttribute("aria-hidden", "true");
              card.setAttribute("inert", "");
            } else {
              card.setAttribute("data-state", "standby");
              card.setAttribute("aria-hidden", "true");
              card.setAttribute("inert", "");
            }
          });

          // 4. Update tabpanel
          if (panel && tabs[activeIndex]) {
            panel.setAttribute("aria-labelledby", tabs[activeIndex].id);
          }
        };

        // Click handling
        tabs.forEach((tab, i) => {
          tab.onclick = (e) => {
            e.preventDefault();
            isInteracted = true;
            if (spotlightTimer) clearInterval(spotlightTimer);
            setTab(i);
            tab.focus();
          };

          tab.onkeydown = (e: KeyboardEvent) => {
            let next = i;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              next = (i + 1) % tabs.length;
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              next = (i + tabs.length - 1) % tabs.length;
            } else if (e.key === "Home") {
              next = 0;
            } else if (e.key === "End") {
              next = tabs.length - 1;
            } else {
              return;
            }
            e.preventDefault();
            isInteracted = true;
            if (spotlightTimer) clearInterval(spotlightTimer);
            setTab(next, next > i ? 1 : -1);
            tabs[next]?.focus();
          };
        });

        // Pointer interactions pause auto-rotation
        spotlightSection.onpointerenter = () => {
          isInteracted = true;
          if (spotlightTimer) clearInterval(spotlightTimer);
        };

        // Auto-rotation (6 seconds) if in viewport and user hasn't explicitly interacted
        spotlightObserver = new IntersectionObserver(
          (entries) => {
            isIntersecting = entries[0]?.isIntersecting ?? false;
            if (isIntersecting && !isInteracted && !spotlightTimer) {
              spotlightTimer = setInterval(() => {
                const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                if (!isIntersecting || isInteracted || prefersReducedMotion || document.hidden) return;
                const next = (activeIndex + 1) % tabs.length;
                setTab(next, 1);
              }, 6000);
            }
          },
          { threshold: 0.2 }
        );
        spotlightObserver.observe(spotlightSection);
      }
    }

    // Cleanup
    return () => {
      if (spotlightTimer) {
        clearInterval(spotlightTimer);
      }
      if (spotlightObserver) {
        spotlightObserver.disconnect();
      }
      if (explorerObserver) {
        explorerObserver.disconnect();
      }
      if (dashboardObserver) {
        dashboardObserver.disconnect();
      }
    };
  }, [pathname]);

  return null;
}

