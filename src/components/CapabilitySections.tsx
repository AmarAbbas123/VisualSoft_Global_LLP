"use client";

import React, { useRef } from "react";
import styles from "./CapabilitySections.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowDown,
  ArrowUpRight,
  Workflow,
  Cloud,
  ShieldCheck,
  Layers,
  Compass,
  CodeXml,
  LucideIcon
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface CapabilityPanelData {
  number: string;
  title: string;
  description: string;
  items: string[];
}

export interface CapabilitySectionsProps {
  overviewEyebrow: string;
  overviewDescription: string;
  overviewTitle: string;
  servicesTitle: string;
  servicesEyebrow: string;
  panels: CapabilityPanelData[];
  iconType?: "workflow" | "cloud" | "shield" | "layers" | "compass" | "code";
}

const iconMap: Record<string, LucideIcon> = {
  workflow: Workflow,
  cloud: Cloud,
  shield: ShieldCheck,
  layers: Layers,
  compass: Compass,
  code: CodeXml,
};

export default function CapabilitySections({
  overviewEyebrow,
  overviewDescription,
  overviewTitle,
  servicesTitle,
  servicesEyebrow,
  panels,
  iconType = "workflow"
}: CapabilitySectionsProps) {
  const IconComponent = iconMap[iconType] || Workflow;
  const rootRef = useRef<HTMLDivElement>(null);
  const overviewRef = useRef<HTMLElement>(null);
  const subcapsRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const artworkRef = useRef<SVGSVGElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const overview = overviewRef.current;
      const subcaps = subcapsRef.current;
      if (!root || !overview || !subcaps) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        root.dataset.motion = "on";

        // 1. Overview Reel Timeline
        const overviewTl = gsap.timeline({
          scrollTrigger: {
            trigger: overview,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
            invalidateOnRefresh: true
          }
        });

        if (artworkRef.current) {
          overviewTl.fromTo(
            artworkRef.current,
            { rotation: -30, scale: 0.8 },
            { rotation: 20, scale: 1, duration: 1, ease: "none" }
          );
        }

        if (headingRef.current) {
          const heading = headingRef.current;
          const parent = heading.parentElement;
          if (parent) {
            overviewTl.fromTo(
              heading,
              { x: () => -Math.min(40, 0.5 * heading.offsetLeft) },
              {
                x: () =>
                  Math.max(
                    0,
                    Math.min(
                      0.09 * root.clientWidth,
                      parent.clientWidth -
                        parseFloat(getComputedStyle(parent).paddingRight) -
                        heading.offsetLeft -
                        heading.offsetWidth
                    )
                  ),
                duration: 1,
                ease: "none"
              },
              0
            );
          }
        }

        // 2. Sub-Capabilities Reel Timeline
        const panelEls = gsap.utils.toArray<HTMLElement>(
          subcaps.querySelectorAll(`.${styles.panel}`)
        );

        if (panelEls.length > 1) {
          gsap.set(panelEls.slice(1), { yPercent: 105 });

          const subcapsTl = gsap.timeline({
            scrollTrigger: {
              trigger: subcaps,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.3,
              invalidateOnRefresh: true
            }
          });

          subcapsTl.to({}, { duration: 0.5 });

          panelEls.slice(1).forEach((panel, idx) => {
            subcapsTl.to(panelEls[idx], { yPercent: -25, duration: 1, ease: "none" });
            subcapsTl.to(panel, { yPercent: 0, duration: 1, ease: "none" }, "<")
                     .to({}, { duration: 0.65 });
          });

          if (progressRef.current) {
            subcapsTl.fromTo(
              progressRef.current,
              { scaleX: 0 },
              { scaleX: 1, duration: subcapsTl.duration(), ease: "none" },
              0
            );
          }
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className={styles.root} data-capability-sections="build-reel">
      {/* 1. Overview Section */}
      <section
        ref={overviewRef}
        id="capability-overview"
        className={styles.overview}
        data-capability-section="overview"
        aria-labelledby="capability-overview-heading"
      >
        <div className={styles.scene}>
          <div className={styles.overviewTop}>
            <p className={styles.eyebrow}>{overviewEyebrow}</p>
            <p>{overviewDescription}</p>
          </div>

          <h2
            ref={headingRef}
            id="capability-overview-heading"
            className={styles.overviewTitle}
          >
            {overviewTitle}
          </h2>

          <IconComponent
            ref={artworkRef}
            className={styles.artwork}
            data-reel-artwork="true"
            strokeWidth={0.6}
          />

          <a className={styles.overviewBottom} href="#sub-capabilities">
            <span>Built around your business.</span>
            <span>
              Explore our capabilities <ArrowDown size={18} />
            </span>
          </a>
        </div>
      </section>

      {/* 2. Sub-Capabilities Section */}
      <section
        ref={subcapsRef}
        id="sub-capabilities"
        className={styles.services}
        data-capability-section="sub-capabilities"
        aria-labelledby="sub-capabilities-heading"
      >
        <div className={styles.scene}>
          <header className={styles.serviceHeader}>
            <h2 id="sub-capabilities-heading">{servicesTitle}</h2>
            <span>{servicesEyebrow}</span>
          </header>

          <div id="sub-capabilities-rail" className={styles.window}>
            {panels.map((panel, idx) => (
              <article
                key={idx}
                className={styles.panel}
                data-service-panel="true"
                style={{ zIndex: idx + 1 }}
              >
                <span className={styles.number}>{panel.number}</span>
                <div className={styles.panelTitle}>
                  <h3>{panel.title}</h3>
                  <p>{panel.description}</p>
                </div>

                <ul className={styles.items}>
                  {panel.items.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <span>{String(itemIdx + 1).padStart(2, "0")}</span>
                      {item}
                      <ArrowUpRight size={16} />
                    </li>
                  ))}
                </ul>

                <IconComponent className={styles.panelArtwork} strokeWidth={0.6} />
              </article>
            ))}
          </div>

          <div
            ref={progressRef}
            aria-hidden="true"
            className={styles.progress}
            data-reel-progress="true"
          />
        </div>
      </section>
    </div>
  );
}

