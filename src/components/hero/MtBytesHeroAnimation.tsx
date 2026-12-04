'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

/**
 * MtBytesHeroAnimation
 * 
 * 100% Exact 1:1 replication of the official Hero Artwork and Animation from https://mt-bytes.io/
 * - Uses the identical original 800x620 continuity SVG scene extracted directly from mt-bytes
 * - Direct 60fps DOM animation engine driving the 23.3-second narrative timeline across all 6 phases:
 *     t =  0.0s -  4.2s : Phase 0 — Design (Blueprint wireframe drawing -> polished UI)
 *     t =  4.2s -  8.2s : Phase 1 — Code (listings.ts editor window & progressive typing)
 *     t =  8.2s - 11.2s : Phase 2 — Security (Magnifier lens security scan & run button click)
 *     t = 11.2s - 16.5s : Phase 3 — Cloud Deployment (THE EXACT ATTACHMENT: 3D bracket, central card, 3 status cards)
 *     t = 16.5s - 19.5s : Phase 4 — Audience (Property campaign, search ad & social placement)
 *     t = 19.5s - 23.3s : Phase 5 — Workflow (From enquiry to agent: 5-step automated CRM pipeline)
 * - Real-time 3D mouse perspective tilt tracking with organic spring physics
 */

const DURATION_SECONDS = 23.3;

export interface MtBytesHeroAnimationProps {
  targetId?: string;
}

