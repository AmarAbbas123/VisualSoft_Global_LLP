/**
 * Headless WordPress client for Next.js (supports both WP REST API and WPGraphQL).
 *
 * Configure WORDPRESS_API_URL in .env.local (local) and Vercel Environment Variables (production):
 * - REST API:  https://visualsoft-inc.com/wp-json
 * - WPGraphQL: https://visualsoft-inc.com/graphql
 */

const DEFAULT_WP_API_URL = "https://visualsoft-inc.com/wp-json";

export function getWordPressApiUrl(): string {
  return (process.env.WORDPRESS_API_URL || DEFAULT_WP_API_URL).replace(/\/+$/, "");
}

export function isGraphQLEndpoint(url = getWordPressApiUrl()): boolean {
  return url.toLowerCase().endsWith("/graphql");
}

export interface WPRenderedField {
  rendered: string;
}

export interface WPTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy?: string;
}

export interface WPYoastHeadJson {
  title?: string;
  description?: string;
  og_title?: string;
  og_description?: string;
  og_image?: Array<{ url: string; width?: number; height?: number }>;
  twitter_misc?: Record<string, string>;
}

export interface WPPost {
  id: number;
  date: string;
  modified: string;
  slug: string;
  status: string;
  link: string;
  title: WPRenderedField;
  content: WPRenderedField;
  excerpt: WPRenderedField;
  featured_media: number;
  categories?: number[];
  tags?: number[];
  acf?: Record<string, unknown>;
  yoast_head_json?: WPYoastHeadJson;
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      id: number;
      source_url: string;
      alt_text?: string;
      media_details?: { width?: number; height?: number };
    }>;
    "wp:term"?: WPTerm[][];
    author?: Array<{
      id: number;
      name: string;
      avatar_urls?: Record<string, string>;
    }>;
  };
}

export interface WPPage {
  id: number;
  date: string;
  modified: string;
  slug: string;
  status: string;
  link: string;
  title: WPRenderedField;
  content: WPRenderedField;
  excerpt: WPRenderedField;
  featured_media: number;
  acf?: Record<string, unknown>;
  yoast_head_json?: WPYoastHeadJson;
  _embedded?: WPPost["_embedded"];
}

export interface WPFetchOptions {
  revalidate?: number | false;
  tags?: string[];
  headers?: HeadersInit;
}

export interface PerspectiveItem {
  id: string;
  topic: string;
  category: string;
  title: string;
  description: string;
  date: string;
  time: string;
  image: string;
  alt: string;
  href: string;
}

const VALID_TOPICS = [
  "Strategy & Transformation",
  "Customer Experience & Product",
  "AI, Data & Automation",
  "Digital Platforms & Operations",
  "Cybersecurity & Responsible Technology",
] as const;

/**
 * Perform a WordPress REST API GET request against `${WORDPRESS_API_URL}/${endpoint}`.
 * Example endpoint: "wp/v2/posts?_embed&per_page=10"
 */
export async function wpRestFetch<T>(
  endpoint: string,
  options: WPFetchOptions = {}
): Promise<T> {
  const baseUrl = getWordPressApiUrl();
  const cleanEndpoint = endpoint.replace(/^\/+/, "");
  const url = `${baseUrl}/${cleanEndpoint}`;

  const fetchInit: RequestInit & { next?: { revalidate?: number | false; tags?: string[] } } = {
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
    next: {
      revalidate: options.revalidate ?? 60,
      ...(options.tags ? { tags: options.tags } : {}),
    },
  };

  const res = await fetch(url, {
    ...fetchInit,
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`WordPress REST request failed (${res.status} ${res.statusText}): ${url}`);
  }

  return res.json() as Promise<T>;
}

/**
 * Perform a WPGraphQL POST query against WORDPRESS_API_URL.
 */
