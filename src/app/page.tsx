import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import { HomePageView } from "@/views/HomePageView";

// Hot-reload dynamic revalidation for real-time page updates (animated sticky-wipe testimonials)
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Custom AI Software Development Company | VisualSoft Global",
  description:
    "VisualSoft Global is a custom AI development company. We build AI software, AI agents and embedded systems for businesses in the USA, UK and UAE.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const data = getPageContent("index.html");
  return <HomePageView contentHtml={data.contentHtml} />;
}
