import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CapabilitySections from "@/components/CapabilitySections";
import CapabilityDeliveryInteractivity from "@/components/CapabilityDeliveryInteractivity";

export interface CapabilityData {
  title: string;
  subtitle: string;
  heroHeadline: string;
  heroEmphasis: string;
  heroDescription: string;
  heroImage: string;
  ctaText: string;
  overviewEyebrow: string;
  overviewTitle: string;
  overviewDescription: string;
  servicesTitle: string;
  servicesEyebrow: string;
  panels: Array<{
    number: string;
    title: string;
    description: string;
    items: string[];
  }>;
}

export const capabilitiesData: Record<string, CapabilityData> = {
  "ai-automation": {
    "title": "AI & Intelligent Automation",
    "subtitle": "AI Automation overview",
    "heroHeadline": "Automation that keeps operations",
    "heroEmphasis": "moving",
    "heroDescription": "AI-assisted workflows reducing repetitive work and improving speed across operations.",
    "heroImage": "/images/capabilities/reference-heroes/ai-automation-hero-reference-v1.webp",
    "ctaText": "Start a Project",
    "overviewEyebrow": "AI Automation overview",
    "overviewTitle": "Give repetitive work a better route",
    "overviewDescription": "Start with a real workflow. Decide what can run automatically and where a person should stay involved.",
    "servicesTitle": "Automation with a job to do",
    "servicesEyebrow": "AI Automation capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Customer conversations",
        "description": "Support common interactions with a clear route to help.",
        "items": [
          "Website & WhatsApp chatbots",
          "Customer support automation",
          "Appointment booking automation",
          "Voice agent support where scoped"
        ]
      },
      {
        "number": "02",
        "title": "Sales & customer workflows",
        "description": "Connect the steps between interest and follow-up.",
        "items": [
          "Lead qualification",
          "CRM automation",
          "Sales workflow automation",
          "Email reply automation"
        ]
      },
      {
        "number": "03",
        "title": "Knowledge & assistants",
        "description": "Make approved information easier to work with.",
        "items": [
          "AI assistants & custom GPTs",
          "Knowledge base assistants",
          "Data analysis workflows",
          "Content workflow automation"
        ]
      },
      {
        "number": "04",
        "title": "Internal operations",
        "description": "Reduce repetitive tasks across everyday processes.",
        "items": [
          "HR & recruitment workflows",
          "Internal workflow automation",
          "Business process automation",
          "Machine learning where properly scoped"
        ]
      }
    ]
  },
  "software-development": {
    "title": "Software Development",
    "subtitle": "Software Development overview",
    "heroHeadline": "Software built around real business",
    "heroEmphasis": "needs",
    "heroDescription": "Reliable digital products and systems shaped around operations, users and growth.",
    "heroImage": "/images/capabilities/reference-heroes/software-development-hero-reference-v1.webp",
    "ctaText": "Start a Project",
    "overviewEyebrow": "Software Development overview",
    "overviewTitle": "Turn your ideas into software that works",
    "overviewDescription": "A product to launch. A system to untangle. A daily task that should take less effort. Start there.",
    "servicesTitle": "The right shape for your software",
    "servicesEyebrow": "Software Development capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Websites & commerce",
        "description": "Make discovery, buying, and enquiry easier.",
        "items": [
          "Business websites & landing pages",
          "Shopify & WordPress development",
          "E-commerce experiences",
          "Performance & website migration"
        ]
      },
      {
        "number": "02",
        "title": "Digital products",
        "description": "Turn a defined customer need into usable software.",
        "items": [
          "Web & mobile applications",
          "MVP & SaaS development",
          "Customer portals",
          "Product maintenance"
        ]
      },
      {
        "number": "03",
        "title": "Business systems",
        "description": "Give teams tools that fit their daily decisions.",
        "items": [
          "CRM, ERP & HRM systems",
          "Booking & POS systems",
          "Learning management platforms",
          "Admin dashboards"
        ]
      },
      {
        "number": "04",
        "title": "Integrations & evolution",
        "description": "Connect systems and keep improving what runs.",
        "items": [
          "API development",
          "Third-party integrations",
          "Application modernization",
          "Maintenance & support"
        ]
      }
    ]
  },
  "cloud-engineering": {
    "title": "Cloud Engineering & DevOps",
    "subtitle": "Cloud Engineering overview",
    "heroHeadline": "Cloud foundations ready for continued",
    "heroEmphasis": "growth",
    "heroDescription": "Secure cloud environments supporting performance, continuity and changing business demands.",
    "heroImage": "/images/capabilities/reference-heroes/cloud-engineering-hero-reference-v1.webp",
    "ctaText": "Start a Project",
    "overviewEyebrow": "Cloud Engineering overview",
    "overviewTitle": "Know what your platform is standing on",
    "overviewDescription": "Deployment, cost, recovery, and capacity belong in the same conversation. Build the foundation around the workload.",
    "servicesTitle": "Infrastructure, with the details joined up",
    "servicesEyebrow": "Cloud Engineering capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Cloud foundations",
        "description": "Set up an environment the business can operate.",
        "items": [
          "Cloud infrastructure setup",
          "VPS & server configuration",
          "Domain, DNS & SSL setup",
          "Managed hosting support"
        ]
      },
      {
        "number": "02",
        "title": "Migration & deployment",
        "description": "Give changes a controlled route to production.",
        "items": [
          "Website & workload migration",
          "Deployment support",
          "CI/CD pipelines",
          "DevOps support"
        ]
      },
      {
        "number": "03",
        "title": "Reliability & recovery",
        "description": "Prepare for the day something needs attention.",
        "items": [
          "Monitoring setup",
          "Backup configuration",
          "Disaster recovery planning",
          "Operational documentation"
        ]
      },
      {
        "number": "04",
        "title": "Capacity & cost",
        "description": "Align infrastructure with real workload needs.",
        "items": [
          "Scaling support",
          "Cloud cost reviews",
          "Resource configuration",
          "Ongoing infrastructure support"
        ]
      }
    ]
  },
  "cybersecurity": {
    "title": "Cybersecurity & Posture Defense",
    "subtitle": "Cybersecurity overview",
    "heroHeadline": "Security built around business",
    "heroEmphasis": "resilience",
    "heroDescription": "Reduced digital risk across critical systems, data and everyday operations.",
    "heroImage": "/images/capabilities/reference-heroes/cybersecurity-hero-reference-v1.webp",
    "ctaText": "Start a Project",
    "overviewEyebrow": "Cybersecurity overview",
    "overviewTitle": "Turn exposure into an actionable plan",
    "overviewDescription": "Understand what needs protection, where the gaps are, and which changes deserve attention first.",
    "servicesTitle": "Security work with a defined scope",
    "servicesEyebrow": "Cybersecurity capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Assessment & testing",
        "description": "Build a clearer view of the agreed attack surface.",
        "items": [
          "Website security reviews",
          "Vulnerability assessments",
          "Web & mobile application testing",
          "Penetration testing support"
        ]
      },
      {
        "number": "02",
        "title": "Protection & hardening",
        "description": "Address weaknesses across the environment.",
        "items": [
          "Website hardening",
          "Malware removal support",
          "Firewall & DDoS protection support",
          "Data encryption support"
        ]
      },
      {
        "number": "03",
        "title": "Identity & readiness",
        "description": "Clarify who has access and who responds.",
        "items": [
          "Access control reviews",
          "Security monitoring support",
          "Security awareness support",
          "Incident response support"
        ]
      },
      {
        "number": "04",
        "title": "Compliance support",
        "description": "Support the technical work behind defined obligations.",
        "items": [
          "Compliance scope review",
          "GDPR support",
          "HIPAA support where appropriately scoped",
          "Documentation & evidence support"
        ]
      }
    ]
  },
  "design": {
    "title": "Experience Design & Product UX",
    "subtitle": "Design overview",
    "heroHeadline": "Design shaped around people and",
    "heroEmphasis": "purpose",
    "heroDescription": "Clear identities and digital experiences created for meaningful interaction and connection.",
    "heroImage": "/images/capabilities/reference-heroes/design-hero-reference-v1.webp",
    "ctaText": "Start a Project",
    "overviewEyebrow": "Design overview",
    "overviewTitle": "Make the next interaction feel obvious",
    "overviewDescription": "A clear identity gets you recognized. A considered experience helps people know what to do next.",
    "servicesTitle": "Identity and experience, considered together",
    "servicesEyebrow": "Design capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Brand & identity",
        "description": "Build a visual language people can recognize.",
        "items": [
          "Logo & visual identity",
          "Brand guidelines",
          "Packaging design",
          "Print & brand collateral"
        ]
      },
      {
        "number": "02",
        "title": "Digital experience",
        "description": "Make products and websites easier to use.",
        "items": [
          "UI/UX design",
          "Website & landing page design",
          "Mobile & SaaS product design",
          "Dashboard design"
        ]
      },
      {
        "number": "03",
        "title": "Campaign expression",
        "description": "Keep the message consistent across channels.",
        "items": [
          "Social media creatives",
          "Advertising creatives",
          "Motion graphics",
          "Explainer visuals"
        ]
      },
      {
        "number": "04",
        "title": "Business storytelling",
        "description": "Give important ideas a clear visual structure.",
        "items": [
          "Pitch decks",
          "Company profiles",
          "Presentation design",
          "Brochures"
        ]
      }
    ]
  },
  "growth-marketing": {
    "title": "Growth Marketing & Data Visibility",
    "subtitle": "Growth Marketing overview",
    "heroHeadline": "Marketing that connects visibility with",
    "heroEmphasis": "growth",
    "heroDescription": "Search, content and campaigns aligned to improve reach and marketing performance.",
    "heroImage": "/images/capabilities/reference-heroes/growth-marketing-hero-reference-v1.webp",
    "ctaText": "Start a Project",
    "overviewEyebrow": "Growth Marketing overview",
    "overviewTitle": "Give attention somewhere useful to go",
    "overviewDescription": "Search, campaigns, content, and conversion work best when they follow the same customer journey.",
    "servicesTitle": "Build the whole path to conversion",
    "servicesEyebrow": "Growth Marketing capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Search & discovery",
        "description": "Improve how the business appears in search.",
        "items": [
          "SEO & technical SEO",
          "Local SEO",
          "Content marketing",
          "Search Console setup"
        ]
      },
      {
        "number": "02",
        "title": "Campaigns & distribution",
        "description": "Give a defined offer the right exposure.",
        "items": [
          "Google Ads support",
          "Meta & LinkedIn Ads support",
          "Social media management",
          "Campaign planning & reporting"
        ]
      },
      {
        "number": "03",
        "title": "Conversion & measurement",
        "description": "Understand what happens after someone arrives.",
        "items": [
          "Landing page optimization",
          "Conversion rate optimization",
          "Analytics & Tag Manager setup",
          "Pixel and event tracking"
        ]
      },
      {
        "number": "04",
        "title": "Lifecycle & retention",
        "description": "Support relevant communication over time.",
        "items": [
          "Email marketing",
          "Marketing automation",
          "Funnel strategy",
          "WhatsApp marketing support"
        ]
      }
    ]
  }
};

