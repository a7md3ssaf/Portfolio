"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { RESULTS, UI, type Case, type Lang } from "@/lib/content";
import CaseChart from "./Charts";

export default function Results({ lang }: { lang: Lang }) {
  const cases = RESULTS.cases;
  const [at, setAt] = useState(0);
  const [shot, setShot] = useState<Case["proof"][number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const study = cases[at];

  // Phones scroll the tabs sideways: bring the chosen one to the middle without moving the page.
  useEffect(() => {
    const tab = tabs.current[at];
    const box = tab?.parentElement;
    if (!tab || !box) return;
    const a = tab.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    box.scrollBy({ left: a.left + a.width / 2 - (b.left + b.width / 2), behavior: "smooth" });
  }, [at]);

  const move = (e: React.KeyboardEvent) => {
    const next = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    const to = (at + (lang === "ar" ? -next : next) + cases.length) % cases.length;
    setAt(to);
    tabs.current[to]?.focus();
  };

  return (
    <>
      <div className="case-tabs" role="tablist" aria-label={RESULTS.title[lang]} onKeyDown={move}>
        {cases.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => { tabs.current[i] = el; }}
            id={`tab-${c.id}`}
            className="case-tab"
            role="tab"
            aria-selected={i === at}
            aria-controls="case-panel"
            tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
          >
            {c.name[lang]}
          </button>
        ))}
      </div>

      <motion.div
        key={study.id}
        id="case-panel"
        role="tabpanel"
        aria-labelledby={`tab-${study.id}`}
        className="case"
        initial={at === 0 ? false : { opacity: 0.3 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div className="case-info">
          <h3 className="text-2xl">{study.name[lang]}</h3>
          <span style={{ color: "var(--muted)" }}>{study.field[lang]}</span>
          <div className="big"><bdi dir="ltr">{study.headline.value}</bdi></div>
          <span>{study.headline.label[lang]}</span>
          <p>{study.story[lang]}</p>
          <dl className="case-metrics">
            {study.metrics.map((m) => (
              <div key={m.value}><dt>{m.label[lang]}</dt><dd><bdi dir="ltr">{m.value}</bdi></dd></div>
            ))}
          </dl>
        </div>
        <CaseChart study={study} lang={lang} />
        <div className="case-proof">
          <h4>{RESULTS.proof[lang]}</h4>
          <div className="proofs">
            {study.proof.map((p) => (
              <button
                key={p.src}
                className={`proof ${p.h > p.w * 0.8 ? "is-tall" : ""}`}
                aria-label={`${RESULTS.open[lang]} ${study.name[lang]}, ${p.label[lang]}`}
                onClick={() => { setShot(p); dialog.current?.showModal(); }}
              >
                <Image src={p.src} alt="" width={p.w} height={p.h} sizes="(max-width: 899px) 90vw, 600px" />
                <span><ZoomIn size={14} /> {p.label[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={shot ? `${study.name[lang]}, ${shot.label[lang]}` : undefined}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onClose={() => setShot(null)}
      >
        <button aria-label={UI.close[lang]} onClick={() => dialog.current?.close()}><X size={22} /></button>
        {shot && (
          // Full-resolution file on purpose: the small print has to stay readable.
          // eslint-disable-next-line @next/next/no-img-element
          <img className={shot.h > shot.w * 0.8 ? "is-tall" : "is-wide"} src={shot.src} width={shot.w} height={shot.h} alt={`${study.name[lang]}, ${shot.label[lang]}`} />
        )}
      </dialog>
    </>
  );
}
