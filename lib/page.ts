import type { Metadata, Viewport } from "next";
import { Alexandria, Big_Shoulders, IBM_Plex_Sans_Arabic } from "next/font/google";
import { META, PHONE, SITE_URL, SOCIALS, type Lang } from "./content";

const display = Alexandria({ variable: "--font-display", subsets: ["arabic", "latin"] });
const body = IBM_Plex_Sans_Arabic({ variable: "--font-body", subsets: ["arabic", "latin"], weight: ["400", "500", "700"] });
const giant = Big_Shoulders({ variable: "--font-giant", subsets: ["latin"], weight: "900", adjustFontFallback: false });

export const fontClass = `${display.variable} ${body.variable} ${giant.variable} antialiased`;

export const viewport: Viewport = { themeColor: "#041711" };

export function pageMetadata(lang: Lang): Metadata {
  const url = lang === "ar" ? "/" : "/en";
  const title = META.title[lang];
  const description = META.description[lang];
  const image = { url: `/og-${lang}-2.jpg`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages: { ar: "/", en: "/en", "x-default": "/" } },
    openGraph: { type: "website", url, title, description, siteName: "Ahmed Assaf", locale: lang === "ar" ? "ar_EG" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const personJsonLd = (lang: Lang) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ahmed Assaf",
    alternateName: "أحمد عساف",
    jobTitle: "Performance Marketer and Shopify Developer",
    description: META.description[lang],
    url: SITE_URL,
    image: `${SITE_URL}/Ahmed.jpeg`,
    telephone: `+${PHONE}`,
    sameAs: Object.values(SOCIALS),
  });
