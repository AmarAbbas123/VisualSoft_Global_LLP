import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPageContent("what-we-think.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/what-we-think" },
  };
}

export default function WhatWeThinkPage() {
  const data = getPageContent("what-we-think.html");
  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full pt-28 pb-20"
      dangerouslySetInnerHTML={{ __html: data.contentHtml }}
    />
  );
}

