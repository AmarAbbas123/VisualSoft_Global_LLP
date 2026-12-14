import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import IndustryClientInteractivity from "@/components/IndustryClientInteractivity";
import VideoAutoplayFix from "@/components/VideoAutoplayFix";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("products/omnia-intelligent-suite");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/products/omnia-intelligent-suite" },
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
      <VideoAutoplayFix />
    </>
  );
}
