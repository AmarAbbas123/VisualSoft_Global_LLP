import path from "path";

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
      { source: "/home", destination: "/", permanent: true },
      { source: "/services", destination: "/capabilities", permanent: true },
      { source: "/about-us", destination: "/who-we-are", permanent: true },
      { source: "/our-team", destination: "/who-we-are", permanent: true },
      { source: "/career", destination: "/careers", permanent: true },
      { source: "/products", destination: "/products/omnia-intelligent-suite", permanent: true },
      { source: "/ai-cargo-system", destination: "/industries/supply-chain", permanent: true },
      { source: "/ai-agent-development", destination: "/capabilities/ai-agent-development", permanent: true },
      { source: "/ai-enabled-custom-software-development", destination: "/capabilities/ai-enabled-custom-software-development", permanent: true },
      { source: "/ai-enabled-embedded-system-design", destination: "/capabilities/ai-enabled-embedded-system-design", permanent: true },
      { source: "/managed-it-services", destination: "/capabilities/managed-it-services", permanent: true },
      { source: "/data-analytics", destination: "/capabilities/data-analytics", permanent: true },
      { source: "/digital-marketing", destination: "/capabilities/digital-marketing", permanent: true },
      ...legacyPostSlugs.map((slug) => ({
        source: `/${slug}`,
        destination: `/blog/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
