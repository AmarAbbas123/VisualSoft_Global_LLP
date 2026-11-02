import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("who-we-are.html");
  return {
    title: data.title,
    description: data.description,
  };
}

export default function WhoWeArePage() {
  const data = getPageContent("who-we-are.html");
  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full"
      tabIndex={-1}
      dangerouslySetInnerHTML={{ __html: data.contentHtml }}
    />
  );
}

