import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * On-demand ISR revalidation endpoint for Headless WordPress webhooks.
 * Configure a WordPress webhook on post publish/update to POST here:
 *   URL: https://your-domain.com/api/revalidate
 *   Optional Header: x-revalidate-secret: <WORDPRESS_REVALIDATE_SECRET>
 *   Optional JSON Body: { "slug": "my-post-slug" }
 */
export async function POST(req: NextRequest) {
  const secret = process.env.WORDPRESS_REVALIDATE_SECRET;
  if (secret) {
    const provided =
      req.headers.get("x-revalidate-secret") ||
      req.nextUrl.searchParams.get("secret");
    if (provided !== secret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  let slug = "";
  try {
    const body = (await req.json()) as {
      slug?: string;
      post_name?: string;
      post?: { post_name?: string };
    };
    slug = (body.slug || body.post_name || body.post?.post_name || "").trim();
  } catch {
    // Allow empty body triggers
  }

  revalidatePath("/blog");
  revalidatePath("/perspectives");
  revalidatePath("/careers");
  if (slug) {
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/perspectives/${slug}`);
  }

  return NextResponse.json({
    revalidated: true,
    paths: [
      "/blog",
      "/perspectives",
      "/careers",
      ...(slug ? [`/blog/${slug}`, `/perspectives/${slug}`] : []),
    ],
    timestamp: new Date().toISOString(),
  });
}
