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
  const data = getPageContent("perspectives.html");
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: "/perspectives" },
  };
}

export default async function PerspectivesPage() {
  const data = getPageContent("perspectives.html");
  const rawWpPosts = await safeGetWpPosts({ perPage: 100 });
  const wpPosts = rawWpPosts
    .filter((p) => !isDefaultWpSamplePost(p))
    .map((p) => mapWpPostToPerspectiveItem(p, "/perspectives"));

  return (
    <PerspectivesPageView contentHtml={data.contentHtml} wpPosts={wpPosts} />
  );
}
