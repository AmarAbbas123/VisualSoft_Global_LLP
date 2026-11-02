import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import IndustryClientInteractivity from "@/components/IndustryClientInteractivity";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("products/omnia-intelligent-suite");
  return {
    title: data.title,
    description: data.description,
  };
}

export default function OmniaProductPage() {
  const data = getPageContent("products/omnia-intelligent-suite");

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="site-main flex-grow w-full bg-white"
        dangerouslySetInnerHTML={{ __html: data.contentHtml }}
      />
      <IndustryClientInteractivity />
    </>
  );
}

