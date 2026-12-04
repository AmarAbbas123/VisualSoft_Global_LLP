'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { VesperCanvas } from './VesperCanvas';

const CYCLE_INTERVAL = 7500; // Automatically changes animation every 7.5 seconds

export interface HeroKineticBackgroundProps {
  targetId?: string;
}

export const HeroKineticBackground: React.FC<HeroKineticBackgroundProps> = ({
  targetId = 'hero',
}) => {
  const [heroElement, setHeroElement] = useState<HTMLElement | null>(null);
  const [containerElement, setContainerElement] = useState<HTMLElement | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);

    const setup = () => {
      const hero = document.getElementById(targetId);
      if (!hero) return false;

      hero.style.position = 'relative';

      // Locate or create the kinetic canvas background container
      const containerId = `${targetId}-kinetic-canvas-container`;
      let bgContainer = document.getElementById(containerId);
      if (!bgContainer) {
        bgContainer = document.createElement('div');
        bgContainer.id = containerId;
        bgContainer.className =
          'absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none';
        bgContainer.style.position = 'absolute';
        bgContainer.style.inset = '0';
        bgContainer.style.width = '100%';
        bgContainer.style.height = '100%';
        bgContainer.style.zIndex = '0';
        bgContainer.style.pointerEvents = 'none';
        bgContainer.style.overflow = 'hidden';

        // Insert as first child so it sits directly in the background behind all content
        hero.insertBefore(bgContainer, hero.firstChild);
      }

      setHeroElement(hero);
      setContainerElement(bgContainer);
      return true;
    };

    if (setup()) return;

    const interval = setInterval(() => {
      if (setup()) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [targetId]);

  if (!mounted || !heroElement || !containerElement) return null;

  return createPortal(
    <div className="relative w-full h-full pointer-events-none select-none">
      {/* me
        1. Vesper Kinetic Canvas (Seamless Background)
        - rightBiased={true}: Centers the cosmic cluster on the right side of the hero section
        - autoMotion={true}: Continuous autonomous celestial orbit & wave breathing (no mouse needed)
        - autoCycle={true}: Automatically morphs between Orb -> Galaxy -> Synapse over time (every 7.5s)
        - interactiveTarget={heroElement}: Dynamically reacts to mouse hover and clicks across this hero section
      */}
      <VesperCanvas
        autoMotion={true}
        autoCycle={true}
        cycleInterval={CYCLE_INTERVAL}
        rightBiased={true}
        interactiveTarget={heroElement}
        params={{
          particleCount: 1300,
          speed: 1.0,
          turbulence: 0.45,
          magneticPull: 1.15,
          colorBias: 0.5,
        }}
        className="w-full h-full"
      />

      {/* 2. Soft Ambient Radial Vignette to keep typography 100% sharp and readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 25% 50%, rgba(6, 13, 24, 0.5) 0%, rgba(6, 13, 24, 0.2) 60%, transparent 80%), linear-gradient(to bottom, rgba(6, 13, 24, 0.3) 0%, transparent 25%, transparent 75%, rgba(6, 13, 24, 0.8) 100%)',
        }}
      />
    </div>,
    containerElement
  );
};

export default HeroKineticBackground;
