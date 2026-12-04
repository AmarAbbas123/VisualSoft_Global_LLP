import React from "react";
import Link from "next/link";
import VisualSoftLogo from "./VisualSoftLogo";
import {
  Terminal,
  Building2,
  UsersRound,
  Layers,
  Linkedin,
  Facebook,
  Instagram
} from "lucide-react";

// Social profiles matching target site
const SOCIAL_PROFILES = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/company/visualsoft-global"
  },
  {
    icon: function XIcon({ className }: { className?: string }) {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26L22.827 21.75H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zM17.083 19.77h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    },
    label: "X",
    href: "#"
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "#"
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "#"
  }
];

// Footer navigation columns matching target site
const FOOTER_COLUMNS = [
  {
    title: "Capabilities",
    icon: Terminal,
    links: [
      { title: "AI-Enabled Custom Software Development", path: "/capabilities/custom-software-development" },
      { title: "AI-Enabled Embedded System Design", path: "/capabilities/embedded-system-design" },
      { title: "AI Agent Development", path: "/capabilities/ai-agent-development" },
      { title: "Managed IT Services", path: "/capabilities/managed-it-services" },
      { title: "Data & Analytics", path: "/capabilities/data-analytics" },
      { title: "Digital Marketing Services", path: "/capabilities/digital-marketing-services" }
    ]
  },
  {
    title: "Industries",
    icon: Building2,
    links: [
      { title: "Technology", path: "/industries/technology" },
      { title: "Retail & E-commerce", path: "/industries/retail-e-commerce" },
      { title: "FinTech", path: "/industries/fintech" },
      { title: "Transportation", path: "/industries/transportation" },
      { title: "Surveillance", path: "/industries/surveillance" },
      { title: "Education", path: "/industries/education" },
      { title: "Manufacturing", path: "/industries/manufacturing" },
      { title: "Supply Chain", path: "/industries/supply-chain" }
    ]
  },
  {
    title: "Company",
    icon: UsersRound,
    links: [
      { title: "Who We Are", path: "/who-we-are" },
      { title: "What We Think", path: "/what-we-think" },
      { title: "Case Studies", path: "/case-studies" },
      { title: "Talk To Us", path: "/contact" }
    ]
  },
  {
    title: "Our Products",
    icon: Layers,
    links: [
      { title: "Omnia Intelligent Suite", path: "/products/omnia-intelligent-suite" },
      { title: "Smart Parking Management", path: "/products/omnia-intelligent-suite#features" },
      { title: "AI Video Surveillance", path: "/products/omnia-intelligent-suite#features" },
      { title: "Vehicle & Plate Tracking", path: "/products/omnia-intelligent-suite#features" },
      { title: "Incident & Alarm Alerts", path: "/products/omnia-intelligent-suite#features" },
      { title: "Unified Command Center", path: "/products/omnia-intelligent-suite#features" },
      { title: "Facility Intelligence", path: "/products/omnia-intelligent-suite#features" }
    ]
  }
];

export default function Footer() {
  return (
    <footer id="global-footer" className="bg-[#1F2421] text-white pt-14 pb-8 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-[30px] gap-y-8 pb-10 md:grid-cols-4 lg:grid-cols-[minmax(290px,1.3fr)_repeat(4,minmax(0,1fr))] lg:gap-x-3.5 lg:gap-y-5 lg:pb-12">
          {/* Brand Column */}
          <div className="col-span-2 space-y-5 md:col-span-4 lg:col-span-1 lg:pr-4">
            <div className="flex min-w-0 items-center text-white">
              <VisualSoftLogo className="h-11 w-auto max-w-full shrink-0 text-white transition-all" />
            </div>
            <p className="max-w-[290px] text-xs font-light leading-[1.75] text-neutral-400">
              VisualSoft Global transforms visionary ideas into innovative, high-performance ICT products and enterprise intelligence, delivering mission-critical digital systems backed by over 25 years of proven technical lineage.
            </p>
            <div className="flex items-center gap-3.5 pt-0.5">
              {SOCIAL_PROFILES.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={`${item.label} profile link`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-700/50 bg-neutral-800 text-neutral-400 transition-colors hover:bg-brand-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7E4FF]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          {FOOTER_COLUMNS.map((column) => {
            const ColumnIcon = column.icon;
            const headerId = `footer-${column.title.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <section key={column.title} aria-labelledby={headerId} className="min-w-0 md:col-span-1 lg:col-span-1">
                <h2
                  id={headerId}
                  className="flex items-center gap-2 border-b border-white/10 pb-3 text-sm font-bold uppercase tracking-[0.14em] text-[#F4E7CE]"
                >
                  <ColumnIcon className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-[9px]">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.title}`}>
                      <Link
                        href={link.path}
                        className="group inline-flex items-center gap-0 text-sm font-light text-[#B8C9BA] transition-all duration-200 hover:translate-x-1 hover:text-[#B7E4FF] focus-visible:translate-x-1 focus-visible:text-[#B7E4FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7E4FF]"
                      >
                        <span className="mr-0 h-px w-0 bg-brand-blue transition-all duration-200 group-hover:mr-2 group-hover:w-3 group-focus-visible:mr-2 group-focus-visible:w-3" />
                        <span className="min-w-0 break-words">{link.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Bottom Bar */}
        <div className="mt-2 flex flex-col items-start justify-between gap-4 border-t border-neutral-800/80 pt-6 text-xs font-light text-neutral-300 sm:flex-row sm:items-center">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} VisualSoft Global LLP. All Rights Reserved.</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-[#B7E4FF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#B7E4FF] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
