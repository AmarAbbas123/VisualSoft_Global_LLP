'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles, RotateCcw, Play, Pause } from 'lucide-react';
import { VesperCanvas, KineticMode, KineticParams } from './VesperCanvas';

const MODES: KineticMode[] = ['orb', 'galaxy', 'synapse'];
const CYCLE_DURATION = 7500; // 7.5 seconds per animation mode

export const HeroKineticRightSide: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);

  const [mode, setMode] = useState<KineticMode>('orb');
  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [fps, setFps] = useState(60);
  const [particleCount, setParticleCount] = useState(1200);

  const [params, setParams] = useState<KineticParams>({
    speed: 1.0,
    turbulence: 0.45,
    magneticPull: 1.0,
    colorBias: 0.5,
    particleCount: 1200,
  });

  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const cycleStartTimeRef = useRef<number>(Date.now());
  const progressAnimRef = useRef<number | null>(null);

  // Mount into the right side of the hero section (.HeroSection_artwork__yAs63)
  useEffect(() => {
    setMounted(true);

    const findAndMountTarget = () => {
      const artwork = document.querySelector<HTMLElement>('.HeroSection_artwork__yAs63');
      if (!artwork) return false;

      // Hide the legacy SVG animation container so the kinetic canvas takes over the right side
      const legacySvg = artwork.querySelector<HTMLElement>('.HomeHeroAnimation_container__jdCXx');
      if (legacySvg) {
        legacySvg.style.display = 'none';
      }

      artwork.style.position = 'relative';
      artwork.style.width = '100%';
      artwork.style.minHeight = '480px';
      artwork.style.display = 'flex';
      artwork.style.alignItems = 'center';
      artwork.style.justifyContent = 'center';

      // Find or create our portal mount div
      let mountEl = document.getElementById('hero-kinetic-right-mount');
      if (!mountEl) {
        mountEl = document.createElement('div');
        mountEl.id = 'hero-kinetic-right-mount';
        mountEl.style.width = '100%';
        mountEl.style.height = '100%';
        mountEl.style.display = 'flex';
        mountEl.style.alignItems = 'center';
        mountEl.style.justifyContent = 'center';
        artwork.appendChild(mountEl);
      }

      setTargetElement(mountEl);
      return true;
    };

    if (!findAndMountTarget()) {
      const interval = setInterval(() => {
        if (findAndMountTarget()) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }
  }, []);

  // Automatic time-based mode rotation
  useEffect(() => {
    if (!isAutoCycling) {
      setProgress(0);
      return;
    }

    cycleStartTimeRef.current = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - cycleStartTimeRef.current;
      const pct = Math.min(100, (elapsed / CYCLE_DURATION) * 100);
      setProgress(pct);

      if (elapsed >= CYCLE_DURATION) {
        // Automatically switch to the next animation mode over time!
        setMode(prevMode => {
          const currentIndex = MODES.indexOf(prevMode);
          const nextIndex = (currentIndex + 1) % MODES.length;
          return MODES[nextIndex];
        });
        cycleStartTimeRef.current = Date.now();
      }

      progressAnimRef.current = requestAnimationFrame(updateProgress);
    };

    progressAnimRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (progressAnimRef.current) {
        cancelAnimationFrame(progressAnimRef.current);
      }
    };
  }, [isAutoCycling, mode]);

  const handleFpsUpdate = useCallback((nextFps: number, nodes: number) => {
    setFps(nextFps);
    setParticleCount(nodes);
  }, []);

  const triggerImpulse = () => {
    const canvas = canvasContainerRef.current?.querySelector('canvas');
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const clickEvent = new MouseEvent('click', {
        clientX: rect.left + rect.width / 2,
        clientY: rect.top + rect.height / 2,
        bubbles: true,
      });
      canvas.dispatchEvent(clickEvent);
    }
  };

  const toggleGravitation = () => {
    setParams(prev => ({
      ...prev,
      magneticPull: prev.magneticPull > 0 ? -1.2 : 1.2,
    }));
  };

  const handleSelectMode = (newMode: KineticMode) => {
    setMode(newMode);
    cycleStartTimeRef.current = Date.now();
    setProgress(0);
  };

  const toggleAutoCycle = () => {
    setIsAutoCycling(prev => !prev);
  };

  if (!mounted || !targetElement) return null;

  return createPortal(
    <div
      ref={canvasContainerRef}
      className="relative w-full max-w-[640px] h-[460px] sm:h-[520px] lg:h-[560px] rounded-2xl border border-zinc-800/80 bg-[#07090f]/95 overflow-hidden shadow-2xl group select-none backdrop-blur-xl"
      style={{
        boxShadow:
          '0 0 50px -10px rgba(56, 248, 172, 0.12), 0 20px 40px -15px rgba(0, 0, 0, 0.7)',
      }}
    >
      {/* 1. Automated Dynamic Progress Bar for Mode Cycling */}
      {isAutoCycling && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-zinc-800/60 z-30 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-[#233DFF] transition-all ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* 2. Interactive Kinetic Canvas (Autonomous Motion + Mouse Hover) */}
      <VesperCanvas
        mode={mode}
        params={params}
        onFpsUpdate={handleFpsUpdate}
        autoMotion={true}
        autoCycle={false}
        className="w-full h-full"
      />

      {/* 3. Top Telemetry HUD */}
      <div className="absolute top-4 left-4 z-20 pointer-events-none flex flex-col gap-1 text-[11px] font-mono text-zinc-400 bg-zinc-950/70 p-2.5 sm:p-3 rounded-lg border border-zinc-800/70 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="text-zinc-500">ACTIVE STATE</span>
          <span className="text-emerald-400 uppercase font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {mode}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="text-zinc-500">COMPUTE</span>
          <span className="text-zinc-200 tabular-nums">{fps} FPS</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-200 tabular-nums">{particleCount.toLocaleString()} NODES</span>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="text-zinc-500">CYCLE</span>
          <span className="text-[#52B7FF] tabular-nums">
            {isAutoCycling
              ? `${Math.max(1, Math.ceil(((100 - progress) / 100) * (CYCLE_DURATION / 1000)))}s AUTO`
              : 'PAUSED'}
          </span>
        </div>
      </div>

      {/* 4. Top-Right Mode Switcher Pills */}
      <div className="absolute top-4 right-4 z-20 flex items-center p-1 rounded-xl bg-zinc-950/80 border border-zinc-800/80 backdrop-blur-md shadow-lg text-[11px]">
        <button
          type="button"
          onClick={() => handleSelectMode('orb')}
          className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap font-medium ${
            mode === 'orb'
              ? 'bg-emerald-400 text-zinc-950 font-semibold shadow-[0_0_12px_rgba(56,248,172,0.4)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
          }`}
          title="01. Breathing Orb"
        >
          Orb
        </button>
        <button
          type="button"
          onClick={() => handleSelectMode('galaxy')}
          className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap font-medium ${
            mode === 'galaxy'
              ? 'bg-gradient-to-r from-emerald-400 to-[#233DFF] text-white font-semibold shadow-[0_0_12px_rgba(35,61,255,0.4)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
          }`}
          title="02. Spiral Galaxy"
        >
          Galaxy
        </button>
        <button
          type="button"
          onClick={() => handleSelectMode('synapse')}
          className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap font-medium ${
            mode === 'synapse'
              ? 'bg-[#233DFF] text-white font-semibold shadow-[0_0_12px_rgba(35,61,255,0.45)]'
              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
          }`}
          title="03. Synaptic Brain"
        >
          Synapse
        </button>
      </div>

      {/* 5. Bottom Controls: Burst Impulse, Attract/Repel & Auto-Cycle Toggle */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={triggerImpulse}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-zinc-900/90 text-zinc-200 border border-zinc-700/80 hover:border-emerald-500/60 hover:text-emerald-300 transition-all shadow-lg active:scale-95"
          title="Trigger particle kinetic burst"
        >
          <Sparkles className="w-3 h-3 text-emerald-400" />
          <span className="hidden sm:inline">Burst</span>
        </button>

        <button
          type="button"
          onClick={toggleGravitation}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-zinc-900/90 text-zinc-200 border border-zinc-700/80 hover:border-[#233DFF]/60 hover:text-[#52B7FF] transition-all shadow-lg active:scale-95"
          title="Toggle cursor attraction or repulsion"
        >
          <RotateCcw className="w-3 h-3 text-[#52B7FF]" />
          <span className="hidden sm:inline">{params.magneticPull > 0 ? 'Repel' : 'Attract'}</span>
        </button>

        <button
          type="button"
          onClick={toggleAutoCycle}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all shadow-lg active:scale-95 border ${
            isAutoCycling
              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60'
              : 'bg-zinc-900/90 text-zinc-400 border-zinc-700/80 hover:text-zinc-200'
          }`}
          title={
            isAutoCycling
              ? 'Auto mode cycling active (Click to Pause)'
              : 'Auto mode cycling paused (Click to Resume)'
          }
        >
          {isAutoCycling ? (
            <>
              <Pause className="w-3 h-3 text-emerald-400" />
              <span>Auto</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 text-zinc-400" />
              <span>Auto</span>
            </>
          )}
        </button>
      </div>

      {/* 6. Pointer Instruction Badge (Left Bottom) */}
      <div className="absolute bottom-4 left-4 z-20 hidden md:flex items-center gap-2 text-[11px] text-zinc-400 bg-zinc-950/60 px-3 py-1.5 rounded-lg border border-zinc-800/60 backdrop-blur-sm pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>Auto-morphing · Hover to warp</span>
      </div>
    </div>,
    targetElement
  );
};

export default HeroKineticRightSide;

