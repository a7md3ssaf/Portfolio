"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { HERO, wa, type Lang } from "@/lib/content";

const CURSORS: { label: string; art?: string; color?: string; x: number; y: number; pull: number; extra: boolean }[] = [
  { label: "Meta", art: "meta", x: 11, y: 22, pull: 46, extra: false },
  { label: "Shopify", art: "shopify", x: 78, y: 17, pull: -60, extra: false },
  { label: "CRO", color: "var(--coral)", x: 66, y: 50, pull: 34, extra: true },
  { label: "WhatsApp", art: "whatsapp", x: 24, y: 48, pull: -38, extra: true },
  { label: "Creative", color: "#fff", x: 89, y: 46, pull: 54, extra: true },
];

function Cursor({ c, i, px, py, still }: { c: (typeof CURSORS)[number]; i: number; px: MotionValue<number>; py: MotionValue<number>; still: boolean }) {
  const x = useTransform(px, (v) => v * c.pull);
  const y = useTransform(py, (v) => v * c.pull);
  return (
    <motion.div className={`cursor ${c.art ? "is-art" : ""} ${c.extra ? "is-extra" : ""}`} style={{ left: `min(${c.x}%, 100% - ${c.art ? 98 : 120}px)`, top: `${c.y}%`, x, y }} aria-hidden="true">
      <motion.div
        dir="ltr"
        animate={still ? undefined : { x: [0, 22, -10, 14, 0], y: [0, -16, 12, 22, 0] }}
        transition={{ duration: 9 + i * 1.7, repeat: Infinity, ease: "easeInOut" }}
      >
        {c.art
          ? <Image src={`/art/${c.art}-still.webp`} alt="" width={260} height={260} unoptimized />
          : <><svg viewBox="0 0 20 20"><path d="M2 2l6 16 2.6-6.6L17 9z" fill={c.color} /></svg><b style={{ background: c.color }}>{c.label}</b></>}
      </motion.div>
    </motion.div>
  );
}

export default function Hero({ lang }: { lang: Lang }) {
  const still = useReducedMotion() ?? false;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });

  const full = HERO.typed[lang];
  const [typed, setTyped] = useState(full.length);
  useEffect(() => {
    if (still) return;
    let n = 0;
    let timer = setTimeout(function tick() {
      setTyped(n);
      if (n++ < full.length) timer = setTimeout(tick, 32);
    }, 500);
    return () => clearTimeout(timer);
  }, [full, still]);

  return (
    <section
      id="top"
      className="hero"
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="hero-light" aria-hidden="true" />
      <div className="hero-word" aria-hidden="true">
        {"ASSAF".split("").map((l, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{l}</span>)}
      </div>
      <div className="hero-me">
        <Image src="/me/hero-blazer.webp" alt={lang === "ar" ? "أحمد عساف" : "Ahmed Assaf"} width={1110} height={1488} sizes="(max-width: 899px) 74vw, 500px" preload />
      </div>
      {CURSORS.map((c, i) => <Cursor key={c.label} c={c} i={i} px={px} py={py} still={still} />)}
      <div className="wrap hero-copy">
        <h1>{HERO.title[lang]}</h1>
        <div className="hero-side">
          <div className="type-box">
            <span className="type-tag" aria-hidden="true">{HERO.typing[lang]}</span>
            <i /><i /><i /><i />
            <p className="sr-only">{full}</p>
            <p className="type-ghost" aria-hidden="true">{full}</p>
            <p className="type-live" aria-hidden="true">{full.slice(0, typed)}</p>
          </div>
          <div className="hero-actions">
            <a className="btn btn-main" href={wa(HERO.message[lang])} target="_blank" rel="noopener noreferrer">{HERO.primary[lang]}</a>
            <a className="btn btn-line" href="#results">{HERO.secondary[lang]}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
