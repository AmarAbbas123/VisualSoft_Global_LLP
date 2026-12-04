'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  Check,
  Pause,
  Play,
  ArrowUpRight,
} from 'lucide-react';

export type WorkflowStepId = 'design' | 'code' | 'cloud';

interface StepMeta {
  id: WorkflowStepId;
  indexStr: string;
  tabLabel: string;
  topHeaderLabel: string;
  tagline: string;
  statusTag: string;
  headline: string;
  subheadline: string;
  inputLabel: string;
  buttonLabel: string;
  buttonLink: string;
  card1: { eyebrow: string; title: string; check: boolean; subtext?: string };
  card2: { eyebrow: string; title: string; subtext: string };
  card3: { eyebrow: string; title: string; subtext: string };
}

const STEPS: StepMeta[] = [
  {
    id: 'design',
    indexStr: '01',
    tabLabel: 'Product design',
    topHeaderLabel: 'Product design',
    tagline: 'Omnia Intelligent Suite',
    statusTag: 'Designing',
    headline: 'Architect your smart spaces.',
    subheadline: 'Computer vision, optical ANPR tracking, and automated parking guidance.',
    inputLabel: 'Facility: Airport Terminal & North Deck',
    buttonLabel: 'Simulate Flow',
    buttonLink: '/products/omnia-intelligent-suite#features',
    card1: { eyebrow: 'Design', title: 'Spatial topology', check: true },
    card2: { eyebrow: 'Sensors', title: 'Sensor network', subtext: 'Health check passed' },
    card3: { eyebrow: 'Omnia Suite', title: 'Facility simulation', subtext: '• Health check' },
  },
  {
    id: 'code',
    indexStr: '02',
    tabLabel: 'Code & review',
    topHeaderLabel: 'Code & review',
    tagline: 'Edge Vision Inference',
    statusTag: 'Reviewing',
    headline: 'Sub-300ms barrier triggers.',
    subheadline: 'YOLOv10 neural models, RTSP ingestion, and cryptographic barrier reviews.',
    inputLabel: 'Model: YOLO-ANPR v2.4 (TensorRT)',
    buttonLabel: 'Run Test Suite',
    buttonLink: '/products/omnia-intelligent-suite#features',
    card1: { eyebrow: 'Inference', title: 'Model compiled', check: true },
    card2: { eyebrow: 'Security', title: 'Air-gap TLS 1.3', subtext: 'Health check passed' },
    card3: { eyebrow: 'Gate API', title: 'Barrier controller', subtext: '• Health check' },
  },
  {
    id: 'cloud',
    indexStr: '03',
    tabLabel: 'Cloud deployment',
    topHeaderLabel: 'Cloud deployment',
    tagline: 'Cloud Mesh & Kubernetes',
    statusTag: 'Deploying',
    headline: 'Global connected cloud mesh.',
    subheadline: 'Multi-tenant cloud clusters, MQTT telemetry, and executive dashboards.',
    inputLabel: 'Cluster: us-east-1 (High-Availability)',
    buttonLabel: 'Deploy to Cloud',
    buttonLink: '/products/omnia-intelligent-suite#features',
    card1: { eyebrow: 'Build', title: 'Release built', check: true },
    card2: { eyebrow: 'Cloud', title: 'Cloud service', subtext: 'Health check passed' },
    card3: { eyebrow: 'Platform', title: 'Omnia Platform', subtext: '• Health check' },
  },
];

const STEP_DURATION_MS = 6000; // 6s per step in auto-cycle

