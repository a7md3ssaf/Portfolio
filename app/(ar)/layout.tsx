import "@/app/globals.css";
import { fontClass, pageMetadata, personJsonLd } from "@/lib/page";

export { viewport } from "@/lib/page";
export const metadata = pageMetadata("ar");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={fontClass}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd("ar") }} />
        {children}
      </body>
    </html>
  );
}
