import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://matias-acting-portfolio.yosoymatiasn.chatgpt.site"),
  title: "Matías · Actor",
  description: "Matías is a bilingual actor based in New York and Los Angeles.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Matías · Actor",
    description: "Actor — New York / Los Angeles",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Matías — Actor" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matías · Actor",
    description: "Actor — New York / Los Angeles",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sans.variable}>{children}</body>
    </html>
  );
}
