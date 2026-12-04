"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import VisualSoftLogo from "./VisualSoftLogo";
import LanguageSwitcher from "./LanguageSwitcher";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Terminal,
  Cloud,
  ShieldCheck,
  Palette,
  TrendingUp,
  Cpu,
  Laptop,
  ShoppingBag,
  Landmark,
  Truck,
  Factory,
  Boxes,
  UtensilsCrossed,
  Building2,
  HeartPulse,
  GraduationCap,
  Hotel,
  Compass,
  Layers,
  Users,
  Zap,
  Sparkles,
  Car,
  Video,
  ScanLine,
  Bell,
  LayoutDashboard,
  Server,
  Globe,
  Briefcase,
  History,
  Send,
  Award
} from "lucide-react";

// Capabilities array matching target site
const CAPABILITIES = [
  {
    title: "AI-Enabled Custom Software Development",
    icon: Terminal,
    desc: "Software built for your needs",
    path: "/capabilities/custom-software-development"
  },
  {
    title: "AI-Enabled Embedded System Design",
    icon: Cpu,
    desc: "Connected hardware & IoT embedded systems",
    path: "/capabilities/embedded-system-design"
  },
  {
    title: "AI Agent Development",
    icon: Sparkles,
    desc: "Autonomous agents & intelligent workflows",
    path: "/capabilities/ai-agent-development"
  },
  {
    title: "Managed IT Services",
    icon: ShieldCheck,
    desc: "Proactive infrastructure & security operations",
    path: "/capabilities/managed-it-services"
  },
  {
    title: "Data & Analytics",
    icon: Layers,
    desc: "Business intelligence & predictive insights",
    path: "/capabilities/data-analytics"
  },
  {
    title: "Digital Marketing Services",
    icon: TrendingUp,
    desc: "Reach more people and grow sales",
    path: "/capabilities/digital-marketing-services"
  }
];

// Industries array matching target site
const INDUSTRIES = [
  { title: "Technology", icon: Laptop, path: "/industries/technology" },
  { title: "Retail & E-commerce", icon: ShoppingBag, path: "/industries/retail-e-commerce" },
  { title: "FinTech", icon: Landmark, path: "/industries/fintech" },
  { title: "Transportation", icon: Truck, path: "/industries/transportation" },
  { title: "Surveillance", icon: ShieldCheck, path: "/industries/surveillance" },
  { title: "Education", icon: GraduationCap, path: "/industries/education" },
  { title: "Manufacturing", icon: Factory, path: "/industries/manufacturing" },
  { title: "Supply Chain", icon: Boxes, path: "/industries/supply-chain" }
];

// Company links matching target site
const COMPANY_LINKS = [
  { title: "About VisualSoft", icon: Building2, desc: "Meet VisualSoft and the capabilities we bring together.", path: "/who-we-are" },
  { title: "Our Journey", icon: History, desc: "How VisualSoft has grown and evolved across 25+ years.", path: "/who-we-are#our-journey" },
  { title: "Leadership Team", icon: Users, desc: "Meet the executive leaders behind our global squads.", path: "/who-we-are#leadership" },
  { title: "Careers", icon: Briefcase, desc: "Explore open engineering opportunities with us.", path: "/careers", badge: "HIRING" },
  { title: "Talk To Us", icon: Send, desc: "Consult directly with our solution architects.", path: "/contact" }
];

// Principles & Approach matching target site
const PRINCIPLES_LINKS = [
  { title: "Mission & Vision", icon: Compass, desc: "The purpose behind our work and the future we build.", path: "/who-we-are#mission-and-vision" },
  { title: "Our Values", icon: Award, desc: "The core principles that guide our technical decisions.", path: "/who-we-are#our-values" },
  { title: "Our Approach", icon: Layers, desc: "How we align cross-discipline capabilities around your goals.", path: "/who-we-are#our-approach" },
  { title: "Global Operations", icon: Globe, desc: "15+ countries served with 24/7 mission-critical operations.", path: "/who-we-are#our-journey" },
  { title: "Zero-Trust Security", icon: ShieldCheck, desc: "Enterprise governance, data protection, and compliance.", path: "/who-we-are#our-values" }
];

// Company Quick Links
const COMPANY_QUICK_LINKS = [
  { title: "Who We Are", href: "/who-we-are" },
  { title: "Leadership", href: "/who-we-are#leadership" },
  { title: "Open Roles", href: "/careers" },
  { title: "Contact Us", href: "/contact" }
];

// Perspectives links matching target site
const PERSPECTIVES_LINKS = [
  { title: "Experience & Product", icon: Compass, desc: "Build useful products and clearer customer journeys.", path: "/perspectives?topic=experience#all-perspectives" },
  { title: "Digital Operations", icon: Layers, desc: "Connect platforms, software and everyday operations.", path: "/perspectives?topic=platforms#all-perspectives" },
  { title: "AI & Automation", icon: Sparkles, desc: "Explore where AI and automation can create practical value.", path: "/perspectives?topic=ai#all-perspectives" },
  { title: "Cybersecurity & Trust", icon: ShieldCheck, desc: "Make informed decisions about security, risk and responsible technology.", path: "/perspectives?topic=security#all-perspectives" },
  { title: "Strategy & Transformation", icon: TrendingUp, desc: "Plan technology changes around your business priorities.", path: "/perspectives?topic=strategy#all-perspectives" }
];

// Solution studies matching target site
const SOLUTION_STUDIES = [
  {
    title: "Urban Security & Intelligence",
    icon: Building2,
    desc: "Public-safety GIS mapping & ANPR control",
    path: "/case-studies/urban-security-intelligence-system"
  },
  {
    title: "UAE E-Invoicing Platform",
    icon: Landmark,
    desc: "Automated tax compliance & data validation",
    path: "/case-studies/e-invoicing-readiness-platform"
  },
  {
    title: "Global SaaS Architecture",
    icon: Laptop,
    desc: "Tenant-aware scaling for enterprise B2B SaaS",
    path: "/case-studies/global-b2b-b2c-saas-platform"
  },
  {
    title: "Visual Pattern Recognition",
    icon: ScanLine,
    desc: "Edge computer vision & inspection models",
    path: "/case-studies/visual-pattern-recognition"
  },
  {
    title: "Reverse E-Commerce Platform",
    icon: ShoppingBag,
    desc: "High-throughput retail workflow automation",
    path: "/case-studies/reverse-ecommerce-platform"
  }
];

