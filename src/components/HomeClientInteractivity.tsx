"use client";

import { useEffect } from "react";

export default function HomeClientInteractivity() {
  useEffect(() => {
    // 0. Prevent auto-scroll on refresh: Guarantee page always opens at top (Hero)
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (window.location.hash.includes("capabilit")) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    // 1. Hero Animated Rotator - High Performance Typewriter (Zero Layout Shift & Smooth Video Playback)
    const phrases = [
      "Intelligent Systems",
      "Enterprise Software",
      "Cloud Infrastructure",
      "AI & Edge Platforms",
      "Digital Excellence"
    ];

    const phraseLives = document.querySelectorAll<HTMLElement>(".HeroSection_phrase__jA2sT");
    const phraseSizers = document.querySelectorAll<HTMLElement>(".HeroSection_phraseSizer__0nV5w");
    const heroTitles = document.querySelectorAll<HTMLElement>(".HeroSection_title__La_gG");

    let typewriterTimeout: ReturnType<typeof setTimeout> | null = null;

    if (phraseLives.length > 0) {
      // Lock sizer text to the longest phrase once to fix container width permanently (prevents layout reflow on every letter)
      const longestPhrase = phrases.reduce((a, b) => (a.length > b.length ? a : b), phrases[0]);
      phraseSizers.forEach((sizer) => {
        sizer.textContent = longestPhrase;
        sizer.style.visibility = "hidden";
        sizer.style.whiteSpace = "nowrap";
      });

      // Build stable DOM structure once per phrase element (text span + cursor span)
      // Never use innerHTML in loops to avoid destroying and recreating elements on every frame!
      const textSpans: HTMLElement[] = [];
      const cursorSpans: HTMLElement[] = [];

      phraseLives.forEach((phraseEl) => {
        phraseEl.innerHTML = "";
        phraseEl.style.whiteSpace = "nowrap";
        phraseEl.style.opacity = "1";
        phraseEl.style.transform = "none";

        const textSpan = document.createElement("span");
        textSpan.className = "HeroSection_textLive";
        textSpan.textContent = phrases[0];

        const cursorSpan = document.createElement("span");
        cursorSpan.className = "HeroSection_typingCursor";

        phraseEl.appendChild(textSpan);
        phraseEl.appendChild(cursorSpan);

        textSpans.push(textSpan);
        cursorSpans.push(cursorSpan);
      });

      let phraseIdx = 0;
      let charIdx = phrases[0].length;
      let isDeleting = true;

      const updateText = (text: string, isTyping: boolean) => {
        textSpans.forEach((ts) => {
          ts.textContent = text;
        });
        cursorSpans.forEach((cs) => {
          if (isTyping) {
            cs.classList.add("typing");
          } else {
            cs.classList.remove("typing");
          }
        });
        heroTitles.forEach((t) => {
          t.setAttribute("aria-label", `Turning vision into ${text || phrases[phraseIdx]}`);
        });
      };

      const typeStep = () => {
        const currentPhrase = phrases[phraseIdx];

        if (isDeleting) {
          if (charIdx > 0) {
            charIdx--;
            updateText(currentPhrase.substring(0, charIdx), true);
            typewriterTimeout = setTimeout(typeStep, 35);
          } else {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            updateText("", false);
            typewriterTimeout = setTimeout(typeStep, 350); // Short pause before typing next
          }
        } else {
          if (charIdx < currentPhrase.length) {
            charIdx++;
            updateText(currentPhrase.substring(0, charIdx), true);
            const speed = 65 + Math.floor(Math.random() * 20); // Natural keystroke cadence
            typewriterTimeout = setTimeout(typeStep, speed);
          } else {
            // Finished typing! Hold for reading
            isDeleting = true;
            updateText(currentPhrase, false);
            typewriterTimeout = setTimeout(typeStep, 2400); // 2.4s reading pause
          }
        }
      };

      // Hold on the initial phrase for 2.2s before first deletion
      typewriterTimeout = setTimeout(typeStep, 2200);
    }

    // 2. Why Top Companies Trust Us / Partnerships: Counter Animation & Vendor Marquee Controls
    const counterElements = document.querySelectorAll<HTMLElement>("[data-counter-target]");
    if (counterElements.length > 0) {
      let hasAnimated = false;
      const animateCounters = () => {
        if (hasAnimated) return;
        hasAnimated = true;

        counterElements.forEach((el) => {
          const target = parseInt(el.getAttribute("data-counter-target") || "0", 10);
          if (isNaN(target)) return;

          const duration = 1500;
          const startTime = performance.now();

          const updateCount = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.round(target * easeOut);

            el.textContent = currentVal.toString();

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              el.textContent = target.toString();
            }
          };

          requestAnimationFrame(updateCount);
        });
      };

      const targetSection =
        document.getElementById("technology-partners") ||
        document.querySelector(".WhyTrustUs_section");

      if (targetSection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                animateCounters();
                observer.disconnect();
              }
            });
          },
          { threshold: 0.2 }
        );
        observer.observe(targetSection);
      } else {
        animateCounters();
      }
    }
    const partnersSection =
      document.getElementById("technology-partners") ||
      document.querySelector<HTMLElement>(".TechnologyEcosystem_root__thN1L");
    const pauseBtn =
      document.querySelector<HTMLElement>(".TechnologyEcosystem_motionControl__aUYBz") ||
      document.getElementById("partner-pause-btn") ||
      document.querySelector<HTMLElement>("[data-partner-pause]");

    // Ensure initial unpaused state
    if (partnersSection) {
      partnersSection.setAttribute("data-paused", "false");
    }
    let isPartnersPaused = false;

    const handleMarqueeToggle = () => {
      if (!partnersSection || !pauseBtn) return;
      isPartnersPaused = !isPartnersPaused;
      partnersSection.setAttribute("data-paused", isPartnersPaused ? "true" : "false");
      pauseBtn.setAttribute("aria-pressed", isPartnersPaused ? "true" : "false");
      pauseBtn.title = isPartnersPaused ? "Resume animation" : "Pause animation";
      pauseBtn.setAttribute(
        "aria-label",
        isPartnersPaused ? "Resume partner logo animation" : "Pause partner logo animation"
      );

      if (isPartnersPaused) {
        pauseBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>`;
      } else {
        pauseBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pause" aria-hidden="true"><rect width="4" height="16" x="6" y="4"></rect><rect width="4" height="16" x="14" y="4"></rect></svg>`;
      }
    };

    if (pauseBtn) {
      pauseBtn.addEventListener("click", handleMarqueeToggle);
    }

    // 3. About VisualSoft Global: Framer-Style Pinned Shutter Curtain (Open/Close from Top & Bottom)
    const whoTrack =
      document.getElementById("who-we-are-track") ||
      document.querySelector<HTMLElement>(".WhoWeAre_pinTrack");
    const whoSection =
      document.getElementById("who-we-are") ||
      document.querySelector<HTMLElement>(".WhoWeAreSection_section__F24zt");
    const whoArtwork = document.querySelector<HTMLElement>(".WhoWeAreSection_artwork__i_DDL");
    const curtainTop = document.querySelector<HTMLElement>(".WhoWeAre_curtainTop");
    const curtainBottom = document.querySelector<HTMLElement>(".WhoWeAre_curtainBottom");
    const whoContainer = document.querySelector<HTMLElement>(".WhoWeAreSection_container__8quBt");

    let whoTicking = false;
    const updateWhoAnimation = () => {
      const anchor = whoTrack || whoSection;
      if (!anchor) return;

      const vh = window.innerHeight;
      let progress = 0;

      if (whoTrack) {
        const trackRect = whoTrack.getBoundingClientRect();
        const scrollDistance = whoTrack.offsetHeight - vh;
        if (scrollDistance > 0) {
          const rawProgress = -trackRect.top / scrollDistance;
          progress = Math.min(1, Math.max(0, rawProgress));
        }
      } else {
        const rect = anchor.getBoundingClientRect();
        const startY = vh * 0.85;
        const endY = vh * 0.15;
        progress = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));
      }

      // Linear percentage offset for top and bottom shutter curtains:
      // progress = 0.0 -> curtains meet in center (0% translated, covering dark section)
      // progress = 0.5 -> letterbox slit opens halfway from center (visible top & bottom, matching nestive-studio)
      // progress = 1.0 -> curtains fully translated off screen (102%)
      const curtainOffset = (progress * 102).toFixed(2);

      if (curtainTop) {
        curtainTop.style.transform = `translate3d(0, -${curtainOffset}%, 0)`;
      }
      if (curtainBottom) {
        curtainBottom.style.transform = `translate3d(0, ${curtainOffset}%, 0)`;
      }
      if (whoContainer) {
        const contentScale = 0.94 + progress * 0.06;
        const contentOpacity = 0.15 + progress * 0.85;
        whoContainer.style.transform = `scale(${contentScale.toFixed(3)}) translate3d(0, 0, 0)`;
        whoContainer.style.opacity = contentOpacity.toFixed(3);
      }
      if (whoArtwork) {
        const rotation = -30 + progress * 50;
        whoArtwork.style.transform = `rotate(${rotation.toFixed(1)}deg) translate3d(0, 0, 0)`;
      }
    };

    const handleWhoScroll = () => {
      if (!whoTicking) {

        requestAnimationFrame(() => {
          updateWhoAnimation();
          whoTicking = false;
        });
        whoTicking = true;
      }
    };

    window.addEventListener("scroll", handleWhoScroll, { passive: true });
    updateWhoAnimation();

    // 4. Our Digital Capabilities: Pinned Scroll Lateral Gallery
    const galleryRoot =
      document.getElementById("capabilities-overview") ||
      document.querySelector<HTMLElement>(".LateralGallery_root__C_KW8");
    const galleryButtons = document.querySelectorAll<HTMLButtonElement>(
      ".LateralGallery_index__1MUgl button"
    );
    const galleryCards = document.querySelectorAll<HTMLElement>(".LateralGallery_card__G7OWo");

    let galleryTicking = false;
    const updateGallery = () => {
      if (!galleryRoot || galleryCards.length === 0) return;
      const rootRect = galleryRoot.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollDistance = galleryRoot.offsetHeight - vh;
      if (scrollDistance <= 0) return;

      // Pinned scroll progress from 0.0000 to 1.0000
      const progress = Math.min(1, Math.max(0, -rootRect.top / scrollDistance));
      galleryRoot.setAttribute("data-progress", progress.toFixed(4));

      const maxIdx = galleryCards.length - 1;
      const currentVirtual = progress * maxIdx;
      const activeIdx = Math.min(maxIdx, Math.max(0, Math.round(currentVirtual)));

      // Manage active card visibility so only ONE full slide is visible at a time
      galleryCards.forEach((card, i) => {
        const isActive = i === activeIdx;
        card.setAttribute("data-active", isActive ? "true" : "false");
        card.setAttribute("aria-hidden", isActive ? "false" : "true");
        card.style.pointerEvents = isActive ? "auto" : "none";

        if (isActive) {
          card.removeAttribute("inert");
          card.style.opacity = "1";
          card.style.visibility = "visible";
          card.style.transform = "translate3d(0px, 0px, 0px)";
          card.style.zIndex = "5";
        } else {
          card.setAttribute("inert", "");
          card.style.opacity = "0";
          card.style.visibility = "hidden";
          card.style.transform = i < activeIdx ? "translate3d(-24px, 0px, 0px)" : "translate3d(24px, 0px, 0px)";
          card.style.zIndex = "1";
        }
      });

      // Update button aria-pressed state
      galleryButtons.forEach((btn, i) => {
        btn.setAttribute("aria-pressed", (i === activeIdx).toString());
      });
    };

    const handleGalleryScroll = () => {
      if (!galleryTicking) {
        requestAnimationFrame(() => {
          updateGallery();
          galleryTicking = false;
        });
        galleryTicking = true;
      }
    };

    window.addEventListener("scroll", handleGalleryScroll, { passive: true });
    window.addEventListener("resize", handleGalleryScroll, { passive: true });
    updateGallery();

    // Click handling for the 6 index buttons
    const handleGalleryTabClick = (targetIndex: number) => {
      if (!galleryRoot) return;

      // Immediately activate clicked tab and card for instant response
      galleryButtons.forEach((btn, i) => {
        btn.setAttribute("aria-pressed", (i === targetIndex).toString());
      });
      galleryCards.forEach((card, i) => {
        const isActive = i === targetIndex;
        card.setAttribute("data-active", isActive ? "true" : "false");
        card.setAttribute("aria-hidden", isActive ? "false" : "true");
        card.style.pointerEvents = isActive ? "auto" : "none";
        if (isActive) {
          card.removeAttribute("inert");
          card.style.opacity = "1";
          card.style.visibility = "visible";
          card.style.transform = "translate3d(0px, 0px, 0px)";
          card.style.zIndex = "5";
        } else {
          card.setAttribute("inert", "");
          card.style.opacity = "0";
          card.style.visibility = "hidden";
          card.style.transform = i < targetIndex ? "translate3d(-24px, 0px, 0px)" : "translate3d(24px, 0px, 0px)";
          card.style.zIndex = "1";
        }
      });

      const vh = window.innerHeight;
      const scrollDistance = galleryRoot.offsetHeight - vh;
      const maxIdx = galleryCards.length - 1;
      const targetProgress = targetIndex / maxIdx;
      const rootTop = galleryRoot.getBoundingClientRect().top + window.scrollY;
      const targetY = rootTop + targetProgress * scrollDistance;

      window.scrollTo({
        top: targetY,
        behavior: "smooth"
      });
    };

    const buttonHandlers: Array<() => void> = [];
    galleryButtons.forEach((btn, index) => {
      const handler = () => handleGalleryTabClick(index);
      buttonHandlers.push(handler);
      btn.addEventListener("click", handler);
    });

    // 5. Industry Dashboard: Pinned Scroll & Tab Transitions (matches Digital Capabilities)
    const industryKeys = [
      "technology",
      "retail",
      "fintech",
      "transportation",
      "surveillance",
      "education",
      "manufacturing",
      "supply-chain"
    ];

    const industryData: Record<
      string,
      {
        name: string;
        sourceName: string;
        sourceUrl: string;
        eyebrow: string;
        headline: string;
        summary: string;
        val1: string;
        label1: string;
        context1: string;
        val2: string;
        label2: string;
        context2: string;
        share1: number;
        share2: number;
        ctaText: string;
        ctaUrl: string;
      }
    > = {
      technology: {
        name: "Technology & SaaS",
        sourceName: "Gartner & McKinsey Cloud Infrastructure Benchmark",
        sourceUrl: "/industries/technology",
        eyebrow: "Cloud & Infrastructure",
        headline: "Unplanned outages erode enterprise customer trust",
        summary:
          "42% reduction in downtime through automated container orchestration and self-healing clusters.",
        val1: "42%",
        label1: "Outage Reduction",
        context1: "automated failover",
        val2: "99.99%",
        label2: "SLA Reliability",
        context2: "high availability",
        share1: 42,
        share2: 58,
        ctaText: "Explore Tech Solutions",
        ctaUrl: "/industries/technology"
      },
      retail: {
        name: "Retail & E-commerce",
        sourceName: "Baymard Institute · Cart Abandonment Research",
        sourceUrl: "https://baymard.com/lists/cart-abandonment-rate",
        eyebrow: "Cart abandonment",
        headline: "Checkout friction costs completed orders",
        summary: "70% of online shopping carts are abandoned before purchase.",
        val1: "17%",
        label1: "Checkout too long or complex",
        context1: "of US shoppers abandoned an order for this reason",
        val2: "17%",
        label2: "Website errors or crashes",
        context2: "of US shoppers abandoned an order for this reason",
        share1: 70,
        share2: 30,
        ctaText: "Improve Your Checkout",
        ctaUrl: "/industries/retail-e-commerce"
      },
      fintech: {
        name: "FinTech & Financial Services",
        sourceName: "VisualSoft FinTech Architecture Benchmark",
        sourceUrl: "/industries/fintech",
        eyebrow: "Transaction Ledgers",
        headline: "High-performance processing engines and secure digital transaction ledgers",
        summary:
          "Fault-tolerant transaction architectures, automated risk controls, and sub-millisecond payment settlement ledgers.",
        val1: "99.999%",
        label1: "Ledger Accuracy",
        context1: "fault-tolerant transaction ledgers",
        val2: "4.8x",
        label2: "Throughput Capacity",
        context2: "high-performance processing engines",
        share1: 78,
        share2: 22,
        ctaText: "Explore FinTech Solutions",
        ctaUrl: "/industries/fintech"
      },
      transportation: {
        name: "Transportation & Transit",
        sourceName: "Intelligent Transportation Systems Benchmark",
        sourceUrl: "/industries/transportation",
        eyebrow: "Highway Toll Systems",
        headline: "Intelligent Highway Toll Systems and modern municipal transport utilities",
        summary:
          "High-speed ANPR camera tolling, multimodal dispatch coordination, and real-time municipal transit telemetry.",
        val1: "<300ms",
        label1: "Free-Flow Tolling",
        context1: "high-speed ANPR camera recognition",
        val2: "62%",
        label2: "Congestion Reduction",
        context2: "intelligent municipal transit utilities",
        share1: 62,
        share2: 38,
        ctaText: "Explore Transport Systems",
        ctaUrl: "/industries/transportation"
      },
      surveillance: {
        name: "Surveillance & Security",
        sourceName: "Smart City Infrastructure & Biometrics Index",
        sourceUrl: "/industries/surveillance",
        eyebrow: "Smart City Monitoring",
        headline: "Smart City monitoring frameworks and biometrics security networks",
        summary:
          "City-wide telemetry sensor grids, biometric identity verification networks, and automated perimeter anomaly detection.",
        val1: "99.4%",
        label1: "Biometric Accuracy",
        context1: "biometrics security networks",
        val2: "10x",
        label2: "Faster Incident Triage",
        context2: "smart city monitoring frameworks",
        share1: 84,
        share2: 16,
        ctaText: "Explore Surveillance Tech",
        ctaUrl: "/industries/surveillance"
      },
      education: {
        name: "Education & EdTech",
        sourceName: "EdTech Review · Higher Ed Engagement Report",
        sourceUrl: "/industries/education",
        eyebrow: "Student Retention",
        headline: "Fragmented learning portals cause high student churn",
        summary: "65% increase in course completion rates on platforms with unified learning workflows.",
        val1: "65%",
        label1: "Completion Rate Lift",
        context1: "interactive micro-learning",
        val2: "76%",
        label2: "Cohort Retention",
        context2: "integrated gradebook sync",
        share1: 65,
        share2: 35,
        ctaText: "Enhance Learning Platforms",
        ctaUrl: "/industries/education"
      },
      manufacturing: {
        name: "Manufacturing & Industrial",
        sourceName: "Industrial Automation & MES Performance Review",
        sourceUrl: "/industries/manufacturing",
        eyebrow: "Industrial Automation",
        headline: "Automation and resource management tools for modern industrial plants",
        summary:
          "Real-time SCADA telemetry, predictive machinery maintenance, and integrated MES platforms optimizing plant capacity.",
        val1: "38%",
        label1: "Downtime Prevention",
        context1: "automation and predictive maintenance",
        val2: "2.4x",
        label2: "Plant Yield Acceleration",
        context2: "modern resource management tools",
        share1: 74,
        share2: 26,
        ctaText: "Explore Manufacturing Ops",
        ctaUrl: "/industries/manufacturing"
      },
      "supply-chain": {
        name: "Supply Chain & Logistics",
        sourceName: "Global Freight & Supply Chain Telemetry Index",
        sourceUrl: "/industries/supply-chain",
        eyebrow: "Goods Movement",
        headline: "Integrated workflow pipelines tracking global goods movement",
        summary:
          "End-to-end container tracking, automated customs manifest processing, and multi-modal freight logistics pipelines.",
        val1: "85%",
        label1: "Milestone Visibility",
        context1: "integrated workflow pipelines",
        val2: "52%",
        label2: "Cycle Speed Lift",
        context2: "global goods movement tracking",
        share1: 85,
        share2: 15,
        ctaText: "Optimize Supply Chain",
        ctaUrl: "/industries/supply-chain"
      }
    };

    const industryTabCleanups: Array<() => void> = [];

    const initIndustryDashboard = (rootElement: HTMLElement, tabSelector: string) => {
      const tabs = rootElement.querySelectorAll<HTMLElement>(tabSelector);
      const dashboard = rootElement.querySelector<HTMLElement>(".mtb, .mtb-v2");
      if (tabs.length === 0) return;

      let currentIndustryIdx = -1;

      const selectTab = (index: number, animate = true) => {
        if (index === currentIndustryIdx || index < 0 || index >= tabs.length) return;
        currentIndustryIdx = index;

        const tab = tabs[index];
        const key = tab.getAttribute("data-industry") || industryKeys[index];
        if (!key || !industryData[key]) return;

        tabs.forEach((t, i) => {
          const isCurrent = i === index;
          t.setAttribute("aria-pressed", isCurrent ? "true" : "false");
          if (isCurrent) {
            t.classList.add("active");
          } else {
            t.classList.remove("active", "border-brand-blue", "text-brand-blue");
          }
        });

        // Only scroll the horizontal tab row inside its own container on user click; NEVER scroll the window on load!
        if (animate && tab.parentElement) {
          try {
            const container = tab.parentElement;
            const targetLeft = tab.offsetLeft - (container.clientWidth - tab.clientWidth) / 2;
            container.scrollTo({ left: targetLeft, behavior: "smooth" });
          } catch (_) { }
        }

        if (dashboard) {
          dashboard.setAttribute("data-industry", key);
        }

        const data = industryData[key];
        const indTitle = rootElement.querySelector<HTMLElement>(".mtb__industry");
        const indSource = rootElement.querySelector<HTMLAnchorElement>(".mtb__source");
        const eyebrow = rootElement.querySelector<HTMLElement>(".mtb__eyebrow");
        const headline = rootElement.querySelector<HTMLElement>(".mtb__headline");
        const summary = rootElement.querySelector<HTMLElement>(".mtb__summary");
        const metrics = rootElement.querySelectorAll<HTMLElement>(".mtb__supporting-metric");
        const cta = rootElement.querySelector<HTMLAnchorElement>(".mtb__cta");
        const ctaLabel = rootElement.querySelector<HTMLElement>(".mtb__cta-label");
        const share1 = rootElement.querySelector<HTMLElement>(".ed-chart__share-band span:nth-child(1)");
        const share2 = rootElement.querySelector<HTMLElement>(".ed-chart__share-band span:nth-child(2)");
        const valOverview1 = rootElement.querySelector<HTMLElement>(
          ".ed-chart__checkout-overview > div:nth-child(1) .ed-chart__value"
        );
        const valOverview2 = rootElement.querySelector<HTMLElement>(
          ".ed-chart__checkout-overview > div:nth-child(2) .ed-chart__value"
        );

        // Smooth content transition
        if (animate) {
          const cardBody = rootElement.querySelector<HTMLElement>(".mtb__board-top, .mtb__body, .ed-chart");
          if (cardBody && typeof cardBody.animate === "function") {
            cardBody.animate(
              [
                { opacity: 0.45, transform: "translateY(6px)" },
                { opacity: 1, transform: "translateY(0)" }
              ],
              { duration: 250, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
            );
          }
        }

        const tabSvg = tab.querySelector("svg");
        const symbol = rootElement.querySelector<HTMLElement>(".mtb__industry-symbol");
        const ctaIcon = rootElement.querySelector<HTMLElement>(".mtb__cta-icon");
        if (tabSvg) {
          if (symbol) symbol.innerHTML = tabSvg.outerHTML;
          if (ctaIcon) ctaIcon.innerHTML = tabSvg.outerHTML;
        }
        if (indTitle) indTitle.textContent = data.name;
        if (indSource) {
          indSource.href = data.sourceUrl;
          const span = indSource.querySelector("span");
          if (span) span.textContent = data.sourceName;
        }
        if (eyebrow) eyebrow.textContent = data.eyebrow;
        if (headline) headline.textContent = data.headline;
        if (summary) summary.textContent = data.summary;
        if (cta && data.ctaUrl) cta.href = data.ctaUrl;
        if (ctaLabel) ctaLabel.textContent = data.ctaText;

        if (metrics.length >= 2) {
          const strong1 = metrics[0].querySelector("strong");
          const span1 = metrics[0].querySelector("span");
          const small1 = metrics[0].querySelector("small");
          if (strong1) strong1.textContent = data.val1;
          if (span1) span1.textContent = data.label1;
          if (small1) small1.textContent = data.context1;

          const strong2 = metrics[1].querySelector("strong");
          const span2 = metrics[1].querySelector("span");
          const small2 = metrics[1].querySelector("small");
          if (strong2) strong2.textContent = data.val2;
          if (span2) span2.textContent = data.label2;
          if (small2) small2.textContent = data.context2;
        }

        if (share1) {
          share1.style.width = `${data.share1}%`;
          share1.setAttribute("data-share", data.share1.toString());
        }
        if (share2) {
          share2.style.width = `${data.share2}%`;
          share2.setAttribute("data-share", data.share2.toString());
        }
        if (valOverview1) valOverview1.textContent = `${data.share1}%`;
        if (valOverview2) valOverview2.textContent = `${data.share2}%`;
      };

      tabs.forEach((tab, index) => {
        const onClick = () => selectTab(index, true);
        tab.addEventListener("click", onClick);
        industryTabCleanups.push(() => tab.removeEventListener("click", onClick));
      });

      const initialIndex = Array.from(tabs).findIndex(
        (t) => t.getAttribute("aria-pressed") === "true"
      );
      selectTab(initialIndex >= 0 ? initialIndex : 1, false);
    };

    const originalDashboard = document.getElementById("industry-intelligence");
    if (originalDashboard) {
      initIndustryDashboard(originalDashboard, ".mtb__tab");
    }

    // 6. Consultation CTA Triggers
    const triggerConsultation = (e: Event) => {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("open-consultation-modal"));
    };

    const ctaTriggers = document.querySelectorAll<HTMLElement>(
      "button.HeroSection_actions__nhuP2 button, .FinalCTASection_content__c_Zzh a[href*='contact'], button.FinalCTASection_button__wVYE9, [data-open-consultation]"
    );
    ctaTriggers.forEach((btn) => {
      btn.addEventListener("click", triggerConsultation);
    });

    // 6b. Smooth scroll for "Explore Our Capabilities" without permanently locking URL hash on refresh
    const capButtons = document.querySelectorAll<HTMLAnchorElement>(
      "a.HeroSection_secondary__cfZuY, a[href*='capabilities-overview'], a[href*='capability-overview']"
    );
    const handleCapClick = (e: MouseEvent) => {
      e.preventDefault();
      const target =
        document.getElementById("capabilities-overview") ||
        document.querySelector<HTMLElement>(".LateralGallery_root__C_KW8");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };
    capButtons.forEach((btn) => btn.addEventListener("click", handleCapClick as EventListener));

    // 7. Engagement Reference: "The right way to work together" Animated SVG Artworks
    const engagementArtworks = document.querySelectorAll<HTMLElement>(
      ".EngagementReference_artwork__WpHwG, [data-art-motion]"
    );

    let engagementObserver: IntersectionObserver | null = null;
    let isDocVisible = typeof document !== "undefined" && document.visibilityState !== "hidden";

    const updateArtworkMotion = (el: HTMLElement, isIntersecting: boolean) => {
      const shouldRun = isIntersecting && isDocVisible;
      el.setAttribute("data-art-motion", shouldRun ? "running" : "still");
    };

    if (engagementArtworks.length > 0 && "IntersectionObserver" in window) {
      engagementObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const target = entry.target as HTMLElement;
            updateArtworkMotion(target, entry.isIntersecting);
          });
        },
        { threshold: 0.15 }
      );

      engagementArtworks.forEach((art) => engagementObserver?.observe(art));
    }

    const handleVisibilityChange = () => {
      isDocVisible = document.visibilityState !== "hidden";
      engagementArtworks.forEach((art) => {
        const isRunning = art.getAttribute("data-art-motion") === "running";
        if (!isDocVisible && isRunning) {
          art.setAttribute("data-art-motion", "still");
        } else if (isDocVisible) {
          const rect = art.getBoundingClientRect();
          const inView = rect.top < window.innerHeight && rect.bottom > 0;
          if (inView) art.setAttribute("data-art-motion", "running");
        }
      });
    };

    // Presence Hub interactive hover highlighting
    const presenceItems = document.querySelectorAll<HTMLElement>(".OurPresence_item");
    const presenceCleanupFns: Array<() => void> = [];

    presenceItems.forEach((item) => {
      const hub = item.getAttribute("data-presence-hub");
      if (!hub) return;
      const pin = document.querySelector<HTMLElement>(`.OurPresence_pinHighlight[data-pin="${hub}"]`);

      const onEnter = () => {
        item.classList.add("is-active");
        if (pin) pin.classList.add("is-highlighted");
      };
      const onLeave = () => {
        item.classList.remove("is-active");
        if (pin) pin.classList.remove("is-highlighted");
      };

      item.addEventListener("mouseenter", onEnter);
      item.addEventListener("mouseleave", onLeave);
      presenceCleanupFns.push(() => {
        item.removeEventListener("mouseenter", onEnter);
        item.removeEventListener("mouseleave", onLeave);
      });
    });

    // --------------------------------------------------------------------------
    // Testimonials Animated Carousel Controller (Auto-play every 5s + Mouse Interaction)
    // --------------------------------------------------------------------------
    const testimonialSection = document.getElementById("testimonials");
    const testimonialCleanups: Array<() => void> = [];

    if (testimonialSection) {
      const tCard1 = testimonialSection.querySelector<HTMLElement>('[data-testimonial-card="1"]');
      const tCard2 = testimonialSection.querySelector<HTMLElement>('[data-testimonial-card="2"]');
      const navBtns = testimonialSection.querySelectorAll<HTMLElement>("[data-testimonial-target], .testimonial-nav-btn, .testimonial-nav-dot");

      let currentTestimonialStep = 0;
      let autoPlayTimer: ReturnType<typeof setInterval> | null = null;
      let isVisible = true;

      const applyTestimonialStep = (stepIdx: number) => {
        currentTestimonialStep = stepIdx;

        // Clip-path wipe state transitions matching leadership motion
        if (stepIdx === 0) {
          if (tCard1) tCard1.classList.remove("is-wiped-in");
          if (tCard2) tCard2.classList.remove("is-wiped-in");
        } else if (stepIdx === 1) {
          if (tCard1) tCard1.classList.add("is-wiped-in");
          if (tCard2) tCard2.classList.remove("is-wiped-in");
        } else if (stepIdx === 2) {
          if (tCard1) tCard1.classList.add("is-wiped-in");
          if (tCard2) tCard2.classList.add("is-wiped-in");
        }

        // Update nav dock active states
        navBtns.forEach((btn, idx) => {
          const targetIdx = parseInt(btn.getAttribute("data-testimonial-target") ?? `${idx}`, 10);
          if (targetIdx === stepIdx) {
            btn.classList.add("is-active");
            btn.setAttribute("aria-selected", "true");
          } else {
            btn.classList.remove("is-active");
            btn.setAttribute("aria-selected", "false");
          }
        });
      };

      const stopAutoPlay = () => {
        if (autoPlayTimer) {
          clearInterval(autoPlayTimer);
          autoPlayTimer = null;
        }
      };

      const startAutoPlay = () => {
        stopAutoPlay();
        autoPlayTimer = setInterval(() => {
          if (isVisible) {
            const nextStep = (currentTestimonialStep + 1) % 3;
            applyTestimonialStep(nextStep);
          }
        }, 5000);
      };

      // Mouse hover & click on pagination dots: change data immediately and reset 5s interval
      navBtns.forEach((btn, idx) => {
        const targetIdx = parseInt(btn.getAttribute("data-testimonial-target") ?? `${idx}`, 10);

        const onDotMouseEnter = () => {
          applyTestimonialStep(targetIdx);
          startAutoPlay();
        };
        const onDotClick = (e: MouseEvent) => {
          e.preventDefault();
          applyTestimonialStep(targetIdx);
          startAutoPlay();
        };

        btn.addEventListener("mouseenter", onDotMouseEnter);
        btn.addEventListener("click", onDotClick);

        testimonialCleanups.push(() => {
          btn.removeEventListener("mouseenter", onDotMouseEnter);
          btn.removeEventListener("click", onDotClick);
        });
      });

      // Click on stage/cards advances to next testimonial
      const stage = testimonialSection.querySelector<HTMLElement>("#testimonials-stage");
      if (stage) {
        const onStageClick = (e: MouseEvent) => {
          if ((e.target as HTMLElement).closest(".testimonial-nav-dock")) return;
          const nextStep = (currentTestimonialStep + 1) % 3;
          applyTestimonialStep(nextStep);
          startAutoPlay();
        };
        stage.addEventListener("click", onStageClick);
        testimonialCleanups.push(() => stage.removeEventListener("click", onStageClick));
      }

      // Intersection Observer: Only auto-play when visible on screen
      if (typeof IntersectionObserver !== "undefined") {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                startAutoPlay();
              } else {
                stopAutoPlay();
              }
            });
          },
          { threshold: 0 }
        );
        observer.observe(testimonialSection);
        testimonialCleanups.push(() => observer.disconnect());
      } else {
        startAutoPlay();
      }

      testimonialCleanups.push(() => stopAutoPlay());

      // Initial state
      applyTestimonialStep(0);
      startAutoPlay();
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      testimonialCleanups.forEach((fn) => fn());
      industryTabCleanups.forEach((fn) => fn());
      presenceCleanupFns.forEach((fn) => fn());
      if (typewriterTimeout) clearTimeout(typewriterTimeout);
      if (pauseBtn) pauseBtn.removeEventListener("click", handleMarqueeToggle);
      window.removeEventListener("scroll", handleWhoScroll);
      window.removeEventListener("scroll", handleGalleryScroll);
      window.removeEventListener("resize", handleGalleryScroll);
      galleryButtons.forEach((btn, index) => {
        if (buttonHandlers[index]) {
          btn.removeEventListener("click", buttonHandlers[index]);
        }
      });
      ctaTriggers.forEach((btn) => {
        btn.removeEventListener("click", triggerConsultation);
      });
      capButtons.forEach((btn) => {
        btn.removeEventListener("click", handleCapClick as EventListener);
      });
      if (engagementObserver) engagementObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}
