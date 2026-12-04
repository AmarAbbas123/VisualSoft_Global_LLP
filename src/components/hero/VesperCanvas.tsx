'use client';

import React, { useEffect, useRef, useCallback, useState } from 'react';
import { vesperAudio } from './audioEngine';

export type KineticMode = 'orb' | 'galaxy' | 'synapse';

export interface KineticParams {
  speed: number;
  turbulence: number;
  magneticPull: number;
  colorBias: number; // 0 = full mint, 0.5 = balanced, 1 = full brand blue (#233DFF)
  particleCount: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  tx: number;
  ty: number;
  tz: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  baseSize: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  phase: number;
  clusterId?: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

export interface VesperCanvasProps {
  mode?: KineticMode;
  params?: Partial<KineticParams>;
  onFpsUpdate?: (fps: number, particleCount: number) => void;
  onModeChange?: (mode: KineticMode) => void;
  className?: string;
  interactive?: boolean;
  autoMotion?: boolean; // Autonomous kinetic motion without mouse
  autoCycle?: boolean; // Automatically cycle through orb -> galaxy -> synapse on time
  cycleInterval?: number; // ms per mode (default 7500ms)
  rightBiased?: boolean; // Positions focal center on the right side on wide viewports
  interactiveTarget?: HTMLElement | null; // e.g. #hero to listen for pointer events across the whole hero section
}

const DEFAULT_PARAMS: KineticParams = {
  speed: 1.0,
  turbulence: 0.45,
  magneticPull: 1.1,
  colorBias: 0.5,
  particleCount: 1250,
};

const MODES: KineticMode[] = ['orb', 'galaxy', 'synapse'];

export const VesperCanvas: React.FC<VesperCanvasProps> = ({
  mode: controlledMode,
  params: customParams,
  onFpsUpdate,
  onModeChange,
  className = '',
  interactive = true,
  autoMotion = true,
  autoCycle = true,
  cycleInterval = 7500,
  rightBiased = true,
  interactiveTarget,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const shockwavesRef = useRef<Shockwave[]>([]);

  // Mouse & Autonomous focus tracking
  const mouseRef = useRef({ x: -9999, y: -9999, isDown: false, vx: 0, vy: 0, px: 0, py: 0 });
  const focalRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0 });
  const lastUserInteractionRef = useRef<number>(0);
  const lastAutoShockwaveRef = useRef<number>(0);
  const lastModeCycleRef = useRef<number>(performance.now());

  // Active mode state (internal or controlled)
  const [internalMode, setInternalMode] = useState<KineticMode>(controlledMode || 'orb');
  const activeMode = controlledMode || internalMode;
  const activeModeRef = useRef<KineticMode>(activeMode);
  activeModeRef.current = activeMode;

  const timeRef = useRef(0);
  const fpsTrackerRef = useRef({ frames: 0, lastTime: performance.now(), currentFps: 60 });

  const params: KineticParams = { ...DEFAULT_PARAMS, ...customParams };
  const paramsRef = useRef(params);
  paramsRef.current = params;