export async function wpGraphQL<TData = Record<string, unknown>>(
  query: string,
  variables?: Record<string, unknown>,
  options: WPFetchOptions = {}
): Promise<TData> {
  const url = getWordPressApiUrl();

  const fetchInit: RequestInit & { next?: { revalidate?: number | false; tags?: string[] } } = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...options.headers,
    },
    body: JSON.stringify({ query, variables }),
    next: {
      revalidate: options.revalidate ?? 60,
      ...(options.tags ? { tags: options.tags } : {}),
    },
  };

  const res = await fetch(url, {
    ...fetchInit,
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`WPGraphQL request failed (${res.status} ${res.statusText}): ${url}`);
  }

  const json = (await res.json()) as { data?: TData; errors?: Array<{ message: string }> };
  if (json.errors?.length) {
    throw new Error(`WPGraphQL error: ${json.errors.map((e) => e.message).join("; ")}`);
  }

  return json.data as TData;
}

/**
 * Convenience helpers for WordPress REST API (wp/v2).
 */
export async function getWpPosts(
  params: { perPage?: number; page?: number; search?: string } = {},
  options?: WPFetchOptions
): Promise<WPPost[]> {
  const qs = new URLSearchParams({
    _embed: "wp:featuredmedia,wp:term",
    _fields:
      "id,date,modified,slug,status,link,title,excerpt,featured_media,categories,_links,_embedded,yoast_head_json",
    per_page: String(params.perPage ?? 20),
    page: String(params.page ?? 1),
  });
  if (params.search) qs.set("search", params.search);

  return wpRestFetch<WPPost[]>(`wp/v2/posts?${qs.toString()}`, {
    tags: ["wp-posts"],
    ...options,
  });
}

export async function getWpPostBySlug(
  slug: string,
  options?: WPFetchOptions
): Promise<WPPost | null> {
  const qs = new URLSearchParams({
    _embed: "wp:featuredmedia,wp:term",
    slug,
  });
  const posts = await wpRestFetch<WPPost[]>(`wp/v2/posts?${qs.toString()}`, {
    tags: ["wp-posts", `wp-post-${slug}`],
    ...options,
  });
  return posts[0] ?? null;
}

export async function getWpPages(
  params: { perPage?: number; page?: number } = {},
  options?: WPFetchOptions
): Promise<WPPage[]> {
  const qs = new URLSearchParams({
    _embed: "1",
    per_page: String(params.perPage ?? 50),
    page: String(params.page ?? 1),
  });
  return wpRestFetch<WPPage[]>(`wp/v2/pages?${qs.toString()}`, {
    tags: ["wp-pages"],
    ...options,
  });
}

export async function getWpPageBySlug(
  slug: string,
  options?: WPFetchOptions
): Promise<WPPage | null> {
  const qs = new URLSearchParams({ _embed: "1", slug });
  const pages = await wpRestFetch<WPPage[]>(`wp/v2/pages?${qs.toString()}`, {
    tags: ["wp-pages", `wp-page-${slug}`],
    ...options,
  });
  return pages[0] ?? null;
}

/**
 * Safe wrappers that never throw during SSR/ISR if the WordPress backend is unreachable.
 */
export async function safeGetWpPosts(
  params: { perPage?: number; page?: number; search?: string } = {},
  options?: WPFetchOptions
): Promise<WPPost[]> {
  try {
    return await getWpPosts(params, options);
  } catch (err) {
    console.warn("[WordPress] Failed to fetch posts:", err);
    return [];
  }
}

export async function safeGetWpPostBySlug(
  slug: string,
  options?: WPFetchOptions
): Promise<WPPost | null> {
  try {
    // Check the single lightweight list first so we only fetch full post content
    // when the slug actually exists in WordPress.
    const recentPosts = await getWpPosts({ perPage: 100 }, options);
    const existsInRecent = recentPosts.some((p) => p.slug === slug);
    if (!existsInRecent && recentPosts.length < 100) return null;

    return await getWpPostBySlug(slug, options);
  } catch (err) {
    console.warn(`[WordPress] Failed to fetch post "${slug}":`, err);
    return null;
  }
}

