import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matias-acting-portfolio.yosoymatiasn.chatgpt.site"),
  title: "MATIAS AGNESE · Actor",
  description: "MATIAS AGNESE is a bilingual actor based in New York and Los Angeles.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "MATIAS AGNESE · Actor",
    description: "Actor — New York / Los Angeles",
    images: [{ url: "/reel/headshots-poster.jpg", width: 960, height: 540, alt: "MATIAS AGNESE — Actor" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MATIAS AGNESE · Actor",
    description: "Actor — New York / Los Angeles",
    images: ["/reel/headshots-poster.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sans.variable}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
