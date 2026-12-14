import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("capabilities.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/capabilities" },
  };
}

export default function CapabilitiesPage() {
  const data = getPageContent("capabilities.html");
  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full pt-28 pb-20"
      dangerouslySetInnerHTML={{ __html: data.contentHtml }}
    />
  );
}

