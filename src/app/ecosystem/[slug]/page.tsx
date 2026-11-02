import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent, getDirectorySlugs } from "@/lib/html-content";
import EcosystemClientInteractivity from "@/components/EcosystemClientInteractivity";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getDirectorySlugs("ecosystem");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getPageContent(`ecosystem/${slug}`);
  return {
    title: data.title,
    description: data.description,
  };
}

export default async function EcosystemProgramPage({ params }: Props) {
  const { slug } = await params;
  const data = getPageContent(`ecosystem/${slug}`);
  if (!data || data.title.includes("Page Not Found")) {
    notFound();
  }

  return (
    <>
      <main
        id="main-content"
        className="site-main flex-grow w-full"
        tabIndex={-1}
        dangerouslySetInnerHTML={{ __html: data.contentHtml }}
      />
      <EcosystemClientInteractivity />
    </>
  );
}
