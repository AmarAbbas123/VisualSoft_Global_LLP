import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageContent, getDirectorySlugs } from "@/lib/html-content";
import {
  buildWpPostMetadata,
  isDefaultWpSamplePost,
  renderWpArticleHtml,
  safeGetWpPostBySlug,
  safeGetWpPosts,
} from "@/lib/wordpress";

export const revalidate = 60;

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const localSlugs = getDirectorySlugs("perspectives");
  const wpPosts = await safeGetWpPosts({ perPage: 100 });
  const allSlugs = new Set([
    ...localSlugs,
    ...wpPosts.filter((p) => !isDefaultWpSamplePost(p)).map((p) => p.slug),
  ]);
  return Array.from(allSlugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonicalPath = `/perspectives/${slug}`;
  const wpPost = await safeGetWpPostBySlug(slug);
  if (wpPost && !isDefaultWpSamplePost(wpPost)) {
    return buildWpPostMetadata(wpPost, canonicalPath);
  }

  const data = getPageContent(`perspectives/${slug}`);
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: canonicalPath },
  };
}

export default async function PerspectiveDetailPage({ params }: Props) {
  const { slug } = await params;
  const wpPost = await safeGetWpPostBySlug(slug);

  if (wpPost && !isDefaultWpSamplePost(wpPost)) {
    return (
      <main
        id="main-content"
        className="site-main flex-grow w-full pt-28 pb-20"
        dangerouslySetInnerHTML={{
          __html: renderWpArticleHtml(wpPost, {
            label: "Perspectives",
            href: "/perspectives",
          }),
        }}
      />
    );
  }

  const data = getPageContent(`perspectives/${slug}`);
  if (!data || data.title.includes("Page Not Found")) {
    if (wpPost) {
      return (
        <main
          id="main-content"
          className="site-main flex-grow w-full pt-28 pb-20"
          dangerouslySetInnerHTML={{
            __html: renderWpArticleHtml(wpPost, {
              label: "Perspectives",
              href: "/perspectives",
            }),
          }}
        />
      );
    }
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
