import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, BookOpen, CalendarCheck, ChevronRight } from "lucide-react";
import { MagneticButton } from "@/components/lightswind/magnetic-button";
import { getWpPostBySlug } from "@/lib/wordpress";

interface BlogContentSection {
  sectionTitle: string;
  paragraphs: string[];
}

interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  overview: string;
  content: BlogContentSection[];
  takeaways: string[];
  serviceLink?: { title: string; href: string };
  featuredImage?: string;
}

const rawBlogPosts: BlogPostItem[] = [
  {
    id: "1",
    slug: "gohighlevel-workflow-automation",
    title: "How to Build a Reliable Lead Follow-Up Workflow in GoHighLevel",
    category: "GoHighLevel",
    date: "May 12, 2024",
    readTime: "5 min read",
    author: "Muhammad Umer Farooq",
    overview: "A good follow-up workflow does more than send a message. It captures the inquiry, creates a clean record, assigns ownership, responds appropriately, and knows when to stop.",
    content: [
      {
        sectionTitle: "1. Immediate Intake and First Response",
        paragraphs: [
          "Responding promptly while a prospect still remembers submitting their inquiry makes conversations far easier to start. Yet many business owners manually check emails and follow up hours later. With GoHighLevel, a clean trigger-to-action workflow handles this automatically.",
          "Trigger: 'Form Submitted' or 'Facebook Lead Form Submitted'. Action: Create or update the contact, assign an owner and source tag, and send a personalized SMS or email through your approved channel. Keeping the first message concise and relevant invites an actual reply."
        ]
      },
      {
        sectionTitle: "2. Ownership Routing & Follow-Up Rules",
        paragraphs: [
          "When multiple team members handle inquiries, manual delegation leads to missed leads and unclear accountability. We configure clear ownership rules using Round-Robin or territory-based routing inside GoHighLevel.",
          "For high-intent forms, GHL workflows can notify the assigned rep immediately or trigger an outbound call bridge so the prospect hears from a real person without delay."
        ]
      },
      {
        sectionTitle: "3. Stop Conditions & Database Reactivation",
        paragraphs: [
          "Equally important as starting follow-up is knowing when to stop. Every follow-up sequence should include goal events and reply triggers so messages halt the moment a prospect replies, books an appointment, or opts out.",
          "For older, unclosed contacts sitting in your CRM, a segmented reactivation workflow can check whether prospects still need help—routing replies straight to your team while leaving active customers untouched."
        ]
      }
    ],
    takeaways: [
      "Capture source, create a clean CRM record, and assign an owner on day one.",
      "Route high-intent inquiries promptly with clear ownership and alerts.",
      "Always build stop rules and human handoffs so automated messages pause when someone replies or books."
    ],
    serviceLink: {
      title: "GoHighLevel Workflow Automation",
      href: "/services/gohighlevel-automation",
    }
  },
  {
    id: "2",
    slug: "n8n-vs-zapier",
    title: "n8n vs Zapier: Which Automation Tool Fits Your Workflow?",
    category: "Integrations",
    date: "April 28, 2024",
    readTime: "7 min read",
    author: "Muhammad Umer Farooq",
    overview: "The right choice depends on complexity, maintenance, task volume, integrations, and who will support the system after launch. A practical comparison.",
    content: [
      {
        sectionTitle: "1. The Pricing Model and Task Limits",
        paragraphs: [
          "Zapier is excellent for fast setups, but its pricing scales exponentially. A multi-step workflow running thousands of times a month can quickly cost $100-$500+ per month because Zapier charges per task execution.",
          "n8n, on the other hand, is source-available and can be self-hosted on a basic virtual private server (VPS) for $5/month, giving you unlimited executions. For businesses processing high volumes of Webhook payloads or data synchronizations, n8n saves thousands of dollars annually."
        ]
      },
      {
        sectionTitle: "2. Complex Logic and JavaScript Execution",
        paragraphs: [
          "Zapier offers 'Paths' for conditional logic, but it gets messy and expensive with more than 3 branches. n8n uses a visual node canvas that supports advanced branching, loops, and custom JavaScript directly inside code nodes without needing separate helper steps.",
          "This makes n8n the tool of choice for advanced developers who need to parse complex JSON payloads, map array arrays, or build loops that iterate over lists of database items."
        ]
      },
      {
        sectionTitle: "3. Hosting: Cloud vs Self-Hosted VPS",
        paragraphs: [
          "Zapier is purely cloud-based, meaning zero server maintenance. n8n offers both a cloud-managed service and a self-hosted option (via Docker).",
          "For healthcare and finance clients where data privacy and HIPAA compliance are critical, n8n self-hosted is a game-changer. The data never leaves your private server, satisfying strict regulatory policies."
        ]
      }
    ],
    takeaways: [
      "Zapier charges per task; n8n self-hosted offers unlimited executions for a flat server cost.",
      "n8n supports loops and complex JavaScript data transformation out of the box.",
      "Self-hosted n8n is ideal for HIPAA and data privacy compliance."
    ],
    serviceLink: {
      title: "n8n Workflow Automation",
      href: "/services/n8n-automation",
    }
  },
  {
    id: "3",
    slug: "ai-chatbot-real-estate-leads",
    title: "How to Design an AI Assistant for Real Estate Lead Qualification",
    category: "AI Assistants",
    date: "March 15, 2024",
    readTime: "6 min read",
    author: "Muhammad Umer Farooq",
    overview: "A useful property assistant answers approved questions, gathers basic requirements, and helps route a lead to an agent—without inventing listing details or making unsupported claims.",
    content: [
      {
        sectionTitle: "1. Connecting GHL Conversations to OpenAI via n8n",
        paragraphs: [
          "When a prospect sends a text, message, or web chat, GoHighLevel triggers a Webhook containing the message content and contact ID. n8n receives this webhook and forwards the prompt to the OpenAI Assistants API.",
          "The Assistant is pre-loaded with specific instructions: 'You are Umer's real estate assistant. Qualify prospects by asking for their budget, desired location, and moving timeline. Do not recommend listings until you have this info.'"
        ]
      },
      {
        sectionTitle: "2. Live Availability Checking and Booking",
        paragraphs: [
          "Once the OpenAI Assistant determines the lead is qualified, it uses function calling to check calendar availability. n8n queries the GoHighLevel API for free booking slots.",
          "The chatbot presents 2 or 3 options to the user. Once the user replies with their choice, the bot submits the booking payload back to the GHL Calendar API, updating the contact's pipeline stage and triggering booking confirmations automatically."
        ]
      },
      {
        sectionTitle: "3. The Human Hand-Off Fail-Safe",
        paragraphs: [
          "No AI is perfect, and some leads will ask questions outside the bot's scope. We implement a regex/semantic filter. If the lead asks to speak to a human, or if the AI confidence score drops, the workflow disables the AI node.",
          "The system then sends an SMS/Slack notification to the agent: 'AI Hand-Off Triggered for John Smith. Please take over manually.' This ensures a flawless customer experience."
        ]
      }
    ],
    takeaways: [
      "AI assistants can gather basic qualification criteria across approved channels.",
      "Calendar and CRM integrations allow qualified prospects to book directly.",
      "Clear knowledge boundaries and human handoff rules ensure unsupported questions go straight to an agent."
    ],
    serviceLink: {
      title: "AI Chatbot Development",
      href: "/services/ai-chatbot-development",
    }
  }
];

