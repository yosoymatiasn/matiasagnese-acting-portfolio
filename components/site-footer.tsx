import Link from "next/link";
import { portfolio } from "../data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/">{portfolio.name} <span className="separator">/</span> {portfolio.role}</Link>
      <div className="social-links" aria-label="Social and casting profiles">
        {portfolio.socialLinks.map((link) => (
          <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}</a>
        ))}
      </div>
    </footer>
  );
}
