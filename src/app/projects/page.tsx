import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Work — Adigun - Premium Agency & Portfolio",
};

export default function ProjectsPage() {
  return (
    <div className="w-full bg-white">
      {/* Header (.framer-1yiam2m: padding 200px 48px 48px, gap 24px, 1px bottom border) */}
      <section className="site-container px-6 pt-[180px] pb-8 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-[200px] min-[1200px]:pb-12 border-b border-black/10">
        <div className="flex flex-col items-start gap-6">
          <h1 className="type-h1 text-left max-w-[1104px]">WORKS</h1>
          <p className="type-meta uppercase max-w-[1104px]">
            A CURATED COLLECTION OF PROJECTS THAT
            <br />
            REFLECT THOUGHTFUL DESIGN, STRONG
            <br />
            EXECUTION, AND ATTENTION TO DETAIL
          </p>
        </div>
      </section>

      {/* 2-Column Project Grid (.framer-1nm6jh3 padding: 88px 0 -> .framer-zee64g padding: 48px, gap: 40px) */}
      <section className="site-container py-6 min-[1200px]:py-[88px]">
        <div className="px-6 py-6 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-12 grid grid-cols-1 min-[810px]:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </section>

      <Footer showHeadlineCta />
    </div>
  );
}
