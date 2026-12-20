export interface BlogContentSection {
  sectionTitle: string;
  paragraphs: string[];
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  overview: string;
  excerpt: string;
  content: BlogContentSection[];
  htmlContent?: string;
  takeaways: string[];
  serviceLink?: { title: string; href: string };
  featuredImage?: string;
}

const WP_API_URL =
  process.env.NEXT_PUBLIC_WP_API_URL ||
  "https://cms.byumerfarooq.com/cms/wp-json/wp/v2";

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function estimateReadTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function formatWpDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapWpPost(wp: any): BlogPostItem {
  const title = stripHtml(wp.title?.rendered || "Untitled");
  const excerpt = stripHtml(wp.excerpt?.rendered || "");
  const htmlContent = wp.content?.rendered || "";
  const categories = wp._embedded?.["wp:term"]?.[0];
  const category =
    Array.isArray(categories) && categories.length > 0
      ? categories[0].name
      : "Insights";
  const author =
    wp._embedded?.author?.[0]?.name || "Muhammad Umer Farooq";
  const featuredImage =
    wp._embedded?.["wp:featuredmedia"]?.[0]?.source_url || undefined;

  return {
    id: String(wp.id),
    slug: wp.slug,
    title,
    category,
    date: formatWpDate(wp.date),
    readTime: estimateReadTime(htmlContent),
    author,
    overview: excerpt || stripHtml(htmlContent).slice(0, 180) + "...",
    excerpt: excerpt || stripHtml(htmlContent).slice(0, 160) + "...",
    content: [],
    htmlContent,
    takeaways: [],
    featuredImage,
  };
}

export async function getWpPosts(): Promise<BlogPostItem[]> {
  try {
    const res = await fetch(`${WP_API_URL}/posts?_embed&per_page=50`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map(mapWpPost);
  } catch {
    return [];
  }
}

export async function getWpPostBySlug(
  slugOrId: string
): Promise<BlogPostItem | null> {
  try {
    const res = await fetch(
      `${WP_API_URL}/posts?slug=${encodeURIComponent(slugOrId)}&_embed`,
      { next: { revalidate: 60 } }
    );
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return mapWpPost(data[0]);
      }
    }
    return null;
  } catch {
    return null;
  }
}
