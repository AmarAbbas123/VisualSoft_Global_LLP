'use client';

import React, { useCallback, useRef, useState } from 'react';
import { Sparkles, RotateCcw, ArrowDown } from 'lucide-react';
import { VesperCanvas, KineticMode, KineticParams } from './VesperCanvas';

/**
 * Self-contained hero section.
 * Drop it in and render <HeroSection /> — no props required.
 */
export const HeroSection: React.FC = () => {
  const [mode, setMode] = useState<KineticMode>('orb');
  const [fps, setFps] = useState(60);
  const [particleCount, setParticleCount] = useState(1100);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const [params, setParams] = useState<KineticParams>({
    speed: 1.0,
    turbulence: 0.4,
    magneticPull: 1.0,
    colorBias: 0.5,
    particleCount: 1100,
  });

  const handleFpsUpdate = useCallback((nextFps: number, nodes: number) => {
    setFps(nextFps);
    setParticleCount(nodes);
  }, []);

  const triggerImpulse = () => {
    // Dispatch a synthetic click in the center of the hero canvas
    const canvas =
      canvasContainerRef.current?.querySelector('canvas') ||
      document.querySelector('canvas[data-vesper-canvas="true"]');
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

  return (
    <section
      id="kinetic-core"
      className="w-full bg-[#06070a] text-zinc-100 overflow-hidden relative border-t border-zinc-900/80"
    >
      <div className="relative pt-20 pb-16 lg:pt-28 lg:pb-24 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-center">
        {/* Editorial Kicker */}
        <div className="flex items-center gap-2 text-xs font-medium text-emerald-400/90 mb-4 tracking-wider uppercase">
          <span>Vesper Kinetic Architecture</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span className="text-zinc-400">Layers Inspiration</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span className="text-zinc-400">WebGL & Canvas Continuum</span>
        </div>

        {/* Marquee Headline */}
        <h2
          className="text-center font-bold tracking-tight text-zinc-100 text-3xl sm:text-5xl lg:text-6xl max-w-4xl leading-[1.12]"
          style={{ textWrap: 'balance' }}
        >
          The living intelligence layer for digital kinetic architecture.
        </h2>

        {/* Description Prose */}
        <p className="mt-5 text-center text-zinc-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          A luminescent cloud of mint and blue light that breathes as an orb, expands into a spiral galaxy, and morphs into synaptic intelligence with zero-latency physics.
        </p>

        {/* Interactive Mode Switcher */}
        <div className="mt-8 flex items-center p-1.5 rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-2xl backdrop-blur-md overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setMode('orb')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
              mode === 'orb'
                ? 'bg-emerald-400 text-zinc-950 shadow-[0_0_15px_rgba(56,248,172,0.35)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            01. Breathing Orb
          </button>
          <button
            type="button"
            onClick={() => setMode('galaxy')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
              mode === 'galaxy'
                ? 'bg-gradient-to-r from-emerald-400 to-[#233DFF] text-white shadow-[0_0_15px_rgba(35,61,255,0.4)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            02. Spiral Galaxy
          </button>
          <button
            type="button"
            onClick={() => setMode('synapse')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
              mode === 'synapse'
                ? 'bg-[#233DFF] text-white shadow-[0_0_15px_rgba(35,61,255,0.45)]'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
            }`}
          >
            03. Synaptic Brain
          </button>
        </div>

        {/* Interactive Core Canvas Container */}
        <div
          ref={canvasContainerRef}
          className="relative mt-8 w-full max-w-5xl h-[420px] sm:h-[500px] lg:h-[560px] rounded-2xl border border-zinc-800/80 bg-[#07090f]/90 overflow-hidden shadow-2xl group"
        >
          <VesperCanvas
            mode={mode}
            params={params}
            onFpsUpdate={handleFpsUpdate}
            className="w-full h-full"
          />

          {/* Real-time Interaction Hint & HUD */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none flex flex-col gap-1 text-[11px] font-mono text-zinc-400 bg-zinc-950/70 p-3 rounded-lg border border-zinc-800/70 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">ACTIVE STATE</span>
              <span className="text-emerald-400 uppercase font-semibold">{mode}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">COMPUTE</span>
              <span className="text-zinc-200 tabular-nums">{fps} FPS</span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-200 tabular-nums">{particleCount.toLocaleString()} NODES</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-zinc-500">DISPERSION</span>
              <span className="text-[#52B7FF] tabular-nums">{params.turbulence.toFixed(2)}x</span>
            </div>
          </div>

          {/* Live Action Overlay Controls */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={triggerImpulse}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900/90 text-zinc-200 border border-zinc-700/80 hover:border-emerald-500/60 hover:text-emerald-300 transition-all shadow-lg active:scale-95"
              title="Trigger particle kinetic burst"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Burst Impulse</span>
            </button>

            <button
              type="button"
              onClick={toggleGravitation}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900/90 text-zinc-200 border border-zinc-700/80 hover:border-[#233DFF]/60 hover:text-[#52B7FF] transition-all shadow-lg active:scale-95"
              title="Toggle cursor attraction or repulsion"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#52B7FF]" />
              <span>{params.magneticPull > 0 ? 'Repel Field' : 'Attract Field'}</span>
            </button>
          </div>

          {/* Interactive Pointer Instruction Badge */}
          <div className="absolute bottom-4 left-4 z-20 hidden sm:flex items-center gap-2 text-xs text-zinc-400 bg-zinc-950/60 px-3 py-1.5 rounded-lg border border-zinc-800/60 backdrop-blur-sm pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Move cursor to warp field · Click anywhere to emit shockwave</span>
          </div>
        </div>

        {/* Quantitative Strip */}
        <div className="w-full max-w-5xl grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-zinc-800/80">
          <div>
            <div className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-zinc-100">
              60.0 <span className="text-xs text-emerald-400 font-sans font-medium">FPS</span>
            </div>
            <div className="text-xs text-zinc-500 mt-1">Sustained Compositor Refresh</div>
          </div>

          <div>
            <div className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-zinc-100">
              &lt; 0.8 <span className="text-xs text-[#52B7FF] font-sans font-medium">MS</span>
            </div>
            <div className="text-xs text-zinc-500 mt-1">Physics Frame Step Latency</div>
          </div>

          <div>
            <div className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-zinc-100">
              100% <span className="text-xs text-emerald-400 font-sans font-medium">VECTOR</span>
            </div>
            <div className="text-xs text-zinc-500 mt-1">Resolution-Independent Mesh</div>
          </div>

          <div>
            <div className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-zinc-100">
              0 <span className="text-xs text-[#52B7FF] font-sans font-medium">DEPENDENCIES</span>
            </div>
            <div className="text-xs text-zinc-500 mt-1">Native Hardware Accelerated</div>
          </div>
        </div>

        {/* Quick Scroll Indicator */}
        <a
          href="#technology-partners"
          className="mt-8 flex items-center gap-2 text-xs text-zinc-400 hover:text-emerald-300 transition-colors"
        >
          <span>Explore kinetic capabilities</span>
          <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
        </a>
      </div>
    </section>
  );
};
export default HeroSection;

