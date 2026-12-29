"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ, type Lang } from "@/lib/content";
import Fold from "./Fold";

export default function Faq({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <div>
      {FAQ.items.map((f, i) => {
        const on = open.includes(i);
        return (
          <div className="faq-item" key={i}>
            <h3>
              <button aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? open.filter((x) => x !== i) : [...open, i])}>
                {f.q[lang]}<Plus size={22} aria-hidden="true" />
              </button>
            </h3>
            <Fold id={`faq-${i}`} open={on}><p>{f.a[lang]}</p></Fold>
          </div>
        );
      })}
    </div>
  );
}
