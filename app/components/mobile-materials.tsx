"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolio } from "../data/portfolio";

const destinations = [
  ...portfolio.navigation.filter((item) => item.href !== "/about"),
  portfolio.contactLink,
];

export function MobileMaterials() {
  const pathname = usePathname();

  return (
    <nav className="mobile-materials" aria-label="Quick access to casting materials">
      {destinations.map(({ href, label }) => (
        <Link key={href} href={href}
          className={href === portfolio.contactLink.href ? "mobile-contact" : undefined}
          aria-current={pathname === href ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