  // Generate target coordinates based on active mode
  const computeTargets = useCallback(
    (count: number, currentMode: KineticMode, width: number, height: number): Particle[] => {
      const particles: Particle[] = [];
      // On wide screens (desktop), bias center towards the right side (68%) to frame the hero layout
      const cx = rightBiased && width >= 1024 ? width * 0.68 : width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * (rightBiased && width >= 1024 ? 0.36 : 0.32);

      for (let i = 0; i < count; i++) {
        let tx = 0;
        let ty = 0;
        let tz = 0;
        const phase = Math.random() * Math.PI * 2;

        if (currentMode === 'orb') {
          // Fibonacci sphere distribution
          const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const r = baseRadius * (0.8 + Math.random() * 0.28);

          tx = cx + r * Math.sin(phi) * Math.cos(theta);
          ty = cy + r * Math.sin(phi) * Math.sin(theta);
          tz = r * Math.cos(phi);
        } else if (currentMode === 'galaxy') {
          // 2-arm logarithmic spiral galaxy with core bulge
          const arm = i % 2 === 0 ? 0 : Math.PI;
          const distRatio = Math.pow(Math.random(), 1.5);
          const dist = distRatio * baseRadius * 1.45;
          const angle = arm + distRatio * 5.2 + (Math.random() - 0.5) * 0.45;

          tx = cx + Math.cos(angle) * dist;
          ty = cy + Math.sin(angle) * dist * 0.45; // Tilt perspective
          tz = (Math.random() - 0.5) * baseRadius * 0.35 * (1 - distRatio * 0.6);
        } else {
          // 'synapse': Neural brain structure with 8 key cluster centers
          const clusterCount = 8;
          const clusterId = i % clusterCount;
          const clusterAngle = (clusterId / clusterCount) * Math.PI * 2;
          const clusterDist = baseRadius * (0.45 + (clusterId % 3) * 0.2);
          const clusterCenterX = cx + Math.cos(clusterAngle) * clusterDist;
          const clusterCenterY = cy + Math.sin(clusterAngle) * clusterDist * 0.8;
          const clusterCenterZ = Math.sin(clusterAngle * 2) * (baseRadius * 0.3);

          const isFilament = Math.random() > 0.65;
          if (isFilament) {
            const nextClusterId = (clusterId + 1 + Math.floor(Math.random() * 2)) % clusterCount;
            const nextAngle = (nextClusterId / clusterCount) * Math.PI * 2;
            const nextDist = baseRadius * (0.45 + (nextClusterId % 3) * 0.2);
            const nX = cx + Math.cos(nextAngle) * nextDist;
            const nY = cy + Math.sin(nextAngle) * nextDist * 0.8;
            const nZ = Math.sin(nextAngle * 2) * (baseRadius * 0.3);

            const lerp = Math.random();
            tx = clusterCenterX + (nX - clusterCenterX) * lerp + (Math.random() - 0.5) * 25;
            ty = clusterCenterY + (nY - clusterCenterY) * lerp + (Math.random() - 0.5) * 25;
            tz = clusterCenterZ + (nZ - clusterCenterZ) * lerp + (Math.random() - 0.5) * 20;
          } else {
            const spread = 55 + Math.random() * 45;
            tx = clusterCenterX + (Math.random() - 0.5) * spread;
            ty = clusterCenterY + (Math.random() - 0.5) * spread;
            tz = clusterCenterZ + (Math.random() - 0.5) * spread;
          }
        }

        // Color interpolation based on colorBias & position
        const colorFactor = (i / count + params.colorBias) % 1;
        const isMint = colorFactor < 0.5;
        const mintWeight = isMint ? 1 - colorFactor * 2 : 0;
        const blueWeight = isMint ? colorFactor * 2 : 1;

        // Mint: rgb(56, 248, 172) -> Brand Blue #233DFF: rgb(35, 61, 255)
        const rVal = Math.floor(56 * mintWeight + 35 * blueWeight);
        const gVal = Math.floor(248 * mintWeight + 61 * blueWeight);
        const bVal = Math.floor(172 * mintWeight + 255 * blueWeight);

        const baseSize = 1.0 + Math.random() * 1.8;

        particles.push({
          x: tx + (Math.random() - 0.5) * 100,
          y: ty + (Math.random() - 0.5) * 100,
          z: tz,
          tx,
          ty,
          tz,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          vz: 0,
          size: baseSize,
          baseSize,
          r: rVal,
          g: gVal,
          b: bVal,
          alpha: 0.35 + Math.random() * 0.55,
          phase,
          clusterId: i % 8,
        });
      }

      return particles;
    },
    [params.colorBias, rightBiased]
  );

  // Initialize or retarget particles when activeMode or particleCount changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.clientWidth || window.innerWidth || 800;
    const height = canvas.clientHeight || window.innerHeight || 600;

