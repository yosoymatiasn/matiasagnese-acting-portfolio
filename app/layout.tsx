import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/site-header";
import { MobileMaterials } from "./components/mobile-materials";
import { SiteFooter } from "./components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://matias-acting-portfolio.yosoymatiasn.chatgpt.site",
  ),
  title: { default: "MATIAS AGNESE · Actor", template: "%s · Matias Agnese" },
  description: "MATIAS AGNESE is a bilingual actor based in New York.",
  openGraph: {
    title: "MATIAS AGNESE · Actor",
    description: "Actor — New York",
    images: [
      {
        url: "/reel/headshots-poster.jpg",
        width: 960,
        height: 540,
        alt: "MATIAS AGNESE — Actor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MATIAS AGNESE · Actor",
    description: "Actor — New York",
    images: ["/reel/headshots-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=ma" />

        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="6572d373-b588-4b5c-a92f-c082ebaf09c8"
          data-domains="matiasagnese.com"
        ></script>
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <MobileMaterials />
      </body>
    </html>
  );
}
