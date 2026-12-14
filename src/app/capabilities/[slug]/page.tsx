import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent } from "@/lib/html-content";
import {
  capabilitiesData,
  CapabilityDetailPageView,
} from "@/views/CapabilityDetailPageView";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(capabilitiesData).map((slug) => ({ slug }));
}

const canonicalSlugMap: Record<string, string> = {
  "cloud-infrastructure": "cloud-engineering",
  "cyber-security": "managed-it-services",
  "cybersecurity": "managed-it-services",
  "digital-marketing": "growth-marketing",
  "digital-marketing-services": "growth-marketing",
  "embedded-system-design": "embedded-system-design",
  "managed-it-services": "managed-it-services",
  "ai-agent-development": "ai-automation",
  "data-analytics": "data-analytics",
  "design": "data-analytics",
  "custom-software-development": "software-development",
  "ai-enabled-custom-software-development": "software-development",
  "ai-enabled-embedded-system-design": "embedded-system-design",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = canonicalSlugMap[slug] || slug;

  const preferredCanonicalSlug: Record<string, string> = {
    "ai-automation": "ai-agent-development",
    "software-development": "ai-enabled-custom-software-development",
    "embedded-system-design": "ai-enabled-embedded-system-design",
    "growth-marketing": "digital-marketing",
    "design": "data-analytics",
    "cybersecurity": "managed-it-services",
  };
  const canonicalPath = `/capabilities/${preferredCanonicalSlug[canonicalSlug] || canonicalSlug}`;

  if (canonicalSlug === "managed-it-services" || canonicalSlug === "cybersecurity") {
    return {
      title: "Managed IT Services | 24/7 IT Support | VisualSoft Global",
      description:
        "Outsourced IT support and managed IT services: 24/7 monitoring, help desk and infrastructure management for growing businesses. Talk to VisualSoft Global.",
      alternates: { canonical: canonicalPath },
    };
  }

  if (canonicalSlug === "embedded-system-design") {
    return {
      title: "Embedded Software Development Services | VisualSoft Global",
      description:
        "AI-enabled embedded software development services: IoT, edge AI and on-device intelligence for smart, real-time products. Talk to VisualSoft Global.",
      alternates: { canonical: canonicalPath },
    };
  }

  if (canonicalSlug === "software-development") {
    return {
      title: "AI Software Development Services | VisualSoft Global",
      description:
        "Custom AI software development services: AI integration, intelligent automation and AI-powered apps built around your business. Talk to VisualSoft Global.",
      alternates: { canonical: canonicalPath },
    };
  }

  if (canonicalSlug === "data-analytics" || canonicalSlug === "design") {
    return {
      title: "Data Analytics Services | VisualSoft Global",
      description:
        "Data analytics services and business intelligence solutions: dashboards, reporting and AI-powered insights for faster decisions. Talk to VisualSoft Global.",
      alternates: { canonical: canonicalPath },
    };
  }

  if (canonicalSlug === "growth-marketing") {
    return {
      title: "Digital Marketing Services | VisualSoft Global",
      description:
        "Digital marketing services that bring in qualified leads: SEO, PPC and content marketing for growing businesses. Talk to the VisualSoft Global team.",
      alternates: { canonical: canonicalPath },
    };
  }

  const data = getPageContent(`capabilities/${canonicalSlug}`);
  const fallback = capabilitiesData[canonicalSlug] || capabilitiesData[slug];
  return {
    title: data?.title || fallback?.title || "Capability | VisualSoft Global",
    description: data?.description || fallback?.heroDescription || "",
    alternates: { canonical: canonicalPath },
  };
}

export default async function CapabilityPage({ params }: Props) {
  const { slug } = await params;
  const canonicalSlug = canonicalSlugMap[slug] || slug;

  const data = capabilitiesData[canonicalSlug] || capabilitiesData[slug];
  if (!data) notFound();

  const pageContent = getPageContent(`capabilities/${canonicalSlug}`);
  let remainingHtml = "";
  if (pageContent && pageContent.contentHtml) {
    const howWeWorkIdx = pageContent.contentHtml.indexOf('id="how-we-work"');
    if (howWeWorkIdx !== -1) {
      const sectionStart = pageContent.contentHtml.lastIndexOf("<section", howWeWorkIdx);
      let extracted = pageContent.contentHtml
        .substring(sectionStart)
        .replace(/<!--\/?\$[\s\S]*?-->/g, "");
      const lastSectionEnd = extracted.lastIndexOf("</section>");
      if (lastSectionEnd !== -1) {
        extracted = extracted.substring(0, lastSectionEnd + "</section>".length);
      }
      remainingHtml = extracted;
    }
  }

  return (
    <CapabilityDetailPageView
      slug={canonicalSlug}
      data={data}
      remainingHtml={remainingHtml}
    />
  );
}
