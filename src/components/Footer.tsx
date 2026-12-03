"use client";

import { SOCIAL_LINKS } from "@/data/projects";

interface FooterProps {
  showHeadlineCta?: boolean;
}

export function ArrowRightIcon({ size = 56, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        transform="translate(4 4)"
        d="M 8 0 L 6.59 1.41 L 12.17 7 L 0 7 L 0 9 L 12.17 9 L 6.59 14.59 L 8 16 L 16 8 Z"
      />
    </svg>
  );
}

export function Footer({ showHeadlineCta = true }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-white">
      <div className="site-container px-6 md:px-10 xl:px-12">
        {showHeadlineCta && (
          <div className="flex flex-col justify-start min-h-[340px] min-[1200px]:min-h-[560px] py-12 gap-4">
            <h2
              className="type-h2 max-w-[914px]"
              style={{ color: "rgba(0, 0, 0, 0.5)" }}
            >
              I help your brand shine, refine your ideas, and turn them into results.
            </h2>
            <div>
              <a
                href="mailto:47thgreatt@gmail.com"
                className="group inline-flex items-center gap-6 type-h2 hover:!text-black/50 transition-colors"
              >
                <span>Get in touch</span>
                <ArrowRightIcon
                  size={56}
                  className="w-8 h-8 min-[810px]:w-11 min-[810px]:h-11 min-[1200px]:w-14 min-[1200px]:h-14 transition-transform duration-300 group-hover:translate-x-2"
                />
              </a>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="w-full h-px bg-black/10" />

        {/* Bottom bar */}
        <div className="py-12 flex flex-col gap-10 min-[810px]:flex-row min-[810px]:items-start min-[810px]:justify-between">
          {/* Left: Brand */}
          <div>
            <h2 className="type-h2 leading-[0.95em]">
              ADIGUN
              <br />
              DAVID©
            </h2>
          </div>

          {/* Copyright */}
          <div>
            <p className="type-nav">47 © 2026</p>
          </div>

          {/* Social links (stacked column matching Framer) */}
          <div className="flex flex-col gap-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="type-nav hover:!text-black/50"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Back to top */}
          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="type-nav hover:!text-black/50"
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
