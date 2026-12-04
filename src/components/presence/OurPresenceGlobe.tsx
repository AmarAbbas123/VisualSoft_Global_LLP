'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Configuration for the WebGL Earth Globe
const CONFIG = {
  rimColor: '#72baff',
  rimPower: 2.2,
  nightLights: 10,
  terrainDepth: 0.33,
  terrainShade: 1.3,
  oceanGlint: 0.45,
  oceanDeep: 0.12,
  oceanFlow: 3,
  oceanFlowSpeed: 0.8,
  oceanFlowScale: 2.1,
  glowColor: '#2359e8', // VisualSoft brand blue
  glowIntensity: 2.8,
  planetRadius: 1.05, // Refined proportional globe size (decreased from 1.28)
  spin: 0.035,
  initRotation: 2.07,
  tilt: 0.37,
  cloud1Height: 1.006,
  cloud1Opacity: 0.55,
  cloud1Spin: 0.05,
  cloud2Height: 1.028,
  cloud2Opacity: 0.45,
  cloud2Spin: 0.12,
  cloud3Height: 1.065,
  cloud3Opacity: 0.45,
  cloud3Spin: 0.09,
  bgColor: '#040a1e',
  atmoColor: '#8ec5fc',
  atmoCount: 300,
  atmoSize: 20,
  atmoSpeed: 0.75,
  starColor: '#cfe0ff',
  starCount: 1400,
  starSize: 1.5,
  starFlicker: 1,
  markerColor: '#ffd27a',
  markerSize: 15,
  markerSpeed: 0.5,
};

// Local high-performance photorealistic Earth assets
const LOCAL_EARTH_DIFFUSE = '/models/textures/earth_Diffuse.webp';
const LOCAL_EARTH_NORMAL = '/models/textures/earth_Normal.webp';
const PLANET_CLOUDS_PNG = '/models/planet-clouds.png';
const REMOTE_PLANET_CLOUDS = 'https://api.getlayers.ai/storage/v1/object/public/public/assets/ascend-d9857ad1f2/planet-clouds.png';

// Hub coordinates: [Latitude, Longitude]
export const HUBS: Record<string, { lat: number; lon: number; name: string; tag: string }> = {
  uk: { lat: 53.8, lon: -2.0, name: 'United Kingdom (UK)', tag: 'EMEA Hub' },
  malaysia: { lat: 4.2, lon: 102.0, name: 'Southeastern Asia (Malaysia)', tag: 'APAC Hub' },
  saudi: { lat: 24.5, lon: 45.0, name: 'Middle East (Saudi Arabia)', tag: 'MENA Hub' },
  australia: { lat: -25.0, lon: 134.0, name: 'Australia', tag: 'Oceania Hub' },
};

// Custom focal translation offsets for each hub (Moves up, down, left, right into prime vantage)
const HUB_OFFSETS: Record<string, { x: number; y: number }> = {
  uk: { x: 1.10, y: 0.10 },
  saudi: { x: 1.14, y: 0.03 },
  malaysia: { x: 1.18, y: -0.07 },
  australia: { x: 1.12, y: -0.14 },
};

function hexToVec3(hex: string): THREE.Vector3 {
  const c = new THREE.Color(hex);
  return new THREE.Vector3(c.r, c.g, c.b);
}

