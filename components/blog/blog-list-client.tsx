"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CustomIcon } from "@/components/ui/custom-icon";
import { MagneticButton } from "@/components/lightswind/magnetic-button";
import { LinkPreview } from "@/components/ui/link-preview";

export interface BlogListItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  featuredImage?: string;
}

export function BlogListClient({ posts }: { posts: BlogListItem[] }) {
  return (
    <div className="pt-24 sm:pt-32 pb-20 sm:pb-32 min-h-[100dvh] bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[var(--accent)] font-sans uppercase tracking-[0.2em] text-xs sm:text-sm font-semibold mb-3"
          >
            Insights
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-heading font-semibold text-white tracking-tight"
          >
            Practical notes from building{" "}
            <span className="text-[var(--accent)] italic">CRM and automation systems</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-[var(--ice)]/80 font-sans text-lg max-w-xl mx-auto"
          >
            Clear explanations, workflow examples, and lessons from connecting lead capture, CRM tools, APIs, and AI assistants.
          </motion.p>
        </div>

        {/* Blog Post List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface)]/40 p-6 hover:border-[var(--accent)]/40 transition-colors flex flex-col justify-between h-full"
            >
              <LinkPreview url={`https://byumerfarooq.com/blog/${post.slug}`} className="block h-full">
                <Link href={`/blog/${post.slug}`} className="flex flex-col justify-between h-full gap-6">
                  <div className="space-y-4">
                    {/* Metadata row */}
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-sans">
                      <span className="text-[var(--accent)] uppercase tracking-wider font-semibold bg-[var(--accent)]/10 px-3 py-1 rounded-full border border-[var(--accent)]/20">
                        {post.category}
                      </span>
                      <span className="text-[var(--ice)]/60 flex items-center gap-1">
                        <CustomIcon src="/icons/lucide/Calendar.svg" size={12} />
                        {post.date}
                      </span>
                      <span className="text-[var(--ice)]/60 flex items-center gap-1">
                        <CustomIcon src="/icons/lucide/Clock.svg" size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Featured Image */}
                    {post.featuredImage && (
                      <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl font-heading font-semibold text-white group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-[var(--ice)]/80 font-sans text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Arrow Indicator */}
                  <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]/60 text-xs font-sans font-semibold text-[var(--accent)]">
                    <span>Read Article</span>
                    <div className="w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] flex items-center justify-center shrink-0 group-hover:bg-[var(--accent)] group-hover:text-black group-hover:border-[var(--accent)] transition-all duration-300">
                      <CustomIcon src="/icons/lucide/ArrowUpRight.svg" size={18} className="opacity-70 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Link>
              </LinkPreview>
            </motion.div>
          ))}
        </div>

        {/* CTA to Strategy Consultation */}
        <div className="mt-20 max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[var(--surface-elevated)] to-[var(--surface)] border border-[var(--accent)]/30 text-center shadow-xl space-y-4">
          <h3 className="text-xl sm:text-2xl font-heading font-semibold text-white">Have a workflow you&apos;d like to simplify?</h3>
          <p className="text-[var(--ice)]/75 font-sans text-sm sm:text-base max-w-lg mx-auto">
            Tell me what happens today and where the process breaks. We&apos;ll identify a practical next step.
          </p>
          <div className="pt-2">
            <Link href="/contact">
              <MagneticButton variant="primary" size="md" className="h-12 px-8 font-bold">
                <CustomIcon src="/icons/lucide/CalendarCheck.svg" size={18} />
                <span>Book Complimentary Call</span>
              </MagneticButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
