"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

/**
 * Matches Framer's /about stat counter:
 * 90px desktop / 64px mobile, Inter Display, weight 600, letter-spacing -0.07em, color #000
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(
    `${prefix}${(0).toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${prefix}${latest.toFixed(decimals)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix, decimals]);

  return (
    <span
      ref={ref}
      className="tabular-nums text-[64px] min-[1200px]:text-[90px] font-semibold leading-[1.05em] tracking-[-0.07em] text-black"
      style={{
        fontFamily: '"Inter Display", sans-serif',
        fontFeatureSettings: '"blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on',
      }}
    >
      {display}
    </span>
  );
}
