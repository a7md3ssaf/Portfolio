"use client";

import { useState } from "react";
import { WORK, type Lang } from "@/lib/content";

export default function Steps({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="steps">
      {WORK.steps.map((s, i) => (
        <div
          key={i}
          className={`step ${open === i ? "is-open" : ""}`}
          onPointerEnter={(e) => e.pointerType === "mouse" && window.innerWidth >= 1200 && setOpen(i)}
        >
          <button className="step-btn" aria-expanded={open === i} aria-controls={`step-${i}`} onClick={() => setOpen(i)}>
            <span className="step-num">{i + 1}</span>
            <span className="step-name">{s.name[lang]}</span>
          </button>
          <div className="step-body" id={`step-${i}`}>
            <h3>{s.problem[lang]}</h3>
            <p>{s.action[lang]}</p>
            <p className="step-get"><b>{WORK.get[lang]}:</b> {s.get[lang]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