const blogMap: Record<string, BlogPostItem> = {};
for (const post of rawBlogPosts) {
  blogMap[post.id] = post;
  blogMap[post.slug] = post;
}

export function generateStaticParams() {
  const ids = rawBlogPosts.map((p) => ({ id: p.id }));
  const slugs = rawBlogPosts.map((p) => ({ id: p.slug }));
  return [...ids, ...slugs];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = blogMap[id];
  if (!post) return { title: "Blog Post Not Found" };
  return {
    title: `${post.title} | Muhammad Umer Farooq`,
    description: post.overview.slice(0, 160),
    alternates: {
      canonical: `https://byumerfarooq.com/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Muhammad Umer Farooq`,
      description: post.overview,
      url: `https://byumerfarooq.com/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogPostDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const wpPost = await getWpPostBySlug(id);
  const post = wpPost || blogMap[id];

  if (!post) {
    return (
      <div className="pt-40 pb-20 text-center min-h-screen bg-[var(--background)]">
        <p className="text-[var(--ice)]/70 font-sans mb-4">Blog Post not found</p>
        <Link href="/blog" className="text-[var(--accent)] hover:underline">
          Return to Blog
        </Link>
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.overview,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Muhammad Umer Farooq",
      url: "https://byumerfarooq.com/about",
      jobTitle: "GoHighLevel & n8n Automation Expert",
    },
    publisher: {
      "@type": "Person",
      name: "Muhammad Umer Farooq",
      url: "https://byumerfarooq.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://byumerfarooq.com/blog/${post.slug}`,
    },
  };

  return (
    <div className="pt-24 sm:pt-32 pb-24 sm:pb-32 bg-[var(--background)] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-4xl mx-auto px-5 sm:px-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumbs" className="mb-6 flex items-center gap-2 text-xs font-sans text-[var(--ice)]/60">
          <Link href="/" className="hover:text-[var(--accent)] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href="/blog" className="hover:text-[var(--accent)] transition-colors">Blog</Link>
          <ChevronRight size={12} />
          <span className="text-[var(--ice)] font-medium truncate max-w-[160px] sm:max-w-xs">{post.title}</span>
        </nav>

        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[var(--ice)]/70 hover:text-white transition-colors text-xs sm:text-sm font-sans"
          >
            <ArrowLeft size={16} />
            <span>Back to Insights</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-[var(--accent)] bg-[var(--accent)]/10 border border-[var(--accent)]/20 px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-semibold text-white tracking-tight leading-[1.18] mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-[var(--ice)]/70 font-sans border-b border-[var(--border-subtle)] pb-6">
            <Link
              href="/about"
              className="flex items-center gap-2 text-white hover:text-[var(--accent)] transition-colors group"
            >
              <span className="w-7 h-7 rounded-full bg-[var(--accent)]/20 flex items-center justify-center text-[10px] text-[var(--accent)] font-bold">
                UF
              </span>
              <span className="font-medium group-hover:underline">By {post.author}</span>
            </Link>
            <div className="flex items-center gap-1.5">
              <Calendar size={14} />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{post.readTime}</span>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="mb-10 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full max-h-[480px] object-cover"
            />
          </div>
        )}

        {/* Content Box */}
        <div className="rounded-3xl p-2 sm:p-8 md:p-12 mb-12 space-y-8 sm:space-y-10">
          <p className="text-base sm:text-lg text-[var(--ice)] font-sans italic leading-relaxed border-l-2 border-[var(--accent)] pl-5">
            {post.overview}
          </p>

          <div className="space-y-10">
            {"htmlContent" in post && post.htmlContent ? (
              <div
                className="prose prose-invert max-w-none overflow-x-hidden text-[var(--ice)]/85 font-sans text-sm sm:text-base leading-relaxed space-y-6 [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-heading [&_h2]:font-semibold [&_h2]:text-white [&_h3]:text-lg [&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-white [&_a]:text-[var(--accent)] [&_a]:underline [&_a]:break-words [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:max-w-full [&_iframe]:max-w-full [&_table]:block [&_table]:overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:text-xs [&_table]:sm:text-sm [&_th]:border [&_th]:border-[var(--border-subtle)] [&_th]:bg-[var(--surface-elevated)] [&_th]:px-3 [&_th]:sm:px-4 [&_th]:py-2.5 [&_th]:sm:py-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-white [&_td]:border [&_td]:border-[var(--border-subtle)] [&_td]:px-3 [&_td]:sm:px-4 [&_td]:py-2.5 [&_td]:sm:py-3 [&_td]:align-top"
                dangerouslySetInnerHTML={{ __html: post.htmlContent }}
              />
            ) : (
              post.content.map((sec: BlogContentSection, index: number) => (
                <section key={index} className="space-y-3.5">
                  <h2 className="text-xl sm:text-2xl font-heading font-semibold text-white">
                    {sec.sectionTitle}
                  </h2>
                  {sec.paragraphs.map((para: string, idx: number) => (
                    <p key={idx} className="text-[var(--ice)]/80 font-sans text-sm sm:text-base leading-relaxed">
                      {para}
                    </p>
                  ))}
                </section>
              ))
            )}
          </div>

          {/* Key Takeaways */}
          {post.takeaways.length > 0 && (
            <div className="pt-8 border-t border-[var(--border-subtle)] space-y-4">
              <h3 className="text-xs font-sans uppercase tracking-[0.2em] text-[var(--ice)]/60 flex items-center gap-2">
                <BookOpen size={14} className="text-[var(--accent)]" />
                Key Takeaways
              </h3>
              <ul className="space-y-2.5 pl-5 list-disc text-[var(--ice)]/85 font-sans text-xs sm:text-sm leading-relaxed">
                {post.takeaways.map((takeaway: string, idx: number) => (
                  <li key={idx}>{takeaway}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Section 24: Explicit Author Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] mb-10 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] text-black font-heading font-bold text-xl flex items-center justify-center shrink-0 shadow-lg">
            UF
          </div>
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
              <h3 className="text-lg font-heading font-semibold text-white">Muhammad Umer Farooq</h3>
              <span className="text-xs font-sans text-[var(--accent)] font-medium">GoHighLevel &amp; n8n Automation Expert</span>
            </div>
            <p className="text-xs sm:text-sm font-sans text-[var(--ice)]/75 leading-relaxed">
              I build production-grade GoHighLevel CRM architectures, n8n API orchestration pipelines, and AI conversational workflows for growing service businesses.
            </p>
            <div className="pt-1">
              <Link href="/about" className="text-xs font-sans font-bold text-[var(--accent)] hover:underline inline-flex items-center gap-1">
                <span>Learn more about my background &amp; engineering approach</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Section 28: Commercial Blog-to-Service CTA */}
        {post.serviceLink && (
          <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--accent)]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[var(--accent)] block mb-1">
                Implementation Service
              </span>
              <p className="text-sm font-heading font-semibold text-white">
                Need this {post.serviceLink.title} system built for your company?
              </p>
            </div>
            <Link
              href={post.serviceLink.href}
              className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-[var(--accent)] hover:underline shrink-0"
            >
              <span>Explore {post.serviceLink.title} →</span>
            </Link>
          </div>
        )}

        {/* CTA to Strategy Consultation */}
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border border-[var(--accent)]/30 shadow-xl space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-white">
            Learn how I can build this workflow for your business.
          </h2>
          <p className="text-[var(--ice)]/75 font-sans text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Every business process is unique. Let&apos;s map out your exact triggers, actions, and CRM milestones during a 1-on-1 strategy call.
          </p>
          <div className="pt-2">
            <Link href="/contact">
              <MagneticButton variant="primary" size="md" className="h-12 px-8 font-bold">
                <CalendarCheck size={18} />
                <span>Book Complimentary Call</span>
              </MagneticButton>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
