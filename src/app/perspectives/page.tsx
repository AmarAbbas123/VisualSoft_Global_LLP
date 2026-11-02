import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import { PerspectivesPageView } from "@/views/PerspectivesPageView";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("perspectives.html");
  return {
    title: data.title,
    description: data.description,
  };
}

export default function PerspectivesPage() {
  const data = getPageContent("perspectives.html");
  return <PerspectivesPageView contentHtml={data.contentHtml} />;
}
