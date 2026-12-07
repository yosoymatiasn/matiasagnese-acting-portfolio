"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolio } from "../data/portfolio";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      className="site-header"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Link className="logo" href="/" aria-label={`${portfolio.name} — home`} onClick={() => setOpen(false)}>
        <span className="monogram" aria-hidden="true">MA<span>.</span></span>
        <span className="header-name">{portfolio.name}</span>
      </Link>
      <div className="site-header-actions">
        <button ref={toggle} className="menu-button" type="button" aria-expanded={open}
          aria-controls="site-nav" onClick={() => setOpen((current) => !current)}>
          Menu <span className="menu-mark" aria-hidden="true" />
        </button>
        <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Primary navigation">
          {portfolio.navigation.map((item) => (
            <Link href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => {
                if (open && pathname === item.href) toggle.current?.focus();
                setOpen(false);
              }}>{item.label}</Link>
          ))}
        </nav>
        <Link href={portfolio.contactLink.href} className="primary-button site-header-contact"
          aria-current={pathname === portfolio.contactLink.href ? "page" : undefined}
          onClick={() => setOpen(false)}>{portfolio.contactLink.label}</Link>
      </div>
    </header>
  );
}
