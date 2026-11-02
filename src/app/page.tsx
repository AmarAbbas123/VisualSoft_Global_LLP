import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import { HomePageView } from "@/views/HomePageView";

export const metadata: Metadata = {
  title: "VisualSoft Global | Connected Digital Capabilities",
  description:
    "Strategy, design, engineering, security, growth, and automation brought together through one connected technology partner.",
};

export default function HomePage() {
  const data = getPageContent("index.html");
  return <HomePageView contentHtml={data.contentHtml} />;
}
