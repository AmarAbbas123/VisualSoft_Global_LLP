import type { MetadataRoute } from "next";
import { getDirectorySlugs } from "@/lib/html-content";
import { isDefaultWpSamplePost, safeGetWpPosts } from "@/lib/wordpress";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://visual-soft-global-llp.vercel.app"
).replace(/\/+$/, "");

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPaths = [
    "",
    "/who-we-are",
    "/capabilities",
    "/industries",
    "/case-studies",
    "/products/omnia-intelligent-suite",
    "/ddaas",
    "/blog",
    "/perspectives",
    "/what-we-think",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const capabilitySlugs = [
    "ai-agent-development",
    "ai-enabled-custom-software-development",
    "ai-enabled-embedded-system-design",
    "managed-it-services",
    "data-analytics",
    "digital-marketing",
    "cloud-engineering",
    "cybersecurity",
  ];

  const industrySlugs = getDirectorySlugs("industries");
  const caseStudySlugs = getDirectorySlugs("case-studies");
  const localBlogSlugs = getDirectorySlugs("blog");
  const wpPosts = await safeGetWpPosts({ perPage: 100 });
  const blogSlugs = Array.from(
    new Set([
      ...localBlogSlugs,
      ...wpPosts.filter((p) => !isDefaultWpSamplePost(p)).map((p) => p.slug),
    ])
  );

  const entries: MetadataRoute.Sitemap = [
    ...staticPaths.map((p) => ({
      url: `${BASE_URL}${p}`,
      lastModified: now,
      changeFrequency: (p === "" || p === "/blog" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: p === "" ? 1.0 : 0.8,
    })),
    ...capabilitySlugs.map((slug) => ({
      url: `${BASE_URL}/capabilities/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...industrySlugs.map((slug) => ({
      url: `${BASE_URL}/industries/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...caseStudySlugs.map((slug) => ({
      url: `${BASE_URL}/case-studies/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogSlugs.map((slug) => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];

  return entries;
}
