"use client";

import { usePathname } from "next/navigation";
import { portfolio } from "../data/portfolio";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <footer className="site-footer">
      <span>{portfolio.name} <span className="separator">/</span> {portfolio.role}</span>
      <div className="social-links" aria-label="Social and casting profiles">
        {portfolio.socialLinks.map((link) => (
          <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}</a>
        ))}
      </div>
    </footer>
  );
}
