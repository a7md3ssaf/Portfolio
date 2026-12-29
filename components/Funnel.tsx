"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { FUNNEL, wa, type Lang } from "@/lib/content";
import { Coin } from "./Art";
import Pick from "./Pick";

/** The AIDA funnel: each ring turns gold as its stage is read, and the last one pays out. */
export default function Funnel({ lang }: { lang: Lang }) {
  const [at, setAt] = useState(0);
  const [product, setProduct] = useState(FUNNEL.products[0].id);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.7", "end 0.7"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setAt(Math.min(3, Math.floor(v * 4))));
  const examples = FUNNEL.products.find((p) => p.id === product)!.lines;

  return (
    <>
      <Pick name="funnel-product" label={FUNNEL.pick[lang]} options={FUNNEL.products} value={product} onPick={setProduct} lang={lang} />
      <div className="funnel">
        <div className="funnel-art" aria-hidden="true">
          <div className="funnel-view">
            {[1, 2, 3, 4].map((n) => (
              <Image key={n} className={n === at + 1 ? "is-on" : ""} src={`/art/funnel-${n}.webp`} alt="" width={640} height={720} unoptimized />
            ))}
            <div className={`payout ${at === 3 ? "is-on" : ""}`}>
              {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ "--i": i } as CSSProperties}><Coin /></span>)}
            </div>
          </div>
        </div>
        <ol className="funnel-list" ref={list}>
          {FUNNEL.stages.map((s, i) => (
            <li key={i} className={i <= at ? "is-lit" : ""}>
              <h4>{s.name[lang]}{lang === "ar" && <bdi lang="en">{s.name.en}</bdi>}</h4>
              <p>{s.body[lang]}</p>
              <p className="funnel-example"><b>{FUNNEL.example[lang]}</b> {examples[i][lang]}</p>
              <p className="funnel-watch"><b>{FUNNEL.watch[lang]}</b> {s.watch[lang]}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="funnel-end">
        <p>{FUNNEL.ask[lang]}</p>
        <a className="btn btn-main" href={wa(FUNNEL.message[lang])} target="_blank" rel="noopener noreferrer">{FUNNEL.cta[lang]}</a>
      </div>
    </>
  );
}
