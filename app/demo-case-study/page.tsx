import type { Metadata } from "next";
import { CaseStudyExperience } from "@/components/demo-case-study/case-study-experience";

export const metadata: Metadata = {
  title: "Case Study UI/UX Demo | Muhammad Umer Farooq",
  description:
    "Interactive architectural case study showcase demonstrating live CRM pipeline topology, edge-case safeguards, and verified client outcomes.",
  alternates: {
    canonical: "https://byumerfarooq.com/demo-case-study",
  },
  openGraph: {
    title: "Case Study UI/UX Demo | Muhammad Umer Farooq",
    description:
      "Interactive architectural case study showcase demonstrating live CRM pipeline topology, edge-case safeguards, and verified client outcomes.",
    url: "https://byumerfarooq.com/demo-case-study",
    type: "article",
  },
};

export default function DemoCaseStudyPage() {
  return <CaseStudyExperience mode="demo" />;
}