    if (particlesRef.current.length === 0 || particlesRef.current.length !== params.particleCount) {
      particlesRef.current = computeTargets(params.particleCount, activeMode, width, height);
    } else {
      // Retarget existing particles smoothly for seamless transformation!
      const newTargets = computeTargets(params.particleCount, activeMode, width, height);
      for (let i = 0; i < particlesRef.current.length; i++) {
        if (newTargets[i]) {
          particlesRef.current[i].tx = newTargets[i].tx;
          particlesRef.current[i].ty = newTargets[i].ty;
          particlesRef.current[i].tz = newTargets[i].tz;
        }
      }
    }
  }, [activeMode, params.particleCount, computeTargets]);

  // Main rendering loop with Automated Motion & Automatic Mode Cycling on Time
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      if (particlesRef.current.length > 0) {
        const newTargets = computeTargets(particlesRef.current.length, activeModeRef.current, rect.width, rect.height);
        for (let i = 0; i < particlesRef.current.length; i++) {
          if (newTargets[i]) {
            particlesRef.current[i].tx = newTargets[i].tx;
            particlesRef.current[i].ty = newTargets[i].ty;
            particlesRef.current[i].tz = newTargets[i].tz;
          }
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      const cx = rightBiased && width >= 1024 ? width * 0.68 : width / 2;
      const cy = height / 2;
      const now = performance.now();

      timeRef.current += 0.016 * paramsRef.current.speed;
      const t = timeRef.current;

      // Track FPS
      fpsTrackerRef.current.frames++;
      if (now - fpsTrackerRef.current.lastTime >= 1000) {
        const calculatedFps = Math.round((fpsTrackerRef.current.frames * 1000) / (now - fpsTrackerRef.current.lastTime));
        fpsTrackerRef.current.currentFps = calculatedFps;
        fpsTrackerRef.current.frames = 0;
        fpsTrackerRef.current.lastTime = now;
        if (onFpsUpdate) {
          onFpsUpdate(calculatedFps, particlesRef.current.length);
        }
      }

      // Automated mode cycling on time (cycles orb -> galaxy -> synapse -> orb every cycleInterval)
      if (autoCycle && !controlledMode && now - lastModeCycleRef.current >= cycleInterval) {
        lastModeCycleRef.current = now;
        const currentIndex = MODES.indexOf(activeModeRef.current);
        const nextMode = MODES[(currentIndex + 1) % MODES.length];
        activeModeRef.current = nextMode;
        setInternalMode(nextMode);
        if (onModeChange) onModeChange(nextMode);

        const newTargets = computeTargets(particlesRef.current.length, nextMode, width, height);
        for (let i = 0; i < particlesRef.current.length; i++) {
          if (newTargets[i]) {
            particlesRef.current[i].tx = newTargets[i].tx;
            particlesRef.current[i].ty = newTargets[i].ty;
            particlesRef.current[i].tz = newTargets[i].tz;
          }
        }
      }

      // Clear transparently
      ctx.clearRect(0, 0, width, height);

      // Ambient radial depth aura behind simulation
      const glowGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.min(width, height) * 0.5);
      glowGrad.addColorStop(0, 'rgba(56, 248, 172, 0.055)');
      glowGrad.addColorStop(0.4, 'rgba(35, 61, 255, 0.055)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // Automated periodic shockwave (every 6s in automation)
      if (autoMotion && now - lastAutoShockwaveRef.current > 6000) {
        lastAutoShockwaveRef.current = now;
        const autoShockAngle = t * 0.6;
        const autoShockDist = Math.min(width, height) * 0.16;
        shockwavesRef.current.push({
          x: cx + Math.cos(autoShockAngle) * autoShockDist,
          y: cy + Math.sin(autoShockAngle) * autoShockDist,
          radius: 6,
          maxRadius: Math.min(width, height) * 0.65,
          strength: 0.65,
        });
      }

      // Update and draw shockwaves
      for (let s = shockwavesRef.current.length - 1; s >= 0; s--) {
        const sw = shockwavesRef.current[s];
        sw.radius += 9.5;
        sw.strength *= 0.94;

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 248, 172, ${sw.strength * 0.35})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (sw.radius > sw.maxRadius || sw.strength < 0.01) {
          shockwavesRef.current.splice(s, 1);
        }
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      mouse.vx = mouse.x - mouse.px;
      mouse.vy = mouse.y - mouse.py;
      mouse.px = mouse.x;
      mouse.py = mouse.y;

      // AUTOMATION FOCAL POINT
      // If user hovers with mouse, follow user mouse.
      // Otherwise in automation mode, glide continuously in a celestial Lissajous orbit around cx, cy!
      const isUserHovering = interactive && (now - lastUserInteractionRef.current < 2000) && mouse.x > -1000;

      let targetFocalX: number;
      let targetFocalY: number;
      let targetFocalVx: number;
      let targetFocalVy: number;
      let focalInfluence: number;

      if (isUserHovering) {
        targetFocalX = mouse.x;
        targetFocalY = mouse.y;
        targetFocalVx = mouse.vx;
        targetFocalVy = mouse.vy;
        focalInfluence = 190;
      } else if (autoMotion) {
        // Continuous smooth orbital path
        const autoTime = t * 0.8;
        const orbitRadiusX = rightBiased && width >= 1024 ? width * 0.22 : width * 0.32;
        const orbitRadiusY = height * 0.26;
        targetFocalX = cx + Math.sin(autoTime * 1.1) * orbitRadiusX + Math.cos(autoTime * 1.9) * (width * 0.08);
        targetFocalY = cy + Math.cos(autoTime * 0.8) * orbitRadiusY + Math.sin(autoTime * 1.5) * (height * 0.07);
        targetFocalVx = Math.cos(autoTime * 1.1) * 0.015 * orbitRadiusX;
        targetFocalVy = -Math.sin(autoTime * 0.8) * 0.015 * orbitRadiusY;
        focalInfluence = 175;
      } else {
        targetFocalX = -9999;
        targetFocalY = -9999;
        targetFocalVx = 0;
        targetFocalVy = 0;
        focalInfluence = 0;
      }

      // Smooth focal interpolation
      if (focalRef.current.x < -1000 && targetFocalX > -1000) {
        focalRef.current.x = targetFocalX;
        focalRef.current.y = targetFocalY;
      } else if (targetFocalX > -1000) {
        focalRef.current.x += (targetFocalX - focalRef.current.x) * 0.08;
        focalRef.current.y += (targetFocalY - focalRef.current.y) * 0.08;
        focalRef.current.vx = targetFocalVx;
        focalRef.current.vy = targetFocalVy;
      }

      // Rotation angles for 3D depth
      const currentActiveMode = activeModeRef.current;
      const rotY = t * 0.25;
      const sinY = Math.sin(rotY);
      const cosY = Math.cos(rotY);

      // Synapse connection lines (drawn during synaptic mode)
      if (currentActiveMode === 'synapse') {
        ctx.lineWidth = 0.6;
        const maxDist = 62;
        const maxDistSq = maxDist * maxDist;
        const sampleStep = 4;

        for (let i = 0; i < particles.length; i += sampleStep) {
          const p1 = particles[i];
          for (let j = i + sampleStep; j < Math.min(i + 24, particles.length); j += sampleStep) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxDistSq) {
              const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.28;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(35, 61, 255, ${alpha * 1.2})`;
              ctx.stroke();
            }
          }
        }
      }

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let targetX = p.tx;
        let targetY = p.ty;
        let targetZ = p.tz;

        if (currentActiveMode === 'orb') {
          const breath = 1 + Math.sin(t * 1.5 + p.phase) * 0.08 * (1 + paramsRef.current.turbulence);
          const dx = p.tx - cx;
          const dy = p.ty - cy;
          targetX = cx + dx * breath;
          targetY = cy + dy * breath;
          targetZ = p.tz * breath;

          const relX = targetX - cx;
          const relZ = targetZ;
          const rotZ = relZ * cosY - relX * sinY;
          const rotatedX = relX * cosY + relZ * sinY;

          targetX = cx + rotatedX;
          targetZ = rotZ;
        } else if (currentActiveMode === 'galaxy') {
          const dx = p.tx - cx;
          const dy = p.ty - cy;
          const r = Math.sqrt(dx * dx + dy * dy);
          const currentAngle = Math.atan2(dy, dx) + (140 / (r + 40)) * 0.015 * paramsRef.current.speed;
          targetX = cx + Math.cos(currentAngle) * r;
          targetY = cy + Math.sin(currentAngle) * r;
          targetZ = p.tz + Math.sin(t * 2 + p.phase) * 15 * paramsRef.current.turbulence;
        } else {
          // Synaptic electrical agitation
          const jitter = Math.sin(t * 3 + p.phase) * 6 * paramsRef.current.turbulence;
          targetX = p.tx + jitter;
          targetY = p.ty + Math.cos(t * 2.5 + p.phase) * 6 * paramsRef.current.turbulence;
        }

        // Spring physics
        const springK = 0.045;
        const damping = 0.88;

        const fx = (targetX - p.x) * springK;
        const fy = (targetY - p.y) * springK;
        const fz = (targetZ - p.z) * springK;

        p.vx = (p.vx + fx) * damping;
        p.vy = (p.vy + fy) * damping;
        p.vz = (p.vz + fz) * damping;

        // Autonomous undulating flow wave
        if (autoMotion) {
          const wave = Math.sin(t * 1.6 + p.phase * 0.5) * 0.18;
          p.vx += Math.cos(t * 0.9 + p.phase) * wave;
          p.vy += Math.sin(t * 0.9 + p.phase) * wave;
        }

        // Shockwaves
        for (let s = 0; s < shockwavesRef.current.length; s++) {
          const sw = shockwavesRef.current[s];
          const sdx = p.x - sw.x;
          const sdy = p.y - sw.y;
          const sdist = Math.sqrt(sdx * sdx + sdy * sdy) || 1;
          const diff = Math.abs(sdist - sw.radius);

          if (diff < 35) {
            const push = (1 - diff / 35) * sw.strength * 18;
            p.vx += (sdx / sdist) * push;
            p.vy += (sdy / sdist) * push;
          }
        }

        // Focal warp (Autonomous OR Mouse Hover)
        if (focalInfluence > 0 && focalRef.current.x > -1000) {
          const fdx = p.x - focalRef.current.x;
          const fdy = p.y - focalRef.current.y;
          const fdist = Math.sqrt(fdx * fdx + fdy * fdy) || 1;

          if (fdist < focalInfluence) {
            const factor = 1 - fdist / focalInfluence;
            const force = factor * paramsRef.current.magneticPull * 3.4;
            p.vx += (fdx / fdist) * force + (focalRef.current.vx * 0.12);
            p.vy += (fdy / fdist) * force + (focalRef.current.vy * 0.12);
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        const depthScale = Math.max(0.4, (p.z + 200) / 300);
        const radius = Math.max(0.6, p.size * depthScale);
        const alpha = Math.min(1, Math.max(0.12, p.alpha * depthScale));

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha})`;
        ctx.fill();

        if (radius > 1.8 && alpha > 0.45) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha * 0.16})`;
          ctx.fill();
        }
      }

      ctx.restore();
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [controlledMode, autoMotion, autoCycle, cycleInterval, computeTargets, onFpsUpdate, onModeChange, interactive, rightBiased]);

  // Pointer event handlers on canvas itself
  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.x = e.clientX - rect.left;
    mouseRef.current.y = e.clientY - rect.top;
    lastUserInteractionRef.current = performance.now();
  };

  const handlePointerLeave = () => {
    mouseRef.current.x = -9999;
    mouseRef.current.y = -9999;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    shockwavesRef.current.push({
      x,
      y,
      radius: 5,
      maxRadius: Math.max(rect.width, rect.height) * 0.7,
      strength: 1.0,
    });

    vesperAudio.triggerImpulseChime();
    lastUserInteractionRef.current = performance.now();
  };

  // External element pointer listener (when canvas is background of #hero)
  useEffect(() => {
    if (!interactiveTarget || !interactive) return;
    const target = interactiveTarget;

    const onPointerMove = (e: PointerEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      lastUserInteractionRef.current = performance.now();
    };

    const onPointerLeave = () => {
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    };

    const onHeroClick = (e: MouseEvent) => {
      const targetElement = e.target as HTMLElement;
      // Don't intercept clicks on buttons or links
      if (targetElement.closest('button, a, input, [role="button"]')) return;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      shockwavesRef.current.push({
        x,
        y,
        radius: 5,
        maxRadius: Math.max(rect.width, rect.height) * 0.7,
        strength: 1.0,
      });

      vesperAudio.triggerImpulseChime();
      lastUserInteractionRef.current = performance.now();
    };

    target.addEventListener('pointermove', onPointerMove, { passive: true });
    target.addEventListener('pointerleave', onPointerLeave);
    target.addEventListener('click', onHeroClick);

    return () => {
      target.removeEventListener('pointermove', onPointerMove);
      target.removeEventListener('pointerleave', onPointerLeave);
      target.removeEventListener('click', onHeroClick);
    };
  }, [interactiveTarget, interactive]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        data-vesper-canvas="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        className="w-full h-full block cursor-crosshair touch-none select-none pointer-events-auto"
      />
    </div>
  );
};

export default VesperCanvas;
