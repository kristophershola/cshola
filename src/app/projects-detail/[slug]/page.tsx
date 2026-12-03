import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/Footer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project — Shola" };
  return {
    title: `${project.title} - My Framer Site`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="w-full bg-white">
      <div className="site-container px-6 pt-[180px] pb-12 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-[200px] flex flex-col gap-20 min-[1200px]:gap-[160px]">
        {/* 1. Title + About Project + Metadata Grid */}
        <section className="flex flex-col gap-16 min-[1200px]:gap-20">
          <h1 className="type-h1 text-left">{project.title}</h1>

          <div className="flex flex-col gap-10 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
            <div className="min-[810px]:w-[280px] shrink-0">
              <span className="type-body text-black/50">About Project</span>
            </div>

            <div className="flex flex-col gap-14 max-w-[780px] flex-1">
              <h3 className="type-h3 leading-[1.15em]">{project.summary}</h3>

              {/* 2x2 Metadata Grid */}
              <div className="grid grid-cols-2 gap-y-8 gap-x-10">
                <div className="flex flex-col gap-2">
                  <span className="type-body text-black/50">Client</span>
                  <span className="type-brand">{project.client}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="type-body text-black/50">Year</span>
                  <span className="type-brand">{project.year}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="type-body text-black/50">Role</span>
                  <span className="type-brand">{project.role}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="type-body text-black/50">Deliverables</span>
                  <div className="flex flex-col gap-1">
                    {project.deliverables.map((d) => (
                      <span key={d} className="type-brand">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Hero Image (opacity 0->1, translateY(50px)->0px) */}
        <Reveal y={50}>
          <div className="w-full overflow-hidden rounded-[16px] bg-[#f0f0f0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.heroImage}
              alt={project.heroAlt}
              className="w-full h-[420px] min-[810px]:h-[620px] min-[1200px]:h-[820px] object-cover"
            />
          </div>
        </Reveal>

        {/* 3. First 2-Column Gallery */}
        <section className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-8 min-[1200px]:gap-10">
          {project.gallery.slice(0, 2).map((img) => (
            <Reveal key={img.src} y={50}>
              <div className="w-full overflow-hidden rounded-[16px] bg-[#f0f0f0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-[460px] min-[1200px]:h-[760px] object-cover"
                />
              </div>
            </Reveal>
          ))}
        </section>

        {/* 4. Challenges */}
        <Reveal y={50}>
          <section className="flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
            <div className="min-[810px]:w-[280px] shrink-0">
              <span className="type-body text-black/50">Challenges</span>
            </div>
            <div className="max-w-[780px] flex-1">
              <h3 className="type-h3 leading-[1.15em]">{project.challenges}</h3>
            </div>
          </section>
        </Reveal>

        {/* 5. Solution */}
        <Reveal y={50}>
          <section className="flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
            <div className="min-[810px]:w-[280px] shrink-0">
              <span className="type-body text-black/50">Solution</span>
            </div>
            <div className="max-w-[780px] flex-1">
              <h3 className="type-h3 leading-[1.15em]">{project.solution}</h3>
            </div>
          </section>
        </Reveal>

        {/* 6. Second 2-Column Gallery */}
        <section className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-8 min-[1200px]:gap-10">
          {project.gallery.slice(2, 4).map((img) => (
            <Reveal key={img.src} y={50}>
              <div className="w-full overflow-hidden rounded-[16px] bg-[#f0f0f0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-[460px] min-[1200px]:h-[760px] object-cover"
                />
              </div>
            </Reveal>
          ))}
        </section>

        {/* 7. Prev / Next Pagination (dramatic opacity 0->1, translateY(160px)->0px matching Framer .framer-10vgd1t) */}
        <Reveal y={160}>
          <section className="pt-8 border-t border-black/10 flex items-center justify-between gap-6">
            <div>
              {project.prev && (
                <Link
                  href={`/projects-detail/${project.prev.slug}`}
                  className="type-h1 hover:opacity-50 transition-opacity inline-flex items-center gap-4"
                >
                  <span>‹</span>
                  <span>{project.prev.title}</span>
                </Link>
              )}
            </div>
            <div>
              {project.next && (
                <Link
                  href={`/projects-detail/${project.next.slug}`}
                  className="type-h1 hover:opacity-50 transition-opacity inline-flex items-center gap-4"
                >
                  <span>{project.next.title}</span>
                  <span>›</span>
                </Link>
              )}
            </div>
          </section>
        </Reveal>
      </div>

      <Footer showHeadlineCta />
    </div>
  );
}
