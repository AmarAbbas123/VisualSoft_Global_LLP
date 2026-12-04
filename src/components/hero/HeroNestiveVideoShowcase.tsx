'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

export interface VideoSlide {
  id: number;
  numStr: string;
  tag: string;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  projectUrl: string;
}

const VIDEO_SLIDES: VideoSlide[] = [
  {
    id: 1,
    numStr: '1',
    tag: 'Selected work',
    title: 'AI Custom Software',
    category: 'Enterprise Software & Cloud Engineering',
    description:
      'A vibrant motion and graphics project for scalable enterprise software, turning complex data pipelines and bespoke AI models into intelligent visual storytelling.',
    videoUrl:
      'https://springgreen-antelope-860897.hostingersite.com/wp-content/uploads/2026/11/1-ai-custo-softwre-development-.mp4',
    projectUrl: '/#capability-overview',
  },
  {
    id: 2,
    numStr: '2',
    tag: 'Selected work',
    title: 'Embedded Systems',
    category: 'Hardware & Edge Intelligence',
    description:
      'Hardware-accelerated edge AI, custom firmware, micro-architecture integration, and ultra-low-latency embedded intelligence engineered for real-time mission-critical systems.',
    videoUrl:
      'https://springgreen-antelope-860897.hostingersite.com/wp-content/uploads/2026/11/2.-AI-Enabled-Embedded-System-Design.mp4',
    projectUrl: '/#capability-overview',
  },
  {
    id: 3,
    numStr: '3',
    tag: 'Selected work',
    title: 'AI Agent Development',
    category: 'Cognitive Multi-Agent Systems',
    description:
      'Autonomous multi-agent workflows, cognitive reasoning models, and self-orchestrating automation designed for resilient enterprise execution and dynamic decision-making.',
    videoUrl:
      'https://springgreen-antelope-860897.hostingersite.com/wp-content/uploads/2026/11/3.-AI-Agent-Development.mp4',
    projectUrl: '/#capability-overview',
  },
];

const AUTO_ADVANCE_TIME = 8000; // 8 seconds per video

export interface HeroNestiveVideoShowcaseProps {
  targetId?: string;
}

