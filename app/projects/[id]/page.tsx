import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyExperience } from "@/components/demo-case-study/case-study-experience";
import { CASE_STUDIES, getCaseStudyByIdOrSlug } from "@/lib/case-studies-data";

export function generateStaticParams() {
  const ids = CASE_STUDIES.map((p) => ({ id: p.id }));
  const slugs = CASE_STUDIES.map((p) => ({ id: p.slug }));
  return [...ids, ...slugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getCaseStudyByIdOrSlug(id);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} - Case Study | Muhammad Umer Farooq`,
    description: project.overview.slice(0, 160),
    alternates: {
      canonical: `https://byumerfarooq.com/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} - Case Study | Muhammad Umer Farooq`,
      description: project.overview.slice(0, 160),
      url: `https://byumerfarooq.com/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getCaseStudyByIdOrSlug(id);

  if (!project) {
    return (
      <div className="pt-40 pb-20 text-center min-h-[100dvh] bg-[var(--background)]">
        <p className="text-zinc-400 font-sans mb-4">Case Study not found</p>
        <Link href="/projects" className="text-[var(--accent)] hover:underline font-sans">
          Return to Case Studies
        </Link>
      </div>
    );
  }

  return <CaseStudyExperience initialCase={project} mode="case-study" />;
}
