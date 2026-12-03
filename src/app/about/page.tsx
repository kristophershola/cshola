import type { Metadata } from "next";
import { AWARDS, CLIENT_LOGOS, STATS } from "@/data/projects";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ParallaxImage } from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Adigun - Premium Agency & Portfolio",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-white">
      <div className="site-container px-6 min-[810px]:px-10 min-[1200px]:px-12">
        {/* 1. Header (.framer-wzua9n: padding 200px 0 48px, gap 24px, 1px bottom border) */}
        <section className="pt-[180px] pb-8 min-[1200px]:pt-[200px] min-[1200px]:pb-12 border-b border-black/10">
          <div className="flex flex-col items-start gap-6">
            <h1 className="type-h1 text-left max-w-[1104px]">ABOUT</h1>
            <p className="type-meta uppercase max-w-[1104px]">
              A PERSONAL OVERVIEW OF EXPERIENCE
              <br />
              THAT REFLECTS THOUGHTFUL DESIGN,
              <br />
              CREATIVE THINKING, &amp; ATTENTION TO DETAIL.
            </p>
          </div>
        </section>

        {/* 2. Full-Width Portrait FIRST (.framer-8f1up8: padding 88px 0 64px, height 540px, rounded 16px, parallax) */}
        <section className="pt-12 pb-10 min-[1200px]:pt-[88px] min-[1200px]:pb-16">
          <ParallaxImage
            src="/images/iHPJATur5mm72TyDPTFWxiejU2E.png"
            alt="Adigun editorial portrait"
            heightClass="h-[380px] min-[810px]:h-[480px] min-[1200px]:h-[540px]"
          />
        </section>

        {/* 3. Bio / About Me (.framer-1p6vyup: left flex-1 label 'Process' 24px muted, right 55% two H3s gap 48px) */}
        <section className="pb-10">
          <Reveal
            y={50}
            className="flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start"
          >
            <div className="min-[810px]:flex-1">
              <span
                className="type-brand"
                style={{ color: "rgba(0, 0, 0, 0.5)" }}
              >
                Process
              </span>
            </div>

            <div className="w-full min-[810px]:w-[55%] flex flex-col gap-12">
              <h3 className="type-h3 leading-[1em]">
                Adigun is a multidisciplinary designer focused on creating work that is both clear and considered. His practice blends art direction, graphic design, and digital design, with an emphasis on thoughtful and solid execution, attention to detail, beautiful designs.
              </h3>
              <h3 className="type-h3 leading-[1em]">
                His approach is rooted in simplicity and purpose—shaping ideas into refined outcomes that communicate effectively and stand the test of time. Purposeful design only.
              </h3>
            </div>
          </Reveal>
        </section>

        {/* 4. Clients (.framer-1xyxh0k: padding 144px 0, gap 32px, static 5-col equal square logo row) */}
        <section className="py-20 min-[1200px]:py-[144px]">
          <Reveal y={50} className="flex flex-col gap-8">
            <div className="flex items-start justify-between w-full">
              <span
                className="type-brand"
                style={{ color: "rgba(0, 0, 0, 0.5)" }}
              >
                Clients
              </span>
              <span className="type-body text-right">[ 100+ BRAND ]</span>
            </div>

            <div className="grid grid-cols-2 min-[810px]:grid-cols-5 gap-2 w-full">
              {CLIENT_LOGOS.map((logo) => (
                <div
                  key={logo.alt}
                  className="aspect-square w-full rounded-[10px] bg-white flex items-center justify-center p-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-[100px] h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* 5. Process (.framer-sd10qh: padding 144px 0, gap 64px; top row left label + right 55% indented H3; bottom row rabbit + blurry portrait) */}
        <section className="py-20 min-[1200px]:py-[144px] flex flex-col gap-16">
          <Reveal y={50} className="flex flex-col gap-16">
            <div className="pb-10 flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start w-full">
              <div className="min-[810px]:flex-1">
                <span
                  className="type-brand"
                  style={{ color: "rgba(0, 0, 0, 0.5)" }}
                >
                  Process
                </span>
              </div>

              <div className="w-full min-[810px]:w-[55%]">
                <h3 className="type-h3 leading-[1em]">
                  <span className="hidden min-[810px]:inline-block w-[110px]" />
                  Design is iterative: I understand the problem, explore ideas, and refine solutions through feedback and testing.
                </h3>
              </div>
            </div>

            {/* Bottom-left rabbit (163x165, rounded 8px) + Bottom-right blurry portrait (634x393, rounded 16px) */}
            <div className="flex flex-col gap-10 min-[810px]:flex-row min-[810px]:items-end min-[810px]:justify-between w-full">
              <div className="w-[163px] h-[165px] shrink-0 overflow-hidden rounded-[8px] bg-[#f0f0f0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cwgWBOFwRUCANOJ8dgHWDyXdByk.png"
                  alt="rabbit on red background"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full min-[810px]:w-[520px] min-[1200px]:w-[634px] h-[300px] min-[1200px]:h-[393px] overflow-hidden rounded-[16px] bg-[#f0f0f0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/QNzV3a9hULKlGcNhw2HnSBBS8S4.png"
                  alt="blurry portrait"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </section>

        {/* 6. Awards (.framer-9tu9ra: padding 64px 0 0, left flex-1 label, right 55% 3 SOLID BLACK CARDS #000 rounded 10px h-144px p 48px 32px white H3) */}
        <section className="pt-16">
          <div className="flex flex-col gap-8 min-[810px]:flex-row min-[810px]:items-start">
            <Reveal y={50} className="min-[810px]:flex-1">
              <span
                className="type-brand"
                style={{ color: "rgba(0, 0, 0, 0.5)" }}
              >
                Awards
              </span>
            </Reveal>

            <div className="w-full min-[810px]:w-[55%] flex flex-col gap-2">
              {AWARDS.map((award) => (
                <Reveal key={award} y={50}>
                  <div className="w-full min-h-[120px] min-[1200px]:h-[144px] bg-black rounded-[10px] px-8 py-12 flex items-center">
                    <h3
                      className="type-h3 pb-2"
                      style={{ color: "#ffffff" }}
                    >
                      {award}
                    </h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Statistics (.framer-1hykqol: padding 144px 0, 4-column horizontal row, gap 24px, no borders) */}
        <section className="py-20 min-[1200px]:py-[144px]">
          <div className="grid grid-cols-1 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-4 gap-10 min-[1200px]:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-start gap-6"
              >
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
                <div className="flex flex-col gap-4">
                  <p className="type-brand">{stat.label}</p>
                  <p className="type-meta max-w-[323px]">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 8. Footer */}
      <Footer showHeadlineCta />
    </div>
  );
}
