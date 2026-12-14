import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import VideoAutoplayFix from "@/components/VideoAutoplayFix";
import OurJourneyNestiveInteractivity from "@/components/OurJourneyNestiveInteractivity";
import LeadershipScrollInteractivity from "@/components/LeadershipScrollInteractivity";

// Force dynamic rendering for instant content revalidation
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("who-we-are.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/who-we-are" },
  };
}

export default function WhoWeArePage() {
  // Fresh page content with decreased hero bottom padding
  const data = getPageContent("who-we-are.html");
  return (
    <>
      <main
        id="main-content"
        className="site-main flex-grow w-full"
        tabIndex={-1}
        dangerouslySetInnerHTML={{ __html: data.contentHtml }}
      />
      <VideoAutoplayFix />
      <OurJourneyNestiveInteractivity />
      <LeadershipScrollInteractivity />
    </>
  );
}
