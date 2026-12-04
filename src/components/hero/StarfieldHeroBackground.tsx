'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { CopyShader } from 'three/examples/jsm/shaders/CopyShader.js';
import { GammaCorrectionShader } from 'three/examples/jsm/shaders/GammaCorrectionShader.js';

/**
 * Starfield Close 3D Scene - Next.js Native Component
 *
 * Configured with VisualSoft brand colors:
 * - Rich Electric Blue (#233DFF), Luminescent Cyan (#00D2FF), and Deep Indigo (#6366F1)
 * - Zero white glare so white hero copy remains 100% sharp and readable
 * - Directional text-protection gradient scrim on the left half
 * - Barrel-roll spin & steady tunnel drift
 * - Autonomous motion (no mouse needed) + reactive mouse steer & repulsion
 * - Scroll push camera dive down the tunnel
 */
const CONFIG = {
  bgColor: '#060B18', // rich deep midnight navy
  flameColor: '#00D2FF', // electric cyan flame
  flameColor2: '#233DFF', // VisualSoft brand blue
  flameAmt: 0.18,
  colorA: '#233DFF', // signature brand blue
  colorB: '#00D2FF', // luminescent cyan
  colorC: '#6366F1', // deep cosmic indigo
  opacity: 0.9,
  pointSize: 34,
  brightness: 0.95,
  drift: 2.35,
  twinkle: 0.85,
  spin: 0.03,
  repelRadius: 5,
  repelStrength: 0.35,
  scrollPush: 8,
  scrollDrift: 6,
  scrollSpin: 0.1,
  parallax: 0.6,
};

