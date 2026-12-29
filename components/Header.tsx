"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { UI, wa, type Lang } from "@/lib/content";
import Mark from "./Mark";

export default function Header({ lang }: { lang: Lang }) {
  const [scrolled, setScrolled] = useState(0);
  const [down, setDown] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // 0 = top, 1 = header needs a background, 2 = past the hero, 3 = contact section on screen
    let last = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - last) > 8) {
        setDown(window.scrollY > last);
        last = window.scrollY;
      }
      const contact = document.getElementById("contact");
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setScrolled(atContact ? 3 : window.scrollY > window.innerHeight ? 2 : window.scrollY > 20 ? 1 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`header ${scrolled || open ? "is-stuck" : ""}`}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <div className="wrap">
          <a href="#top" className="brand"><Mark /> {UI.name[lang]}</a>
          <nav id="site-nav" className={`nav ${open ? "is-open" : ""}`} aria-label={UI.menu[lang]}>
            {UI.nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label[lang]}</a>
            ))}
          </nav>
          <div className="flex gap-2">
            {lang === "ar"
              ? <Link className="lang" href="/en" lang="en" hrefLang="en">English</Link>
              : <Link className="lang" href="/" lang="ar" hrefLang="ar">عربي</Link>}
            <button
              className="menu-btn"
              aria-expanded={open}
              aria-controls="site-nav"
              aria-label={open ? UI.close[lang] : UI.menu[lang]}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <a
        className={`float ${scrolled === 2 ? "is-on" : ""} ${down ? "is-reading" : ""}`}
        href={wa(UI.waDefault[lang])}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={UI.whatsapp[lang]}
      >
        <MessageCircle size={28} />
      </a>
    </>
  );
}
