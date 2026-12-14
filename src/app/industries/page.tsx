import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import { IndustriesHubPageView } from "@/views/IndustriesHubPageView";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("industries.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/industries" },
  };
}

export default function IndustriesPage() {
  const data = getPageContent("industries.html");
  return <IndustriesHubPageView contentHtml={data.contentHtml} />;
}
