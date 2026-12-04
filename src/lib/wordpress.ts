/**
 * Headless WordPress client for Next.js (supports both WP REST API and WPGraphQL).
 *
 * Configure WORDPRESS_API_URL in .env.local (local) and Vercel Environment Variables (production):
 * - REST API:  https://cms.visualsoft-inc.com/wp-json
 * - WPGraphQL: https://cms.visualsoft-inc.com/graphql
 */

const DEFAULT_WP_API_URL = "https://cms.visualsoft-inc.com/wp-json";

export function getWordPressApiUrl(): string {
  return (process.env.WORDPRESS_API_URL || DEFAULT_WP_API_URL).replace(/\/+$/, "");
}

export function isGraphQLEndpoint(url = getWordPressApiUrl()): boolean {
  return url.toLowerCase().endsWith("/graphql");
}

export interface WPRenderedField {
  rendered: string;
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
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      id: number;
      source_url: string;
      alt_text?: string;
      media_details?: { width?: number; height?: number };
    }>;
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
  _embedded?: WPPost["_embedded"];
}

export interface WPFetchOptions {
  revalidate?: number | false;
  tags?: string[];
  headers?: HeadersInit;
}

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

  const res = await fetch(url, fetchInit);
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

  const res = await fetch(url, fetchInit);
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
    _embed: "1",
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
  const qs = new URLSearchParams({ _embed: "1", slug });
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
