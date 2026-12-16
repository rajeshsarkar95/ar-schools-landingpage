import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/lib/site";

const title = `${site.name} | Admissions Open ${site.session}`;
const description = `${site.name}: quality education, discipline, creativity and all-round development. Enquire about admissions for ${site.session}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: site.images.hero.src, alt: site.images.hero.alt, width: 1152, height: 768 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [site.images.hero.src] },
};
export const viewport: Viewport = { themeColor: "#192e49" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { phone, email, address } = site.contact;
  const schema = {
    "@context": "https://schema.org", "@type": "School", name: site.name, url: site.url,
    ...(phone && { telephone: phone }), ...(email && { email }), ...(address && { address }),
  };
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
