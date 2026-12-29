"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

const FRAMES = 24;

/** A 3D logo that turns as the page scrolls past it: 24 rendered frames side by side. */
export function Emblem({ id }: { id: "meta" | "shopify" | "whatsapp" }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, (v) => {
    const frame = still ? FRAMES / 2 : Math.min(FRAMES - 1, Math.floor(v * FRAMES));
    return `${(-100 * frame) / FRAMES}%`;
  });
  return (
    <div ref={box} className="emblem" aria-hidden="true">
      <div className="emblem-view">
        <motion.div style={{ x }}>
          <Image src={`/art/${id}.webp`} alt="" width={300 * FRAMES} height={300} unoptimized />
        </motion.div>
      </div>
    </div>
  );
}

export function Coin() {
  return <span className="sprite coin"><span><Image src="/art/coin.webp" alt="" width={6720} height={140} unoptimized /></span></span>;
}

function Note() {
  return <span className="sprite note"><span><Image src="/art/note.webp" alt="" width={9200} height={165} unoptimized /></span></span>;
}

/* x and y in % of the box, size in % of its width, r = tilt */
const PILES = {
  head: [
    { note: true, x: 24, y: 30, size: 50, r: -12 }, { x: 4, y: 44, size: 20, r: 8 }, { x: 72, y: 4, size: 23, r: -10 },
    { note: true, x: 50, y: 62, size: 42, r: 14 }, { x: 34, y: 74, size: 15, r: 0 }, { x: 14, y: 2, size: 13, r: 12 },
  ],
  card: [
    { x: 78, y: 26, size: 17, r: -8 }, { note: true, x: 42, y: 6, size: 34, r: 9 }, { x: 22, y: 38, size: 12, r: 10 },
    { x: 66, y: 62, size: 9, r: 0 },
  ],
};

/** Coins and notes in the air. `level` (0 to 1) is how many of them fly; the rest fall away. */
export function Money({ pile, level }: { pile: keyof typeof PILES; level: number }) {
  const box = useRef<HTMLDivElement>(null);
  const live = useInView(box);
  const items = PILES[pile];
  const flying = Math.ceil(level * items.length);
  return (
    <div ref={box} className={`money money-${pile} ${live ? "is-live" : ""}`} aria-hidden="true">
      {items.map((m, i) => (
        <span
          key={i}
          className={`money-item ${i < flying ? "is-flying" : ""}`}
          style={{ left: `${m.x}%`, top: `${m.y}%`, width: `${m.size}%`, "--r": `${m.r}deg`, "--i": i } as CSSProperties}
        >
          <span className="money-float">{"note" in m ? <Note /> : <Coin />}</span>
        </span>
      ))}
    </div>
  );
}