export async function safeGetWpPageBySlug(
  slug: string,
  options?: WPFetchOptions
): Promise<WPPage | null> {
  try {
    return await getWpPageBySlug(slug, options);
  } catch (err) {
    console.warn(`[WordPress] Failed to fetch page "${slug}":`, err);
    return null;
  }
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&#39;|&rsquo;|&lsquo;/gi, "'")
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&#8211;|&ndash;/gi, "–")
    .replace(/&#8212;|&mdash;/gi, "—")
    .replace(/&#8230;|&hellip;/gi, "...")
    .replace(/\s+/g, " ")
    .trim();
}

export function isDefaultWpSamplePost(post: WPPost): boolean {
  const bodyText = stripHtml(
    post.content?.rendered || post.excerpt?.rendered || ""
  );
  return (
    post.slug === "hello-world" &&
    stripHtml(post.title?.rendered || "").toLowerCase() === "hello world!" &&
    bodyText.includes("Welcome to WordPress. This is your first post.")
  );
}

export function formatWpDate(isoDate: string): string {
  try {
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return isoDate;
  }
}

export function estimateReadTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

function resolveWpCategoryTopic(post: WPPost): string {
  const categories = post._embedded?.["wp:term"]?.[0] || [];
  const primaryCat = categories.find((c) => c.slug !== "uncategorized")?.name;
  if (!primaryCat) return "AI, Data & Automation";

  const exact = VALID_TOPICS.find(
    (t) => t.toLowerCase() === primaryCat.toLowerCase()
  );
  if (exact) return exact;

  const lower = primaryCat.toLowerCase();
  if (/security|cyber|trust|privacy|compliance/.test(lower)) {
    return "Cybersecurity & Responsible Technology";
  }
  if (/ai|agent|automation|data|analytics|ml|embedded|iot/.test(lower)) {
    return "AI, Data & Automation";
  }
  if (/product|ux|design|experience|marketing|customer/.test(lower)) {
    return "Customer Experience & Product";
  }
  if (/cloud|platform|devops|software|operation|it/.test(lower)) {
    return "Digital Platforms & Operations";
  }
  return "Strategy & Transformation";
}

export function mapWpPostToPerspectiveItem(
  post: WPPost,
  routePrefix: "/blog" | "/perspectives" = "/blog"
): PerspectiveItem {
  const topic = resolveWpCategoryTopic(post);
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const title = stripHtml(post.title?.rendered || post.slug);
  const description = stripHtml(post.excerpt?.rendered || post.content?.rendered || "").slice(0, 180);

  const yoastTime = post.yoast_head_json?.twitter_misc?.["Est. reading time"];
  const time = yoastTime
    ? yoastTime.replace(/minutes?/i, "min read").trim()
    : post.content?.rendered
      ? estimateReadTime(post.content.rendered)
      : "4 min read";

  return {
    id: post.slug,
    topic,
    category: topic,
    title,
    description,
    date: formatWpDate(post.date),
    time,
    image: media?.source_url || "/images/blog/hello-world.png",
    alt: media?.alt_text || title,
    href: `${routePrefix}/${post.slug}`,
  };
}

export function buildWpPostMetadata(
  wpPost: WPPost,
  canonicalPath?: string
) {
  const title =
    wpPost.yoast_head_json?.title ||
    `${stripHtml(wpPost.title.rendered)} | VisualSoft Global`;
  const description =
    wpPost.yoast_head_json?.description ||
    stripHtml(wpPost.excerpt.rendered || wpPost.content.rendered).slice(
      0,
      155
    );
  const ogImage =
    wpPost.yoast_head_json?.og_image?.[0]?.url ||
    wpPost._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  return {
    title,
    description,
    ...(canonicalPath ? { alternates: { canonical: canonicalPath } } : {}),
    openGraph: {
      title: wpPost.yoast_head_json?.og_title || title,
      description: wpPost.yoast_head_json?.og_description || description,
      type: "article" as const,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
  };
}

export interface WPJobItem {
  id: number;
  slug: string;
  title: string;
  department: string;
  type: string;
  location: string;
  experience: string;
  skills: string;
  description: string;
  date?: string;
}

/**
 * Fetch published jobs from WordPress (`GET /wp-json/visualsoft/v1/jobs`).
 * Returns `null` if the WordPress endpoint is not installed or unreachable,
 * allowing callers to fall back to bundled static roles cleanly.
 */
export async function safeGetWpJobs(
  options?: WPFetchOptions
): Promise<WPJobItem[] | null> {
  if (isGraphQLEndpoint()) return null;
  try {
    const jobs = await wpRestFetch<WPJobItem[]>("visualsoft/v1/jobs", {
      revalidate: 0,
      tags: ["wp-jobs"],
      ...options,
    });
    return Array.isArray(jobs) ? jobs : null;
  } catch (err) {
    console.warn("[WordPress] Jobs endpoint unavailable:", err);
    return null;
  }
}

export function renderCareersHtmlWithWpJobs(
  baseHtml: string,
  wpJobs: WPJobItem[]
): string {
  let html = baseHtml;

  const surfaceMarker = '<div class="StorySections_roleSurface__xqXCi">';
  const surfaceIdx = html.indexOf(surfaceMarker);
  const firstArticleIdx = html.indexOf(
    '<article class="StorySections_role___DZRQ">',
    surfaceIdx
  );
  const sectionEndIdx = html.indexOf("</section>", surfaceIdx);

  if (surfaceIdx !== -1 && firstArticleIdx !== -1 && sectionEndIdx !== -1) {
    const closingDivIdx = html.lastIndexOf("</div>", sectionEndIdx);
    const outerClosingDivIdx = html.lastIndexOf("</div>", closingDivIdx - 1);
    const cardsEndIdx = outerClosingDivIdx !== -1 ? outerClosingDivIdx : closingDivIdx;

    if (cardsEndIdx > firstArticleIdx) {
      let headerBlock = html.slice(surfaceIdx, firstArticleIdx);
      headerBlock = headerBlock.replace(
        /(<span class="StorySections_count__mPeph">)\d+(<\/span>)/,
        `$1${wpJobs.length}$2`
      );

      const cardsHtml =
        wpJobs.length === 0
          ? `<div style="padding:32px 24px;text-align:center;color:#475569;font-size:15px;">No open positions are listed at the moment. You can still register your interest using the form below.</div>`
          : wpJobs
              .map((job) => {
                const title = escapeHtml(job.title || "Open Role");
                const dept = escapeHtml(job.department || "Engineering");
                const type = escapeHtml(job.type || "Full-Time");
                const desc = escapeHtml(job.description || "");
                const location = escapeHtml(job.location || "Rawalpindi - OnSite");
                const experience = escapeHtml(job.experience || "Flexible");
                const skills = escapeHtml(job.skills || "See role description");

                return `
<article class="StorySections_role___DZRQ" data-job-title="${title}">
  <div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
      <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.12em;color:#233dff;background:rgba(35,61,255,0.08);padding:4px 10px;border-radius:4px;">${dept}</span>
      <span style="font-size:12px;color:#64748b;font-weight:500;">${type}</span>
    </div>
    <h3 style="margin:0 0 10px 0;font-size:22px;font-weight:600;color:#0f172a;">${title}</h3>
    ${desc ? `<p style="margin:0;font-size:14px;line-height:1.65;color:#475569;max-width:680px;">${desc}</p>` : ""}
    <dl>
      <div><dt>Location</dt><dd>${location}</dd></div>
      <div><dt>Experience</dt><dd>${experience}</dd></div>
      <div><dt>Key Skills</dt><dd>${skills}</dd></div>
    </dl>
  </div>
  <div style="flex-shrink:0;">
    <a class="StorySections_button__3PAla" href="#stay-connected" data-apply-role="${title}" aria-label="Apply for ${title}">
      <span>Apply for Role</span>
      <svg aria-hidden="true" class="lucide lucide-arrow-up-right" fill="none" height="16" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="16" xmlns="http://www.w3.org/2000/svg"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
    </a>
  </div>
</article>`;
              })
              .join("\n");

      html =
        html.slice(0, surfaceIdx) +
        headerBlock +
        cardsHtml +
        html.slice(cardsEndIdx);
    }
  }

  // Update the "Area of interest" select options to include published WordPress jobs
  const selectStart = html.indexOf('<select name="discipline"');
  if (selectStart !== -1) {
    const selectOpenEnd = html.indexOf(">", selectStart) + 1;
    const selectClose = html.indexOf("</select>", selectOpenEnd);
    if (selectClose !== -1) {
      const jobOptions = wpJobs
        .map((j) => {
          const safeTitle = escapeHtml(j.title || "");
          return safeTitle
            ? `<option value="${safeTitle}">${safeTitle}</option>`
            : "";
        })
        .join("");

      const defaultOptions =
        '<option disabled="" selected="" value="">Select a discipline or role</option>' +
        jobOptions +
        '<option value="Engineering">Other - Engineering</option>' +
        '<option value="Design">Other - Design</option>' +
        '<option value="Strategy &amp; Growth">Other - Strategy &amp; Growth</option>' +
        '<option value="Operations">Other - Operations</option>';

      html =
        html.slice(0, selectOpenEnd) +
        defaultOptions +
        html.slice(selectClose);
    }
  }

  return html;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Renders a WordPress post into the standard VisualSoft Global article shell.
 */
export function renderWpArticleHtml(
  post: WPPost,
  section: { label: string; href: string } = { label: "Blog", href: "/blog" }
): string {
  const title = stripHtml(post.title?.rendered || post.slug);
  const excerpt = stripHtml(post.excerpt?.rendered || "");
  const topic = resolveWpCategoryTopic(post);
  const dateStr = formatWpDate(post.date);
  const readTime = estimateReadTime(post.content?.rendered || "");
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const featuredImgUrl = media?.source_url || "";
  const featuredAlt = escapeHtml(media?.alt_text || title);

  const featuredBlock = featuredImgUrl
    ? `<div class="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800/40 my-8 aspect-[16/9] bg-slate-950">
         <img src="${escapeHtml(featuredImgUrl)}" alt="${featuredAlt}" class="w-full h-full object-cover" />
       </div>`
    : "";

  const excerptBlock = excerpt
    ? `<p class="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mt-4 leading-relaxed font-light">${escapeHtml(excerpt)}</p>`
    : "";

  return `
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      <nav class="flex items-center gap-2 text-xs text-slate-500 mb-8 font-mono">
        <a href="/" class="hover:text-blue-600 transition-colors">Home</a>
        <span>/</span>
        <a href="${escapeHtml(section.href)}" class="hover:text-blue-600 transition-colors">${escapeHtml(section.label)}</a>
        <span>/</span>
        <span class="text-slate-900 dark:text-slate-200 font-semibold truncate max-w-xs">${escapeHtml(title)}</span>
      </nav>

      <article class="space-y-8">
        <div>
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-blue-600/10 text-blue-600 dark:text-cyan-400 border border-blue-600/20">${escapeHtml(topic)}</span>
            <span class="text-xs text-slate-400 font-mono">${escapeHtml(dateStr)}</span>
            <span class="text-xs text-slate-400 font-mono">&bull;</span>
            <span class="text-xs text-slate-400 font-mono font-medium">${escapeHtml(readTime)}</span>
          </div>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-4 leading-tight">${escapeHtml(title)}</h1>
          ${excerptBlock}
        </div>

        ${featuredBlock}

        <div class="prose prose-lg prose-slate dark:prose-invert max-w-none space-y-6 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-8 wp-content-body">
          ${post.content?.rendered || ""}
        </div>

        <div class="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#0a1226] to-[#0f1d3d] border border-cyan-500/20 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div class="relative z-10 max-w-xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 mb-3">
              Strategic Engineering &amp; AI
            </div>
            <h3 class="text-2xl sm:text-3xl font-bold text-white tracking-tight">Turn Insights into Enterprise Impact</h3>
            <p class="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
              Connect with VisualSoft&apos;s senior engineering architects and artificial intelligence practice leads to design high-throughput, mission-critical systems.
            </p>
          </div>
          <div class="relative z-10 shrink-0">
            <a href="/contact" class="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-slate-950 font-extrabold text-sm hover:brightness-110 shadow-lg shadow-cyan-500/30 transition-all">
              Talk To Our Experts &rarr;
            </a>
          </div>
        </div>
      </article>
    </div>
  `;
}
