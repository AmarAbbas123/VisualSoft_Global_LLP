import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import { PerspectivesPageView } from "@/views/PerspectivesPageView";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("perspectives.html");
  return {
    title: "Blog & Perspectives | VisualSoft Global",
    description: "Insights, architectural deep-dives, and strategic perspectives on AI, digital transformation, and modern software engineering.",
  };
}

export default function BlogPage() {
  const data = getPageContent("perspectives.html");
  return <PerspectivesPageView contentHtml={data.contentHtml} />;
}