// Engagement models matching target site
const ENGAGEMENT_MODELS = [
  { title: "Project-Based Delivery", icon: Layers, href: "/contact" },
  { title: "Dedicated Teams", icon: Users, href: "/contact" },
  { title: "DDaaS Model", icon: Zap, href: "/ddaas" }
];

// Product Modules matching Omnia Intelligent Suite
const PRODUCT_MODULES = [
  {
    title: "Smart Parking Management",
    icon: Car,
    desc: "Automated ANPR ticketing, bay guidance & payment",
    path: "/products/omnia-intelligent-suite#features"
  },
  {
    title: "AI Video Surveillance",
    icon: Video,
    desc: "Real-time edge analytics & threat detection",
    path: "/products/omnia-intelligent-suite#features"
  },
  {
    title: "Vehicle & Plate Tracking",
    icon: ScanLine,
    desc: "High-accuracy ANPR & journey history",
    path: "/products/omnia-intelligent-suite#features"
  },
  {
    title: "Incident & Alarm Alerts",
    icon: Bell,
    desc: "Instant multi-channel alerts & proactive dispatch",
    path: "/products/omnia-intelligent-suite#features"
  },
  {
    title: "Unified Command Center",
    icon: LayoutDashboard,
    desc: "Multi-site centralized monitoring & dashboards",
    path: "/products/omnia-intelligent-suite#features"
  },
  {
    title: "Facility Intelligence",
    icon: Building2,
    desc: "Energy management & space utilization",
    path: "/products/omnia-intelligent-suite#features"
  }
];

// Product Industry Solutions
const PRODUCT_SOLUTIONS = [
  { title: "Shopping Malls & Retail", icon: ShoppingBag, path: "/products/omnia-intelligent-suite#sectors" },
  { title: "Corporate & Commercial Towers", icon: Building2, path: "/products/omnia-intelligent-suite#sectors" },
  { title: "Healthcare & Hospitals", icon: HeartPulse, path: "/products/omnia-intelligent-suite#sectors" },
  { title: "Smart Cities & Urban Mobility", icon: Compass, path: "/products/omnia-intelligent-suite#sectors" },
  { title: "Airports & Transit Hubs", icon: Layers, path: "/products/omnia-intelligent-suite#sectors" },
  { title: "Residential & Gated Communities", icon: Hotel, path: "/products/omnia-intelligent-suite#sectors" },
  { title: "Industrial & Logistics Hubs", icon: Server, path: "/products/omnia-intelligent-suite#sectors" }
];

// Product Deployment Models
const PRODUCT_DEPLOYMENT_MODELS = [
  { title: "Cloud Native (AWS / GCP)", icon: Cloud, href: "/products/omnia-intelligent-suite" },
  { title: "On-Premises & Hybrid Edge", icon: Server, href: "/products/omnia-intelligent-suite" },
  { title: "High-Availability Clusters", icon: ShieldCheck, href: "/products/omnia-intelligent-suite" }
];

