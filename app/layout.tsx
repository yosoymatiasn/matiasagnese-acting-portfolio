import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matias-acting-portfolio.yosoymatiasn.chatgpt.site"),
  title: "Matías Agnese · Actor",
  description: "Matías is a bilingual actor based in New York and Los Angeles.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Matías Agnese · Actor",
    description: "Actor — New York / Los Angeles",
    images: [{ url: "/og-v3.png", width: 1200, height: 630, alt: "Matías Agnese — Actor" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matías Agnese · Actor",
    description: "Actor — New York / Los Angeles",
    images: ["/og-v3.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
