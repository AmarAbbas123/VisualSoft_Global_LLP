import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "VisualSoft Global | Connected Digital Capabilities",
  description:
    "Strategy, design, engineering, security, growth, and automation brought together through one connected technology partner.",
  icons: {
    icon: "/favicon.svg",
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
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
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
        <link rel="stylesheet" href="/css/ecosystem-programs.css" />
        <link rel="stylesheet" href="/css/closing-band.css" />
        <link rel="stylesheet" href="/css/custom.css" />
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
          <ConsultationModal />
        </div>
      </body>
    </html>
  );
}
