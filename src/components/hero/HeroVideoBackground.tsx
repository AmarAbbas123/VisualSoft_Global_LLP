'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export interface HeroVideoBackgroundProps {
  targetId?: string;
  videoSrc?: string;
}

/**
 * HeroVideoBackground
 * Seamless, hardware-accelerated background video for the Home Hero section.
 * Uses a single master background video (home bg.mp4) playing in a continuous loop.
 */
export function HeroVideoBackground({
  targetId = 'hero',
  videoSrc = '/video/v2/home%20bg.mp4',
}: HeroVideoBackgroundProps) {
  const [mounted, setMounted] = useState(false);
  const [containerElement, setContainerElement] = useState<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setMounted(true);

    const setup = () => {
      const hero = document.getElementById(targetId);
      if (!hero) return false;

      hero.style.position = 'relative';

      // Ensure hero layout copy sits cleanly above the background video
      const layout = hero.querySelector('.HeroSection_layout__YE_4w') as HTMLElement | null;
      if (layout) {
        layout.style.position = 'relative';
        layout.style.zIndex = '2';
      }

      // Remove right-side animation artwork from hero 1 so video is clean
      const artwork = hero.querySelector('.HeroSection_artwork__yAs63') as HTMLElement | null;
      if (artwork) {
        artwork.style.display = 'none';
        artwork.innerHTML = '';
      }

      const containerId = `${targetId}-video-bg-container`;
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

        // Insert as first child so it sits behind all hero elements
        hero.insertBefore(bgContainer, hero.firstChild);
      }

      setContainerElement(bgContainer);
      return true;
    };

    if (setup()) return;

    const interval = setInterval(() => {
      if (setup()) {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [targetId]);

  // Autoplay and resume handling
  useEffect(() => {
    if (!mounted || !containerElement) return;

    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.playsInline = true;
      vid.play().catch(() => { });
    }

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && videoRef.current) {
        videoRef.current.play().catch(() => { });
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [mounted, containerElement]);

  if (!mounted || !containerElement) return null;

  return createPortal(
    <div className="relative w-full h-full overflow-hidden pointer-events-none">
      {/* Native Single Hardware-Accelerated Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center"
        style={{
          transform: 'translate3d(0, 0, 0)',
        }}
      >
        <source src={videoSrc} type="video/mp4" />
        <source src="/video/v2/home bg.mp4" type="video/mp4" />
      </video>

      {/* Cinematic Gradient Overlays to keep hero text and stats perfectly crisp and readable */}
      {/* Left to right gradient for copy legibility, allowing right side video to be clear */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,13,24,0.92) 0%, rgba(6,13,24,0.8) 35%, rgba(6,13,24,0.35) 68%, rgba(6,13,24,0.2) 100%)',
        }}
      />
      {/* Top vignette */}
      <div
        className="absolute inset-x-0 top-0 h-36 z-20 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,13,24,0.85) 0%, rgba(6,13,24,0) 100%)',
        }}
      />
      {/* Bottom vignette */}
      <div
        className="absolute inset-x-0 bottom-0 h-36 z-20 pointer-events-none"
        style={{
          background:
            'linear-gradient(0deg, rgba(6,13,24,0.9) 0%, rgba(6,13,24,0) 100%)',
        }}
      />
    </div>,
    containerElement
  );
}

export default HeroVideoBackground;
