"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { PROJECTS, SERVICES } from "@/data/projects";
import { HeroImageTrail } from "@/components/HeroImageTrail";
import { ParallaxImage } from "@/components/ParallaxImage";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { ArrowRightIcon, Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="w-full bg-white">
      {/* 1. HERO SECTION */}
      <section className="site-container px-6 pt-[160px] pb-6 min-[810px]:px-10 min-[810px]:pt-[160px] min-[810px]:pb-10 min-[1200px]:px-12 min-[1200px]:pt-0 min-[1200px]:pb-12">
        <HeroImageTrail>
          {/* Single-block Hero Title & Sub entry animation matching Framer appear-id="z0qpl5" (175px slide-up, ~1.15s silky ease) */}
          <motion.div
            initial={{ opacity: 0.001, y: 175 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.15,
              delay: 0.1,
              ease: [0.44, 0, 0.15, 1],
            }}
            style={{ willChange: "transform" }}
            className="relative z-[1] flex flex-col items-center justify-center text-center min-[1200px]:min-h-[70vh] gap-6"
          >
            <h1 className="type-h1 text-center">
              ADIGUN
              <br />
              DAVID©
            </h1>

            <p className="type-meta text-center uppercase">
              WEB DESIGN + BRANDING
              <br />
              BASED IN OKE MAPO
              <br />
              AVAILABLE WORLDWIDE
            </p>
          </motion.div>
        </HeroImageTrail>

        {/* Full-width rounded Hero portrait with Framer ParallaxImage_prod (inset: -25% 0%, ±151.5px) */}
        <div className="relative z-[1] mt-12 min-[1200px]:mt-4 w-full">
          <ParallaxImage
            src="/images/BTQpZt0GQxcasBQOg220Aah6dk.png"
            alt="Adigun David portrait in blue puffer and white sunglasses"
            heightClass="h-[520px] min-[810px]:h-[640px] min-[1200px]:h-[742px]"
            className="bg-[#0a66e6]"
          />
        </div>
      </section>

      {/* 2. SELECTED WORKS HEADER */}
      <section className="site-container px-6 pt-20 pb-8 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-24 min-[1200px]:pb-12 border-b border-black/10">
        <div className="flex flex-col gap-6">
          <h1 className="type-h1 text-left">
            <span className="hidden min-[810px]:inline">
              SELECTED
              <br />
              WORKS
            </span>
            <span className="min-[810px]:hidden">WORKS</span>
          </h1>
          <p className="type-meta uppercase max-w-[420px]">
            A CURATED COLLECTION OF PROJECTS THAT
            <br />
            REFLECT THOUGHTFUL DESIGN, STRONG
            <br />
            EXECUTION, AND ATTENTION TO DETAIL
          </p>
        </div>
      </section>

      {/* 3. SELECTED WORKS STICKY CARD STACK (pure CSS sticky top-[70px]) */}
      <section className="site-container px-6 pt-10 pb-6 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-12">
        <div className="flex flex-col gap-10 min-[1200px]:gap-14">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} sticky index={idx} />
          ))}
        </div>

        {/* Right-aligned View all CTA */}
        <div className="flex justify-end py-6 min-[1200px]:py-10">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-6 type-h2 hover:opacity-60 transition-opacity"
          >
            <span>View all</span>
            <ArrowRightIcon
              size={56}
              className="w-8 h-8 min-[810px]:w-11 min-[810px]:h-11 min-[1200px]:w-14 min-[1200px]:h-14 transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section className="w-full py-[88px] min-[1200px]:py-[144px]">
        <div className="site-container px-6 pb-12 min-[810px]:px-10 min-[1200px]:px-12 border-b border-black/10">
          <div className="flex flex-col gap-6">
            <h1 className="type-h1 text-left">SERVICES</h1>
            <p className="type-meta uppercase max-w-[440px]">
              A TAILORED RANGE OF SERVICES THAT
              <br />
              REFLECT THOUGHTFUL DESIGN, CLEAR
              <br />
              STRATEGY, AND ATTENTION TO DETAIL.
            </p>
          </div>
        </div>

        {/* Services rows: each enters via opacity 0->1 + translateY(50px)->0px */}
        <div className="site-container relative">
          {/* Background 3-column vertical grid lines (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden min-[1200px]:grid grid-cols-3 absolute inset-0 px-[95px] max-w-[1600px] mx-auto"
          >
            <div className="border-r border-black/[0.06] h-full" />
            <div className="border-r border-black/[0.06] h-full" />
            <div className="h-full" />
          </div>

          <div className="relative z-[1]">
            {SERVICES.map((service) => (
              <Reveal key={service.number} y={50}>
                <div className="px-6 py-10 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-12 border-b border-black/10 flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
                  {/* Left: Number */}
                  <div className="w-[80px] shrink-0">
                    <span className="type-h2">{service.number}</span>
                  </div>

                  {/* Middle: Title + Description */}
                  <div className="flex flex-col gap-6 min-[1200px]:gap-14 max-w-[460px] flex-1">
                    <h2 className="type-h2">{service.title}</h2>
                    <p className="type-meta text-[16px] leading-[1.35em] max-w-[382px]">
                      {service.description}
                    </p>
                  </div>

                  {/* Right: Thumbnail (140x163px) */}
                  <div className="w-[140px] h-[163px] shrink-0 overflow-hidden rounded-[12px] bg-[#f0f0f0]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION */}
      <section className="site-container">
        <div className="px-6 pb-12 min-[810px]:px-10 min-[1200px]:px-12 border-b border-black/10">
          <div className="flex flex-col gap-6">
            <h1 className="type-h1 text-left">
              <span className="hidden min-[810px]:inline">ABOUT</span>
              <span className="min-[810px]:hidden">ABOUT ME</span>
            </h1>
            <p className="type-meta uppercase max-w-[460px]">
              A PERSONAL OVERVIEW OF EXPERIENCE
              <br />
              THAT REFLECTS THOUGHTFUL DESIGN,
              <br />
              CREATIVE THINKING, &amp; ATTENTION TO DETAIL.
            </p>
          </div>
        </div>

        {/* Indented editorial statement: opacity 1 throughout, translateY(90px) -> 0px */}
        <div className="px-6 pt-12 pb-2 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-[88px] min-[1200px]:pb-2">
          <Reveal y={90} noFade>
            <h2 className="type-h2 leading-[1.08em]">
              <span className="hidden min-[810px]:inline-block w-[160px] min-[1200px]:w-[220px]" />
              My process centers on thoughtful decisions and purposeful execution, where every detail and interaction is carefully considered. From concept development to final delivery, I collaborate with teams to create digital products that evolve and connect. I go beyond visual design, building systems that support real user needs. Effective design isn’t just about how things look—it’s about addressing the right problems for the right audience.
            </h2>
          </Reveal>
        </div>

        {/* Split row: Futuristic Portrait + paragraph + Read more (static transform: none) */}
        <div className="px-6 py-12 min-[810px]:px-10 min-[1200px]:px-12 flex flex-col gap-10 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
          <div className="w-full min-[810px]:w-[258px] h-[400px] min-[810px]:h-[282px] shrink-0 overflow-hidden rounded-[8px] bg-[#f0f0f0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/WfjyjpbcSAD5SW0wW4fAMJ5fdU.png"
              alt="Futuristic Portrait"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-10 max-w-[680px]">
            <p className="type-body text-black/80 leading-[1.35em]">
              I approach each project with a focus on intention and usability, making sure every element contributes to a clear experience. From early exploration to final delivery, I work alongside teams to shape products that feel cohesive and reliable. My work extends beyond visuals, creating frameworks that support real interaction. Good design is not just about appearance—it’s about creating solutions that truly serve people.
            </p>
            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-4 type-h3 hover:opacity-60 transition-opacity"
              >
                <span>Read more</span>
                <ArrowRightIcon
                  size={36}
                  className="w-7 h-7 min-[1200px]:w-9 min-[1200px]:h-9 transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. IMAGE BREAKER (.framer-154e1ob — ParallaxImage_prod) */}
      <section className="site-container px-6 py-12 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-16">
        <ParallaxImage
          src="/images/vITZxP2NvRcvxOcqLkvDrqRMuqM.png"
          alt="Editorial visual breaker"
          heightClass="h-[460px] min-[810px]:h-[620px] min-[1200px]:h-[742px]"
        />
      </section>

      {/* 7. REVIEWS SECTION */}
      <section className="site-container px-6 pt-16 pb-16 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-[120px] min-[1200px]:pb-12">
        <div className="pb-12 border-b border-black/10">
          <h1 className="type-h1 text-left">REVIEWS</h1>
        </div>

        <div className="pt-12 flex flex-col gap-10 min-[810px]:flex-row min-[810px]:items-stretch min-[810px]:gap-12">
          <div className="w-full min-[810px]:flex-1 h-[341px] min-[1200px]:h-[487px] overflow-hidden rounded-[8px] bg-[#f0f0f0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/x6biEM2tYMX5VxsnB9BUYt7lZ0.png"
              alt="portrait with green jacket"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full min-[810px]:flex-1 flex flex-col justify-between gap-10 py-2">
            <blockquote className="type-h3 leading-[1.15em]">
              “Working with Taylor was seamless from start to finish. The attention to detail and clarity in design brought my ideas to life in a way that felt both professional and authentic. I’m genuinely impressed with the result.”
            </blockquote>

            <div className="flex flex-col gap-1">
              <p className="type-brand">Podolski Rashford</p>
              <p className="type-body text-black/50">Founder</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <Footer showHeadlineCta />
    </div>
  );
}
