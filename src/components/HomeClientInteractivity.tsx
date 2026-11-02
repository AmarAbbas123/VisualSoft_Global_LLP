"use client";

import { useEffect } from "react";

export default function HomeClientInteractivity() {
  useEffect(() => {
    // 1. Hero Rotator
    const phrases = [
      "Scalable Solutions",
      "Cloud Architectures",
      "Enterprise Platforms",
      "AI Automations",
      "Digital Experiences"
    ];
    let index = 0;

    const phraseLive = document.querySelector<HTMLElement>(".HeroSection_phrase__jA2sT");
    const phraseSizer = document.querySelector<HTMLElement>(".HeroSection_phraseSizer__0nV5w");
    const phraseLegacy = document.getElementById("hero-rotating-phrase");

    let rotatorInterval: NodeJS.Timeout | null = null;

    if (phraseLive || phraseLegacy) {
      rotatorInterval = setInterval(() => {
        index = (index + 1) % phrases.length;
        const nextPhrase = phrases[index];

        if (phraseLive) {
          phraseLive.style.opacity = "0";
          phraseLive.style.transform = "translateY(8px)";
          setTimeout(() => {
            phraseLive.textContent = nextPhrase;
            if (phraseSizer) phraseSizer.textContent = nextPhrase;
            phraseLive.style.opacity = "1";
            phraseLive.style.transform = "translateY(0)";
          }, 250);
        }

        if (phraseLegacy) {
          phraseLegacy.classList.remove("phrase-active");
          phraseLegacy.classList.add("phrase-exit");
          setTimeout(() => {
            phraseLegacy.textContent = nextPhrase;
            phraseLegacy.classList.remove("phrase-exit");
            phraseLegacy.classList.add("phrase-enter");
            void phraseLegacy.offsetWidth;
            phraseLegacy.classList.remove("phrase-enter");
            phraseLegacy.classList.add("phrase-active");
          }, 450);
        }
      }, 3200);
    }

    // 2. Partnerships that Drive Progress: Vendor Marquee Controls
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

    // 3. About VisualSoft Global: Compass Artwork Scroll Rotation Effect
    const whoSection =
      document.getElementById("who-we-are") ||
      document.querySelector<HTMLElement>(".WhoWeAreSection_section__F24zt");
    const whoArtwork = document.querySelector<HTMLElement>(".WhoWeAreSection_artwork__i_DDL");

    let whoTicking = false;
    const updateWhoArtwork = () => {
      if (!whoSection || !whoArtwork) return;
      const rect = whoSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const totalDistance = vh + rect.height;
      const current = vh - rect.top;
      const progress = Math.min(1, Math.max(0, current / totalDistance));

      // Interpolate rotation from -30deg to +20deg and scale from 0.80 to 1.00
      const rotation = -30 + progress * 50;
      const scale = 0.8 + progress * 0.2;
      whoArtwork.style.transform = `rotate(${rotation.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    };

    const handleWhoScroll = () => {
      if (!whoTicking) {
        requestAnimationFrame(() => {
          updateWhoArtwork();
          whoTicking = false;
        });
        whoTicking = true;
      }
    };

    window.addEventListener("scroll", handleWhoScroll, { passive: true });
    updateWhoArtwork();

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

      // Translate cards smoothly and manage visibility/interactivity
      galleryCards.forEach((card, i) => {
        const offset = (i - currentVirtual) * 108;
        if (Math.abs(offset) < 0.05) {
          card.style.transform = "translate(0px, 0px)";
        } else {
          card.style.transform = `translate(${offset.toFixed(2)}%, 0%)`;
        }

        const isActive = Math.abs(i - currentVirtual) < 0.5;
        if (isActive) {
          card.setAttribute("aria-hidden", "false");
          card.style.pointerEvents = "auto";
          card.removeAttribute("inert");
        } else {
          card.setAttribute("aria-hidden", "true");
          card.style.pointerEvents = "none";
          card.setAttribute("inert", "");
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

    // 5. Industry Dashboard Tabs
    const tabs = document.querySelectorAll<HTMLElement>(".mtb__tab");
    const dashboard = document.querySelector<HTMLElement>(".mtb");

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
      restaurants: {
        name: "Restaurants & Hospitality",
        sourceName: "National Restaurant Association · Digital Dining Index",
        sourceUrl: "/industries/restaurants",
        eyebrow: "Order Throughput",
        headline: "Disconnected ordering channels overload kitchen lines",
        summary: "58% of quick-service dining orders now originate through automated digital channels.",
        val1: "99%",
        label1: "Reduction in re-entry errors",
        context1: "via direct KDS aggregator sync",
        val2: "2.1x",
        label2: "Peak Order Velocity",
        context2: "handling lunch rush capacity",
        share1: 58,
        share2: 42,
        ctaText: "Scale Your Restaurant Ops",
        ctaUrl: "/industries/restaurants"
      },
      "real-estate": {
        name: "Real Estate & PropTech",
        sourceName: "National Association of Realtors · PropTech Survey",
        sourceUrl: "/industries/real-estate",
        eyebrow: "Listing Velocity",
        headline: "Slow enquiry response drops qualified tenant conversion",
        summary: "73% of commercial tenants and buyers prioritize listings with instant digital tours.",
        val1: "35%",
        label1: "Inquiry to Tour Lift",
        context1: "with automated scheduling",
        val2: "80%",
        label2: "Faster Qualification",
        context2: "via instant CRM workflows",
        share1: 73,
        share2: 27,
        ctaText: "Modernize Property Portals",
        ctaUrl: "/industries/real-estate"
      },
      healthcare: {
        name: "Healthcare & Life Sciences",
        sourceName: "HHS OCR & Healthcare IT News Cybersecurity Index",
        sourceUrl: "/industries/healthcare",
        eyebrow: "Compliance & Uptime",
        headline: "Strict HIPAA compliance requires hardened zero-trust design",
        summary: "99.98% target uptime and encrypted telemetry across digital patient portals.",
        val1: "99.98%",
        label1: "Telemetry Availability",
        context1: "zero-trust architecture",
        val2: "100%",
        label2: "HIPAA & SOC 2 Audit Pass",
        context2: "end-to-end audit readiness",
        share1: 85,
        share2: 15,
        ctaText: "Secure Patient Systems",
        ctaUrl: "/industries/healthcare"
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
      hospitality: {
        name: "Hospitality & Leisure",
        sourceName: "Cornell Hospitality Report · Digital Guest Journey",
        sourceUrl: "/industries/hospitality",
        eyebrow: "Guest Experience",
        headline: "Manual front-desk check-in limits on-property guest revenue",
        summary: "3.4x higher on-property guest spend recorded among guests utilizing mobile concierge.",
        val1: "3.4x",
        label1: "Higher Guest Spend",
        context1: "mobile concierge & digital room keys",
        val2: "28%",
        label2: "Direct Booking Lift",
        context2: "reducing OTA commission spend",
        share1: 75,
        share2: 25,
        ctaText: "Elevate Guest Journey",
        ctaUrl: "/industries/hospitality"
      },
      "travel-tourism": {
        name: "Travel & Tourism",
        sourceName: "Skift Research · Global Tourism Technology Forecast",
        sourceUrl: "/industries/travel-tourism",
        eyebrow: "Booking Conversion",
        headline: "High latency in flight & hotel APIs leads to checkout drops",
        summary: "62% of worldwide travelers abandon booking portals with slow response times.",
        val1: "800ms",
        label1: "Sub-Second API Latency",
        context1: "direct NDC airline feeds",
        val2: "32%",
        label2: "Cart Conversion Increase",
        context2: "unified booking itinerary flow",
        share1: 62,
        share2: 38,
        ctaText: "Optimize Travel Platforms",
        ctaUrl: "/industries/travel-tourism"
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-industry");
        if (!key || !industryData[key]) return;

        tabs.forEach((t) => {
          t.setAttribute("aria-pressed", "false");
          t.classList.remove("active", "border-brand-blue", "text-brand-blue");
        });
        tab.setAttribute("aria-pressed", "true");
        tab.classList.add("active");

        if (dashboard) {
          dashboard.setAttribute("data-industry", key);
        }

        const data = industryData[key];
        const indTitle = document.querySelector<HTMLElement>(".mtb__industry");
        const indSource = document.querySelector<HTMLAnchorElement>(".mtb__source");
        const eyebrow = document.querySelector<HTMLElement>(".mtb__eyebrow");
        const headline = document.querySelector<HTMLElement>(".mtb__headline");
        const summary = document.querySelector<HTMLElement>(".mtb__summary");
        const metrics = document.querySelectorAll<HTMLElement>(".mtb__supporting-metric");
        const cta = document.querySelector<HTMLAnchorElement>(".mtb__cta");
        const ctaLabel = document.querySelector<HTMLElement>(".mtb__cta-label");
        const share1 = document.querySelector<HTMLElement>(".ed-chart__share-band span:nth-child(1)");
        const share2 = document.querySelector<HTMLElement>(".ed-chart__share-band span:nth-child(2)");
        const valOverview1 = document.querySelector<HTMLElement>(
          ".ed-chart__checkout-overview > div:nth-child(1) .ed-chart__value"
        );
        const valOverview2 = document.querySelector<HTMLElement>(
          ".ed-chart__checkout-overview > div:nth-child(2) .ed-chart__value"
        );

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
      });
    });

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

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (rotatorInterval) clearInterval(rotatorInterval);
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
      if (engagementObserver) engagementObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}
