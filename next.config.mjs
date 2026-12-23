import path from "path";

const BLOG_BASE = "/blog";

const wpApiUrl =
  process.env.WORDPRESS_API_URL || "https://cms.visualsoft-inc.com/wp-json";
let wpEnvHost = "cms.visualsoft-inc.com";
try {
  wpEnvHost = new URL(wpApiUrl).hostname;
} catch {
  // fall back to default host
}

const wpHosts = Array.from(
  new Set([
    wpEnvHost,
    "cms.visualsoft-inc.com",
    "visualsoft-inc.com",
    "grassy-dimgray-tapir-06.hostingersite.com",
  ])
);

const pageRedirects = {
  "/home": "/",
  "/services": "/capabilities",
  "/about-us": "/who-we-are",
  "/our-team": "/who-we-are",
  "/career": "/careers",
  "/contactus": "/contact",
  "/products": "/products/omnia-intelligent-suite",
  "/omnia-intelligent-suite": "/products/omnia-intelligent-suite",
  "/ai-cargo-system": "/industries/supply-chain",
  "/ai-agent-development": "/capabilities/ai-agent-development",
  "/ai-enabled-custom-software-development": "/capabilities/custom-software-development",
  "/ai-enabled-embedded-system-design": "/capabilities/embedded-system-design",
  "/managed-it-services": "/capabilities/managed-it-services",
  "/data-analytics": "/capabilities/data-analytics",
  "/digital-marketing": "/capabilities/digital-marketing-services",
};

const legacyPostSlugs = [
  "handling-errors-with-error-boundaries-in-react",
  "how-digital-transformation-in-manufacturing-is-rewriting-the-future-of-production",
  "how-omnia-improves-parking-efficiency",
  "explore-how-ai-is-transforming-marketing-automation-from-chatbots-and-predictive-analytics-to-personalised-email-and-how-to-adopt-it-responsibly",
  "has-ai-become-too-human-time-for-a-reality-check-on-llms",
  "ai-in-home-security-the-future-of-safe-living",
  "ai-in-surveillance-systems-how-to-empower-security-solutions-with-ai",
  "ai-in-software-development-key-opportunities-and-challenges",
  "ai-in-embedded-systems-exploring-challenges-and-solutions",
  "ai-in-business-your-essential-guide-to-the-revolution-and-what-comes-next",
  "optimizing-banking-and-financial-services-with-ai-powered-automation",
  "top-software-houses-in-pakistan-why-visualsoft-inc-leads-the-pack",
  "impact-of-artificial-intelligence-on-productivity",
  "the-role-of-ai-in-marketing-and-trade",
  "hello-world",
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  allowedDevOrigins: [
    "192.168.18.51",
    "172.28.144.1",
    "localhost",
    "127.0.0.1",
    "*.trycloudflare.com",
    "*.ngrok-free.app",
    "*.ngrok-free.dev",
    "*.ngrok.io",
    "*.loca.lt",
    "*.devtunnels.ms",
  ],
  images: {
    unoptimized: true,
    remotePatterns: wpHosts.map((hostname) => ({
      protocol: "https",
      hostname,
      pathname: "/wp-content/**",
    })),
  },
  async redirects() {
    return [
      ...Object.entries(pageRedirects).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      ...legacyPostSlugs.map((slug) => ({
        source: `/${slug}`,
        destination: `${BLOG_BASE}/${slug}`,
        permanent: true,
      })),
      {
        source: "/",
        has: [{ type: "query", key: "page_id", value: "518" }],
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/wp-content/:path*",
        destination: "https://cms.visualsoft-inc.com/wp-content/:path*",
        permanent: false,
      },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;