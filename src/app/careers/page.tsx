import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import StaticFormInteractivity from "@/components/StaticFormInteractivity";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("careers.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/careers" },
  };
}

export default function CareersPage() {
  const data = getPageContent("careers.html");
  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full"
      tabIndex={-1}
    >
      <div dangerouslySetInnerHTML={{ __html: data.contentHtml }} />
      <StaticFormInteractivity formKind="careers" />
    </main>
  );
}