// Desktop Mega Menu: What We Do
function WhatWeDoMegaMenu({
  onClose,
  onMouseEnter,
  onMouseLeave
}: {
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <div
      id="mega-menu-what-we-do"
      role="navigation"
      aria-label="Explore site sections"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed left-1/2 top-[78px] z-50 grid max-h-[calc(100dvh-94px)] w-[calc(100vw-2rem)] max-w-[920px] -translate-x-1/2 grid-cols-12 gap-5 overflow-x-hidden overflow-y-auto rounded-2xl border border-neutral-100 bg-white p-7 text-left shadow-2xl before:absolute before:-top-6 before:left-0 before:right-0 before:h-6 before:content-[''] xl:w-auto xl:max-w-none xl:-translate-x-[40%] xl:grid-cols-[275px_300px_250px] xl:gap-0 xl:py-7 xl:pl-7 xl:pr-3"
    >
      {/* Featured DDaaS Column */}
      <div className="col-span-4 flex flex-col h-full rounded-xl bg-[#B7E4FF]/15 backdrop-blur-md border border-[#B7E4FF]/45 text-dark-neutral p-5 relative overflow-hidden group xl:col-span-1 xl:mr-5">
        <div className="absolute inset-0 bg-radial-gradient/5 pointer-events-none" />
        <div className="relative">
          <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-widest font-mono bg-brand-blue/10 text-brand-blue uppercase">
            FEATURED PLATFORM
          </span>
          <h4 className="mt-3 text-lg font-bold leading-snug text-dark-neutral">
            Digital Department as a Service (DDaaS)
          </h4>
          <p className="mt-2 text-xs text-neutral-600 leading-relaxed font-light font-sans">
            Rather than managing disconnected agencies, integrate a fully structured, cross-discipline technical department directly into your systems with guaranteed strategic velocity.
          </p>
        </div>
        <div className="relative mt-auto pt-4 border-t border-neutral-100 z-10">
          <Link
            href="/ddaas"
            onClick={onClose}
            className="w-full flex items-center justify-between text-xs font-bold text-brand-blue bg-white hover:bg-brand-blue hover:text-white border border-brand-blue/20 hover:border-brand-blue px-3.5 py-2.5 rounded-lg transition-all group/btn cursor-pointer shadow-xs"
          >
            Explore DDaaS
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1 text-brand-blue group-hover/btn:text-white" />
          </Link>
        </div>
        <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-gradient-to-br from-[#B7E4FF]/25 to-transparent rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Capabilities Column */}
      <div className="col-span-4 xl:col-span-1 xl:pl-5">
        <Link
          href="/capabilities"
          onClick={onClose}
          className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          CAPABILITIES
        </Link>
        <div className="space-y-1">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={onClose}
                className="flex items-start gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="mt-0.5 group-hover:scale-110 transition-transform">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <div>
                  <h5 className="text-[13px] font-bold text-dark-neutral group-hover:text-brand-blue transition-colors">
                    {item.title}
                  </h5>
                  <p className="text-[10px] text-neutral-600 mt-0.5">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Industry Focus Column */}
      <div className="col-span-4 pl-4 xl:col-span-1 xl:pr-2">
        <Link
          href="/industries"
          onClick={onClose}
          className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          INDUSTRY FOCUS
        </Link>
        <div className="space-y-1">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.path}
                onClick={onClose}
                className="flex items-center gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="group-hover:scale-110 transition-transform flex-shrink-0">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <h5 className="whitespace-nowrap text-[13px] font-bold text-dark-neutral transition-colors group-hover:text-brand-blue">
                  {item.title}
                </h5>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: Engagement Models */}
      <div className="col-span-12 mt-3 flex items-center justify-between border-t border-neutral-100 pt-4 text-[11px] font-bold text-neutral-500 xl:col-span-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[9.5px] font-extrabold text-neutral-600 uppercase tracking-widest">
            Engagement Models:
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold text-neutral-600">
            {ENGAGEMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <Link
                  key={model.title}
                  href={model.href}
                  onClick={onClose}
                  className="flex min-h-11 items-center gap-1.5 font-semibold tracking-wider uppercase hover:text-brand-blue"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-blue transition-transform group-hover:scale-110" />
                  {model.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Desktop Mega Menu: Our Products
function OurProductsMegaMenu({
  onClose,
  onMouseEnter,
  onMouseLeave
}: {
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <div
      id="mega-menu-our-products"
      role="navigation"
      aria-label="Explore our products"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed left-1/2 top-[78px] z-50 grid max-h-[calc(100dvh-94px)] w-[calc(100vw-2rem)] max-w-[920px] -translate-x-1/2 grid-cols-12 gap-5 overflow-x-hidden overflow-y-auto rounded-2xl border border-neutral-100 bg-white p-7 text-left shadow-2xl before:absolute before:-top-6 before:left-0 before:right-0 before:h-6 before:content-[''] xl:w-auto xl:max-w-none xl:-translate-x-[40%] xl:grid-cols-[275px_275px_275px] xl:gap-0 xl:py-7 xl:pl-7 xl:pr-3"
    >
      {/* Featured Platform / Omnia Intelligent Suite Column */}
      <div className="col-span-4 flex flex-col h-full rounded-xl bg-[#B7E4FF]/15 backdrop-blur-md border border-[#B7E4FF]/45 text-dark-neutral p-5 relative overflow-hidden group xl:col-span-1 xl:mr-5">
        <div className="absolute inset-0 bg-radial-gradient/5 pointer-events-none" />
        <div className="relative">
          <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-widest font-mono bg-brand-blue/10 text-brand-blue uppercase">
            FEATURED PLATFORM
          </span>
          <h4 className="mt-3 text-lg font-bold leading-snug text-dark-neutral">
            Omnia Intelligent Suite
          </h4>
          <p className="mt-2 text-xs text-neutral-600 leading-relaxed font-light font-sans">
            A unified enterprise AI platform integrating AI Video Surveillance, Smart Parking, ANPR Tracking, and Incident Automation into a single real-time command center.
          </p>
        </div>
        <div className="relative mt-auto pt-4 border-t border-neutral-100 z-10">
          <Link
            href="/products/omnia-intelligent-suite"
            onClick={onClose}
            className="w-full flex items-center justify-between text-xs font-bold text-brand-blue bg-white hover:bg-brand-blue hover:text-white border border-brand-blue/20 hover:border-brand-blue px-3.5 py-2.5 rounded-lg transition-all group/btn cursor-pointer shadow-xs"
          >
            Explore Omnia Suite
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1 text-brand-blue group-hover/btn:text-white" />
          </Link>
        </div>
        <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-gradient-to-br from-[#B7E4FF]/25 to-transparent rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Capabilities Column */}
      <div className="col-span-4 xl:col-span-1 xl:pl-5">
        <Link
          href="/products/omnia-intelligent-suite#features"
          onClick={onClose}
          className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          CAPABILITIES
        </Link>
        <div className="space-y-1">
          {PRODUCT_MODULES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.path}
                onClick={onClose}
                className="flex items-start gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="mt-0.5 group-hover:scale-110 transition-transform">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <div>
                  <h5 className="text-[13px] font-bold text-dark-neutral group-hover:text-brand-blue transition-colors">
                    {item.title}
                  </h5>
                  <p className="text-[10px] text-neutral-600 mt-0.5">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Industry Focus Column */}
      <div className="col-span-4 pl-4 xl:col-span-1 xl:pl-5 xl:pr-2">
        <Link
          href="/products/omnia-intelligent-suite#sectors"
          onClick={onClose}
          className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          INDUSTRY FOCUS
        </Link>
        <div className="space-y-1">
          {PRODUCT_SOLUTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.path}
                onClick={onClose}
                className="flex items-center gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="group-hover:scale-110 transition-transform flex-shrink-0">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <h5 className="whitespace-nowrap text-[13px] font-bold text-dark-neutral transition-colors group-hover:text-brand-blue">
                  {item.title}
                </h5>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: Deployment Models */}
      <div className="col-span-12 mt-3 flex items-center justify-between border-t border-neutral-100 pt-4 text-[11px] font-bold text-neutral-500 xl:col-span-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[9.5px] font-extrabold text-neutral-600 uppercase tracking-widest">
            Deployment Models:
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold text-neutral-600">
            {PRODUCT_DEPLOYMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <Link
                  key={model.title}
                  href={model.href}
                  onClick={onClose}
                  className="flex items-center gap-1.5 transition-colors hover:text-brand-blue"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-blue transition-transform group-hover:scale-110" />
                  {model.title}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Desktop Mega Menu: Who We Are (Matching What We Do, Our Products & What We Think architecture)
function WhoWeAreMegaMenu({
  onClose,
  onMouseEnter,
  onMouseLeave
}: {
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <div
      id="mega-menu-who-we-are"
      role="navigation"
      aria-label="Explore site sections"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed left-1/2 top-[78px] z-50 grid max-h-[calc(100dvh-94px)] w-[calc(100vw-2rem)] max-w-[920px] -translate-x-1/2 grid-cols-12 gap-5 overflow-x-hidden overflow-y-auto rounded-2xl border border-neutral-100 bg-white p-7 text-left shadow-2xl before:absolute before:-top-6 before:left-0 before:right-0 before:h-6 before:content-[''] xl:w-auto xl:max-w-none xl:-translate-x-[40%] xl:grid-cols-[275px_300px_250px] xl:gap-0 xl:py-7 xl:pl-7 xl:pr-3"
    >
      {/* Featured Company Story Column */}
      <div className="col-span-4 flex flex-col h-full rounded-xl bg-[#B7E4FF]/15 backdrop-blur-md border border-[#B7E4FF]/45 text-dark-neutral p-5 relative overflow-hidden group xl:col-span-1 xl:mr-5">
        <div className="absolute inset-0 bg-radial-gradient/5 pointer-events-none" />
        <div className="relative">
          <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-widest font-mono bg-brand-blue/10 text-brand-blue uppercase">
            ABOUT VISUALSOFT
          </span>
          <h4 className="mt-3 text-lg font-bold leading-snug text-dark-neutral">
            Over 25 Years of Proven Technical Lineage
          </h4>
          <p className="mt-2 text-xs text-neutral-600 leading-relaxed font-light font-sans">
            Strategy, design, engineering, and cybersecurity brought together through one connected technology partner delivering mission-critical digital systems worldwide.
          </p>
        </div>
        <div className="relative mt-auto pt-4 border-t border-neutral-100 z-10">
          <Link
            href="/who-we-are"
            onClick={onClose}
            className="w-full flex items-center justify-between text-xs font-bold text-brand-blue bg-white hover:bg-brand-blue hover:text-white border border-brand-blue/20 hover:border-brand-blue px-3.5 py-2.5 rounded-lg transition-all group/btn cursor-pointer shadow-xs"
          >
            Explore Who We Are
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1 text-brand-blue group-hover/btn:text-white" />
          </Link>
        </div>
        <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-gradient-to-br from-[#B7E4FF]/25 to-transparent rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Company Column */}
      <div className="col-span-4 xl:col-span-1 xl:pl-5">
        <Link
          href="/who-we-are"
          onClick={onClose}
          className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          COMPANY
        </Link>
        <div className="space-y-1">
          {COMPANY_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.path}
                onClick={onClose}
                className="flex items-start gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="mt-0.5 group-hover:scale-110 transition-transform">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h5 className="text-[13px] font-bold text-dark-neutral group-hover:text-brand-blue transition-colors">
                      {item.title}
                    </h5>
                    {item.badge && (
                      <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full bg-brand-blue text-white font-mono">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-neutral-600 mt-0.5">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Principles & Approach Column */}
      <div className="col-span-4 pl-4 xl:col-span-1 xl:pr-2">
        <div className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2">
          PRINCIPLES & APPROACH
        </div>
        <div className="space-y-1">
          {PRINCIPLES_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.path}
                onClick={onClose}
                className="flex items-start gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="mt-0.5 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <div>
                  <h5 className="text-[13px] font-bold text-dark-neutral transition-colors group-hover:text-brand-blue">
                    {item.title}
                  </h5>
                  <p className="text-[10px] text-neutral-600 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: Quick Links */}
      <div className="col-span-12 mt-3 flex items-center justify-between border-t border-neutral-100 pt-4 text-[11px] font-bold text-neutral-500 xl:col-span-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[9.5px] font-extrabold text-neutral-600 uppercase tracking-widest">
            Company Quick Links:
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold text-neutral-600">
            {COMPANY_QUICK_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                onClick={onClose}
                className="flex min-h-11 items-center gap-1.5 font-semibold tracking-wider uppercase hover:text-brand-blue transition-colors"
              >
                <ArrowRight className="h-3 w-3 text-brand-blue transition-transform group-hover:translate-x-0.5" />
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Desktop Mega Menu: What We Think (Matching What We Do & Our Products architecture)
function WhatWeThinkMegaMenu({
  onClose,
  onMouseEnter,
  onMouseLeave
}: {
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <div
      id="mega-menu-what-we-think"
      role="navigation"
      aria-label="Explore site sections"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed left-1/2 top-[78px] z-50 grid max-h-[calc(100dvh-94px)] w-[calc(100vw-2rem)] max-w-[920px] -translate-x-1/2 grid-cols-12 gap-5 overflow-x-hidden overflow-y-auto rounded-2xl border border-neutral-100 bg-white p-7 text-left shadow-2xl before:absolute before:-top-6 before:left-0 before:right-0 before:h-6 before:content-[''] xl:w-auto xl:max-w-none xl:-translate-x-[40%] xl:grid-cols-[275px_300px_250px] xl:gap-0 xl:py-7 xl:pl-7 xl:pr-3"
    >
      {/* Featured Insight / Case Study Column */}
      <div className="col-span-4 flex flex-col h-full rounded-xl bg-[#B7E4FF]/15 backdrop-blur-md border border-[#B7E4FF]/45 text-dark-neutral p-5 relative overflow-hidden group xl:col-span-1 xl:mr-5">
        <div className="absolute inset-0 bg-radial-gradient/5 pointer-events-none" />
        <div className="relative">
          <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-widest font-mono bg-brand-blue/10 text-brand-blue uppercase">
            FEATURED STUDY
          </span>
          <h4 className="mt-3 text-lg font-bold leading-snug text-dark-neutral">
            Urban Security and Intelligence System
          </h4>
          <p className="mt-2 text-xs text-neutral-600 leading-relaxed font-light font-sans">
            Metropolitan public-safety platform integrating real-time GIS mapping, AFIS biometric verification, and automated ANPR border control.
          </p>
        </div>
        <div className="relative mt-auto pt-4 border-t border-neutral-100 z-10">
          <Link
            href="/case-studies/urban-security-intelligence-system"
            onClick={onClose}
            className="w-full flex items-center justify-between text-xs font-bold text-brand-blue bg-white hover:bg-brand-blue hover:text-white border border-brand-blue/20 hover:border-brand-blue px-3.5 py-2.5 rounded-lg transition-all group/btn cursor-pointer shadow-xs"
          >
            Explore Case Study
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1 text-brand-blue group-hover/btn:text-white" />
          </Link>
        </div>
        <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-gradient-to-br from-[#B7E4FF]/25 to-transparent rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Perspectives Column */}
      <div className="col-span-4 xl:col-span-1 xl:pl-5">
        <Link
          href="/perspectives"
          onClick={onClose}
          className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          PERSPECTIVES
        </Link>
        <div className="space-y-1">
          {PERSPECTIVES_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={onClose}
                className="flex items-start gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="mt-0.5 group-hover:scale-110 transition-transform">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <div>
                  <h5 className="text-[13px] font-bold text-dark-neutral group-hover:text-brand-blue transition-colors">
                    {item.title}
                  </h5>
                  <p className="text-[10px] text-neutral-600 mt-0.5">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Solution Studies Column */}
      <div className="col-span-4 pl-4 xl:col-span-1 xl:pr-2">
        <Link
          href="/case-studies"
          onClick={onClose}
          className="block text-[11px] font-bold text-neutral-600 uppercase tracking-widest border-b border-neutral-100 pb-2 mb-2 transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          SOLUTION STUDIES
        </Link>
        <div className="space-y-1">
          {SOLUTION_STUDIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={onClose}
                className="flex items-start gap-2 p-1 pl-2 hover:bg-neutral-50 hover:border-l-2 hover:border-brand-blue border-l-2 border-transparent rounded-lg transition-all group"
              >
                <div className="mt-0.5 group-hover:scale-110 transition-transform flex-shrink-0">
                  <Icon className="h-4 w-4 text-brand-blue" />
                </div>
                <div>
                  <h5 className="text-[13px] font-bold text-dark-neutral transition-colors group-hover:text-brand-blue">
                    {item.title}
                  </h5>
                  <p className="text-[10px] text-neutral-600 mt-0.5 line-clamp-1">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Row: Explore Insights */}
      <div className="col-span-12 mt-3 flex items-center justify-between border-t border-neutral-100 pt-4 text-[11px] font-bold text-neutral-500 xl:col-span-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[9.5px] font-extrabold text-neutral-600 uppercase tracking-widest">
            Explore Insights:
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold text-neutral-600">
            <Link
              href="/perspectives"
              onClick={onClose}
              className="flex min-h-11 items-center gap-1.5 font-semibold tracking-wider uppercase hover:text-brand-blue"
            >
              <Compass className="h-3.5 w-3.5 text-brand-blue transition-transform group-hover:scale-110" />
              All Perspectives
            </Link>
            <Link
              href="/case-studies"
              onClick={onClose}
              className="flex min-h-11 items-center gap-1.5 font-semibold tracking-wider uppercase hover:text-brand-blue"
            >
              <Layers className="h-3.5 w-3.5 text-brand-blue transition-transform group-hover:scale-110" />
              All Case Studies
            </Link>
            <Link
              href="/what-we-think"
              onClick={onClose}
              className="flex min-h-11 items-center gap-1.5 font-semibold tracking-wider uppercase hover:text-brand-blue"
            >
              <Sparkles className="h-3.5 w-3.5 text-brand-blue transition-transform group-hover:scale-110" />
              What We Think Overview
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Mobile Navigation Drawer matching target site
function MobileDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const [activeSubsection, setActiveSubsection] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleAccordion = (name: string) => {
    setActiveAccordion((prev) => (prev === name ? null : name));
    setActiveSubsection(null);
  };

  const renderSubsectionButton = (key: string, label: string) => (
    <button
      type="button"
      onClick={() => setActiveSubsection((prev) => (prev === key ? null : key))}
      aria-expanded={activeSubsection === key}
      aria-controls={`mobile-subsection-${key}`}
      className="flex w-full min-w-0 items-center justify-between py-3 text-left text-[15px] font-bold text-dark-neutral transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
    >
      <span>{label}</span>
      <ChevronDown
        className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${
          activeSubsection === key ? "rotate-180 text-brand-blue" : ""
        }`}
        aria-hidden="true"
      />
    </button>
  );

  const subsectionClass = (key: string, maxHeightClass: string) =>
    `overflow-hidden pl-1 transition-[max-height,opacity] duration-300 ${
      activeSubsection === key ? `${maxHeightClass} pb-3 opacity-100` : "max-h-0 opacity-0 pointer-events-none"
    }`;

  if (!isOpen) return null;

  return (
    <div
      ref={drawerRef}
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 flex h-dvh w-full flex-col overflow-hidden bg-white lg:hidden animate-in fade-in duration-200"
    >
      {/* Drawer Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-neutral-100 px-4 py-4 sm:px-6 sm:py-5">
        <Link href="/" className="flex items-center" aria-label="VisualSoft Global Home" onClick={onClose}>
          <VisualSoftLogo className="h-8 w-auto text-dark-neutral" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-dark-neutral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          aria-label="Close mobile menu"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Drawer Navigation List */}
      <nav className="flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4" aria-label="Mobile primary navigation">
        {/* Accordion 1: What We Do */}
        <section>
          <button
            type="button"
            onClick={() => toggleAccordion("what-we-do")}
            aria-expanded={activeAccordion === "what-we-do"}
            aria-controls="mobile-accordion-what-we-do"
            className={`flex w-full items-center justify-between py-4 text-left text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
              activeAccordion === "what-we-do" ? "text-brand-blue" : "text-dark-neutral hover:text-brand-blue"
            }`}
          >
            <span>What We Do</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-200 ${
                activeAccordion === "what-we-do" ? "rotate-180 text-brand-blue" : "text-neutral-500"
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id="mobile-accordion-what-we-do"
            hidden={activeAccordion !== "what-we-do"}
            className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
              activeAccordion === "what-we-do" ? "max-h-[2200px] pb-4 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            {/* Featured DDaaS Box */}
            <div className="mb-5 rounded-2xl border border-[#B7E4FF]/70 bg-[#EFF9FF] p-4 shadow-[0_18px_40px_rgba(35,61,255,0.08)] sm:p-5">
              <span className="inline-block rounded-md bg-brand-blue/10 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-brand-blue">
                Featured Platform
              </span>
              <h2 className="mt-3 text-xl font-bold leading-snug text-dark-neutral">
                Digital Department as a Service (DDaaS)
              </h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-neutral-600">
                Connected digital capabilities for modern systems.
              </p>
              <div className="mt-5 border-t border-white pt-4">
                <Link
                  href="/ddaas"
                  onClick={onClose}
                  className="group flex w-full items-center justify-between rounded-xl border border-brand-blue/20 bg-white px-4 py-3 text-sm font-bold text-brand-blue transition-all hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  Explore DDaaS
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Subsections */}
            <div className="divide-y divide-neutral-100">
              {/* Capabilities */}
              <div>
                {renderSubsectionButton("capabilities", "Capabilities")}
                <div id="mobile-subsection-capabilities" hidden={activeSubsection !== "capabilities"} className={subsectionClass("capabilities", "max-h-[560px]")}>
                  {CAPABILITIES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={onClose}
                        className="group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-neutral-50"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                        <span>
                          <span className="block text-sm font-semibold text-neutral-700 transition-colors group-hover:text-brand-blue">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-neutral-400">
                            {item.desc}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Industries */}
              <div>
                {renderSubsectionButton("industries", "Industry Focus")}
                <div id="mobile-subsection-industries" hidden={activeSubsection !== "industries"} className={subsectionClass("industries", "max-h-[430px]")}>
                  {INDUSTRIES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.path}
                        onClick={onClose}
                        className="group flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-brand-blue"
                      >
                        <Icon className="h-4 w-4 text-brand-blue" />
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Engagement Models */}
              <div>
                {renderSubsectionButton("engagement-models", "Engagement Models")}
                <div id="mobile-subsection-engagement-models" hidden={activeSubsection !== "engagement-models"} className={subsectionClass("engagement-models", "max-h-[240px]")}>
                  {ENGAGEMENT_MODELS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-semibold text-neutral-700 hover:text-brand-blue"
                      >
                        <Icon className="h-4 w-4 text-brand-blue" />
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Accordion: Our Products */}
        <section>
          <button
            type="button"
            onClick={() => toggleAccordion("our-products")}
            aria-expanded={activeAccordion === "our-products"}
            aria-controls="mobile-accordion-our-products"
            className={`flex w-full items-center justify-between py-4 text-left text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
              activeAccordion === "our-products" ? "text-brand-blue" : "text-dark-neutral hover:text-brand-blue"
            }`}
          >
            <span>Our Products</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-200 ${
                activeAccordion === "our-products" ? "rotate-180 text-brand-blue" : "text-neutral-500"
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id="mobile-accordion-our-products"
            hidden={activeAccordion !== "our-products"}
            className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
              activeAccordion === "our-products" ? "max-h-[2200px] pb-4 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            {/* Featured Omnia Suite Box */}
            <div className="mb-5 rounded-2xl border border-[#B7E4FF]/70 bg-[#EFF9FF] p-4 shadow-[0_18px_40px_rgba(35,61,255,0.08)] sm:p-5">
              <span className="inline-block rounded-md bg-brand-blue/10 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-brand-blue">
                Featured Platform
              </span>
              <h2 className="mt-3 text-xl font-bold leading-snug text-dark-neutral">
                Omnia Intelligent Suite
              </h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-neutral-600">
                AI Video Surveillance, Smart Parking, and Unified Facility Intelligence.
              </p>
              <div className="mt-5 border-t border-white pt-4">
                <Link
                  href="/products/omnia-intelligent-suite"
                  onClick={onClose}
                  className="group flex w-full items-center justify-between rounded-xl border border-brand-blue/20 bg-white px-4 py-3 text-sm font-bold text-brand-blue transition-all hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  Explore Omnia Suite
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Subsections */}
            <div className="divide-y divide-neutral-100">
              {/* Capabilities */}
              <div>
                {renderSubsectionButton("product-capabilities", "Capabilities")}
                <div id="mobile-subsection-product-capabilities" hidden={activeSubsection !== "product-capabilities"} className={subsectionClass("product-capabilities", "max-h-[560px]")}>
                  {PRODUCT_MODULES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.path}
                        onClick={onClose}
                        className="group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-neutral-50"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                        <span>
                          <span className="block text-sm font-semibold text-neutral-700 transition-colors group-hover:text-brand-blue">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-neutral-400">
                            {item.desc}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Industry Focus */}
              <div>
                {renderSubsectionButton("product-industries", "Industry Focus")}
                <div id="mobile-subsection-product-industries" hidden={activeSubsection !== "product-industries"} className={subsectionClass("product-industries", "max-h-[430px]")}>
                  {PRODUCT_SOLUTIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.path}
                        onClick={onClose}
                        className="group flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-brand-blue"
                      >
                        <Icon className="h-4 w-4 text-brand-blue" />
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Deployment Models */}
              <div>
                {renderSubsectionButton("product-deployment", "Deployment Models")}
                <div id="mobile-subsection-product-deployment" hidden={activeSubsection !== "product-deployment"} className={subsectionClass("product-deployment", "max-h-[240px]")}>
                  {PRODUCT_DEPLOYMENT_MODELS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-semibold text-neutral-700 hover:text-brand-blue"
                      >
                        <Icon className="h-3.5 w-3.5 text-brand-blue" />
                        {item.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Accordion 2: Who We Are */}
        <section>
          <button
            type="button"
            onClick={() => toggleAccordion("who-we-are")}
            aria-expanded={activeAccordion === "who-we-are"}
            aria-controls="mobile-accordion-who-we-are"
            className={`flex w-full items-center justify-between py-4 text-left text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
              activeAccordion === "who-we-are" ? "text-brand-blue" : "text-dark-neutral hover:text-brand-blue"
            }`}
          >
            <span>Who We Are</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-200 ${
                activeAccordion === "who-we-are" ? "rotate-180 text-brand-blue" : "text-neutral-500"
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id="mobile-accordion-who-we-are"
            hidden={activeAccordion !== "who-we-are"}
            className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
              activeAccordion === "who-we-are" ? "max-h-[1100px] pb-4 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            <div className="divide-y divide-neutral-100">
              {/* Company */}
              <div>
                {renderSubsectionButton("about-visualsoft", "Company")}
                <div id="mobile-subsection-about-visualsoft" hidden={activeSubsection !== "about-visualsoft"} className={subsectionClass("about-visualsoft", "max-h-[430px]")}>
                  {COMPANY_LINKS.map((item) => (
                    <Link
                      key={item.title}
                      href={item.path}
                      onClick={onClose}
                      className="group block rounded-xl px-2 py-2.5 transition-colors hover:bg-neutral-50"
                    >
                      <span className="text-sm font-semibold text-neutral-700 transition-colors group-hover:text-brand-blue">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-neutral-400">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Principles & Approach */}
              <div>
                {renderSubsectionButton("principles", "Principles & Approach")}
                <div id="mobile-subsection-principles" hidden={activeSubsection !== "principles"} className={subsectionClass("principles", "max-h-[430px]")}>
                  {PRINCIPLES_LINKS.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={onClose}
                      className="group block rounded-xl px-2 py-2.5 transition-colors hover:bg-neutral-50"
                    >
                      <span className="text-sm font-semibold text-neutral-700 transition-colors group-hover:text-brand-blue">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-neutral-400">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>


            </div>
          </div>
        </section>

        {/* Accordion 3: What We Think */}
        <section>
          <button
            type="button"
            onClick={() => toggleAccordion("what-we-think")}
            aria-expanded={activeAccordion === "what-we-think"}
            aria-controls="mobile-accordion-what-we-think"
            className={`flex w-full items-center justify-between py-4 text-left text-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
              activeAccordion === "what-we-think" ? "text-brand-blue" : "text-dark-neutral hover:text-brand-blue"
            }`}
          >
            <span>What We Think</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-200 ${
                activeAccordion === "what-we-think" ? "rotate-180 text-brand-blue" : "text-neutral-500"
              }`}
              aria-hidden="true"
            />
          </button>
          <div
            id="mobile-accordion-what-we-think"
            hidden={activeAccordion !== "what-we-think"}
            className={`overflow-hidden transition-[max-height,opacity] duration-300 ${
              activeAccordion === "what-we-think" ? "max-h-[900px] pb-4 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            <div className="divide-y divide-neutral-100">
              {/* Perspectives */}
              <div>
                {renderSubsectionButton("perspectives", "Perspectives")}
                <div id="mobile-subsection-perspectives" hidden={activeSubsection !== "perspectives"} className={subsectionClass("perspectives", "max-h-[500px]")}>
                  {PERSPECTIVES_LINKS.map((item) => (
                    <Link
                      key={item.title}
                      href={item.path}
                      onClick={onClose}
                      className="group block rounded-xl px-2 py-2.5 transition-colors hover:bg-neutral-50"
                    >
                      <span className="text-sm font-semibold text-neutral-700 transition-colors group-hover:text-brand-blue">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-neutral-400">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Case Studies */}
              <div>
                {renderSubsectionButton("case-studies", "Case Studies")}
                <div id="mobile-subsection-case-studies" hidden={activeSubsection !== "case-studies"} className={subsectionClass("case-studies", "max-h-[120px]")}>
                  <Link
                    href="/case-studies"
                    onClick={onClose}
                    className="group flex items-center justify-between rounded-xl px-2 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-brand-blue"
                  >
                    Explore our work
                    <ArrowRight className="h-4 w-4 text-brand-blue transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </nav>

      {/* Drawer Action: Language Switcher & Talk To Us */}
      <div className="mt-2 space-y-3 border-t border-neutral-100 pb-4 pt-4 sm:pb-6 sm:pt-5 px-4 sm:px-6">
        <LanguageSwitcher variant="mobile" onSelectComplete={onClose} />
        <Link
          href="/contact"
          onClick={onClose}
          className="flex w-full items-center justify-center rounded-xl bg-brand-blue py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-500/10 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          Talk To Us
        </Link>
      </div>
    </div>
  );
}

// Master Header Component matching target site
export default function Header() {
  const pathname = usePathname();
  const [surface, setSurface] = useState<string | null>("dark");
  const [isScrolledInHero, setIsScrolledInHero] = useState<boolean>(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMenuPinned, setIsMenuPinned] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleClose = (delay = 200) => {
    clearCloseTimeout();
    if (isMenuPinned) return;
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, delay);
  };

  const handleMenuHoverOpen = (menuId: string) => {
    clearCloseTimeout();
    setActiveMenu(menuId);
  };

  const handleMenuClickToggle = (menuId: string) => {
    clearCloseTimeout();
    if (activeMenu === menuId) {
      setActiveMenu(null);
      setIsMenuPinned(false);
    } else {
      setActiveMenu(menuId);
      setIsMenuPinned(true);
    }
  };

  const handleMenuClose = () => {
    clearCloseTimeout();
    setActiveMenu(null);
    setIsMenuPinned(false);
  };

  // Close menus on click outside
  useEffect(() => {
    if (!activeMenu) return;

    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (headerRef.current && !headerRef.current.contains(target)) {
        handleMenuClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [activeMenu]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => clearCloseTimeout();
  }, []);

  // Exact IntersectionObserver logic from target site
  useEffect(() => {
    const overlayElement = document.querySelector("[data-header-overlay]");
    if (!overlayElement) {
      setSurface(null);
      setIsScrolledInHero(false);
      return;
    }

    const detectedSurface = overlayElement.getAttribute("data-header-overlay") === "dark" ? "dark" : "light";
    const headerEl = document.getElementById("global-header");
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 0;
    const checkOverlay = (bottom: number) => setIsScrolledInHero(bottom > headerHeight);

    setSurface(detectedSurface);
    checkOverlay(overlayElement.getBoundingClientRect().bottom);

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        checkOverlay(entry?.boundingClientRect?.bottom ?? 0);
      },
      {
        rootMargin: `-${headerHeight}px 0px 0px 0px`,
        threshold: 0
      }
    );

    observer.observe(overlayElement);
    return () => observer.disconnect();
  }, [pathname]);

  // Close menus on route change
  useEffect(() => {
    handleMenuClose();
    setMobileDrawerOpen(false);
  }, [pathname]);

  // Auto-close mobile drawer when scaling to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handler = () => {
      if (mediaQuery.matches) setMobileDrawerOpen(false);
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const isOverlayState = surface !== null && isScrolledInHero;
  const isDarkSurface = isOverlayState && surface === "dark";

  const linkStyle = isDarkSurface
    ? "text-white hover:text-[#52B7FF]"
    : "text-neutral-700 hover:text-brand-blue";

  const chevronStyle = isDarkSurface
    ? "text-slate-400 group-hover/navbtn:text-[#52B7FF]"
    : "text-neutral-400 group-hover/navbtn:text-brand-blue";

  return (
    <>
      <header
        ref={headerRef}
        id="global-header"
        data-header-state={isOverlayState ? "hero" : "sticky"}
        data-header-surface={surface ?? undefined}
        className={`site-header fixed top-0 left-0 right-0 z-40 border-b transition-all duration-300 ${
          isOverlayState
            ? "border-transparent bg-transparent py-5 shadow-none"
            : "border-neutral-100/60 bg-white/95 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)] backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3 pl-3 sm:pl-5">
              <Link href="/" className="flex items-center group" aria-label="VisualSoft Global Home">
                <VisualSoftLogo
                  className={`h-9 w-auto hover:scale-[1.015] active:scale-[0.985] ${
                    isDarkSurface ? "text-white" : "text-dark-neutral"
                  }`}
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div data-desktop-navigation="true" className="hidden items-center gap-4 lg:flex xl:gap-6 2xl:gap-10">
              <nav className="flex items-center gap-4 xl:gap-5 2xl:gap-8">
                {/* 1. What We Do */}
                <div
                  className="relative after:absolute after:top-full after:left-0 after:right-0 after:h-7 after:content-['']"
                  onMouseEnter={() => handleMenuHoverOpen("what-we-do")}
                  onMouseLeave={() => scheduleClose(200)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      handleMenuClose();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      handleMenuClose();
                      const btn = e.currentTarget.querySelector("button");
                      btn?.focus();
                    }
                  }}
                >
                  <button
                    onClick={() => handleMenuClickToggle("what-we-do")}
                    aria-expanded={activeMenu === "what-we-do"}
                    aria-controls="mega-menu-what-we-do"
                    className={`flex items-center gap-1.5 rounded-md py-2 text-[14px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue group/navbtn ${linkStyle}`}
                  >
                    <span>What We Do</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${chevronStyle} ${
                        activeMenu === "what-we-do" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeMenu === "what-we-do" && (
                    <WhatWeDoMegaMenu
                      onClose={handleMenuClose}
                      onMouseEnter={clearCloseTimeout}
                      onMouseLeave={() => scheduleClose(200)}
                    />
                  )}
                </div>

                {/* 2. Our Products */}
                <div
                  className="relative after:absolute after:top-full after:left-0 after:right-0 after:h-7 after:content-['']"
                  onMouseEnter={() => handleMenuHoverOpen("our-products")}
                  onMouseLeave={() => scheduleClose(200)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      handleMenuClose();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      handleMenuClose();
                      const btn = e.currentTarget.querySelector("button");
                      btn?.focus();
                    }
                  }}
                >
                  <button
                    onClick={() => handleMenuClickToggle("our-products")}
                    aria-expanded={activeMenu === "our-products"}
                    aria-controls="mega-menu-our-products"
                    className={`flex items-center gap-1.5 rounded-md py-2 text-[14px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue group/navbtn ${linkStyle}`}
                  >
                    <span>Our Products</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${chevronStyle} ${
                        activeMenu === "our-products" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeMenu === "our-products" && (
                    <OurProductsMegaMenu
                      onClose={handleMenuClose}
                      onMouseEnter={clearCloseTimeout}
                      onMouseLeave={() => scheduleClose(200)}
                    />
                  )}
                </div>

                {/* 3. Who We Are */}
                <div
                  className="relative after:absolute after:top-full after:left-0 after:right-0 after:h-7 after:content-['']"
                  onMouseEnter={() => handleMenuHoverOpen("who-we-are")}
                  onMouseLeave={() => scheduleClose(200)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      handleMenuClose();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      handleMenuClose();
                      const btn = e.currentTarget.querySelector("button");
                      btn?.focus();
                    }
                  }}
                >
                  <button
                    onClick={() => handleMenuClickToggle("who-we-are")}
                    aria-expanded={activeMenu === "who-we-are"}
                    aria-controls="mega-menu-who-we-are"
                    className={`flex items-center gap-1.5 rounded-md py-2 text-[14px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue group/navbtn ${linkStyle}`}
                  >
                    <span>Who We Are</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${chevronStyle} ${
                        activeMenu === "who-we-are" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeMenu === "who-we-are" && (
                    <WhoWeAreMegaMenu
                      onClose={handleMenuClose}
                      onMouseEnter={clearCloseTimeout}
                      onMouseLeave={() => scheduleClose(200)}
                    />
                  )}
                </div>

                {/* 4. What We Think */}
                <div
                  className="relative after:absolute after:top-full after:left-0 after:right-0 after:h-7 after:content-['']"
                  onMouseEnter={() => handleMenuHoverOpen("what-we-think")}
                  onMouseLeave={() => scheduleClose(200)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      handleMenuClose();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      handleMenuClose();
                      const btn = e.currentTarget.querySelector("button");
                      btn?.focus();
                    }
                  }}
                >
                  <button
                    onClick={() => handleMenuClickToggle("what-we-think")}
                    aria-expanded={activeMenu === "what-we-think"}
                    aria-controls="mega-menu-what-we-think"
                    className={`flex items-center gap-1.5 rounded-md py-2 text-[14px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue group/navbtn ${linkStyle}`}
                  >
                    <span>What We Think</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${chevronStyle} ${
                        activeMenu === "what-we-think" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeMenu === "what-we-think" && (
                    <WhatWeThinkMegaMenu
                      onClose={handleMenuClose}
                      onMouseEnter={clearCloseTimeout}
                      onMouseLeave={() => scheduleClose(200)}
                    />
                  )}
                </div>
              </nav>

              {/* Language Switcher + Talk To Us CTA Button */}
              <div className="flex items-center gap-3 shrink-0">
                <LanguageSwitcher isDarkSurface={isDarkSurface} variant="header" />
                <Link
                  href="/contact"
                  className={`shrink-0 cursor-pointer rounded-lg bg-brand-blue px-5 py-2.5 text-sm font-bold text-white transition-all xl:px-6 ${
                    isOverlayState
                      ? "shadow-none hover:bg-blue-700"
                      : "shadow-lg shadow-blue-100 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200/50"
                  }`}
                >
                  Talk To Us
                </Link>
              </div>
            </div>

            {/* Mobile Drawer Trigger */}
            <div data-mobile-navigation-trigger="true" className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen((prev) => !prev)}
                aria-expanded={mobileDrawerOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label="Toggle Mobile Menu"
                className={`min-h-11 min-w-11 rounded-lg p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                  isDarkSurface
                    ? "text-white hover:bg-white/10 hover:text-white"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-dark-neutral"
                }`}
              >
                {mobileDrawerOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />
    </>
  );
}
