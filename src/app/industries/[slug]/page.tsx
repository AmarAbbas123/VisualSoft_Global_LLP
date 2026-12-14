import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent, getDirectorySlugs } from "@/lib/html-content";
import { IndustryDetailPageView } from "@/views/IndustryDetailPageView";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getDirectorySlugs("industries");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getPageContent(`industries/${slug}`);
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const data = getPageContent(`industries/${slug}`);
  if (!data || data.title.includes("Page Not Found")) {
    notFound();
  }

  return (
    <IndustryDetailPageView slug={slug} contentHtml={data.contentHtml} />
  );
}
