import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("privacy-policy.html");
  return {
    title: data.title,
    description: data.description,
  };
}

export default function PrivacyPolicyPage() {
  const data = getPageContent("privacy-policy.html");
  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full pt-28 pb-20"
      dangerouslySetInnerHTML={{ __html: data.contentHtml }}
    />
  );
}

