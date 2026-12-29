"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { WORK, type Lang } from "@/lib/content";
import Fold from "./Fold";

const WIDE = "(min-width: 1200px)";

/** Side by side: always one open. Stacked: each block opens and closes on its own, so nothing jumps under your finger. */
export default function Steps({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState([0]);

  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const onChange = () => wide.matches && setOpen((o) => [o.at(-1) ?? 0]);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const press = (i: number) => {
    if (window.matchMedia(WIDE).matches) setOpen([i]);
    else setOpen(open.includes(i) ? open.filter((x) => x !== i) : [...open, i]);
  };

  return (
    <div className="steps">
      {WORK.steps.map((s, i) => {
        const on = open.includes(i);
        return (
          <div
            key={i}
            className={`step ${on ? "is-open" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && window.matchMedia(WIDE).matches && setOpen([i])}
          >
            <button className="step-btn" aria-expanded={on} aria-controls={`step-${i}`} onClick={() => press(i)}>
              <span className="step-num">{i + 1}</span>
              <span className="step-name">{s.name[lang]}</span>
              <Plus className="step-plus" size={24} aria-hidden="true" />
            </button>
            <Fold id={`step-${i}`} open={on}>
              <div className="step-body">
                <h3>{s.problem[lang]}</h3>
                <p>{s.action[lang]}</p>
                <p className="step-get"><b>{WORK.get[lang]}:</b> {s.get[lang]}</p>
              </div>
            </Fold>
          </div>
        );
      })}
    </div>
  );
}
