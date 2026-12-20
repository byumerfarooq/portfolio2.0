import { BlogListClient, type BlogListItem } from "@/components/blog/blog-list-client";
import { getWpPosts } from "@/lib/wordpress";

const fallbackPosts: BlogListItem[] = [
  {
    id: "1",
    slug: "gohighlevel-workflow-automation",
    title: "How to Build a Reliable Lead Follow-Up Workflow in GoHighLevel",
    category: "GoHighLevel",
    date: "May 12, 2024",
    readTime: "5 min read",
    excerpt:
      "A good follow-up workflow does more than send a message. It captures the inquiry, creates a clean record, assigns ownership, responds appropriately, and knows when to stop.",
  },
  {
    id: "2",
    slug: "n8n-vs-zapier",
    title: "n8n vs Zapier: Which Automation Tool Fits Your Workflow?",
    category: "Integrations",
    date: "April 28, 2024",
    readTime: "7 min read",
    excerpt:
      "The right choice depends on complexity, maintenance, task volume, integrations, and who will support the system after launch. A practical comparison.",
  },
  {
    id: "3",
    slug: "ai-chatbot-real-estate-leads",
    title: "How to Design an AI Assistant for Real Estate Lead Qualification",
    category: "AI Assistants",
    date: "March 15, 2024",
    readTime: "6 min read",
    excerpt:
      "A useful property assistant answers approved questions, gathers basic requirements, and helps route a lead to an agent—without inventing listing details or making unsupported claims.",
  },
];

export default async function BlogPage() {
  const wpPosts = await getWpPosts();

  const wpSlugs = new Set(wpPosts.map((p) => p.slug));
  const mergedPosts: BlogListItem[] = [
    ...wpPosts.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      date: p.date,
      readTime: p.readTime,
      excerpt: p.excerpt,
      featuredImage: p.featuredImage,
    })),
    ...fallbackPosts.filter((p) => !wpSlugs.has(p.slug)),
  ];

  return <BlogListClient posts={mergedPosts} />;
}
