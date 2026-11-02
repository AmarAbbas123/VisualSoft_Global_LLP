import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("case-studies.html");
  return {
    title: data.title,
    description: data.description,
  };
}

export default function CaseStudiesPage() {
  const data = getPageContent("case-studies.html");
  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full"
      dangerouslySetInnerHTML={{ __html: data.contentHtml }}
    />
  );
}

