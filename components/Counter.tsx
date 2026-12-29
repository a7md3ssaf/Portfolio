"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** The final value is in the HTML; the count-up only runs once it scrolls into view. */
export default function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const still = useReducedMotion();
  const decimals = Number.isInteger(value) ? 0 : 2;
  const show = (v: number) =>
    v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = show(v);
      },
    });
    return () => run.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `show` depends only on the props below
  }, [seen, still, value, suffix]);

  return <bdi ref={ref} dir="ltr">{show(value)}</bdi>;
}
