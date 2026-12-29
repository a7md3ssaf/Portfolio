"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { STORES, type Lang } from "@/lib/content";

export default function Stores({ lang }: { lang: Lang }) {
  const items = STORES.items;
  const [at, setAt] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const store = items[at];

  /** Distance from an element's centre to its scroller's centre; the sign works in RTL and LTR. */
  const offset = (el: Element, box: Element) => {
    const a = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    return a.left + a.width / 2 - (b.left + b.width / 2);
  };

  const go = (i: number) => {
    const box = track.current;
    if (box) box.scrollBy({ left: offset(box.children[i], box), behavior: "smooth" });
  };

  const onScroll = () => {
    const box = track.current;
    if (!box) return;
    const gaps = [...box.children].map((c) => Math.abs(offset(c, box)));
    setAt(gaps.indexOf(Math.min(...gaps)));
  };

  useEffect(() => {
    const box = rail.current;
    if (box) box.scrollBy({ left: offset(box.children[at], box), behavior: "smooth" });
  }, [at]);

  return (
    <>
      <div className="wrap">
        <div className="rail" ref={rail} role="group" aria-label={STORES.title[lang]}>
          {items.map((s, i) => (
            <button key={s.id} aria-pressed={i === at} onClick={() => go(i)}>
              {i === at && <motion.i layoutId="rail" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
              <span>{s.name[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="track"
        ref={track}
        onScroll={onScroll}
        onPointerDown={(e) => {
          dragged.current = false;
          if (e.pointerType === "mouse") drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          if (Math.abs(e.clientX - d.x) > 6) d.moved = dragged.current = true;
          if (!d.moved) return;
          e.currentTarget.style.scrollSnapType = "none";
          e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
        }}
        onPointerUp={(e) => {
          if (drag.current?.moved) go(at);
          drag.current = null;
          const box = e.currentTarget;
          setTimeout(() => { box.style.scrollSnapType = ""; }, 500);
        }}
        onPointerLeave={(e) => {
          drag.current = null;
          e.currentTarget.style.scrollSnapType = "";
        }}
      >
        {items.map((s, i) => (
          <div key={s.id} className={`phone ${i === at ? "is-on" : ""}`} onClick={() => !dragged.current && i !== at && go(i)}>
            <div className="phone-body">
              <Image src={`/stores/${"image" in s ? s.image : s.id}.webp`} alt="" width={390} height={844} sizes="290px" draggable={false} />
            </div>
          </div>
        ))}
      </div>

      <div className="wrap store-bar">
        <div className="store-info" aria-live="polite">
          <motion.div key={store.id} initial={at === 0 ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <h3>{store.name[lang]}</h3>
            <p>{store.desc[lang]}</p>
            <a className="store-link" href={store.url} target="_blank" rel="noopener noreferrer">
              {STORES.visit[lang]} <ArrowUpRight size={20} className="rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
        <div className="arrows">
          <button aria-label={STORES.prev[lang]} onClick={() => go((at - 1 + items.length) % items.length)}>
            <ArrowLeft size={26} className="rtl:-scale-x-100" />
          </button>
          <button aria-label={STORES.next[lang]} onClick={() => go((at + 1) % items.length)}>
            <ArrowRight size={26} className="rtl:-scale-x-100" />
          </button>
        </div>
        <div className="progress" aria-hidden="true"><i style={{ width: `${((at + 1) / items.length) * 100}%` }} /></div>
      </div>
    </>
  );
}
