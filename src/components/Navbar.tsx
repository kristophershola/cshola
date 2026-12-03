"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";

const NAV_LINKS = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (mobileOpen) {
      setHidden(false);
      return;
    }
    if (latest >= 500 && latest > previous) {
      setHidden(true);
    } else if (latest < 450 || latest < previous - 12) {
      setHidden(false);
    }
  });

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? -64 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 32, mass: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent"
      >
        <div className="site-container flex items-center justify-between px-6 py-6 md:px-10 xl:px-12">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="type-brand select-none hover:opacity-70 transition-opacity"
          >
            SHOLA©
          </Link>

          {/* Desktop / Tablet Nav (>= 810px) */}
          <nav className="hidden min-[810px]:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/projects" && pathname.startsWith("/projects-detail"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="type-nav"
                  style={{
                    color: isActive ? "rgba(0, 0, 0, 0.5)" : "#000000",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger (< 810px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex min-[810px]:hidden h-8 w-8 items-center justify-center text-black"
          >
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </svg>
            ) : (
              <svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="1.75">
                <line x1="0" y1="2" x2="26" y2="2" />
                <line x1="0" y1="10" x2="26" y2="10" />
                <line x1="0" y1="18" x2="26" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Top Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ y: "-100%", opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="fixed top-0 left-0 right-0 z-40 min-[810px]:hidden bg-white rounded-b-[24px] shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
            style={{ height: 334 }}
          >
            <div className="flex flex-col gap-6 px-6 pt-[96px] pb-8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="type-h3 text-[26px] leading-none hover:opacity-50 transition-opacity"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