function hexToVec3(hex: string): THREE.Vector3 {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

export const StarfieldHeroBackground: React.FC = () => {
  const [mounted, setMounted] = useState<boolean>(false);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Mount into the duplicated hero section (#hero-duplicate)
  useEffect(() => {
    setMounted(true);

    const findTarget = () => {
      const heroDup = document.getElementById('hero-duplicate');
      if (!heroDup) return false;

      heroDup.style.position = 'relative';

      let bgContainer = document.getElementById('hero-starfield-canvas-container');
      if (!bgContainer) {
        bgContainer = document.createElement('div');
        bgContainer.id = 'hero-starfield-canvas-container';
        bgContainer.className =
          'absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none';
        bgContainer.style.position = 'absolute';
        bgContainer.style.inset = '0';
        bgContainer.style.width = '100%';
        bgContainer.style.height = '100%';
        bgContainer.style.zIndex = '0';
        bgContainer.style.pointerEvents = 'none';
        bgContainer.style.overflow = 'hidden';

        heroDup.insertBefore(bgContainer, heroDup.firstChild);
      }

      setTargetElement(bgContainer);
      return true;
    };

    if (!findTarget()) {
      const interval = setInterval(() => {
        if (findTarget()) clearInterval(interval);
      }, 50);
      return () => clearInterval(interval);
    }
  }, []);

  // Three.js Starfield Scene Execution
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !targetElement) return;

    const heroDupEl = document.getElementById('hero-duplicate');
    const parent = targetElement;

    const getDimensions = () => {
      const w = parent.clientWidth || heroDupEl?.clientWidth || window.innerWidth || 800;
      const h = parent.clientHeight || heroDupEl?.clientHeight || window.innerHeight || 600;
      return { width: Math.max(w, 320), height: Math.max(h, 300) };
    };

    let { width, height } = getDimensions();

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.VSMShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b18);
    scene.fog = new THREE.Fog(0x060b18, 0, 16);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 80);
    camera.position.set(0, 0, 5);

    const LAYERS = { NONE: 0, TORUS_SCENE: 1, BLOOM_SCENE: 2, ENTIRE_SCENE: 3 };
    camera.layers.enable(LAYERS.TORUS_SCENE);
    camera.layers.enable(LAYERS.BLOOM_SCENE);
    camera.layers.enable(LAYERS.ENTIRE_SCENE);
    scene.add(camera);

    // Starfield Geometry: 4,200 points, depth 30
    const count = 4200;
    const depth = 30;
    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(count * 3);
    const palette = new Float32Array(count);
    const bright = new Float32Array(count);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3]     = (Math.random() - 0.5) * 24;
      positions[i3 + 1] = (Math.random() - 0.5) * 16;
      positions[i3 + 2] = (Math.random() - 0.5) * 30;
      palette[i] = Math.floor(Math.random() * 3);
      bright[i]  = 0.65 + Math.random() * 0.45;
      scales[i]  = 0.4 + Math.pow(Math.random(), 1.4) * 2.0;
      phases[i]  = Math.random();
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('aScale', new THREE.Float32BufferAttribute(scales, 1));
    geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));
    geometry.setAttribute('aPalette', new THREE.Float32BufferAttribute(palette, 1));
    geometry.setAttribute('aBright', new THREE.Float32BufferAttribute(bright, 1));

    const starMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: CONFIG.pointSize },
        uOpacity: { value: 0 },
        uDrift: { value: 0 },
        uDepth: { value: depth },
        uTwinkle: { value: CONFIG.twinkle },
        uCursor: { value: new THREE.Vector3() },
        uRepelRadius: { value: CONFIG.repelRadius },
        uRepelStrength: { value: CONFIG.repelStrength },
        uActivity: { value: 0 },
        uColorA: { value: hexToVec3(CONFIG.colorA) },
        uColorB: { value: hexToVec3(CONFIG.colorB) },
        uColorC: { value: hexToVec3(CONFIG.colorC) },
        uBrightness: { value: CONFIG.brightness },
      },
      vertexShader: `
        uniform float uTime; uniform float uSize; uniform float uDrift; uniform float uDepth; uniform float uTwinkle;
        uniform vec3 uCursor; uniform float uRepelRadius; uniform float uRepelStrength; uniform float uActivity;
        uniform vec3 uColorA; uniform vec3 uColorB; uniform vec3 uColorC;
        attribute float aScale; attribute float aPhase; attribute float aPalette; attribute float aBright;
        varying vec3 vColor; varying float vTwinkle; varying float vFade;
        void main() {
          vec3 pos = position;
          pos.z = mod(pos.z + uDrift + (uDepth * 0.5), uDepth) - (uDepth * 0.5);

          float tw = sin(uTime * 1.6 + aPhase * 6.2831);
          vTwinkle = (1.0 - uTwinkle) + uTwinkle * (0.6 + 0.4 * tw);

          vec4 modelPosition = modelMatrix * vec4(pos, 1.0);

          vec3 toParticle = modelPosition.xyz - uCursor;
          float dist = length(toParticle);
          float falloff = smoothstep(uRepelRadius, 0.0, dist);
          modelPosition.xyz += normalize(toParticle + vec3(0.0001)) * falloff * uRepelStrength * uActivity;

          vec4 viewPosition = viewMatrix * modelPosition;
          gl_Position = projectionMatrix * viewPosition;

          // Soften & scale down stars behind text on left (x < 1.0) so text is 100% clear
          float textShield = smoothstep(-10.0, 2.0, pos.x);
          float sizeFactor = 0.4 + 0.6 * textShield;
          vFade = 0.35 + 0.65 * textShield;

          gl_PointSize = uSize * aScale * sizeFactor;
          gl_PointSize *= (1.0 / -viewPosition.z);

          vec3 base = aPalette < 0.5 ? uColorA : (aPalette < 1.5 ? uColorB : uColorC);
          vColor = base * aBright;
        }
      `,
      fragmentShader: `
        uniform float uOpacity; uniform float uBrightness;
        varying vec3 vColor; varying float vTwinkle; varying float vFade;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float strength = pow(1.0 - d * 2.0, 2.5);
          // Preserve chromatic color without washing out to white
          vec3 color = vColor * strength;
          gl_FragColor = vec4(color * uBrightness, strength * uOpacity * vTwinkle * vFade);
        }
      `,
    });

    const points = new THREE.Points(geometry, starMaterial);
    points.layers.enable(LAYERS.BLOOM_SCENE);
    points.layers.enable(LAYERS.ENTIRE_SCENE);

    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    // Composers setup
    const renderScene = new RenderPass(scene, camera);

    // 1. torusComposer (controlled bloom to preserve saturated chromatic tones)
    const torusComposer = new EffectComposer(renderer);
    torusComposer.renderToScreen = false;
    torusComposer.addPass(renderScene);
    torusComposer.addPass(new ShaderPass(GammaCorrectionShader));
    torusComposer.addPass(new UnrealBloomPass(new THREE.Vector2(width, height), 0.12, 0.25, 0.15));
    torusComposer.addPass(new ShaderPass(CopyShader));

    // 2. bloomComposer (soft atmospheric tint)
    const bloomComposer = new EffectComposer(renderer);
    bloomComposer.renderToScreen = false;
    bloomComposer.addPass(renderScene);
    bloomComposer.addPass(new UnrealBloomPass(new THREE.Vector2(width, height), 0.20, 0.45, 0.10));
    bloomComposer.addPass(new ShaderPass(GammaCorrectionShader));

    // 3. finalComposer
    const finalComposer = new EffectComposer(renderer);
    finalComposer.addPass(renderScene);

    const dummyHalo = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, THREE.RGBAFormat);
    dummyHalo.needsUpdate = true;

    const FinalShader = {
      uniforms: {
        iTime:        { value: 0 },
        tDiffuse:     { value: null },
        torusTexture: { value: torusComposer.renderTarget1.texture },
        bloomTexture: { value: bloomComposer.renderTarget1.texture },
        haloTexture:  { value: dummyHalo },
        uBg:          { value: hexToVec3(CONFIG.bgColor) },
        uFlameA:      { value: hexToVec3(CONFIG.flameColor) },
        uFlameB:      { value: hexToVec3(CONFIG.flameColor2) },
        uFlameAmt:    { value: CONFIG.flameAmt },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
      fragmentShader: `
        uniform float iTime; uniform sampler2D tDiffuse; uniform sampler2D bloomTexture; uniform sampler2D torusTexture; uniform sampler2D haloTexture;
        uniform vec3 uBg; uniform vec3 uFlameA; uniform vec3 uFlameB; uniform float uFlameAmt;
        varying vec2 vUv;
        vec3 warp3d(vec3 pos, float t){ float curv=.8,a=1.9,b=0.7; pos*=2.;
          pos.x+=curv*sin(t+a*pos.y)+t*b; pos.y+=curv*cos(t+a*pos.x);
          pos.z+=curv*sin(t+a*pos.z)+t*b; pos.z+=curv*cos(t+a*pos.y);
          pos.z+=curv*sin(t+a*pos.x)+t*b; pos.x+=curv*cos(t+a*pos.z);
          return 0.5+0.5*cos(pos.xyz+vec3(1,2,4)); }
        void main(){
          vec2 uv = 2.*vUv - 1.;
          vec3 w = pow(warp3d(vec3(uv.x, sin(uv.y), uv.y), iTime*1.5), vec3(1.5));
          vec3 flame = 1.5*uFlameA*w.x; flame*=w.y; flame += uFlameB*w.z;
          flame *= smoothstep(0.25, 1., abs(uv.y));
          float md = smoothstep(-0.7, 1., -uv.y*uv.x); flame *= md*md;
          vec3 bg = uBg * (1.0 - 0.45 * length(uv));
          vec3 halo = texture2D(haloTexture, vUv).xyz;
          gl_FragColor = vec4(bg + flame*uFlameAmt + texture2D(bloomTexture, vUv).xyz + texture2D(torusTexture, vUv).xyz + texture2D(tDiffuse, vUv).xyz + halo, 1.);
        }
      `,
    };

    const finalPass = new ShaderPass(FinalShader);
    finalComposer.addPass(finalPass);

    // Pointer Interaction (attached to hero container and window)
    let ndcX = 0;
    let ndcY = 0;
    let pointerActive = false;
    let lastMove = performance.now();
    const pointerWorld = new THREE.Vector3(0, 0, 0);
    let pointerActivity = 0;

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;
      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }

      if (heroDupEl) {
        const rect = heroDupEl.getBoundingClientRect();
        ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
        ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      } else {
        ndcX = (clientX / window.innerWidth) * 2 - 1;
        ndcY = -(clientY / window.innerHeight) * 2 + 1;
      }

      pointerActive = true;
      lastMove = performance.now();
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    if (heroDupEl) {
      heroDupEl.addEventListener('mousemove', handlePointerMove, { passive: true });
      heroDupEl.addEventListener('mouseleave', handlePointerLeave);
      heroDupEl.addEventListener('touchmove', handlePointerMove, { passive: true });
    }

    function updatePointer() {
      const target = new THREE.Vector3(0, 0, 0);
      const now = performance.now();
      const t = now / 1000;
      const idle = (now - lastMove) / 1000;

      if (pointerActive && idle < 3) {
        const p = new THREE.Vector3(ndcX, ndcY, 0.5);
        p.unproject(camera);
        const dir = p.sub(camera.position).normalize();
        if (Math.abs(dir.z) > 1e-4) {
          const tDist = -camera.position.z / dir.z;
          if (tDist > 0 && isFinite(tDist)) {
            target.copy(camera.position).addScaledVector(dir, tDist);
          }
        }
      } else {
        // Continuous autonomous gentle cosmic ripple
        const autoX = Math.sin(t * 0.7) * 2.2;
        const autoY = Math.cos(t * 0.5) * 1.5;
        target.set(autoX, autoY, 0);
      }

      pointerWorld.lerp(target, 0.12);

      const want = pointerActive && idle < 3 ? 1.0 : 0.6;
      pointerActivity += (want - pointerActivity) * 0.06;

      starMaterial.uniforms.uCursor.value.copy(pointerWorld);
      starMaterial.uniforms.uActivity.value = pointerActivity;
    }

    // Scroll tracking (driven by viewport position over hero-duplicate)
    let scrollTarget = 0;
    let scrollSmooth = 0;
    let scrollCurrent = 0;
    const mouseSmooth = { x: 0, y: 0 };

    const handleScroll = () => {
      if (heroDupEl) {
        const rect = heroDupEl.getBoundingClientRect();
        const winH = window.innerHeight;
        const progress = (winH - rect.top) / (winH + rect.height);
        scrollTarget = Math.min(1, Math.max(0, progress));
      } else {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        scrollTarget = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Render loop
    const appearStart = performance.now();
    let t0 = performance.now() / 1000;
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const now = performance.now();
      const t = now / 1000;
      const dt = Math.min(0.05, t - t0);
      t0 = t;

      scrollSmooth += (scrollTarget - scrollSmooth) * 0.10;
      scrollCurrent += (scrollSmooth - scrollCurrent) * 0.06;

      // Autonomous gentle parallax sway when user isn't moving mouse
      const idle = (now - lastMove) / 1000;
      let targetMndcX = ndcX;
      let targetMndcY = ndcY;
      if (!pointerActive || idle > 2) {
        targetMndcX = Math.sin(t * 0.35) * 0.3;
        targetMndcY = Math.cos(t * 0.28) * 0.2;
      }
      mouseSmooth.x += (targetMndcX - mouseSmooth.x) * 0.06;
      mouseSmooth.y += (targetMndcY - mouseSmooth.y) * 0.06;

      updatePointer();

      const scroll = scrollCurrent;
      const m = mouseSmooth;

      starMaterial.uniforms.uTime.value = t;
      starMaterial.uniforms.uDrift.value += dt * (CONFIG.drift + scroll * CONFIG.scrollDrift);

      camera.position.set(m.x * CONFIG.parallax, m.y * CONFIG.parallax, 5 - scroll * CONFIG.scrollPush);
      camera.lookAt(m.x * CONFIG.parallax, m.y * CONFIG.parallax, -10);

      const elapsed = now - appearStart;
      const fade = Math.min(1, Math.max(0, (elapsed - 300) / 1400));
      starMaterial.uniforms.uOpacity.value = fade * CONFIG.opacity;

      group.rotation.z += dt * (CONFIG.spin + scroll * CONFIG.scrollSpin);

      finalPass.uniforms.iTime.value = t;

      camera.layers.set(LAYERS.TORUS_SCENE);
      torusComposer.render();

      camera.layers.set(LAYERS.BLOOM_SCENE);
      bloomComposer.render();

      finalPass.uniforms.bloomTexture.value = bloomComposer.readBuffer ? bloomComposer.readBuffer.texture : bloomComposer.renderTarget1.texture;
      finalPass.uniforms.torusTexture.value = torusComposer.readBuffer ? torusComposer.readBuffer.texture : torusComposer.renderTarget1.texture;

      camera.layers.set(LAYERS.ENTIRE_SCENE);
      finalComposer.render();
    };

    animate();

    // Resize handling
    const handleResize = () => {
      if (!parent) return;
      const dims = getDimensions();
      const w = dims.width;
      const h = dims.height;
      const pr = Math.min(window.devicePixelRatio || 1, 2);

      renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      torusComposer.setPixelRatio(pr);
      torusComposer.setSize(w, h);

      bloomComposer.setPixelRatio(pr);
      bloomComposer.setSize(w, h);

      finalComposer.setPixelRatio(pr);
      finalComposer.setSize(w, h);

      handleScroll();
    };

    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(parent);

    // Initial resize trigger after DOM reflow
    const initialTimer = setTimeout(handleResize, 60);

    return () => {
      cancelAnimationFrame(animationId);
      clearTimeout(initialTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();

      if (heroDupEl) {
        heroDupEl.removeEventListener('mousemove', handlePointerMove);
        heroDupEl.removeEventListener('mouseleave', handlePointerLeave);
        heroDupEl.removeEventListener('touchmove', handlePointerMove);
      }

      geometry.dispose();
      starMaterial.dispose();
      renderer.dispose();
      dummyHalo.dispose();
    };
  }, [targetElement]);

  if (!mounted || !targetElement) return null;

  return createPortal(
    <div className="relative w-full h-full pointer-events-none select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ pointerEvents: 'none' }}
      />
      {/* 
        High-Readability Directional Scrim:
        Deep midnight tint over the text content area (left 0% to 55%),
        feathering out to transparent on the right so the 3D starfield tunnel is visible in full depth.
      */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, rgba(6, 11, 24, 0.94) 0%, rgba(6, 11, 24, 0.88) 32%, rgba(6, 11, 24, 0.50) 58%, rgba(6, 11, 24, 0.12) 85%, transparent 100%), linear-gradient(to bottom, rgba(6, 11, 24, 0.6) 0%, transparent 22%, transparent 78%, rgba(6, 11, 24, 0.9) 100%)',
        }}
      />
    </div>,
    targetElement
  );
};

export default StarfieldHeroBackground;