// Backwards compatibility aliases for older URL references
capabilitiesData["cloud-infrastructure"] = capabilitiesData["cloud-engineering"];
capabilitiesData["cyber-security"] = capabilitiesData["cybersecurity"];
capabilitiesData["digital-marketing"] = capabilitiesData["growth-marketing"];

export interface CapabilityDetailPageViewProps {
  slug: string;
  data: CapabilityData;
  remainingHtml?: string;
}

/**
 * CapabilityDetailPageView
 * Clean, named page view for /capabilities/[slug].
 */
export function CapabilityDetailPageView({
  slug: _slug,
  data,
  remainingHtml,
}: CapabilityDetailPageViewProps) {
  const iconType =
    _slug === "cloud-engineering" || _slug === "cloud-infrastructure"
      ? "cloud"
      : _slug === "cybersecurity" || _slug === "cyber-security"
      ? "shield"
      : _slug === "design"
      ? "layers"
      : _slug === "growth-marketing" || _slug === "digital-marketing"
      ? "compass"
      : _slug === "software-development"
      ? "code"
      : "workflow";

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="site-main flex-grow w-full bg-white"
      suppressHydrationWarning
    >
      {/* 1. Hero Section */}
      <section
        className="relative isolate flex w-full items-center overflow-hidden bg-[#020508] pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-28"
        style={{ minHeight: "100svh" }}
      >
        <div className="absolute inset-x-0 bottom-0 z-0 overflow-hidden top-0">
          <Image
            alt={data.title}
            src={data.heroImage}
            fill
            priority
            className="object-cover object-[68%_center] sm:object-[70%_center] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(2,5,8,0.98)_0%,rgba(2,5,8,0.9)_34%,rgba(2,5,8,0.36)_58%,rgba(2,5,8,0.04)_82%)] max-lg:bg-[linear-gradient(180deg,rgba(2,5,8,0.96)_0%,rgba(2,5,8,0.72)_46%,rgba(2,5,8,0.12)_78%)]"
          />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-[47rem] text-left lg:w-[60%]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#52B7FF] sm:text-sm">
              {data.title}
            </p>
            <h1 className="text-[clamp(2.5rem,3.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white">
              {data.heroHeadline}{" "}
              <span className="text-[#52B7FF]">{data.heroEmphasis}</span>
            </h1>
            <p className="mt-6 max-w-[36rem] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {data.heroDescription}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#233DFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_9px_22px_rgba(35,61,255,0.25)] transition duration-300 hover:bg-[#1D35DD] hover:shadow-[0_12px_26px_rgba(35,61,255,0.35)]"
            >
              {data.ctaText} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Interactive GSAP CapabilitySections Component */}
      <CapabilitySections
        overviewEyebrow={data.overviewEyebrow}
        overviewTitle={data.overviewTitle}
        overviewDescription={data.overviewDescription}
        servicesTitle={data.servicesTitle}
        servicesEyebrow={data.servicesEyebrow}
        panels={data.panels}
        iconType={iconType}
      />

      {/* 3. Delivery Chapters (e.g. Making automation work for your business) */}
      {remainingHtml && (
        <div
          dangerouslySetInnerHTML={{ __html: remainingHtml }}
          suppressHydrationWarning
        />
      )}
      <CapabilityDeliveryInteractivity />
    </main>
  );
}
