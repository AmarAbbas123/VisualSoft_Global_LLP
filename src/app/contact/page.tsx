import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import StaticFormInteractivity from "@/components/StaticFormInteractivity";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("contact.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/contact" },
  };
}

export default function ContactPage() {
  // Fresh page content with decreased hero bottom padding
  const data = getPageContent("contact.html");
  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full"
      tabIndex={-1}
    >
      <div dangerouslySetInnerHTML={{ __html: data.contentHtml }} />
      <StaticFormInteractivity formKind="contact" />
    </main>
  );
}