export function HeroNestiveVideoShowcase({ targetId = 'hero' }: HeroNestiveVideoShowcaseProps) {
  const [mounted, setMounted] = useState(false);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [cardWipeIn, setCardWipeIn] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Mount to #hero container
  useEffect(() => {
    setMounted(true);

    const findTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        // Clear existing static markup to avoid duplication
        el.innerHTML = '';
        el.style.position = 'relative';
        el.style.padding = '0';
        el.style.overflow = 'hidden';
        setTargetElement(el);
        return true;
      }
      return false;
    };

    if (findTarget()) return;

    const interval = setInterval(() => {
      if (findTarget()) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [targetId]);

  // Card slide-up transition effect (motion when mouse goes down or on slide change)
  useEffect(() => {
    // Trigger slide-up animation whenever active index changes or on mount
    setCardWipeIn(false);
    const t = setTimeout(() => {
      setCardWipeIn(true);
    }, 120);
    return () => clearTimeout(t);
  }, [activeIndex]);

  // Handle scroll / mouse down motion for the bottom right card
  useEffect(() => {
    const handleScrollOrMove = () => {
      setCardWipeIn(true);
    };

    window.addEventListener('scroll', handleScrollOrMove, { passive: true });
    window.addEventListener('mousemove', handleScrollOrMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollOrMove);
      window.removeEventListener('mousemove', handleScrollOrMove);
    };
  }, []);

  // Guarantee all videos are playing, muted, looping
  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (video) {
        video.muted = true;
        video.playsInline = true;
        video.loop = true;
        video.play().catch(() => {});
      }
    });
  }, [mounted]);

  // Restart & play active video immediately when active index changes
  useEffect(() => {
    const activeVideo = videoRefs.current[activeIndex];
    if (activeVideo) {
      activeVideo.muted = true;
      activeVideo.currentTime = 0;
      activeVideo.play().catch(() => {});
    }
  }, [activeIndex]);

  // Auto-advance video slides (pauses on hover)
  useEffect(() => {
    if (isHovered) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % VIDEO_SLIDES.length);
    }, AUTO_ADVANCE_TIME);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, activeIndex]);

  // Track mouse for subtle interactive parallax
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  }, []);

  if (!mounted || !targetElement) return null;

  const currentSlide = VIDEO_SLIDES[activeIndex];

  return createPortal(
    <div
      className="relative w-full min-h-[92svh] md:min-h-screen flex items-center overflow-hidden bg-[#060d18] text-white select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
      style={{ isolation: 'isolate' }}
    >
      {/* 1. Background Video Layer (All 3 videos preloaded with seamless crossfade) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
        {VIDEO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={slide.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-center transform scale-105"
                style={{
                  filter: 'brightness(0.72) contrast(1.05)',
                  transform: `scale(1.03) translate3d(${mousePos.x * -8}px, ${mousePos.y * -8}px, 0)`,
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            </div>
          );
        })}

        {/* Cinematic Vignette & Readability Gradient Overlays */}
        {/* Left Dark Gradient for Text Legibility */}
        <div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,13,24,0.92) 0%, rgba(6,13,24,0.78) 32%, rgba(6,13,24,0.35) 65%, rgba(6,13,24,0.7) 100%)',
          }}
        />
        {/* Top Header Vignette */}
        <div
          className="absolute inset-x-0 top-0 h-40 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,13,24,0.85) 0%, rgba(6,13,24,0) 100%)',
          }}
        />
        {/* Bottom Dark Gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-52 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(0deg, rgba(6,13,24,0.95) 0%, rgba(6,13,24,0.4) 60%, rgba(6,13,24,0) 100%)',
          }}
        />
      </div>

      {/* 2. Main Hero Layout Grid */}
      <div className="relative z-30 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-36 md:pt-32 md:pb-28">
        <div className="max-w-[700px]">
          {/* Eyebrow / Category with Red Play Triangle matching Nestive Studio */}
          <div className="flex items-center gap-2.5 mb-5">
            <span
              className="inline-block w-0 h-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-[#ff3b30]"
              aria-hidden="true"
            />
            <span className="text-[13px] sm:text-[14px] font-medium tracking-wide text-white/90">
              {currentSlide.tag}
            </span>
          </div>

          {/* Number Selector Circles ( 1 ) ( 2 ) ( 3 ) from Nestive Studio */}
          <div className="flex items-center gap-2.5 sm:gap-3 mb-8 sm:mb-10">
            {VIDEO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full text-[12px] sm:text-[13px] font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-2 border-white text-white bg-white/20 shadow-[0_0_18px_rgba(255,255,255,0.45)] scale-110'
                      : 'border border-white/35 text-white/70 hover:border-white/80 hover:text-white hover:bg-white/10'
                  }`}
                  aria-label={`Switch to video ${slide.numStr}: ${slide.title}`}
                  aria-pressed={isActive}
                >
                  <span>{slide.numStr}</span>
                  {/* Subtle pulsing indicator ring on active */}
                  {isActive && (
                    <span className="absolute inset-0 rounded-full border border-white/60 animate-ping pointer-events-none opacity-40" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Large Bold Headline (Exact Nestive Studio Typography Sizing) */}
          <div className="min-h-[140px] sm:min-h-[160px] flex flex-col justify-center">
            <h1
              key={currentSlide.id}
              className="text-[44px] sm:text-[64px] lg:text-[76px] font-bold tracking-[-0.04em] leading-[1.02] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out transform translate-y-0 opacity-100"
            >
              {currentSlide.title}
            </h1>
          </div>

          {/* Supporting Copy */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-[#cbd5e1] leading-relaxed max-w-[540px]">
            VisualSoft Global engineers scalable enterprise systems, hardware-accelerated embedded AI, and autonomous agent workflows to turn ambitious ideas into measurable impact.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-8 sm:mt-9">
            <a
              href="#contact"
              className="group inline-flex min-h-12 items-center gap-4 rounded-[6px] border border-[#233DFF] bg-[#233DFF] py-2 pl-5 pr-2 text-[14px] font-semibold text-white shadow-[0_9px_22px_rgba(35,61,255,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#1D35DD] hover:shadow-[0_12px_26px_rgba(35,61,255,0.4)] active:scale-[0.98]"
            >
              Talk To Us
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] bg-white text-[#233DFF] transition-colors duration-300 group-hover:bg-[#233DFF] group-hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </a>

            <a
              href="/#capability-overview"
              className="inline-flex items-center gap-2.5 min-h-12 px-5 py-2 rounded-[6px] border border-white/20 bg-white/5 backdrop-blur-md text-[14px] font-medium text-white/90 hover:text-white hover:border-white/45 hover:bg-white/10 transition-all duration-300"
            >
              Explore Our Capabilities
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* 3. Bottom-Right Corner Floating Frosted Glass Card (Nestive Studio Slide-Up Motion) */}
      <div
        className={`fixed md:absolute right-5 sm:right-8 lg:right-14 bottom-6 sm:bottom-10 z-40 max-w-[420px] w-[calc(100%-40px)] sm:w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          cardWipeIn
            ? 'opacity-100 translate-y-0 translate-x-0 pointer-events-auto'
            : 'opacity-0 translate-y-16 translate-x-12 pointer-events-none'
        }`}
        style={{
          transform: cardWipeIn
            ? `translate3d(${mousePos.x * 6}px, ${mousePos.y * 6}px, 0)`
            : 'translate3d(48px, 64px, 0)',
        }}
      >
        <div className="relative overflow-hidden rounded-[18px] border border-white/18 bg-[#0b1625]/75 p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl transition-all duration-300 hover:border-white/30 hover:bg-[#0b1625]/85">
          {/* Subtle Accent Glow */}
          <div
            className="absolute -top-12 -right-12 w-32 h-32 rounded-full pointer-events-none opacity-25 blur-2xl"
            style={{
              background:
                activeIndex === 0
                  ? '#233DFF'
                  : activeIndex === 1
                  ? '#00e5ff'
                  : '#7928ca',
            }}
          />

          {/* Description Text */}
          <p
            key={`desc-${currentSlide.id}`}
            className="text-[13.5px] sm:text-[14.5px] text-[#e2e8f0] leading-[1.65] font-normal transition-opacity duration-300"
          >
            {currentSlide.description}
          </p>

          {/* Category / Subtitle */}
          <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <span
              key={`cat-${currentSlide.id}`}
              className="text-[12.5px] font-medium text-[#94a3b8] tracking-wide"
            >
              {currentSlide.category}
            </span>

            {/* Pill "View Project" Button (Nestive Studio) */}
            <a
              href={currentSlide.projectUrl}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/40 text-[12.5px] font-medium text-white hover:bg-white hover:text-[#0b1625] transition-all duration-200 shrink-0"
            >
              View Project
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-70"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>

          {/* Auto-advance slide indicator bar */}
          <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/10 overflow-hidden">
            <div
              key={`bar-${activeIndex}-${isHovered}`}
              className="h-full bg-[#52B7FF]"
              style={{
                width: isHovered ? '100%' : '100%',
                animation: isHovered
                  ? 'none'
                  : `heroVideoProgress ${AUTO_ADVANCE_TIME}ms linear infinite`,
              }}
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes heroVideoProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>,
    targetElement
  );
}

export default HeroNestiveVideoShowcase;
