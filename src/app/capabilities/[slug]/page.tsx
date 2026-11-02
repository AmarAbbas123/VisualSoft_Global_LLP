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
  "cyber-security": "cybersecurity",
  "digital-marketing": "growth-marketing",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = canonicalSlugMap[slug] || slug;
  const data = getPageContent(`capabilities/${canonicalSlug}`);
  const fallback = capabilitiesData[canonicalSlug] || capabilitiesData[slug];
  return {
    title: data?.title || fallback?.title || "Capability | VisualSoft Global",
    description: data?.description || fallback?.heroDescription || "",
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
