import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent, getDirectorySlugs } from "@/lib/html-content";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getDirectorySlugs("perspectives");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getPageContent(`perspectives/${slug}`);
  return {
    title: data.title,
    description: data.description,
  };
}

export default async function PerspectiveDetailPage({ params }: Props) {
  const { slug } = await params;
  const data = getPageContent(`perspectives/${slug}`);
  if (!data || data.title.includes("Page Not Found")) {
    notFound();
  }

  return (
    <main
      id="main-content"
      className="site-main flex-grow w-full pt-28 pb-20"
      dangerouslySetInnerHTML={{ __html: data.contentHtml }}
    />
  );
}
