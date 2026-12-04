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
        hostname: "grassy-dimgray-tapir-06.hostingersite.com",
        pathname: "/wp-content/**",
      },
      {
        protocol: "https",
        hostname: "cms.visualsoft-inc.com",
        pathname: "/wp-content/**",
      },
    ],
  }
};

export default nextConfig;