export function MtBytesHeroAnimation({ targetId = 'hero-copy' }: MtBytesHeroAnimationProps = {}) {
  const [mounted, setMounted] = React.useState(false);
  const [targetElement, setTargetElement] = React.useState<HTMLElement | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  // 3D Tilt spring state
  const tiltRef = useRef({ currentX: 3.5, currentY: -5.0, targetX: 3.5, targetY: -5.0 });

  // Start directly on Phase 3 (Cloud Deployment: t = 12.0s) so the user immediately sees their target screen
  const startTimeRef = useRef<number>(Date.now() - 12000);
  const animFrameRef = useRef<number | null>(null);

  // Mount to specified targetId (.HeroSection_artwork__yAs63)
  useEffect(() => {
    setMounted(true);

    const findTarget = () => {
      const heroTarget = document.getElementById(targetId);
      if (heroTarget) {
        const artwork = heroTarget.querySelector(
          '.HeroSection_artwork__yAs63'
        ) as HTMLElement;
        if (artwork) {
          // Clean out any stale static markup inside artwork
          artwork.innerHTML = '';
          setTargetElement(artwork);
          return true;
        }
      }
      return false;
    };

    if (findTarget()) return;

    const intervalId = setInterval(() => {
      if (findTarget()) {
        clearInterval(intervalId);
      }
    }, 150);

    return () => clearInterval(intervalId);
  }, [targetId]);

  // Initialize and run the 60fps timeline driver
  useEffect(() => {
    if (!mounted || !targetElement || !viewportRef.current) return;

    const rootSvg = viewportRef.current.querySelector('svg[data-node="root"]') as SVGElement | null;
    if (!rootSvg) return;

    // Cache all dynamic SVG node references
    const getNode = (name: string) => rootSvg.querySelector(`[data-node="${name}"]`) as SVGElement | null;

    const devGroup = getNode('development');
    const codeL1 = getNode('code-line-1');
    const codeGuard = getNode('code-guard');
    const codeL2 = getNode('code-line-2');
    const codeL3 = getNode('code-line-3');
    const magnifier = getNode('magnifier');
    const securityResult = getNode('security-result');
    const runCursor = getNode('run-cursor');
    const runButton = getNode('run-button');

    const cloudGroup = getNode('cloud');
    const envGroup = getNode('environment');
    const hostLink = getNode('product-host-link');
    const manifest = getNode('manifest');
    const buildTrack = getNode('build-track');
    const buildProgress = getNode('build-progress');
    const buildCheck = getNode('build-check');
    const buildCopy = getNode('build-copy');
    const releaseLink = getNode('release-link');
    const releaseDot = getNode('release-dot');
    const runtimeCheck = getNode('runtime-check');
    const assetsCheck = getNode('assets-check');
    const endpointCard = getNode('endpoint-card');
    const liveEndpoint = getNode('live-endpoint');

    const productPose = getNode('product-pose');
    const surfaceHeading = getNode('surface-heading');
    const statusText = getNode('status');
    const statusDot = getNode('status-dot');
    const blueprint = getNode('blueprint');
    const draftCursor = getNode('draft-cursor');
    const polished = getNode('polished');

    const audienceGroup = getNode('audience');
    const campaign = getNode('campaign');
    const searchPlacement = getNode('search-placement');
    const socialPlacement = getNode('social-placement');
    const distribution = getNode('distribution');

    const leadRecord = getNode('lead-record');
    const workflow = getNode('workflow');
    const wfStep0 = getNode('workflow-step-0');
    const wfStep1 = getNode('workflow-step-1');
    const wfStep2 = getNode('workflow-step-2');
    const wfStep3 = getNode('workflow-step-3');
    const wfStep4 = getNode('workflow-step-4');
    const autoResult = getNode('automatic-result');

    const setVisibility = (el: SVGElement | null, visible: boolean, opacity: number = 1) => {
      if (!el) return;
      el.style.display = visible ? 'inline' : 'none';
      el.style.opacity = visible ? String(opacity) : '0';
      el.setAttribute('opacity', visible ? String(opacity) : '0');
    };

    let active = true;

    const renderFrame = () => {
      if (!active) return;

      const now = Date.now();
      const elapsedSec = ((now - startTimeRef.current) / 1000) % DURATION_SECONDS;
      const t = elapsedSec;

      rootSvg.setAttribute('data-time', t.toFixed(2));

      // 3D Parallax spring
      const tr = tiltRef.current;
      tr.currentX += (tr.targetX - tr.currentX) * 0.08;
      tr.currentY += (tr.targetY - tr.currentY) * 0.08;
      if (viewportRef.current) {
        viewportRef.current.style.transform = `rotateX(${tr.currentX}deg) rotateY(${tr.currentY}deg)`;
      }

      // ==============================================================
      // PHASE 0: DESIGN (0.0s - 4.2s)
      // ==============================================================
      if (t < 4.2) {
        rootSvg.setAttribute('data-phase', '0');

        // Product Pose at center
        if (productPose) {
          setVisibility(productPose, true, 1);
          productPose.setAttribute('transform', 'translate(400 310) scale(1) translate(-250 -165)');
        }
        if (surfaceHeading) surfaceHeading.textContent = 'Website design';
        if (statusText) statusText.textContent = 'Draft';
        if (statusDot) statusDot.setAttribute('fill', '#929BA8');

        // Blueprint & Inks
        const isDrafting = t < 2.4;
        if (blueprint) setVisibility(blueprint, isDrafting, isDrafting ? 1 : 0);
        if (draftCursor) {
          setVisibility(draftCursor, isDrafting, 1);
          const cx = 350 + Math.sin(t * 3) * 120;
          const cy = 200 + Math.cos(t * 3) * 60;
          draftCursor.setAttribute('transform', `translate(${cx} ${cy})`);
        }
        if (polished) setVisibility(polished, t >= 1.8, Math.min(1, (t - 1.8) * 1.5));

        // Hide other main groups
        setVisibility(devGroup, false);
        setVisibility(cloudGroup, false);
        setVisibility(audienceGroup, false);
        setVisibility(leadRecord, false);
        setVisibility(workflow, false);
      }
      // ==============================================================
      // PHASE 1 & 2: CODE & SECURITY (4.2s - 11.2s)
      // ==============================================================
      else if (t >= 4.2 && t < 11.2) {
        rootSvg.setAttribute('data-phase', t < 8.2 ? '1' : '2');

        setVisibility(productPose, false);
        setVisibility(cloudGroup, false);
        setVisibility(audienceGroup, false);
        setVisibility(leadRecord, false);
        setVisibility(workflow, false);

        // Development IDE
        setVisibility(devGroup, true, Math.min(1, (t - 4.2) * 2));

        // Typing code lines
        setVisibility(codeL1, t >= 4.6);
        setVisibility(codeGuard, t >= 5.4);
        setVisibility(codeL2, t >= 6.2);
        setVisibility(codeL3, t >= 7.0);

        // Security Scanner Lens
        const hasMagnifier = t >= 8.0 && t < 10.8;
        setVisibility(magnifier, hasMagnifier, hasMagnifier ? 1 : 0);
        if (hasMagnifier && magnifier) {
          const scanX = 300 + Math.sin((t - 8.0) * 2.8) * 90;
          magnifier.setAttribute('transform', `translate(${scanX} 322)`);
        }

        setVisibility(securityResult, t >= 8.2);

        // Run Button Click
        const isClicking = t >= 9.8 && t < 11.0;
        setVisibility(runCursor, isClicking);
        if (runButton) {
          runButton.setAttribute(
            'transform',
            t >= 10.4 && t < 10.7 ? 'translate(624 152) scale(0.95)' : 'translate(624 152)'
          );
        }
      }
      // ==============================================================
      // PHASE 3: CLOUD DEPLOYMENT (11.2s - 16.5s) — THE EXACT SCREENSHOT!
      // ==============================================================
      else if (t >= 11.2 && t < 16.5) {
        rootSvg.setAttribute('data-phase', '3');

        setVisibility(devGroup, false);
        setVisibility(audienceGroup, false);
        setVisibility(leadRecord, false);
        setVisibility(workflow, false);

        // Cloud Scene Group
        setVisibility(cloudGroup, true, Math.min(1, (t - 11.2) * 2.5));
        setVisibility(envGroup, true);
        setVisibility(hostLink, true);

        // Central 3D Product Pose inside the bracket!
        if (productPose) {
          setVisibility(productPose, true, 1);
          // Gently hovering floating bob in 3D position
          const bobY = 248 + Math.sin(t * 2.5) * 3;
          productPose.setAttribute('transform', `translate(400 ${bobY}) scale(0.68) translate(-250 -165)`);
        }
        if (surfaceHeading) surfaceHeading.textContent = 'Property website';
        if (statusText) statusText.textContent = 'Deploying';
        if (statusDot) statusDot.setAttribute('fill', '#00D2FF');
        if (blueprint) setVisibility(blueprint, false);
        if (draftCursor) setVisibility(draftCursor, false);
        if (polished) setVisibility(polished, true, 1);

        // Bottom Pipeline Cards
        // 1. Build Card
        const buildVisible = t >= 11.6;
        setVisibility(manifest, buildVisible, buildVisible ? 1 : 0);
        if (buildProgress) {
          const fill = Math.min(1, Math.max(0, (t - 11.6) * 1.4));
          buildProgress.setAttribute('stroke-dashoffset', String(1 - fill));
        }
        const buildDone = t >= 12.4;
        setVisibility(buildCheck, buildDone);
        if (buildCopy) {
          buildCopy.textContent = buildDone ? 'Release built' : 'Preparing release';
        }

        // 2. Cloud Card
        const link1Visible = t >= 12.6;
        setVisibility(releaseLink, link1Visible);
        if (releaseDot) {
          const dotProg = Math.min(1, Math.max(0, (t - 12.6) * 2));
          releaseDot.setAttribute('cx', String(255 + dotProg * 50));
        }
        const cloudVisible = t >= 13.0;
        setVisibility(runtimeCheck, cloudVisible);

        // 3. Website Card
        const link2Visible = t >= 13.5;
        setVisibility(assetsCheck, link2Visible);
        setVisibility(endpointCard, t >= 13.8);

        // Deployed text
        setVisibility(liveEndpoint, t >= 14.5, Math.min(1, (t - 14.5) * 2));
      }
      // ==============================================================
      // PHASE 4: AUDIENCE & CAMPAIGN (16.5s - 19.5s)
      // ==============================================================
      else if (t >= 16.5 && t < 19.5) {
        rootSvg.setAttribute('data-phase', '4');

        setVisibility(devGroup, false);
        setVisibility(cloudGroup, false);
        setVisibility(productPose, false);
        setVisibility(leadRecord, false);
        setVisibility(workflow, false);

        setVisibility(audienceGroup, true, Math.min(1, (t - 16.5) * 2));
        setVisibility(campaign, true);
        setVisibility(distribution, true);
        setVisibility(searchPlacement, t >= 17.2);
        setVisibility(socialPlacement, t >= 17.8);
      }
      // ==============================================================
      // PHASE 5: WORKFLOW AUTOMATION (19.5s - 23.3s)
      // ==============================================================
      else {
        rootSvg.setAttribute('data-phase', '5');

        setVisibility(devGroup, false);
        setVisibility(cloudGroup, false);
        setVisibility(productPose, false);
        setVisibility(audienceGroup, false);

        setVisibility(leadRecord, true, Math.min(1, (t - 19.5) * 2));
        setVisibility(workflow, true, Math.min(1, (t - 19.5) * 2));

        setVisibility(wfStep0, t >= 20.0);
        setVisibility(wfStep1, t >= 20.6);
        setVisibility(wfStep2, t >= 21.2);
        setVisibility(wfStep3, t >= 21.8);
        setVisibility(wfStep4, t >= 22.4);
        setVisibility(autoResult, t >= 22.8);
      }

      animFrameRef.current = requestAnimationFrame(renderFrame);
    };

    animFrameRef.current = requestAnimationFrame(renderFrame);
    return () => {
      active = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [mounted, targetElement]);

  // Mouse tilt tracking
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    tiltRef.current.targetY = (nx - 0.5) * 16;
    tiltRef.current.targetX = -(ny - 0.5) * 14;
  }, []);

  const handleMouseLeave = useCallback(() => {
    tiltRef.current.targetX = 3.5;
    tiltRef.current.targetY = -5.0; // Default isometric angle
  }, []);

  if (!mounted || !targetElement) {
    return null;
  }

  const content = (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="MtBytesHero_container relative w-full max-w-[760px] mx-auto select-none"
      data-home-hero-animation="true"
      data-motion-state="running"
      data-duration="23.3"
      style={{
        perspective: '1200px',
      }}
    >
      <div
        ref={viewportRef}
        className="MtBytesHero_viewport relative w-full aspect-[800/620] overflow-hidden transition-transform duration-100 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(3.5deg) rotateY(-5deg)',
        }}
        dangerouslySetInnerHTML={{ __html: `<svg data-node="root" data-continuity-scene="true" viewBox="0 0 800 620" width="100%" height="100%" role="img" aria-label="VisualSoft Global designs a property website for a residential agency, develops its listing system, secures publishing access and deploys it to the cloud. Property campaigns reach buyers, then automation reviews the enquiry, updates the CRM, assigns an agent, sends a reply and schedules follow-up." style="display: block; font-family: inherit; overflow: hidden; transform: translateZ(0px);" data-time="21.5" data-phase="5" data-compact="false"><defs><pattern id="_r_0_-draft-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#A1BEDF" stroke-width=".4" opacity=".14"></path></pattern><path data-node="mobile-release-route" d="M250 496V515"></path><path data-node="mobile-distribution-route" d="M250 417.1V421Q250 427 242 427H137Q129 427 129 435"></path><path data-node="desktop-lead-route" d="M738 193H750Q762 193 762 205V477Q762 489 750 489H612Q600 489 600 501V508.45"></path><path data-node="mobile-lead-route" d="M129 531.2V575Q129 585 141 585H238Q250 585 250 597V622.3"></path><clipPath id="_r_0_-lens-clip"><circle r="49"></circle></clipPath><linearGradient id="_r_0_-lens-metal"><stop stop-color="#3D4A5D"></stop><stop offset=".35" stop-color="#DAE3EF"></stop><stop offset=".65" stop-color="#7E8EA5"></stop><stop offset="1" stop-color="#39465A"></stop></linearGradient><path data-node="desktop-social-route" d="M416 312H432V376Q432 388 444 388H456"></path><path data-node="mobile-social-route" d="M250 417.1V421Q250 427 258 427H361Q369 427 369 435"></path><g><path data-node="desktop-workflow-route-0" d="M253 215H292"></path><path data-node="mobile-workflow-route-0" d="M238 175H262"></path></g><g><path data-node="desktop-workflow-route-1" d="M508 215H547"></path><path data-node="mobile-workflow-route-1" d="M370 234V296"></path></g><g><path data-node="desktop-workflow-route-2" d="M655 274V360"></path><path data-node="mobile-workflow-route-2" d="M262 355H238"></path></g><g><path data-node="desktop-workflow-route-3" d="M547 419H508"></path><path data-node="mobile-workflow-route-3" d="M130 414V476"></path></g><g><path data-node="desktop-workflow-route-4" d="M292 419H253"></path><path data-node="mobile-workflow-route-4" d="M238 535H262"></path></g><linearGradient id="_r_0_-surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#252A32"></stop><stop offset="1" stop-color="#1B2027"></stop></linearGradient><linearGradient id="_r_0_-stylus"><stop stop-color="#858E9C"></stop><stop offset=".25" stop-color="#D7DCE3"></stop><stop offset=".48" stop-color="#B5BECA"></stop><stop offset=".73" stop-color="#626F83"></stop><stop offset="1" stop-color="#343F52"></stop></linearGradient></defs><g data-node="development" opacity="0" display="none" transform="translate(-36 0)"><rect data-node="editor-bg" x="56" y="135" width="688" height="407" rx="12" fill="#191D23" stroke="#566171"></rect><path data-node="editor-divider" d="M56 197H744" stroke="#3E4652"></path><path d="M72 153H225V197H72Z" fill="#292E36"></path><path d="M72 196H225" stroke="#BBC7D8" stroke-width="2"></path><text x="93" y="181" font-size="17" fill="#E2E8F1" font-family="monospace">listings.ts</text><text data-node="editor-context" x="250" y="180" font-size="14" fill="#8F9EB4">Listing publishing</text><g data-node="run-button" transform="translate(624 152)"><rect data-node="run-bg" width="96" height="32" rx="5" fill="#303640" stroke="#546B8E"></rect><path d="M16 10L26 16L16 22Z" fill="#D6E2F8"></path><text data-node="run-copy" x="39" y="22" fill="#E7EEFB" font-size="16" font-weight="600">Run</text></g><g id="_r_0_-code-source" data-node="code-body" font-family="Consolas, monospace" font-size="20" letter-spacing="-.5"><text x="82" y="235" fill="#667B96" font-size="12">01</text><text data-node="code-handler" x="112" y="235" fill="#B7CAE6"><tspan fill="#BBC7D8">async function</tspan> POST(request) {</text><g data-node="code-line-1" opacity="0"><text data-node="code-number-1" x="82" y="280" fill="#667B96" font-size="12">02</text><text x="135" y="280" fill="#D6E0EF"><tspan fill="#BBC7D8">const</tspan> listing = <tspan fill="#BBC7D8">await</tspan></text><text x="157" y="309" fill="#D6E0EF">request.json();</text></g><g data-node="code-guard" opacity="0"><text x="82" y="280" fill="#667B96" font-size="12">02</text><rect data-node="guard-bg" x="121" y="258" width="571" height="33" rx="3" fill="#303B4B"></rect><text x="135" y="280" fill="#D8E5FF">await requireAgent(request);</text></g><g data-node="code-line-2" opacity="0"><rect data-node="issue-line" x="121" y="332" width="571" height="34" rx="3" fill="#B5A68F" fill-opacity=".1" stroke="#B5A68F" stroke-opacity=".7" opacity="0"></rect><text data-node="code-number-2" x="82" y="355" fill="#667B96" font-size="12">03</text><text x="135" y="355" fill="#D6E0EF"><tspan fill="#BBC7D8">await</tspan> properties.publish(listing);</text></g><g data-node="code-line-3" opacity="0"><text data-node="code-number-3" x="82" y="401" fill="#667B96" font-size="12">04</text><text x="135" y="401" fill="#D6E0EF"><tspan fill="#BBC7D8">return</tspan> Response.json(</text><text x="157" y="430" fill="#D6E0EF">{ published: true });</text></g><g data-node="code-close"><text x="112" y="474" fill="#B7CAE6">}</text></g></g><g data-node="magnifier" opacity="0" transform="translate(370 322)"><path d="M37 39L79 83" stroke="#59677C" stroke-width="16" stroke-linecap="round"></path><path d="M40 38L79 80" stroke="#A9B6C9" stroke-width="5" stroke-linecap="round"></path><circle r="57" fill="#191D23" stroke="url(#_r_0_-lens-metal)" stroke-width="8"></circle><circle r="52" fill="#191D23" stroke="#BECDE3" stroke-opacity=".45"></circle><g clip-path="url(#_r_0_-lens-clip)"><g data-node="lens-sample"><use href="#_r_0_-code-source"></use></g></g><path d="M-37-23A43 43 0 0 1-12-40" stroke="#EEF4FF" stroke-opacity=".4" stroke-width="3" stroke-linecap="round" fill="none"></path></g><g data-node="run-cursor" opacity="0"><path d="M0 0L1 24L7 18L13 30L18 27L12 16L22 16Z" fill="#F1F4FA" stroke="#1A2435" stroke-width="1.5"></path></g><g data-node="security-result" opacity="0"><circle data-node="security-dot" cx="82" cy="570" r="3" fill="#BBC7D8"></circle><text data-node="security-copy" x="95" y="576" fill="#BBC7D8" font-size="18">Reviewing publishing access</text></g><text data-node="code-caption" x="400" y="576" text-anchor="middle" fill="#929BA8" font-size="17">Property listings</text></g><g data-node="cloud" opacity="0" display="none" transform="translate(0 22)"><g data-node="environment" opacity="0"><path d="M171 164V145Q171 128 188 128H612Q629 128 629 145V164" fill="none" stroke="#3A4D69"></path><text data-node="cloud-heading" x="400" y="111" text-anchor="middle" font-size="13" letter-spacing="1.8" fill="#C0C8D4">Cloud deployment</text></g><path data-node="product-host-link" d="M400 365V409" fill="none" stroke="#727F92"></path><g data-node="manifest" opacity="0" transform="translate(65 409)"><rect data-node="build-card" width="190" height="96" rx="8" fill="#1B1F25" stroke="#525D6D"></rect><text data-node="build-role" x="20" y="27" font-size="12" letter-spacing="1.1" fill="#ADB8C8">Build</text><text data-node="build-copy" x="20" y="55" font-size="19" fill="#E1E5EC">Preparing release</text><path data-node="build-track" d="M20 76H170" stroke="#414A58" stroke-width="2"></path><path data-node="build-progress" d="M20 76H170" stroke="#BBC7D8" stroke-width="2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"></path><g data-node="build-check" opacity="0"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#BBC7D8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true" x="155" y="12"><path d="M20 6 9 17l-5-5"></path></svg></g></g><g data-node="release-link" opacity="0"><path data-node="release-track" d="M255 457H305" fill="none" stroke="#4C5868"></path><path data-node="release-progress" d="M255 457H305" fill="none" stroke="#BBC7D8" stroke-width="1.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"></path><circle data-node="release-dot" cx="255" cy="457" r="3" fill="#D2D9E3"></circle></g><g data-node="runtime-check" opacity="0" transform="translate(305 409)"><rect data-node="runtime-card" width="190" height="96" rx="8" fill="#1B1F25" stroke="#525D6D"></rect><text data-node="runtime-role" x="20" y="27" font-size="12" letter-spacing="1.1" fill="#ADB8C8">Cloud</text><text data-node="runtime-name" x="20" y="55" font-size="19" fill="#E1E5EC">Cloud service</text><text data-node="runtime-status" x="20" y="79" font-size="14" fill="#B6C0CF">Starting service</text></g><g data-node="assets-check" opacity="0"><path data-node="live-track" d="M495 457H545" stroke="#727F92" fill="none"></path><g data-node="endpoint-card" transform="translate(545 409)"><rect data-node="endpoint-bg" width="190" height="96" rx="8" fill="#1B1F25" stroke="#525D6D"></rect><text data-node="endpoint-role" x="20" y="27" font-size="12" letter-spacing="1.1" fill="#ADB8C8">Website</text><text data-node="endpoint-name" x="20" y="55" font-size="19" fill="#E1E5EC">Property website</text><circle data-node="endpoint-dot" cx="24" cy="74" r="3" fill="#7A879A"></circle><text data-node="endpoint-status" x="36" y="79" font-size="14" fill="#B6C0CF">Health check</text></g></g><g data-node="live-endpoint" opacity="0"><text data-node="deployment-result" x="400" y="555" text-anchor="middle" fill="#BBC7D8" font-size="17">Property website deployed</text></g></g><g data-node="audience" opacity="0" display="none" transform="translate(-30 0)"><g data-node="campaign" opacity="0"><rect x="66" y="128" width="350" height="370" rx="10" fill="#1B1E23" stroke="#565D67"></rect><text x="89" y="161" font-size="17" fill="#C4C9D1">Property campaign</text><path d="M89 179H393" stroke="#3D424B"></path><g data-node="campaign-creative" opacity="0"><text x="89" y="240" font-size="28" letter-spacing="-.9" font-weight="550" fill="#F0F1F3">Find your</text><text x="89" y="275" font-size="28" letter-spacing="-.9" font-weight="550" fill="#F0F1F3">next home.</text><g transform="translate(245 204) scale(1.15)"><defs><linearGradient id="_r_1_-sky" x2="0" y2="1"><stop stop-color="#CEDCDF"></stop><stop offset="1" stop-color="#A9BCC0"></stop></linearGradient><linearGradient id="_r_1_-stone" x2="1" y2="1"><stop stop-color="#E8E4DB"></stop><stop offset="1" stop-color="#CACDC6"></stop></linearGradient><clipPath id="_r_1_-image"><rect width="130" height="120" rx="7"></rect></clipPath></defs><g clip-path="url(#_r_1_-image)"><rect width="130" height="120" fill="url(#_r_1_-sky)"></rect><path d="M0 95L130 86V120H0Z" fill="#7E9184"></path><path d="M24 36L83 28L115 43L56 53Z" fill="#F0EEE6"></path><path d="M24 36L83 28V99L24 107Z" fill="url(#_r_1_-stone)"></path><path d="M83 28L115 43V106L83 99Z" fill="#AEB9B4"></path><path d="M35 47L73 42V68L35 73Z" fill="#526A72"></path><path d="M35 49L73 44V51L35 56Z" fill="#8CA4AB"></path><path d="M49 45V71M61 44V69" stroke="#D2D7CF" stroke-width="1.7"></path><path d="M35 85L59 82V102L35 105Z" fill="#506871"></path><path d="M65 81L75 80V100L65 101Z" fill="#728780"></path><path d="M91 49L106 56V76L91 69Z" fill="#57727B"></path><path d="M18 75L83 66L121 82L56 93Z" fill="#E0E1D9"></path><path d="M18 75V80L83 71V66Z" fill="#ABB7AE"></path><path d="M83 66L121 82V87L83 71Z" fill="#95A79E"></path><path d="M21 108L83 100L126 120H62Z" fill="#C7CEC3"></path><path d="M13 107V75" stroke="#677B6D" stroke-width="2"></path><ellipse cx="13" cy="73" rx="9" ry="18" fill="#687E70"></ellipse><path d="M88 105L108 113" stroke="#6A8070" stroke-width="8" stroke-linecap="round"></path></g><rect width="130" height="120" rx="7" fill="none" stroke="#758B94" stroke-opacity=".55"></rect></g><text x="89" y="372" font-size="17" fill="#B4BAC3">Homes for sale and to rent.</text><rect x="89" y="395" width="168" height="36" rx="4" fill="#233DFF"></rect><text x="107" y="419" font-size="15" fill="#FFFFFF">View properties</text></g><path d="M89 447H393" stroke="#3D424B"></path><text x="89" y="475" font-size="13" fill="#A6AEB9">Search &amp; social</text><g data-node="publish-button" transform="translate(299 456)"><rect data-node="publish-bg" width="94" height="27" rx="4" fill="#303640"></rect><text data-node="publish-copy" x="47" y="18" text-anchor="middle" font-size="13" fill="#E4E7EC">Publish</text></g></g><g data-node="distribution" opacity="0" fill="none" stroke="#707A89" stroke-width="1.25"><path data-node="distribution-route" d="M416 312H432V205Q432 193 444 193H456"></path><path data-node="distribution-branches" d="M416 312H432V376Q432 388 444 388H456"></path><circle data-node="distribution-signal" r="3" fill="#CCD2DC" stroke="none"></circle><circle data-node="social-signal" r="3" fill="#CCD2DC" stroke="none"></circle></g><g data-node="search-placement" opacity="0" transform="translate(456 128)"><rect width="282" height="130" rx="9" fill="#20242A" stroke="#58616D"></rect><rect x="14" y="14" width="254" height="31" rx="15" fill="#14171C" stroke="#434B56"></rect><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#BDC4CE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search" aria-hidden="true" x="26" y="22"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg><text data-node="search-query" x="49" y="35" font-size="14" fill="#D4D8DE">Homes for sale</text><text data-node="search-sponsored" x="17" y="67" font-size="11" fill="#A4ADB9">Sponsored</text><text data-node="search-title" x="17" y="91" font-size="19" fill="#E3E9F3" letter-spacing="-.4">Find your next home.</text><text data-node="search-detail" x="17" y="113" font-size="12" fill="#AEB6C1">Browse available properties.</text></g><g data-node="social-placement" opacity="0" transform="translate(456 306)"><rect width="282" height="164" rx="9" fill="#20242A" stroke="#58616D"></rect><circle cx="24" cy="24" r="9" fill="#687572"></circle><text data-node="social-title" x="41" y="29" font-size="13" fill="#D4D8DE">Property listings</text><text data-node="social-sponsored" x="207" y="29" font-size="10" fill="#A4ADB9">Sponsored</text><g transform="translate(14 46) scale(0.78)"><defs><linearGradient id="_r_2_-sky" x2="0" y2="1"><stop stop-color="#CEDCDF"></stop><stop offset="1" stop-color="#A9BCC0"></stop></linearGradient><linearGradient id="_r_2_-stone" x2="1" y2="1"><stop stop-color="#E8E4DB"></stop><stop offset="1" stop-color="#CACDC6"></stop></linearGradient><clipPath id="_r_2_-image"><rect width="130" height="120" rx="7"></rect></clipPath></defs><g clip-path="url(#_r_2_-image)"><rect width="130" height="120" fill="url(#_r_2_-sky)"></rect><path d="M0 95L130 86V120H0Z" fill="#7E9184"></path><path d="M24 36L83 28L115 43L56 53Z" fill="#F0EEE6"></path><path d="M24 36L83 28V99L24 107Z" fill="url(#_r_2_-stone)"></path><path d="M83 28L115 43V106L83 99Z" fill="#AEB9B4"></path><path d="M35 47L73 42V68L35 73Z" fill="#526A72"></path><path d="M35 49L73 44V51L35 56Z" fill="#8CA4AB"></path><path d="M49 45V71M61 44V69" stroke="#D2D7CF" stroke-width="1.7"></path><path d="M35 85L59 82V102L35 105Z" fill="#506871"></path><path d="M65 81L75 80V100L65 101Z" fill="#728780"></path><path d="M91 49L106 56V76L91 69Z" fill="#57727B"></path><path d="M18 75L83 66L121 82L56 93Z" fill="#E0E1D9"></path><path d="M18 75V80L83 71V66Z" fill="#ABB7AE"></path><path d="M83 66L121 82V87L83 71Z" fill="#95A79E"></path><path d="M21 108L83 100L126 120H62Z" fill="#C7CEC3"></path><path d="M13 107V75" stroke="#677B6D" stroke-width="2"></path><ellipse cx="13" cy="73" rx="9" ry="18" fill="#687E70"></ellipse><path d="M88 105L108 113" stroke="#6A8070" stroke-width="8" stroke-linecap="round"></path></g><rect width="130" height="120" rx="7" fill="none" stroke="#758B94" stroke-opacity=".55"></rect></g><text data-node="social-line-1" x="132" y="78" font-size="18" fill="#ECEEF1" letter-spacing="-.4">Find your</text><text data-node="social-line-2" x="132" y="102" font-size="18" fill="#ECEEF1" letter-spacing="-.4">next home.</text><path d="M132 126H260" stroke="#4C535E"></path><text x="132" y="144" font-size="13" fill="#D9DFE8">View homes</text><g data-node="social-reactions" color="#AAB4C2"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart" aria-hidden="true" x="16" y="146"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle" aria-hidden="true" x="38" y="146"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path></svg><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bookmark" aria-hidden="true" x="92" y="146"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path></svg></g></g><g data-node="engagement" opacity="0"><path data-node="engagement-return" d="M738 193H750Q762 193 762 205V477Q762 489 750 489H612Q600 489 600 501V508.45M738 388H762" fill="none" stroke="#747E8E" stroke-width="1.25"></path><circle data-node="lead-signal" r="3" fill="#D6DDE7"></circle></g></g><g data-node="product-pose" transform="translate(600 553) scale(0.27) matrix(1 0 0 1 0 0) translate(-250 -165)" display="none" opacity="0"><rect x="0" y="4" width="500" height="330" rx="11" fill="#05070b" opacity=".45"></rect><rect data-node="surface" width="500" height="330" rx="11" fill="#181F28" stroke="#47515f"></rect><path d="M12 1H488" stroke="#677485" stroke-opacity=".45"></path><text data-node="surface-heading" x="26" y="28" font-size="11" letter-spacing="1.25" fill="#A6AFBB">Website design</text><g data-node="product-status"><circle data-node="status-dot" cx="413" cy="24" r="2.5" fill="#929BA8"></circle><text data-node="status" x="423" y="28" font-size="12" fill="#A6AFBB">Draft</text></g><path d="M26 44H474" stroke="#38414d"></path><g data-node="guides" fill="none" stroke="#748298" stroke-width=".7" stroke-dasharray="3 6" opacity="0.3"><path d="M36 74V292M288 211V292M306 211V292M464 74V292M20 231H480"></path></g><g data-node="blueprint" opacity="1"><rect x="24" y="54" width="452" height="251" fill="url(#_r_0_-draft-grid)"></rect><g fill="none" stroke="#718DAC" stroke-width="1"><g data-node="draft-heading" opacity="0"><path d="M52 100H193M52 124H231" stroke-width="4"></path><rect x="333" y="76" width="131" height="111" rx="3"></rect><path d="M349 170V116L380 98L409 116V170H349M409 170H449V130L429 117L409 130M361 131H376V149H361ZM385 128H399V146H385Z" stroke-opacity=".5"></path></g><g data-node="draft-field" opacity="0"><path d="M52 253H155M264 249L270 255L276 249"></path></g><g data-node="draft-action" opacity="0" transform="translate(314 242) scale(0.92) translate(-306 -231)"><path d="M360 253H410"></path></g></g><g data-node="draft-selection" opacity="0" fill="#15253A" stroke="#A3C4EF" stroke-width="1.1" transform="translate(314 242) scale(0.92) translate(-306 -231)"><rect x="303" y="228" width="6" height="6"></rect><rect x="461" y="228" width="6" height="6"></rect><rect x="303" y="272" width="6" height="6"></rect><rect x="461" y="272" width="6" height="6"></rect></g><g data-node="draft-alignment" opacity="0" fill="none" stroke="#BBC7D8" stroke-width=".8"><path d="M27 231H483M27 275H483" stroke-dasharray="3 4"></path><path d="M298 223V283" stroke-dasharray="2 5"></path></g><text data-node="draft-note" x="36" y="306" fill="#91ABC9" font-size="11" letter-spacing=".5" opacity="0"></text><g data-node="draft-cursor" opacity="0" transform="translate(489 300)"><path d="M0 0L1 22L7 16L12 26L16 24L11 14L20 14Z" fill="#E7EFFB" stroke="#101C2B" stroke-width="1.3"></path></g></g>    <path data-node="ink-0" data-stroke="0" d="M44 76H273Q281 76 281 84V153Q281 161 273 161H44Q36 161 36 153V84Q36 76 44 76" fill="none" stroke="#A9B5C6" stroke-width="1.3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0.96" stroke-linecap="round" opacity="1"></path><path data-node="ink-1" data-stroke="1" d="M36 188H271" fill="none" stroke="#A9B5C6" stroke-width="1.3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke-linecap="round" opacity="1"></path><path data-node="ink-2" data-stroke="2" d="M44 231H280Q288 231 288 239V267Q288 275 280 275H44Q36 275 36 267V239Q36 231 44 231" fill="none" stroke="#A9B5C6" stroke-width="1.3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke-linecap="round" opacity="1"></path><path data-node="ink-3" data-stroke="3" d="M314 231H456Q464 231 464 239V267Q464 275 456 275H314Q306 275 306 267V239Q306 231 314 231" fill="none" stroke="#A9B5C6" stroke-width="1.3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke-linecap="round" transform="translate(314 242) scale(0.92) translate(-306 -231)" opacity="1"></path><g data-node="polished" opacity="0"><text data-node="title-1" x="36" y="105" fill="#F0F2F5" font-size="40" font-weight="550" letter-spacing="-1.6" opacity="1">Find your</text><text data-node="title-2" x="36" y="151" fill="#F0F2F5" font-size="40" font-weight="550" letter-spacing="-1.6" opacity="1">next home.</text><text data-node="product-subline" x="36" y="190" fill="#A4ADB9" font-size="15" opacity="1">Homes for sale and to rent.</text><g data-node="product-wave" opacity="1"><g transform="translate(334 78) scale(1)"><defs><linearGradient id="_r_3_-sky" x2="0" y2="1"><stop stop-color="#CEDCDF"></stop><stop offset="1" stop-color="#A9BCC0"></stop></linearGradient><linearGradient id="_r_3_-stone" x2="1" y2="1"><stop stop-color="#E8E4DB"></stop><stop offset="1" stop-color="#CACDC6"></stop></linearGradient><clipPath id="_r_3_-image"><rect width="130" height="120" rx="7"></rect></clipPath></defs><g clip-path="url(#_r_3_-image)"><rect width="130" height="120" fill="url(#_r_3_-sky)"></rect><path d="M0 95L130 86V120H0Z" fill="#7E9184"></path><path d="M24 36L83 28L115 43L56 53Z" fill="#F0EEE6"></path><path d="M24 36L83 28V99L24 107Z" fill="url(#_r_3_-stone)"></path><path d="M83 28L115 43V106L83 99Z" fill="#AEB9B4"></path><path d="M35 47L73 42V68L35 73Z" fill="#526A72"></path><path d="M35 49L73 44V51L35 56Z" fill="#8CA4AB"></path><path d="M49 45V71M61 44V69" stroke="#D2D7CF" stroke-width="1.7"></path><path d="M35 85L59 82V102L35 105Z" fill="#506871"></path><path d="M65 81L75 80V100L65 101Z" fill="#728780"></path><path d="M91 49L106 56V76L91 69Z" fill="#57727B"></path><path d="M18 75L83 66L121 82L56 93Z" fill="#E0E1D9"></path><path d="M18 75V80L83 71V66Z" fill="#ABB7AE"></path><path d="M83 66L121 82V87L83 71Z" fill="#95A79E"></path><path d="M21 108L83 100L126 120H62Z" fill="#C7CEC3"></path><path d="M13 107V75" stroke="#677B6D" stroke-width="2"></path><ellipse cx="13" cy="73" rx="9" ry="18" fill="#687E70"></ellipse><path d="M88 105L108 113" stroke="#6A8070" stroke-width="8" stroke-linecap="round"></path></g><rect width="130" height="120" rx="7" fill="none" stroke="#758B94" stroke-opacity=".55"></rect></g></g><g data-node="product-field" opacity="1"><rect x="36" y="231" width="252" height="44" rx="7" fill="#242A32" stroke="#4B5667"></rect><text data-node="field-copy" x="51" y="258" font-size="15" fill="#D5DCE5">City or neighbourhood</text><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A8B6CB" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down" aria-hidden="true" x="258" y="245"><path d="m6 9 6 6 6-6"></path></svg></g><g data-node="product-action" opacity="1"><rect data-node="action-bg" x="306" y="231" width="158" height="44" rx="7" fill="#303640" stroke="#586477"></rect><text data-node="action-copy" x="385" y="258" text-anchor="middle" font-size="15" font-weight="550" fill="#F0F2F5">View properties</text></g><g data-node="product-ready" opacity="0"></g></g></g><defs><marker id="_r_4_-arrow" viewBox="0 0 6 6" refX="6" refY="3" markerWidth="5" markerHeight="5" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#8692A2" stroke-width="1"></path></marker></defs><g data-node="lead-record" opacity="1" display="inline" transform="translate(145 215) scale(1)"><rect x="-108" y="-59" width="216" height="118" rx="8" fill="#20242B" stroke="#8993A1"></rect><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#BAC4D1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-inbox" aria-hidden="true" x="-89" y="-41"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg><text data-node="lead-title" x="-89" y="1" font-size="23" letter-spacing="-.5" font-weight="500" fill="#ECEEF2">New enquiry</text><text x="-89" y="34" font-size="15" fill="#ADB7C5">Property viewing</text></g><g data-node="workflow" opacity="1" display="inline"><text data-node="workflow-heading" x="400" y="100" text-anchor="middle" font-size="21" letter-spacing="-.5" fill="#D9DDE5">From enquiry to agent</text><g><path data-node="workflow-route-0" d="M253 215H292" fill="none" stroke="#424A56" stroke-width="1.3" marker-end="url(#_r_4_-arrow)"></path><path data-node="workflow-progress-0" d="M253 215H292" fill="none" stroke="#BDC8D8" stroke-width="1.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"></path><circle data-node="workflow-packet-0" r="3" fill="#E0E6EF" opacity="0" cx="292" cy="215"></circle><g data-node="workflow-step-0" opacity="1" transform="translate(400 215)"><rect data-node="workflow-card-0" x="-108" y="-59" width="216" height="118" rx="8" fill="#1C2026" stroke="#8995A7"></rect><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#AEBBCD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-check" aria-hidden="true" x="-89" y="-41"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="m9 14 2 2 4-4"></path></svg><text x="-89" y="1" font-size="22" letter-spacing="-.5" font-weight="500" fill="#E5E9EF">Review enquiry</text><text data-node="workflow-detail-0" x="-89" y="34" font-size="14" fill="#ADB7C5">Area &amp; budget checked</text><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D3DCE9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true" data-node="workflow-done-0" x="75" y="-42" opacity="1"><path d="M20 6 9 17l-5-5"></path></svg></g></g><g><path data-node="workflow-route-1" d="M508 215H547" fill="none" stroke="#424A56" stroke-width="1.3" marker-end="url(#_r_4_-arrow)"></path><path data-node="workflow-progress-1" d="M508 215H547" fill="none" stroke="#BDC8D8" stroke-width="1.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"></path><circle data-node="workflow-packet-1" r="3" fill="#E0E6EF" opacity="0" cx="547" cy="215"></circle><g data-node="workflow-step-1" opacity="1" transform="translate(655 215)"><rect data-node="workflow-card-1" x="-108" y="-59" width="216" height="118" rx="8" fill="#1C2026" stroke="#8995A7"></rect><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#AEBBCD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-contact-round" aria-hidden="true" x="-89" y="-41"><path d="M16 2v2"></path><path d="M17.915 22a6 6 0 0 0-12 0"></path><path d="M8 2v2"></path><circle cx="12" cy="12" r="4"></circle><rect x="3" y="4" width="18" height="18" rx="2"></rect></svg><text x="-89" y="1" font-size="22" letter-spacing="-.5" font-weight="500" fill="#E5E9EF">Update CRM</text><text data-node="workflow-detail-1" x="-89" y="34" font-size="14" fill="#ADB7C5">Contact saved</text><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D3DCE9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true" data-node="workflow-done-1" x="75" y="-42" opacity="1"><path d="M20 6 9 17l-5-5"></path></svg></g></g><g><path data-node="workflow-route-2" d="M655 274V360" fill="none" stroke="#424A56" stroke-width="1.3" marker-end="url(#_r_4_-arrow)"></path><path data-node="workflow-progress-2" d="M655 274V360" fill="none" stroke="#BDC8D8" stroke-width="1.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"></path><circle data-node="workflow-packet-2" r="3" fill="#E0E6EF" opacity="0" cx="655" cy="360"></circle><g data-node="workflow-step-2" opacity="1" transform="translate(655 419)"><rect data-node="workflow-card-2" x="-108" y="-59" width="216" height="118" rx="8" fill="#1C2026" stroke="#8995A7"></rect><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#AEBBCD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-round-check" aria-hidden="true" x="-89" y="-41"><path d="M2 21a8 8 0 0 1 13.292-6"></path><circle cx="10" cy="8" r="5"></circle><path d="m16 19 2 2 4-4"></path></svg><text x="-89" y="1" font-size="22" letter-spacing="-.5" font-weight="500" fill="#E5E9EF">Assign agent</text><text data-node="workflow-detail-2" x="-89" y="34" font-size="14" fill="#ADB7C5">Agent assigned</text><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D3DCE9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true" data-node="workflow-done-2" x="75" y="-42" opacity="1"><path d="M20 6 9 17l-5-5"></path></svg></g></g><g><path data-node="workflow-route-3" d="M547 419H508" fill="none" stroke="#424A56" stroke-width="1.3" marker-end="url(#_r_4_-arrow)"></path><path data-node="workflow-progress-3" d="M547 419H508" fill="none" stroke="#BDC8D8" stroke-width="1.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"></path><circle data-node="workflow-packet-3" r="3" fill="#E0E6EF" opacity="0" cx="508" cy="419"></circle><g data-node="workflow-step-3" opacity="1" transform="translate(400 419)"><rect data-node="workflow-card-3" x="-108" y="-59" width="216" height="118" rx="8" fill="#1C2026" stroke="#8995A7"></rect><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#AEBBCD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send" aria-hidden="true" x="-89" y="-41"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path></svg><text x="-89" y="1" font-size="22" letter-spacing="-.5" font-weight="500" fill="#E5E9EF">Send reply</text><text data-node="workflow-detail-3" x="-89" y="34" font-size="14" fill="#ADB7C5">Reply sent</text><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D3DCE9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true" data-node="workflow-done-3" x="75" y="-42" opacity="1"><path d="M20 6 9 17l-5-5"></path></svg></g></g><g><path data-node="workflow-route-4" d="M292 419H253" fill="none" stroke="#424A56" stroke-width="1.3" marker-end="url(#_r_4_-arrow)"></path><path data-node="workflow-progress-4" d="M292 419H253" fill="none" stroke="#BDC8D8" stroke-width="1.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"></path><circle data-node="workflow-packet-4" r="3" fill="#E0E6EF" opacity="0" cx="253" cy="419"></circle><g data-node="workflow-step-4" opacity="1" transform="translate(145 419)"><rect data-node="workflow-card-4" x="-108" y="-59" width="216" height="118" rx="8" fill="#1C2026" stroke="#8995A7"></rect><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#AEBBCD" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-check" aria-hidden="true" x="-89" y="-41"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path><path d="m9 16 2 2 4-4"></path></svg><text x="-89" y="1" font-size="22" letter-spacing="-.5" font-weight="500" fill="#E5E9EF">Plan follow-up</text><text data-node="workflow-detail-4" x="-89" y="34" font-size="14" fill="#ADB7C5">Follow-up scheduled</text><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D3DCE9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true" data-node="workflow-done-4" x="75" y="-42" opacity="1"><path d="M20 6 9 17l-5-5"></path></svg></g></g><g data-node="automatic-result" opacity="1" transform="translate(0 0)"><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#C7D0DE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check" aria-hidden="true" x="184" y="550"><path d="M20 6 9 17l-5-5"></path></svg><text x="215" y="565" font-size="17" fill="#C7D0DE">Enquiries routed. Follow-ups scheduled.</text></g></g></svg>` }}
      />
    </div>
  );

  return createPortal(content, targetElement);
}

export default MtBytesHeroAnimation;
