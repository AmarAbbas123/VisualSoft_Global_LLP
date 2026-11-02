/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [
    "192.168.18.51",
    "172.28.144.1",
    "localhost",
    "127.0.0.1"
  ],
  images: {
    unoptimized: true
  }
};

export default nextConfig;
