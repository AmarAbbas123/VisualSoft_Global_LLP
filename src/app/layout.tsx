import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import WhatsAppButton from "@/components/WhatsAppButton";
import ChatBot from "@/components/ChatBot";
import GoogleTranslateProvider from "@/components/GoogleTranslateProvider";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://visual-soft-global-llp.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "VisualSoft Global | Connected Digital Capabilities",
  description:
    "Strategy, design, engineering, security, growth, and automation brought together through one connected technology partner.",
  icons: {
    icon: [
      { url: "/images/logo/visualsoft-icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/images/logo/visualsoft-icon.png",
    apple: "/images/logo/visualsoft-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/logo/visualsoft-icon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/images/logo/visualsoft-icon.png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {/* Preload High-Performance 3D Earth Globe Textures */}
        <link rel="preload" as="image" href="/models/textures/earth_Diffuse.webp" type="image/webp" />
        <link rel="preload" as="image" href="/models/planet-clouds.png" type="image/png" />
        {/* Google Fonts: Plus Jakarta Sans & JetBrains Mono */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
        />
        {/* Production Stylesheets */}
        <link rel="stylesheet" href="/css/core-layout.css" />
        <link rel="stylesheet" href="/css/home-gallery.css" />
        <link rel="stylesheet" href="/css/engagement-ecosystem.css" />
        <link rel="stylesheet" href="/css/capability-delivery.css" />
        <link rel="stylesheet" href="/css/industry-dashboard.css" />
        <link rel="stylesheet" href="/css/industry-spotlight.css" />
        <link rel="stylesheet" href="/css/industry-explorer.css" />
        <link rel="stylesheet" href="/css/ddaas-department.css" />
        <link rel="stylesheet" href="/css/company-story.css" />
        <link rel="stylesheet" href="/css/who-we-are.css" />
        <link rel="stylesheet" href="/css/careers.css" />
        <link rel="stylesheet" href="/css/closing-band.css" />
        <link rel="stylesheet" href="/css/custom.css?v=20261110-4" />
      </head>
      <body
        className="bg-white text-slate-900 antialiased selection:bg-[#233DFF] selection:text-white"
        suppressHydrationWarning
      >
        <div
          id="visualsoft-layout-shell"
          className="min-h-screen flex flex-col justify-between selection:bg-brand-blue selection:text-white overflow-x-clip w-full max-w-full bg-white text-[#1F2421] font-sans"
        >
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
          <WhatsAppButton />
          <ChatBot />
          <ConsultationModal />
          <GoogleTranslateProvider />
        </div>
      </body>
    </html>
  );
}
