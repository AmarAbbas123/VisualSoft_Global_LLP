import { NextResponse } from "next/server";
import {
  getWordPressApiUrl,
  getWpPages,
  getWpPosts,
  isGraphQLEndpoint,
} from "@/lib/wordpress";

export const dynamic = "force-dynamic";

export async function GET() {
  const apiUrl = getWordPressApiUrl();

  if (isGraphQLEndpoint(apiUrl)) {
    return NextResponse.json({
      ok: true,
      mode: "graphql",
      apiUrl,
    });
  }

  try {
    const [posts, pages] = await Promise.all([
      getWpPosts({ perPage: 10 }, { revalidate: 0 }),
      getWpPages({ perPage: 10 }, { revalidate: 0 }),
    ]);

    return NextResponse.json({
      ok: true,
      mode: "rest",
      apiUrl,
      counts: {
        posts: posts.length,
        pages: pages.length,
      },
      samplePosts: posts.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title?.rendered,
        date: p.date,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        mode: "rest",
        apiUrl,
        error: err instanceof Error ? err.message : "Unknown WordPress error",
      },
      { status: 502 }
    );
  }
}
