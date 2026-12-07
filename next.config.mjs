import path from "path";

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
    "*.devtunnels.ms"
  ],
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "visualsoft-inc.com",
        pathname: "/wp-content/**",
      },
      {
        protocol: "https",
        hostname: "cms.visualsoft-inc.com",
        pathname: "/wp-content/**",
      },
      {
        protocol: "https",
        hostname: "grassy-dimgray-tapir-06.hostingersite.com",
        pathname: "/wp-content/**",
      },
    ],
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
    ];
  },
};

export default nextConfig;