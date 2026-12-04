import React from "react";
import HomeClientInteractivity from "@/components/HomeClientInteractivity";
import HeroKineticBackground from "@/components/hero/HeroKineticBackground";
import MtBytesHeroAnimation from "@/components/hero/MtBytesHeroAnimation";
import HeroVideoBackground from "@/components/hero/HeroVideoBackground";
import VideoAutoplayFix from "@/components/VideoAutoplayFix";
import OurPresenceGlobe from "@/components/presence/OurPresenceGlobe";

export interface HomePageViewProps {
  contentHtml: string;
}

/**
 * HomePageView
 * Renders the VisualSoft Homepage with:
 * - Top Hero section (#hero) with the 6 background videos playing behind the original hero content
 * - Secondary Hero copy section (#hero-copy) with kinetic canvas background & 3D MtBytes continuity scene
 * - WebGL 3D Earth planet background & golden radar pings on Our Presence section (#ecosystem)
 */
export function HomePageView({ contentHtml }: HomePageViewProps) {
  let renderedHtml = contentHtml;

  /*
  // [COMMENTED OUT] Secondary hero section duplication logic (#hero-copy)
  if (renderedHtml && !renderedHtml.includes('id="hero-copy"')) {
    const heroStartTag = '<section id="hero"';
    const heroEndTag = "</section>";
    const startIdx = renderedHtml.indexOf(heroStartTag);
    if (startIdx !== -1) {
      const endIdx = renderedHtml.indexOf(heroEndTag, startIdx);
      if (endIdx !== -1) {
        const heroSection = renderedHtml.substring(startIdx, endIdx + heroEndTag.length);
        const duplicateHero = heroSection.replace('id="hero"', 'id="hero-copy"');
        renderedHtml =
          renderedHtml.slice(0, endIdx + heroEndTag.length) +
          duplicateHero +
          renderedHtml.slice(endIdx + heroEndTag.length);
      }
    }
  }
  */

  // Remove right-side artwork/animation from Hero 1 (HeroSection_artwork__yAs63)
  // so Hero 1 only features the smooth background video playlist and clean typography
  if (renderedHtml) {
    const hero1Start = renderedHtml.indexOf('<section id="hero"');
    if (hero1Start !== -1) {
      const hero1End = renderedHtml.indexOf('</section>', hero1Start);
      if (hero1End !== -1) {
        const hero1Section = renderedHtml.substring(hero1Start, hero1End);
        const artworkIdx = hero1Section.indexOf('<div class="HeroSection_artwork__yAs63"');
        if (artworkIdx !== -1) {
          const cleanedHero1 = hero1Section.substring(0, artworkIdx) + '</div>';
          renderedHtml = renderedHtml.slice(0, hero1Start) + cleanedHero1 + renderedHtml.slice(hero1End);
        }
      }
    }
  }

  // [COMMENTED OUT] Second Hero section (#hero-copy)
  // Preserved as an HTML comment so it is not completely removed, but excluded from browser rendering
  if (
    renderedHtml &&
    renderedHtml.includes('<section id="hero-copy"') &&
    !renderedHtml.includes('<!-- [COMMENTED OUT SECOND HERO SECTION]')
  ) {
    const heroCopyStart = renderedHtml.indexOf('<section id="hero-copy"');
    const heroCopyEnd = renderedHtml.indexOf('</section>', heroCopyStart);
    if (heroCopyStart !== -1 && heroCopyEnd !== -1) {
      const endTag = '</section>';
      const heroCopySection = renderedHtml.substring(heroCopyStart, heroCopyEnd + endTag.length);
      const safeHeroCopySection = heroCopySection.replace(/<!--\s*-->/g, ' ');
      renderedHtml =
        renderedHtml.slice(0, heroCopyStart) +
        `<!-- [COMMENTED OUT SECOND HERO SECTION]\n${safeHeroCopySection}\n-->` +
        renderedHtml.slice(heroCopyEnd + endTag.length);
    }
  }

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="site-main flex-grow w-full bg-white relative"
      >
        <div
          dangerouslySetInnerHTML={{ __html: renderedHtml }}
          style={{ display: "contents" }}
        />
        {/* Master Background Video (home bg.mp4) for Main Top Hero (#hero) */}
        <HeroVideoBackground targetId="hero" videoSrc="/video/v2/home%20bg.mp4" />

        {/* [COMMENTED OUT] Secondary Hero copy section (#hero-copy) components */}
        {/* <HeroKineticBackground targetId="hero-copy" /> */}
        {/* <MtBytesHeroAnimation targetId="hero-copy" /> */}

        {/* WebGL 3D Planet Globe Background for Our Presence (#ecosystem) */}
        <OurPresenceGlobe targetId="ecosystem" />
        <VideoAutoplayFix />

        {/* Global style enforcement to completely eliminate left border and vertical indicator bar on tabs */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              #ecosystem .OurPresence_tab,
              #ecosystem .OurPresence_tab:focus,
              #ecosystem .OurPresence_tab:focus-visible,
              #ecosystem .OurPresence_tab:focus-within,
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
              #ecosystem .OurPresence_tab:focus-visible::before,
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
            `,
          }}
        />
      </main>
      <HomeClientInteractivity />
    </>
  );
}

export default HomePageView;
