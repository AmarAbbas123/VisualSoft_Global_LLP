import { Metadata } from "next";
import { getPageContent } from "@/lib/html-content";
import { PerspectivesPageView } from "@/views/PerspectivesPageView";
import {
  isDefaultWpSamplePost,
  mapWpPostToPerspectiveItem,
  safeGetWpPosts,
} from "@/lib/wordpress";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Blog & Perspectives | VisualSoft Global",
    description:
      "Insights, architectural deep-dives, and strategic perspectives on AI, digital transformation, and modern software engineering.",
    alternates: { canonical: "/blog" },
  };
}

export default async function BlogPage() {
  const data = getPageContent("perspectives.html");
  const rawWpPosts = await safeGetWpPosts({ perPage: 100 });
  const wpPosts = rawWpPosts
    .filter((p) => !isDefaultWpSamplePost(p))
    .map((p) => mapWpPostToPerspectiveItem(p, "/blog"));

  return (
    <PerspectivesPageView contentHtml={data.contentHtml} wpPosts={wpPosts} />
  );
}