export const Omnia3DWorkflowRightSide: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);

  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [stepProgress, setStepProgress] = useState<number>(0);

  // 3D Parallax Tilt state
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stepStartTimeRef = useRef<number>(Date.now());
  const rafRef = useRef<number | null>(null);

  // Locate the right-side artwork container in the duplicated hero section
  useEffect(() => {
    setMounted(true);

    const findTarget = () => {
      const heroDup = document.getElementById('hero-duplicate');
      if (!heroDup) return false;

      const artwork = heroDup.querySelector<HTMLElement>('.HeroSection_artwork__yAs63');
      if (!artwork) return false;

      // Hide the legacy SVG house animation
      const legacySvg = artwork.querySelector<HTMLElement>('.HomeHeroAnimation_container__jdCXx');
      if (legacySvg) {
        legacySvg.style.display = 'none';
      }

      artwork.style.position = 'relative';
      artwork.style.width = '100%';
      artwork.style.minHeight = '560px';
      artwork.style.display = 'flex';
      artwork.style.alignItems = 'center';
      artwork.style.justifyContent = 'center';
      artwork.style.opacity = '1';
      artwork.style.pointerEvents = 'auto';

      let mountEl = document.getElementById('hero-duplicate-omnia-workflow-mount');
      if (!mountEl) {
        mountEl = document.createElement('div');
        mountEl.id = 'hero-duplicate-omnia-workflow-mount';
        mountEl.className = 'w-full h-full flex items-center justify-center';
        artwork.appendChild(mountEl);
      }

      setTargetElement(mountEl);
      return true;
    };

    if (!findTarget()) {
      const interval = setInterval(() => {
        if (findTarget()) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }
  }, []);

  // Automated step progression timer with smooth progress bar
  useEffect(() => {
    if (!isPlaying) return;

    stepStartTimeRef.current = Date.now();

    const updateTimer = () => {
      const elapsed = Date.now() - stepStartTimeRef.current;
      const pct = Math.min(100, (elapsed / STEP_DURATION_MS) * 100);
      setStepProgress(pct);

      if (elapsed >= STEP_DURATION_MS) {
        setActiveStepIndex((prev) => (prev + 1) % STEPS.length);
        stepStartTimeRef.current = Date.now();
        setStepProgress(0);
      } else {
        rafRef.current = requestAnimationFrame(updateTimer);
      }
    };

    rafRef.current = requestAnimationFrame(updateTimer);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [activeStepIndex, isPlaying]);

  const selectStep = useCallback((index: number) => {
    setActiveStepIndex(index);
    stepStartTimeRef.current = Date.now();
    setStepProgress(0);
  }, []);

  // Subtle interactive 3D perspective mouse tilt
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: -y * 8,
      y: x * 10,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  if (!mounted || !targetElement) return null;

  const currentStep = STEPS[activeStepIndex];

  return createPortal(
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[560px] px-2 py-6 select-none font-sans"
      style={{
        perspective: '1200px',
      }}
    >
      {/* 3D Transform Stage */}
      <div
        className="w-full flex flex-col items-center transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* ========================================================= */}
        {/* TOP STEP SELECTION PILL BAR */}
        {/* ========================================================= */}
        <div className="w-full flex items-center justify-between gap-1 p-1 rounded-xl bg-[#141C27]/90 border border-[#2A3649] shadow-lg backdrop-blur-md mb-4 z-20">
          {STEPS.map((step, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => selectStep(idx)}
                className={`relative flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-medium transition-all duration-300 overflow-hidden ${
                  isActive
                    ? 'text-white bg-[#1F2B3D] border border-slate-600 shadow-[0_0_12px_rgba(35,61,255,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <span
                  className={`font-mono text-[10.5px] ${
                    isActive ? 'text-[#233DFF] font-bold' : 'text-slate-500'
                  }`}
                >
                  {step.indexStr}.
                </span>
                <span className="whitespace-nowrap text-[11.5px] tracking-tight">{step.tabLabel}</span>

                {/* Progress bar line */}
                {isActive && isPlaying && (
                  <span
                    className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#233DFF] via-[#00D2FF] to-[#233DFF] transition-all duration-100 ease-linear"
                    style={{ width: `${stepProgress}%` }}
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            title={isPlaying ? 'Pause Auto-cycle' : 'Resume Auto-cycle'}
            className="shrink-0 p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800/60 transition-colors"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          </button>
        </div>

        {/* ========================================================= */}
        {/* TOP BRACKET HEADER (Exact mt-bytes.io design pattern) */}
        {/* ========================================================= */}
        <div className="relative w-full flex flex-col items-center mb-0 z-10">
          {/* Top text label */}
          <div className="text-center font-mono text-[13px] font-medium text-slate-300 tracking-wide mb-1 transition-all duration-300">
            {currentStep.topHeaderLabel}
          </div>

          {/* Top Bracket SVG Lines: ┌──────────┐ */}
          <div className="w-full flex justify-center -mb-px">
            <svg
              width="100%"
              height="20"
              viewBox="0 0 520 20"
              fill="none"
              className="text-slate-600/80"
              preserveAspectRatio="none"
            >
              {/* Bracket: Left drop, horizontal bridge, right drop */}
              <path
                d="M 50 20 V 6 H 470 V 20"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
              {/* Center point down towards the card */}
              <circle cx="260" cy="6" r="2.5" fill="#233DFF" />
            </svg>
          </div>
        </div>

        {/* ========================================================= */}
        {/* MAIN CENTRAL CARD (Exact mt-bytes.io layout) */}
        {/* ========================================================= */}
        <div
          className="relative w-full rounded-2xl bg-[#141C27]/95 border border-[#2A3649] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_20px_rgba(35,61,255,0.12)] backdrop-blur-xl transition-all duration-400 overflow-hidden"
          style={{
            transform: 'translateZ(15px)',
          }}
        >
          {/* Header Row: Category Tag • Status Dot */}
          <div className="flex items-center justify-between text-xs text-slate-400 mb-4 border-b border-slate-800/70 pb-3">
            <span className="font-medium text-slate-300 tracking-tight">
              {currentStep.tagline}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D2FF] animate-pulse" />
              <span>{currentStep.statusTag}</span>
            </div>
          </div>

          {/* Main Headline & Subtitle */}
          <div className="mb-6">
            <h3 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight leading-[1.15]">
              {currentStep.headline}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
              {currentStep.subheadline}
            </p>
          </div>

          {/* Controls & Graphic Row (Left input + blue button | Right isometric graphic) */}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_135px] gap-4 items-center">
            {/* Left Controls: Select dropdown + Action button */}
            <div className="space-y-3">
              {/* Dropdown select input */}
              <div className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#0F1622] border border-[#2A3649] text-xs text-slate-300 shadow-inner">
                <span className="truncate">{currentStep.inputLabel}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0 ml-2" />
              </div>

              {/* Solid blue primary button */}
              <a
                href={currentStep.buttonLink}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#233DFF] hover:bg-[#1D35DD] text-white text-xs font-semibold shadow-[0_4px_16px_rgba(35,61,255,0.35)] transition-all duration-200"
              >
                <span>{currentStep.buttonLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Right Isometric Graphic Schematic */}
            <div className="relative w-full h-[95px] rounded-lg bg-[#0E1521] border border-[#2A3649] flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 160 100" className="w-full h-full text-slate-400" fill="none">
                {/* Base isometric grid tile */}
                <path
                  d="M 80 15 L 145 45 L 80 75 L 15 45 Z"
                  fill="#172233"
                  stroke="#334155"
                  strokeWidth="1"
                />

                {/* Step 1 Graphic: Smart Facility & ANPR Gate */}
                {activeStepIndex === 0 && (
                  <g className="transition-opacity duration-300">
                    {/* Architectural Building Box */}
                    <path d="M 80 25 L 125 45 L 125 70 L 80 50 Z" fill="#202D42" stroke="#475569" strokeWidth="1" />
                    <path d="M 35 45 L 80 25 L 80 50 L 35 70 Z" fill="#283750" stroke="#475569" strokeWidth="1" />
                    <path d="M 80 25 L 125 45 L 80 65 L 35 45 Z" fill="#3B4E6C" stroke="#64748B" strokeWidth="1" />

                    {/* Blue Laser Optical Scan Line */}
                    <path d="M 30 52 L 130 52" stroke="#00D2FF" strokeWidth="1.5" strokeDasharray="3 2" className="animate-pulse" />
                    {/* Vehicle Node */}
                    <rect x="70" y="65" width="20" height="10" rx="2" fill="#233DFF" stroke="#60A5FA" strokeWidth="1" />
                  </g>
                )}

                {/* Step 2 Graphic: Neural Model Inference Mesh */}
                {activeStepIndex === 1 && (
                  <g className="transition-opacity duration-300">
                    {/* Neural network nodes and links */}
                    <path d="M 35 45 L 80 30 L 125 45 M 35 65 L 80 50 L 125 65 M 80 30 L 80 75" stroke="#3B82F6" strokeWidth="1.2" strokeDasharray="2 2" />
                    <circle cx="35" cy="45" r="4" fill="#00D2FF" />
                    <circle cx="80" cy="30" r="5" fill="#233DFF" />
                    <circle cx="125" cy="45" r="4" fill="#00D2FF" />
                    <circle cx="80" cy="50" r="5" fill="#10B981" />
                    <circle cx="35" cy="65" r="4" fill="#6366F1" />
                    <circle cx="125" cy="65" r="4" fill="#6366F1" />
                    <circle cx="80" cy="75" r="5" fill="#233DFF" />
                  </g>
                )}

                {/* Step 3 Graphic: Cloud Cluster & Data Rings */}
                {activeStepIndex === 2 && (
                  <g className="transition-opacity duration-300">
                    <circle cx="80" cy="50" r="28" stroke="#233DFF" strokeWidth="1.2" strokeDasharray="4 2" />
                    <circle cx="80" cy="50" r="16" stroke="#00D2FF" strokeWidth="1.2" />
                    <circle cx="80" cy="50" r="6" fill="#233DFF" />
                    {/* Satellite nodes */}
                    <circle cx="80" cy="22" r="3" fill="#10B981" />
                    <circle cx="108" cy="50" r="3" fill="#60A5FA" />
                    <circle cx="80" cy="78" r="3" fill="#10B981" />
                    <circle cx="52" cy="50" r="3" fill="#60A5FA" />
                  </g>
                )}
              </svg>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM CONNECTOR WIRES (Center drop + horizontal branch) */}
        {/* ========================================================= */}
        <div className="w-full flex items-center justify-center my-0 z-10 pointer-events-none">
          <svg
            width="100%"
            height="32"
            viewBox="0 0 520 32"
            fill="none"
            className="text-slate-600/80"
            preserveAspectRatio="none"
          >
            {/* Center vertical trunk from main card */}
            <path d="M 260 0 V 16" stroke="currentColor" strokeWidth="1" />
            {/* Horizontal branch line spanning 3 cards */}
            <path d="M 85 16 H 435" stroke="currentColor" strokeWidth="1" />
            {/* 3 drops into the 3 cards */}
            <path d="M 85 16 V 32 M 260 16 V 32 M 435 16 V 32" stroke="currentColor" strokeWidth="1" />

            {/* Glowing signal pulses */}
            <circle cx="85" cy="22" r="2" fill="#00D2FF" className="animate-ping" style={{ animationDuration: '2s' }} />
            <circle cx="260" cy="22" r="2" fill="#233DFF" className="animate-ping" style={{ animationDuration: '1.6s' }} />
            <circle cx="435" cy="22" r="2" fill="#10B981" className="animate-ping" style={{ animationDuration: '2.4s' }} />
          </svg>
        </div>

        {/* ========================================================= */}
        {/* 3 BOTTOM SUB-CARDS (Exact mt-bytes.io layout) */}
        {/* ========================================================= */}
        <div className="w-full grid grid-cols-3 gap-3 z-20">
          {/* Card 1: Build / Release Built */}
          <div className="rounded-xl bg-[#141C27]/95 border border-[#2A3649] p-3.5 shadow-md backdrop-blur-md transition-all duration-300">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>{currentStep.card1.eyebrow}</span>
              {currentStep.card1.check && (
                <Check className="w-3.5 h-3.5 text-slate-300 stroke-[2.5]" />
              )}
            </div>
            <div className="text-sm font-bold text-white mt-1 truncate">
              {currentStep.card1.title}
            </div>
            {/* Underline progress bar */}
            <div className="w-full h-[2px] bg-slate-700/80 rounded-full mt-2.5 overflow-hidden">
              <div className="h-full bg-slate-200 w-full" />
            </div>
          </div>

          {/* Card 2: Cloud / Cloud Service */}
          <div className="rounded-xl bg-[#141C27]/95 border border-[#2A3649] p-3.5 shadow-md backdrop-blur-md transition-all duration-300">
            <div className="text-[11px] text-slate-400 font-medium">
              {currentStep.card2.eyebrow}
            </div>
            <div className="text-sm font-bold text-white mt-1 truncate">
              {currentStep.card2.title}
            </div>
            <div className="text-[11px] text-slate-400 mt-1 truncate font-medium">
              {currentStep.card2.subtext}
            </div>
          </div>

          {/* Card 3: Website / Property Website / Omnia Platform */}
          <div className="rounded-xl bg-[#141C27]/95 border border-[#2A3649] p-3.5 shadow-md backdrop-blur-md transition-all duration-300">
            <div className="text-[11px] text-slate-400 font-medium">
              {currentStep.card3.eyebrow}
            </div>
            <div className="text-sm font-bold text-white mt-1 truncate">
              {currentStep.card3.title}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-1 truncate font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Health check</span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    targetElement
  );
};

export default Omnia3DWorkflowRightSide;
