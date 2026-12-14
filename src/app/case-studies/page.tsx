import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("case-studies.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/case-studies" },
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

