"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/**
 * Exact 6-image cyclic pool from adigun.framer.website (#CLt6edQ_b)
 */
const TRAIL_IMAGES = [
  "/images/aR8lgPFFN66VCepoexfO7uVoBo.png",
  "/images/ZpjJhaivYshVdcAfylJb9RCNs.png",
  "/images/vITZxP2NvRcvxOcqLkvDrqRMuqM.png",
  "/images/ondf4t2oRkq13JzRFVNGkVuv1E.jpeg",
  "/images/z1HKt6KvL5uwkvK32EbjPkbIcc.png",
  "/images/GsaH3VeNrOwwoKf3rQzXn6aZ2Q.png",
];

interface TrailItem {
  id: number;
  x: number;
  y: number;
  src: string;
}

/**
 * 1:1 replica of Framer's Hero cursor trail (#CLt6edQ_b):
 * - Container: desktop-only, max-w-[1104px] centered inside the 70vh Hero block, z-[10] (in front of H1)
 * - Cards: 100x100px, border-radius: 8px, centered on cursor (-50px, -50px), background-size: cover
 * - Lifecycle (~2000ms total):
 *   - Spawn: opacity 0, scale 0.8, filter blur(10px)
 *   - Active (~350ms spring enter): opacity 1, scale 1, filter blur(0px) (completely sharp!)
 *   - Exit (~400ms fade/scale/blur out starting at 1600ms): opacity 0, scale 0.8, filter blur(10px)
 * - Spawn distance threshold: ~75px travel
 */
export function HeroImageTrail({ children }: { children: React.ReactNode }) {
  const trailBoxRef = useRef<HTMLDivElement>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const counterRef = useRef(0);
  const [items, setItems] = useState<TrailItem[]>([]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.innerWidth < 1200) return;

    const rect = trailBoxRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Only spawn when cursor is inside the 1104px x hero-height trail container
    if (x < 0 || x > rect.width || y < 0 || y > rect.height) return;

    if (lastPosRef.current) {
      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      if (Math.hypot(dx, dy) < 75) return;
    }

    lastPosRef.current = { x, y };
    const idx = counterRef.current;
    counterRef.current += 1;
    const src = TRAIL_IMAGES[idx % TRAIL_IMAGES.length];

    setItems((prev) => [...prev.slice(-10), { id: idx, x, y, src }]);

    // Trigger exit after 1600ms so full mount->unmount lifecycle is ~2000ms
    window.setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== idx));
    }, 1600);
  }, []);

  return (
    <div onPointerMove={handlePointerMove} className="relative w-full">
      {children}

      {/* Desktop-only 1104px trail overlay sitting in front of Hero H1 (z-[10]) */}
      <div
        ref={trailBoxRef}
        aria-hidden="true"
        className="pointer-events-none hidden min-[1200px]:block absolute top-0 bottom-[34px] left-1/2 -translate-x-1/2 w-[1104px] max-w-full z-[10] overflow-visible"
      >
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                scale: 0.8,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                transition: {
                  scale: { type: "spring", stiffness: 260, damping: 22, mass: 0.8 },
                  opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                  filter: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                filter: "blur(10px)",
                transition: {
                  duration: 0.4,
                  ease: [0.4, 0, 0.2, 1],
                },
              }}
              style={{
                position: "absolute",
                left: item.x - 50,
                top: item.y - 50,
                width: 100,
                height: 100,
                borderRadius: 8,
                backgroundImage: `url(${item.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                pointerEvents: "none",
                willChange: "transform, opacity, filter",
              }}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
