import "@/app/globals.css";
import { fontClass, pageMetadata, personJsonLd } from "@/lib/page";

export { viewport } from "@/lib/page";
export const metadata = pageMetadata("en");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontClass}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd("en") }} />
        {children}
      </body>
    </html>
  );
}
