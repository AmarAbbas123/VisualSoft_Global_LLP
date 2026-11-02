"use client";

import { useEffect } from "react";

export default function CapabilityDeliveryInteractivity() {
  useEffect(() => {
    const deliveryLinks = document.querySelectorAll<HTMLAnchorElement>("[data-delivery-link]");
    const deliveryStages = document.querySelectorAll<HTMLElement>("[data-delivery-stage]");

    if (deliveryLinks.length === 0 || deliveryStages.length === 0) return;

    // 1. Scroll spy using IntersectionObserver to update aria-current="step"
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          deliveryLinks.forEach((link) => {
            const href = link.getAttribute("href");
            if (href === `#${id}`) {
              link.setAttribute("aria-current", "step");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0
    });

    deliveryStages.forEach((stage) => observer.observe(stage));

    // 2. Smooth click navigation with header offset
    const handleLinkClick = (e: MouseEvent, link: HTMLAnchorElement) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const header = document.getElementById("global-header");
      const headerHeight = header ? header.offsetHeight : 80;
      const rect = targetEl.getBoundingClientRect();
      const targetY = rect.top + window.scrollY - headerHeight - 20;

      window.scrollTo({
        top: targetY,
        behavior: "smooth"
      });
    };

    const linkHandlers: Array<() => void> = [];
    deliveryLinks.forEach((link) => {
      const handler = (e: MouseEvent) => handleLinkClick(e, link);
      link.addEventListener("click", handler);
      linkHandlers.push(() => link.removeEventListener("click", handler));
    });

    return () => {
      observer.disconnect();
      linkHandlers.forEach((clean) => clean());
    };
  }, []);

  return null;
}

