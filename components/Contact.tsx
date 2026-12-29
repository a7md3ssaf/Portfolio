"use client";

import { useState } from "react";
import { CONTACT, wa, type Lang } from "@/lib/content";

export default function Contact({ lang }: { lang: Lang }) {
  const [picked, setPicked] = useState<number[]>([]);
  const [link, setLink] = useState("");
  const needs = picked.map((i) => CONTACT.needs[i][lang]).join(lang === "ar" ? "، " : ", ");
  const message = [
    CONTACT.greeting[lang],
    needs ? `${CONTACT.need[lang]} ${needs}` : CONTACT.fallback[lang],
    link.trim() && `${CONTACT.store[lang]} ${link.trim()}`,
  ].filter(Boolean).join("\n");

  return (
    <div>
      <div className="needs">
        {CONTACT.needs.map((n, i) => (
          <button
            key={i}
            className="need"
            aria-pressed={picked.includes(i)}
            onClick={() => setPicked(picked.includes(i) ? picked.filter((p) => p !== i) : [...picked, i].sort())}
          >
            {n[lang]}
          </button>
        ))}
      </div>
      <label htmlFor="store-link">{CONTACT.link[lang]}</label>
      <input id="store-link" type="text" inputMode="url" autoComplete="url" maxLength={200} value={link} onChange={(e) => setLink(e.target.value)} placeholder="your-store.com" />
      <p className="preview" aria-label={CONTACT.preview[lang]}>{message}</p>
      <a className="btn btn-main" href={wa(message)} target="_blank" rel="noopener noreferrer">{CONTACT.submit[lang]}</a>
    </div>
  );
}
