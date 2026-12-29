import Image from "next/image";
import { Plus } from "lucide-react";
import {
  ABOUT, BRANDS, BRANDS_HEAD, CONTACT, FAQ, FUNNEL, RESULTS, SOCIALS, STATS, STORES, UI, WORK, type Lang,
} from "@/lib/content";
import { Emblem } from "./Art";
import AutoCommerce from "./AutoCommerce";
import Contact from "./Contact";
import Counter from "./Counter";
import Funnel from "./Funnel";
import Header from "./Header";
import Hero from "./Hero";
import Profit from "./Profit";
import Results from "./Results";
import Steps from "./Steps";
import Stores from "./Stores";
import Strip from "./Strip";

/* light: pale copies of the dark logos, for the dark strip */
function Logo({ brand, light }: { brand: (typeof BRANDS)[number]; light?: boolean }) {
  return brand.w
    ? <Image className={`logo logo-${brand.id}`} src={`/logos/${light ? "light/" : ""}${brand.id}.png`} alt={brand.name} width={brand.w} height={brand.h} loading="eager" draggable={false} unoptimized />
    : <span className="logo-text">{brand.name}</span>;
}

export default function Site({ lang }: { lang: Lang }) {
  return (
    <>
      <a href="#main" className="skip">{UI.skip[lang]}</a>
      <Header lang={lang} />
      <main id="main">
        <Hero lang={lang} />

        <Strip label={BRANDS_HEAD.title[lang]}>
          {BRANDS.map((b) => <Logo key={b.id} brand={b} light />)}
        </Strip>

        <div className="wrap stats">
          {STATS.map((s) => (
            <div key={s.value}>
              <strong><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label[lang]}</span>
            </div>
          ))}
        </div>

        <section id="work" className="wrap section" style={{ paddingTop: 48 }}>
          <div className="section-head"><h2 className="h2">{WORK.title[lang]}</h2><p>{WORK.intro[lang]}</p></div>
          <Steps lang={lang} />
          <div className="section-head funnel-head"><h3 className="h2">{FUNNEL.title[lang]}</h3><p>{FUNNEL.intro[lang]}</p></div>
          <Funnel lang={lang} />
        </section>

        <section id="results" className="light section">
          <div className="wrap">
            <div className="section-head has-art">
              <Emblem id="meta" />
              <div><h2 className="h2">{RESULTS.title[lang]}</h2><p>{RESULTS.intro[lang]}</p></div>
            </div>
            <Results lang={lang} />
          </div>
        </section>

        <section id="stores" className="section stores-section">
          <div className="wrap">
            <div className="section-head has-art">
              <Emblem id="shopify" />
              <div><h2 className="h2">{STORES.title[lang]}</h2><p>{STORES.intro[lang]}</p></div>
            </div>
          </div>
          <Stores lang={lang} />
        </section>

        <section className="light section">
          <div className="wrap">
            <div className="section-head"><h2 className="h2">{BRANDS_HEAD.title[lang]}</h2><p>{BRANDS_HEAD.intro[lang]}</p></div>
            <ul className="wall">
              {BRANDS.map((b) => (
                <li key={b.id}>
                  <div className="wall-logo"><Logo brand={b} /></div>
                  <p><b><bdi>{b.name}</bdi></b><span>{b.role[lang]}</span></p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <AutoCommerce lang={lang} />

        <section id="profit" className="light section">
          <div className="wrap"><Profit lang={lang} /></div>
        </section>

        <section id="about" className="light" style={{ paddingTop: "clamp(64px, 9vw, 120px)" }}>
          <div className="wrap about">
            <div className="about-photo">
              <Image src="/me/about-laptop.webp" alt={UI.name[lang]} width={1200} height={1527} sizes="(max-width: 899px) 90vw, 500px" />
            </div>
            <div className="about-text">
              <h2 className="h2">{ABOUT.title[lang]}</h2>
              {ABOUT.body.map((p, i) => <p key={i}>{p[lang]}</p>)}
              <ul className="tools" aria-label={ABOUT.toolsLabel[lang]}>{ABOUT.tools.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="wrap section faq">
          <h2 className="h2">{FAQ.title[lang]}</h2>
          <div>
            {FAQ.items.map((f, i) => (
              <details key={i} name="faq">
                <summary>{f.q[lang]}<Plus size={22} aria-hidden="true" /></summary>
                <p>{f.a[lang]}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="wrap contact-grid">
            <div className="contact-side">
              <h2>{CONTACT.title[lang]}</h2>
              <p className="lead">{CONTACT.body[lang]}</p>
              <Image className="contact-me" src="/me/contact-seated.webp" alt="" width={1000} height={1351} sizes="(max-width: 899px) 80vw, 460px" />
            </div>
            <Contact lang={lang} />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {UI.name[lang]}</span>
          <div className="links">
            <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </footer>
    </>
  );
}