// Simplex noise GLSL block
const SNOISE = `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + 1.0 * C.xxx; vec3 x2 = x0 - i2 + 2.0 * C.xxx; vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0; vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ *ns.x + ns.yyyy; vec4 y = y_ *ns.x + ns.yyyy; vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0; vec4 s1 = floor(b1)*2.0 + 1.0; vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy,h.x); vec3 p1 = vec3(a0.zw,h.y); vec3 p2 = vec3(a1.xy,h.z); vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0); m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

/**
 * Calculates accurate 3D position on Three.js SphereGeometry from Lat/Lon
 */
export function getSphereVector(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.cos(theta) * Math.sin(phi),
    radius * Math.cos(phi),
    radius * Math.sin(theta) * Math.sin(phi)
  );
}

/**
 * Computes exact quaternion to point country towards camera while keeping North Pole upright
 */
function computeCountryOrientation(
  lat: number,
  lon: number,
  globePos: THREE.Vector3,
  camPos: THREE.Vector3
): THREE.Quaternion {
  // 1. Local basis vectors on sphere
  const v = getSphereVector(lat, lon, 1.0).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  let r = up.clone().cross(v);
  if (r.lengthSq() < 0.0001) {
    r = new THREE.Vector3(1, 0, 0);
  } else {
    r.normalize();
  }
  const u = v.clone().cross(r).normalize();

  // Local orthogonal basis matrix
  const mLocal = new THREE.Matrix4().makeBasis(r, u, v);

  // 2. Camera target direction basis
  const fTarget = camPos.clone().sub(globePos).normalize();
  let rTarget = new THREE.Vector3(0, 1, 0).cross(fTarget);
  if (rTarget.lengthSq() < 0.0001) {
    rTarget = new THREE.Vector3(1, 0, 0);
  } else {
    rTarget.normalize();
  }
  const uTarget = fTarget.clone().cross(rTarget).normalize();

  const mTarget = new THREE.Matrix4().makeBasis(rTarget, uTarget, fTarget);

  // Total orientation: mTarget * mLocal^T
  const mLocalInv = mLocal.clone().transpose();
  const mTotal = new THREE.Matrix4().multiplyMatrices(mTarget, mLocalInv);

  return new THREE.Quaternion().setFromRotationMatrix(mTotal);
}

export interface OurPresenceGlobeProps {
  targetId?: string;
}

export function OurPresenceGlobe({ targetId = 'ecosystem' }: OurPresenceGlobeProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const parent = document.getElementById(targetId);
    if (!parent) return;

    // Create canvas container if not present
    let container = document.getElementById('presence-globe-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'presence-globe-container';
      container.className = 'OurPresence_canvasWrapper';
      parent.insertBefore(container, parent.firstChild);
    }
    mountRef.current = container as HTMLDivElement;

    const width = container.clientWidth || parent.clientWidth || window.innerWidth;
    const height = container.clientHeight || parent.clientHeight || 720;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(CONFIG.bgColor);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 200);
    camera.position.set(0, 0, 6.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.3);
    dirLight.position.set(-6, 8, 4);
    scene.add(dirLight);

    // 3. World Group hierarchy
    const worldGroup = new THREE.Group();
    const isWide = window.innerWidth >= 1024;
    let currentBaseX = isWide ? 1.12 : 0;
    let currentBaseY = isWide ? 0.04 : -0.15;
    worldGroup.position.set(currentBaseX, currentBaseY, 0);
    scene.add(worldGroup);

    const planetGroup = new THREE.Group();
    worldGroup.add(planetGroup);

    const cloudGroup = new THREE.Group();
    worldGroup.add(cloudGroup);

    // 4. Atmosphere Halo Glow (Additive Billboard Plane)
    const glowGeo = new THREE.PlaneGeometry(2, 2);
    const glowMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uGlow: { value: hexToVec3(CONFIG.glowColor) },
        uIntensity: { value: CONFIG.glowIntensity },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uGlow;
        uniform float uIntensity;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float a = pow(clamp(1.0 - d, 0.0, 1.0), 2.2);
          gl_FragColor = vec4(uGlow * a * uIntensity, a);
        }
      `,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    glowMesh.scale.setScalar(CONFIG.planetRadius * 2.3);
    worldGroup.add(glowMesh);

    // 5. Starfield (1400 Stars)
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(CONFIG.starCount * 3);
    const starSeed = new Float32Array(CONFIG.starCount);
    const starBright = new Float32Array(CONFIG.starCount);

    for (let i = 0; i < CONFIG.starCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 85.0;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);

      starSeed[i] = Math.random() * 100.0;
      starBright[i] = 0.35 + Math.random() * 0.65;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('seed', new THREE.BufferAttribute(starSeed, 1));
    starGeo.setAttribute('bright', new THREE.BufferAttribute(starBright, 1));

    const starMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: CONFIG.starSize },
        uFlicker: { value: CONFIG.starFlicker },
        uColor: { value: hexToVec3(CONFIG.starColor) },
        uRes: { value: new THREE.Vector2(width, height) },
      },
      vertexShader: `
        attribute float seed;
        attribute float bright;
        uniform float uTime;
        uniform float uSize;
        uniform float uFlicker;
        uniform vec2 uRes;
        varying float vTw;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float tw = 0.6 + 0.4 * sin(uTime * uFlicker + seed);
          vTw = bright * tw;
          gl_PointSize = max(uSize * uRes.y / 900.0 * (90.0 / max(-mv.z, 1.0)), 1.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vTw;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float l = length(p);
          if (l > 0.5) discard;
          float core = smoothstep(0.5, 0.0, l);
          gl_FragColor = vec4(uColor, core * vTw);
        }
      `,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 6. Ambient Atmosphere Motes (300 Points)
    const atmoGeo = new THREE.BufferGeometry();
    const atmoPos = new Float32Array(CONFIG.atmoCount * 3);
    const atmoSize = new Float32Array(CONFIG.atmoCount);
    const atmoSeed = new Float32Array(CONFIG.atmoCount);

    for (let i = 0; i < CONFIG.atmoCount; i++) {
      atmoPos[i * 3] = (Math.random() - 0.5) * 12.0;
      atmoPos[i * 3 + 1] = (Math.random() - 0.5) * 8.0;
      atmoPos[i * 3 + 2] = (Math.random() - 0.5) * 10.0;
      atmoSize[i] = CONFIG.atmoSize * (0.4 + Math.random());
      atmoSeed[i] = Math.random() * 50.0;
    }
    atmoGeo.setAttribute('position', new THREE.BufferAttribute(atmoPos, 3));
    atmoGeo.setAttribute('size', new THREE.BufferAttribute(atmoSize, 1));
    atmoGeo.setAttribute('seed', new THREE.BufferAttribute(atmoSeed, 1));

    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(width, height) },
        uColor: { value: hexToVec3(CONFIG.atmoColor) },
      },
      vertexShader: `
        attribute float size;
        attribute float seed;
        uniform float uTime;
        uniform vec2 uRes;
        varying float vA;
        vec3 warp(vec3 p, float t) {
          float c=0.9, a=1.9, b=0.02, s=0.05;
          p *= 2.0;
          p.x += c*sin(s*t+a*p.y)+t*b;
          p.y += c*cos(s*t+a*p.x);
          p.z += c*sin(s*t+a*p.z)+t*b;
          p.z += c*cos(s*t+a*p.y);
          p.z += c*sin(s*t+a*p.x);
          p.x += c*cos(s*t+a*p.z);
          return cos(p + vec3(1.0, 2.0, 4.0));
        }
        void main() {
          vec3 v = position * 4.0 + warp(position, uTime) * 1.2;
          vec4 mv = modelViewMatrix * vec4(v, 1.0);
          float r = length(v);
          float farF = 1.0 - smoothstep(6.0, 8.5, r);
          float nearF = smoothstep(0.0, 0.5, -mv.z);
          vA = farF * nearF;
          gl_PointSize = size * uRes.y / 900.0 / -mv.z;
          gl_PointSize = max(gl_PointSize, 1.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vA;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float l = length(p);
          if (l > 0.5) discard;
          float tex = smoothstep(0.5, 0.0, l);
          gl_FragColor = vec4(uColor * tex, tex * vA * 0.55);
        }
      `,
    });
    const atmoPoints = new THREE.Points(atmoGeo, atmoMat);
    scene.add(atmoPoints);

    // 7. Golden Radar Markers on Hubs and Land Points
    const markerPos: number[] = [];
    const markerSeeds: number[] = [];

    // Add our 4 primary hubs
    Object.values(HUBS).forEach((hub, idx) => {
      const pt = getSphereVector(hub.lat, hub.lon, CONFIG.planetRadius * 1.015);
      markerPos.push(pt.x, pt.y, pt.z);
      markerSeeds.push(idx * 0.25);
    });

    // Add supplementary golden radar network points
    const extraPings = [
      { lat: 40.7, lon: -74.0 },  // New York
      { lat: 37.7, lon: -122.4 }, // San Francisco
      { lat: 35.6, lon: 139.6 },  // Tokyo
      { lat: 1.35, lon: 103.8 },  // Singapore
      { lat: 25.2, lon: 55.2 },   // Dubai
      { lat: 48.8, lon: 2.35 },   // Paris
      { lat: 52.5, lon: 13.4 },   // Berlin
      { lat: -37.8, lon: 144.9 }, // Melbourne
      { lat: 22.3, lon: 114.1 }, // Hong Kong
      { lat: 19.0, lon: 72.8 },  // Mumbai
    ];
    extraPings.forEach((p, idx) => {
      const pt = getSphereVector(p.lat, p.lon, CONFIG.planetRadius * 1.015);
      markerPos.push(pt.x, pt.y, pt.z);
      markerSeeds.push((idx + 4) * 0.18);
    });

    const markerGeo = new THREE.BufferGeometry();
    markerGeo.setAttribute('position', new THREE.Float32BufferAttribute(markerPos, 3));
    markerGeo.setAttribute('seed', new THREE.Float32BufferAttribute(markerSeeds, 1));

    const markerMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: hexToVec3(CONFIG.markerColor) },
        uSize: { value: CONFIG.markerSize },
        uSpeed: { value: CONFIG.markerSpeed },
        uRes: { value: new THREE.Vector2(width, height) },
      },
      vertexShader: `
        attribute float seed;
        uniform float uSize;
        uniform vec2 uRes;
        varying float vSeed;
        varying float vFade;
        void main() {
          vSeed = seed;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 vn = normalize(normalMatrix * normalize(position));
          vec3 vd = normalize(-mv.xyz);
          vFade = smoothstep(0.12, 0.45, dot(vn, vd));
          gl_PointSize = max(uSize * uRes.y / 900.0 * (7.0 / max(-mv.z, 1.0)), 2.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uSpeed;
        varying float vSeed;
        varying float vFade;
        void main() {
          if (vFade <= 0.001) discard;
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p) * 2.0;
          if (d > 1.0) discard;
          float core = smoothstep(0.30, 0.0, d) * 1.35;
          float ph = fract(uTime * uSpeed + vSeed);
          float ring = smoothstep(0.07, 0.0, abs(d - ph)) * (1.0 - ph);
          gl_FragColor = vec4(uColor, clamp(core + ring, 0.0, 1.0) * vFade);
        }
      `,
    });
    const markerPoints = new THREE.Points(markerGeo, markerMat);
    planetGroup.add(markerPoints);

    // 8. Active Beacon Marker on Focused Country (Double-Ring Pulse in Brand Blue)
    const beaconGeo = new THREE.PlaneGeometry(0.48, 0.48);
    const beaconMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uColorCore: { value: new THREE.Vector3(0.14, 0.24, 1.0) }, // Brand Blue #233DFF
        uColorRing: { value: new THREE.Vector3(0.45, 0.73, 1.0) }, // Sky Blue #72BAFF
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorCore;
        uniform vec3 uColorRing;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv - 0.5;
          float d = length(p) * 2.0;
          if (d > 1.0) discard;
          
          float core = smoothstep(0.24, 0.0, d) * 1.5;
          
          float ph1 = fract(uTime * 1.2);
          float ring1 = smoothstep(0.08, 0.0, abs(d - ph1)) * (1.0 - ph1);
          
          float ph2 = fract(uTime * 1.2 + 0.5);
          float ring2 = smoothstep(0.08, 0.0, abs(d - ph2)) * (1.0 - ph2);
          
          vec3 col = mix(uColorRing, uColorCore, core);
          float alpha = clamp(core + ring1 * 1.2 + ring2 * 0.8, 0.0, 1.0);
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `,
    });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    beaconMesh.visible = false;
    planetGroup.add(beaconMesh);

    // 9. Earth Globe Mesh & Real Map Textures
    const textureLoader = new THREE.TextureLoader();
    let planetMesh: THREE.Mesh | null = null;

    const earthGeo = new THREE.SphereGeometry(CONFIG.planetRadius, 64, 64);

    // Instant high-contrast Earth canvas (renders on Frame 0 before texture loads)
    const earthCanvas = document.createElement('canvas');
    earthCanvas.width = 2048;
    earthCanvas.height = 1024;
    const ctx = earthCanvas.getContext('2d')!;
    ctx.fillStyle = '#0d254c'; // Deep azure space ocean
    ctx.fillRect(0, 0, earthCanvas.width, earthCanvas.height);

    // Stylized illuminated continents (Visually rich, radiant, and clearly visible immediately)
    ctx.fillStyle = '#1d4ed8';
    // Europe & Africa
    ctx.beginPath();
    ctx.ellipse(1020, 340, 150, 110, 0, 0, Math.PI * 2);
    ctx.ellipse(1040, 620, 140, 170, 0, 0, Math.PI * 2);
    // Asia & Middle East
    ctx.ellipse(1380, 360, 240, 160, 0, 0, Math.PI * 2);
    ctx.ellipse(1200, 460, 100, 90, 0, 0, Math.PI * 2);
    // Malaysia / SE Asia & Australia
    ctx.ellipse(1520, 540, 80, 70, 0, 0, Math.PI * 2);
    ctx.ellipse(1580, 740, 130, 100, 0, 0, Math.PI * 2);
    // Americas
    ctx.ellipse(520, 340, 170, 130, 0, 0, Math.PI * 2);
    ctx.ellipse(660, 700, 120, 180, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vibrant glowing coastline contours
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.stroke();

    // City lights clusters
    ctx.fillStyle = '#fbbf24';
    [[1015, 315], [1035, 335], [1370, 345], [1410, 365], [1195, 450], [1515, 535], [515, 325], [545, 345]].forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    const earthTex = new THREE.CanvasTexture(earthCanvas);

    // Initial flat normal placeholder so Three.js compiles normalMap chunks on Frame 0
    const normalCanvas = document.createElement('canvas');
    normalCanvas.width = 16;
    normalCanvas.height = 16;
    const nCtx = normalCanvas.getContext('2d')!;
    nCtx.fillStyle = '#8080ff';
    nCtx.fillRect(0, 0, 16, 16);
    const placeholderNormal = new THREE.CanvasTexture(normalCanvas);

    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      normalMap: placeholderNormal,
      normalScale: new THREE.Vector2(0.85, 0.85),
      metalness: 0.05,
      roughness: 0.75,
    });

    // Immediately load photorealistic Earth diffuse & normal maps from local static assets (instant, no CDN delay)
    textureLoader.load(LOCAL_EARTH_DIFFUSE, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      earthMat.map = tex;
      earthMat.needsUpdate = true;
    });

    textureLoader.load(LOCAL_EARTH_NORMAL, (nTex) => {
      earthMat.normalMap = nTex;
      earthMat.normalScale = new THREE.Vector2(0.85, 0.85);
      earthMat.needsUpdate = true;
    });

    earthMat.onBeforeCompile = (shader) => {
      shader.uniforms.time = { value: 0 };
      shader.uniforms.noiseScale = { value: 30 };
      shader.uniforms.speedX = { value: 1.5 };
      shader.uniforms.speedY = { value: 2.0 };
      shader.uniforms.speedZ = { value: 2.5 };
      shader.uniforms.rimColor = { value: hexToVec3(CONFIG.rimColor) };
      shader.uniforms.rimPower = { value: CONFIG.rimPower };
      shader.uniforms.nightLights = { value: CONFIG.nightLights };
      shader.uniforms.terrainDepth = { value: CONFIG.terrainDepth };
      shader.uniforms.terrainShade = { value: CONFIG.terrainShade };
      shader.uniforms.oceanGlint = { value: CONFIG.oceanGlint };
      shader.uniforms.oceanDeep = { value: CONFIG.oceanDeep };
      shader.uniforms.oceanFlow = { value: CONFIG.oceanFlow };
      shader.uniforms.oceanFlowSpeed = { value: CONFIG.oceanFlowSpeed };
      shader.uniforms.oceanFlowScale = { value: CONFIG.oceanFlowScale };

      earthMat.userData.shader = shader;

      shader.vertexShader = `varying vec2 vCustomUv;\n` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        'void main() {',
        'void main() {\n  vCustomUv = uv;'
      );

      shader.fragmentShader = `
        varying vec2 vCustomUv;
        uniform float time;
        uniform float noiseScale;
        uniform float speedX;
        uniform float speedY;
        uniform float speedZ;
        uniform vec3 rimColor;
        uniform float rimPower;
        uniform float nightLights;
        uniform float terrainDepth;
        uniform float terrainShade;
        uniform float oceanGlint;
        uniform float oceanDeep;
        uniform float oceanFlow;
        uniform float oceanFlowSpeed;
        uniform float oceanFlowScale;
        ${SNOISE}
      ` + shader.fragmentShader;

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        #include <dithering_fragment>
        vec3 normalizedNormal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);
        float rim = 1.0 - max(dot(viewDir, normalizedNormal), 0.0);
        rim = pow(rim, rimPower);
        rim = pow(rim, 1.5);
        rim *= 0.7;
        
        vec3 currentColor = gl_FragColor.rgb;
        float blueDom = currentColor.b - max(currentColor.r, currentColor.g);
        float waterMask = clamp(smoothstep(-0.005, 0.03, blueDom), 0.0, 1.0);
        
        float shimmer = snoise(vec3(vCustomUv.x * noiseScale + time * speedX, vCustomUv.y * noiseScale - time * speedY, time * speedZ));
        gl_FragColor.rgb += waterMask * shimmer * 0.025;
        
        vec3 finalColor = mix(gl_FragColor.rgb, rimColor, rim);
        gl_FragColor = vec4(finalColor, 1.0);
        
        vec3 viewSunDir = normalize(vec3(-0.35, 0.45, 0.85));
        float ndl = dot(normalizedNormal, viewSunDir);
        float dayAmt = smoothstep(-0.15, 0.35, ndl);
        float nightFactor = smoothstep(0.25, -0.25, ndl);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.72, nightFactor);
        
        vec3 halfDir = normalize(viewSunDir + viewDir);
        float ripple = snoise(vec3(vCustomUv * 240.0, time * 4.0));
        float ndh = max(dot(normalizedNormal, halfDir) + ripple * 0.02, 0.0);
        float glint = pow(ndh, 140.0);
        gl_FragColor.rgb += glint * waterMask * dayAmt * oceanGlint * vec3(1.0, 0.97, 0.88);
        `
      );
    };

    planetMesh = new THREE.Mesh(earthGeo, earthMat);
    planetGroup.add(planetMesh);

    // 10. Three Drifting Cloud Shells
    const cloudTexture = textureLoader.load(PLANET_CLOUDS_PNG, (tex) => {
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(5, 5);
    }, undefined, () => {
      // Fallback to remote if local fails
      textureLoader.load(REMOTE_PLANET_CLOUDS, (tex) => {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(5, 5);
      });
    });

    const cloudLayers = [
      { h: CONFIG.cloud1Height, o: CONFIG.cloud1Opacity, s: CONFIG.cloud1Spin, ry: 0.0, phase: 0.0 },
      { h: CONFIG.cloud2Height, o: CONFIG.cloud2Opacity, s: CONFIG.cloud2Spin, ry: 2.2, phase: 13.0 },
      { h: CONFIG.cloud3Height, o: CONFIG.cloud3Opacity, s: CONFIG.cloud3Spin, ry: 4.3, phase: 27.0 },
    ];

    const cloudMeshes: THREE.Mesh[] = [];

    cloudLayers.forEach((layer) => {
      const cGeo = new THREE.SphereGeometry(CONFIG.planetRadius * layer.h, 64, 64);
      const cMat = new THREE.MeshStandardMaterial({
        map: cloudTexture,
        transparent: true,
        depthWrite: false,
        opacity: layer.o,
      });

      cMat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = { value: 0 };
        shader.uniforms.noiseScale = { value: 20 };
        shader.uniforms.uSpeedX = { value: 1 };
        shader.uniforms.uSpeedY = { value: 2 };
        shader.uniforms.uSpeedZ = { value: 2 };
        shader.uniforms.uOpacity = { value: layer.o };
        shader.uniforms.uPhase = { value: layer.phase };
        cMat.userData.shader = shader;

        shader.vertexShader = `varying vec2 vCloudUv;\n` + shader.vertexShader;
        shader.vertexShader = shader.vertexShader.replace(
          'void main() {',
          'void main() {\n  vCloudUv = uv;'
        );

        shader.fragmentShader = `
          varying vec2 vCloudUv;
          uniform float uTime;
          uniform float noiseScale;
          uniform float uSpeedX;
          uniform float uSpeedY;
          uniform float uSpeedZ;
          uniform float uOpacity;
          uniform float uPhase;
          ${SNOISE}
        ` + shader.fragmentShader;

        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <dithering_fragment>',
          `
          #include <dithering_fragment>
          gl_FragColor.rgb = vec3(1.0);
          float cloudNoise = snoise(vec3(vCloudUv.x * noiseScale + uTime * uSpeedX + uPhase, vCloudUv.y * noiseScale - uTime * uSpeedY + uPhase, uTime * uSpeedZ + uPhase));
          float cloudNdv = max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0);
          float cloudEdge = pow(1.0 - cloudNdv, 3.0);
          float cloudMod = mix(cloudNoise, 1.0, cloudEdge);
          float cloudNdl = dot(normalize(vNormal), normalize(vec3(-0.35, 0.45, 0.85)));
          float cloudDay = 1.0 - smoothstep(0.35, -0.25, cloudNdl) * 0.45;
          gl_FragColor.a *= cloudMod * uOpacity * cloudDay;
          `
        );
      };

      const cMesh = new THREE.Mesh(cGeo, cMat);
      cMesh.rotation.y = layer.ry;
      cMesh.renderOrder = 2;
      cloudGroup.add(cMesh);
      cloudMeshes.push(cMesh);
    });



    // 12. Pointer Interaction & Dragging
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      targetQuatRef.current = null;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      prevMouseX = clientX;
      prevMouseY = clientY;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      // Section parallax tracking (up, down, left, right)
      const rect = parent.getBoundingClientRect();
      pointerX = ((clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((clientY - rect.top) / rect.height - 0.5) * 2;

      if (!isDragging) return;
      const dx = clientX - prevMouseX;
      const dy = clientY - prevMouseY;
      prevMouseX = clientX;
      prevMouseY = clientY;

      // Manual drag rotation
      const deltaQY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.005);
      const deltaQX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy * 0.003);
      planetGroup.quaternion.multiplyQuaternions(deltaQY, planetGroup.quaternion);
      planetGroup.quaternion.multiplyQuaternions(deltaQX, planetGroup.quaternion);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const canvasDom = renderer.domElement;
    canvasDom.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    canvasDom.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 13. Exact Country Focusing & Upright Orientation
    const targetQuatRef = { current: null as THREE.Quaternion | null };
    let lockedHubKey: string | null = null;
    let activeHubKey: string = 'uk';
    const HUB_KEYS = ['uk', 'malaysia', 'saudi', 'australia'];
    let currentHubIndex = 0;
    let autoTimer: ReturnType<typeof setInterval> | null = null;
    let isUserHovering = false;

    function startAutoTimer() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        if (isUserHovering) return;
        currentHubIndex = (currentHubIndex + 1) % HUB_KEYS.length;
        const nextKey = HUB_KEYS[currentHubIndex];
        focusOnHub(nextKey, true);
      }, 5000);
    }

    function resetAutoTimer() {
      startAutoTimer();
    }

    function focusOnHub(key: string, isPermanent = false) {
      const hub = HUBS[key];
      if (!hub) return;

      activeHubKey = key;
      const idx = HUB_KEYS.indexOf(key);
      if (idx !== -1) {
        currentHubIndex = idx;
      }
      if (isPermanent) {
        lockedHubKey = key;
      }

      // Compute exact orientation so the country faces the camera with North Pole upright
      targetQuatRef.current = computeCountryOrientation(
        hub.lat,
        hub.lon,
        worldGroup.position,
        camera.position
      );

      // Position active double-ring pulsing beacon right on that country
      const hubVec = getSphereVector(hub.lat, hub.lon, CONFIG.planetRadius);
      const beaconPos = hubVec.clone().multiplyScalar(1.02);
      beaconMesh.position.copy(beaconPos);
      beaconMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), hubVec.clone().normalize());
      beaconMesh.visible = true;

      // Update tab active classes
      const items = parent.querySelectorAll<HTMLElement>('.OurPresence_tab, .OurPresence_item');
      items.forEach((item) => {
        item.style.setProperty('border-left', 'none', 'important');
        item.style.setProperty('outline', 'none', 'important');
        item.style.setProperty('box-shadow', 'none', 'important');
        if (item.getAttribute('data-presence-hub') === key) {
          item.classList.add('is-active');
          item.setAttribute('aria-selected', 'true');
        } else {
          item.classList.remove('is-active');
          item.setAttribute('aria-selected', 'false');
        }
      });
    }

    // Defensive DOM style element to ensure no pseudo-element or left border appears on tabs
    if (typeof document !== 'undefined' && !document.getElementById('presence-tab-anti-border')) {
      const antiBorderStyle = document.createElement('style');
      antiBorderStyle.id = 'presence-tab-anti-border';
      antiBorderStyle.innerHTML = `
        #ecosystem .OurPresence_tab,
        #ecosystem .OurPresence_tab:focus,
        #ecosystem .OurPresence_tab:focus-visible,
        #ecosystem .OurPresence_tab:active,
        #ecosystem .OurPresence_tab.is-active,
        #ecosystem .OurPresence_tab[aria-selected="true"],
        .OurPresence_tab,
        .OurPresence_tab:focus,
        .OurPresence_tab:focus-visible,
        .OurPresence_tab:active,
        .OurPresence_tab.is-active,
        .OurPresence_tab[aria-selected="true"] {
          border-left: 0 none transparent !important;
          outline: none !important;
          outline-width: 0 !important;
          box-shadow: none !important;
          -webkit-tap-highlight-color: transparent !important;
        }
        #ecosystem .OurPresence_tab::before,
        #ecosystem .OurPresence_tab::after,
        #ecosystem .OurPresence_tab:focus::before,
        #ecosystem .OurPresence_tab:active::before,
        #ecosystem .OurPresence_tab.is-active::before,
        #ecosystem .OurPresence_tab.is-active::after,
        #ecosystem .OurPresence_tab[aria-selected="true"]::before,
        #ecosystem .OurPresence_tab[aria-selected="true"]::after,
        .OurPresence_tab::before,
        .OurPresence_tab::after,
        .OurPresence_tab:focus::before,
        .OurPresence_tab:active::before,
        .OurPresence_tab.is-active::before,
        .OurPresence_tab.is-active::after,
        .OurPresence_tab[aria-selected="true"]::before,
        .OurPresence_tab[aria-selected="true"]::after {
          content: none !important;
          display: none !important;
          width: 0 !important;
          height: 0 !important;
          opacity: 0 !important;
          visibility: hidden !important;
          border: 0 none transparent !important;
          box-shadow: none !important;
          background: transparent !important;
        }
      `;
      document.head.appendChild(antiBorderStyle);
    }

    const hubItems = parent.querySelectorAll<HTMLElement>('.OurPresence_tab, .OurPresence_item');
    const hubCleanups: Array<() => void> = [];

    hubItems.forEach((item) => {
      const key = item.getAttribute('data-presence-hub');
      if (!key || !HUBS[key]) return;

      const onEnter = () => {
        isUserHovering = true;
        focusOnHub(key, false);
      };

      const onClick = () => {
        isUserHovering = false;
        focusOnHub(key, true);
        resetAutoTimer();
      };

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          isUserHovering = false;
          focusOnHub(key, true);
          resetAutoTimer();
        }
      };

      item.addEventListener('mouseenter', onEnter);
      item.addEventListener('click', onClick);
      item.addEventListener('keydown', onKeyDown);

      hubCleanups.push(() => {
        item.removeEventListener('mouseenter', onEnter);
        item.removeEventListener('click', onClick);
        item.removeEventListener('keydown', onKeyDown);
      });
    });

    const onListEnter = () => {
      isUserHovering = true;
    };

    const onListLeave = () => {
      isUserHovering = false;
      if (lockedHubKey) {
        focusOnHub(lockedHubKey, true);
      }
      resetAutoTimer();
    };

    const listElement = parent.querySelector('.OurPresence_tabs, .OurPresence_stage');
    if (listElement) {
      listElement.addEventListener('mouseenter', onListEnter);
      listElement.addEventListener('mouseleave', onListLeave);
      hubCleanups.push(() => {
        listElement.removeEventListener('mouseenter', onListEnter);
        listElement.removeEventListener('mouseleave', onListLeave);
      });
    }

    // Set initial active country focus (UK) and start 5s automatic tab rotation
    focusOnHub('uk', true);
    startAutoTimer();

    // 14. Animation Loop (Up/Down/Left/Right dynamic travel, scroll glide, exact country alignment)
    let animId: number;
    let lastTime = performance.now();
    let planetTime = 0;
    let cloudTime = 0;
    let starTime = 0;
    let markerTime = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      planetTime += dt / 12;
      cloudTime += dt / 20;
      starTime += dt;
      markerTime += dt;

      // 1. Organic Idle 3D Float (Travels noticeably in X, Y, Z)
      const idleFloatY = Math.sin(now * 0.0016) * 0.18 + Math.cos(now * 0.0008) * 0.06;
      const idleFloatX = Math.cos(now * 0.0012) * 0.15 + Math.sin(now * 0.0006) * 0.05;

      // 2. Scroll Parallax Travel (Moves UP and DOWN across the section, curves LEFT and RIGHT)
      const rect = parent.getBoundingClientRect();
      const viewH = window.innerHeight;
      const scrollProgress = Math.max(0, Math.min(1, (viewH - rect.top) / (viewH + rect.height)));
      const scrollTravelY = (0.5 - scrollProgress) * 1.1; // Travels smoothly up and down across ~1.1 Three.js units
      const scrollTravelX = (Math.sin(scrollProgress * Math.PI) - 0.5) * 0.32; // Curves horizontally

      // 3. Pointer Parallax Response (Moves up, down, left, right following cursor)
      smoothMouseX += (pointerX * 0.45 - smoothMouseX) * Math.min(dt * 3.5, 0.15);
      smoothMouseY += (pointerY * 0.35 - smoothMouseY) * Math.min(dt * 3.5, 0.15);

      // 4. Country Focal Vantage Offset
      const isWideNow = window.innerWidth >= 1024;
      const targetBaseX = isWideNow ? ((activeHubKey && HUB_OFFSETS[activeHubKey]?.x) ?? 1.40) : 0;
      const targetBaseY = isWideNow ? ((activeHubKey && HUB_OFFSETS[activeHubKey]?.y) ?? 0.05) : -0.15;

      currentBaseX += (targetBaseX - currentBaseX) * Math.min(dt * 3.2, 0.12);
      currentBaseY += (targetBaseY - currentBaseY) * Math.min(dt * 3.2, 0.12);

      // Apply composite 3D travel
      worldGroup.position.x = currentBaseX + idleFloatX + scrollTravelX + smoothMouseX;
      worldGroup.position.y = currentBaseY + idleFloatY + scrollTravelY - smoothMouseY;

      // 5. Exact Country Orientation or Free Planetary Spin
      if (targetQuatRef.current) {
        // Smoothly slerp to face exact country
        planetGroup.quaternion.slerp(targetQuatRef.current, Math.min(dt * 4.2, 0.16));
      } else if (!isDragging) {
        // Natural axial spin
        const spinQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dt * CONFIG.spin);
        planetGroup.quaternion.premultiply(spinQuat);
      }

      // 6. Differential Cloud Shell Orbits
      cloudMeshes.forEach((cm, i) => {
        cm.rotation.y += dt * cloudLayers[i].s;
      });

      // 7. Billboard Atmosphere Glow
      glowMesh.quaternion.copy(camera.quaternion);

      // 8. Update Shader Uniforms
      if (earthMat.userData.shader) {
        earthMat.userData.shader.uniforms.time.value = planetTime;
      }
      cloudMeshes.forEach((cm) => {
        if (cm.material && (cm.material as THREE.MeshStandardMaterial).userData.shader) {
          (cm.material as THREE.MeshStandardMaterial).userData.shader.uniforms.uTime.value = cloudTime;
        }
      });
      starMat.uniforms.uTime.value = starTime;
      atmoMat.uniforms.uTime.value = now * CONFIG.atmoSpeed * 0.008;
      markerMat.uniforms.uTime.value = markerTime;
      beaconMat.uniforms.uTime.value = now * 0.001;

      renderer.render(scene, camera);
    };

    // Resize Handler
    const onResize = () => {
      const w = container.clientWidth || parent.clientWidth || window.innerWidth;
      const h = container.clientHeight || parent.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      starMat.uniforms.uRes.value.set(w, h);
      atmoMat.uniforms.uRes.value.set(w, h);
      markerMat.uniforms.uRes.value.set(w, h);

      const wide = w >= 1024;
      worldGroup.scale.setScalar(wide ? 1.0 : 0.88);
    };

    // Immediate sync and initial frame render
    onResize();
    renderer.render(scene, camera);
    animate();

    window.addEventListener('resize', onResize);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        onResize();
      });
      resizeObserver.observe(parent);
      resizeObserver.observe(container);
    }

    return () => {
      if (autoTimer) clearInterval(autoTimer);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      if (resizeObserver) resizeObserver.disconnect();
      canvasDom.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      canvasDom.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      hubCleanups.forEach((fn) => fn());
      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [targetId]);

  return null;
}

export default OurPresenceGlobe;
