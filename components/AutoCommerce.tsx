"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  BadgeCheck, BellRing, Check, HandCoins, ImageIcon, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Target, Truck, UserSearch,
} from "lucide-react";
import { AUTO, wa, type Lang } from "@/lib/content";
import Chat from "./Chat";

const ICONS = {
  bag: ShoppingBag, user: UserSearch, photo: ImageIcon, check: BadgeCheck, truck: Truck, bell: BellRing,
  shield: ShieldCheck, cart: ShoppingCart, target: Target, sliders: SlidersHorizontal,
};
type Icon = keyof typeof ICONS;

const shot = (id: string) => `/app/pro-${id}.webp`;
/* fetch the other screens once the window is reached, so switching never shows an empty one */
const preload = () => AUTO.screens.forEach((s) => { new window.Image().src = shot(s.id); });

/* the dashboard's own starting rules (Risk & deposits, "Balanced") */
const needsDeposit = (carrier: string, store: string) =>
  carrier === "bad" ? store !== "great" : carrier !== "good" && store === "risky";

function Pick({ name, label, options, value, onPick, lang }: {
  name: string; label: string; options: typeof AUTO.demo.carriers; value: string; onPick: (id: string) => void; lang: Lang;
}) {
  return (
    <fieldset className="pick">
      <legend>{label}</legend>
      {options.map((o) => (
        <label key={o.id}>
          <input type="radio" name={name} checked={value === o.id} onChange={() => onPick(o.id)} />
          <span>{o.label[lang]}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default function AutoCommerce({ lang }: { lang: Lang }) {
  const [at, setAt] = useState(0);
  const [carrier, setCarrier] = useState("bad");
  const [store, setStore] = useState("new");
  const box = useRef<HTMLDivElement>(null);
  const road = useRef<HTMLOListElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "start 0.25"] });
  const { scrollYProgress: travelled } = useScroll({ target: road, offset: ["start 0.85", "end 0.55"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [still ? 0 : 24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [still ? 1 : 0.9, 1]);
  const progress = useTransform(travelled, (v) => (still ? 1 : v));
  const screen = AUTO.screens[at];
  const deposit = needsDeposit(carrier, store);
  const Verdict = deposit ? HandCoins : BadgeCheck;

  return (
    <section id="auto-commerce" className="auto section">
      <div className="wrap">
        <div className="auto-top">
          <div>
            <h2 className="h2">{AUTO.title[lang]}</h2>
            <p>{AUTO.intro[lang]}</p>
          </div>
          <a className="btn btn-main" href={wa(AUTO.message[lang])} target="_blank" rel="noopener noreferrer">{AUTO.cta[lang]}</a>
        </div>

        <div ref={box} style={{ perspective: 1400 }}>
          <motion.div className="window" onViewportEnter={preload} viewport={{ once: true }} style={{ rotateX, scale, transformOrigin: "50% 0%" }}>
            <div className="window-bar">
              {AUTO.screens.map((s, i) => (
                <button key={s.id} aria-pressed={i === at} onClick={() => setAt(i)}>
                  {i === at && <motion.i layoutId="screen" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <span>{s.label[lang]}</span>
                </button>
              ))}
            </div>
            <div className="window-view" tabIndex={0} role="group" aria-label={screen.label[lang]}>
              <AnimatePresence initial={false}>
                <motion.div key={screen.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <Image src={shot(screen.id)} alt={`Auto-Commerce, ${screen.label[lang]}`} width={1600} height={1000} unoptimized />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="window-note" aria-live="polite"><p>{screen.note[lang]}</p><small>{AUTO.sample[lang]}</small></div>
          </motion.div>
        </div>

        <h3 className="auto-h3">{AUTO.journey.title[lang]}</h3>
        <motion.ol ref={road} className="journey" style={{ "--p": progress } as unknown as CSSProperties}>
          {AUTO.journey.steps.map((s, i) => {
            const StepIcon = ICONS[s.icon as Icon];
            return (
              <li key={s.icon} style={{ "--i": i } as CSSProperties}>
                <span className="journey-dot"><StepIcon size={26} strokeWidth={1.9} aria-hidden="true" /></span>
                <div><h4>{s.title[lang]}</h4><p>{s.body[lang]}</p></div>
              </li>
            );
          })}
        </motion.ol>

        <div className="chat-grid">
          <div>
            <h3 className="auto-h3">{AUTO.demo.title[lang]}</h3>
            <p className="lead">{AUTO.demo.body[lang]}</p>
            <Pick name="carrier" label={AUTO.demo.carrier[lang]} options={AUTO.demo.carriers} value={carrier} onPick={setCarrier} lang={lang} />
            <Pick name="store" label={AUTO.demo.store[lang]} options={AUTO.demo.stores} value={store} onPick={setStore} lang={lang} />
            <p className={`verdict ${deposit ? "is-deposit" : ""}`} aria-live="polite">
              <Verdict size={30} strokeWidth={1.9} aria-hidden="true" />{AUTO.demo[deposit ? "deposit" : "normal"][lang]}
            </p>
            <p className="verdict-note">{AUTO.demo.note[lang]}</p>
          </div>
          <Chat key={`${carrier}-${store}`} lang={lang} deposit={deposit} />
        </div>

        <h3 className="auto-h3">{AUTO.all.title[lang]}</h3>
        <div className="inside">
          {AUTO.all.groups.map((g) => {
            const GroupIcon = ICONS[g.icon as Icon];
            return (
              <section key={g.icon}>
                <h4><GroupIcon size={28} strokeWidth={1.8} aria-hidden="true" />{g.title[lang]}</h4>
                <ul>{g.items.map((x, i) => <li key={i}><Check size={18} aria-hidden="true" />{x[lang]}</li>)}</ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
