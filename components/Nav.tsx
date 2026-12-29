"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatedSignature } from "./AnimatedSignature";
import { ThemeToggle } from "./ThemeToggle";
import { RESUME_URL } from "@/lib/resume";

const links = [
  // The homepage IS the projects page — the anchor scrolls to that section.
  { href: "/#projects", label: "Projects", isActive: (p: string) => p === "/" || p.startsWith("/projects") },
  { href: "/blog",     label: "Blog",     isActive: (p: string) => p === "/blog" || p.startsWith("/blog/") },
  // About hidden for now — bio still being reworked
];

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === "/";

  // Close the mobile menu on navigation (reset during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  return (
    <div style={{ position: "relative", zIndex: 10 }}>
      <nav style={{
        background: isHome ? "transparent" : "var(--bg)",
        borderBottom: isHome ? "none" : "1px solid var(--line)",
      }}>
        <div className="nav-bar">
          <Link href="/" style={{ textDecoration: "none", color: "var(--ink)", display: "flex", alignItems: "center", flexShrink: 0 }}>
            <AnimatedSignature />
          </Link>

          {/* Desktop */}
          <div className="nav-links">
            {links.map(({ href, label, isActive }) => {
              const active = isActive(pathname);
              return (
                <Link prefetch={false} key={href} href={href} className={`nav-link${active ? " nav-link-active" : ""}`}>
                  {label}
                </Link>
              );
            })}
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="nav-link">
              Resume
            </a>
            <ThemeToggle />
          </div>

          {/* Mobile */}
          <div className="nav-hamburger">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(o => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="nav-icon-btn"
            >
              {menuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-mobile-menu">
          {links.map(({ href, label, isActive }) => {
            const active = isActive(pathname);
            return (
              <Link prefetch={false} key={href} href={href} className={`nav-mobile-link${active ? " nav-link-active" : ""}`}>
                {label}
              </Link>
            );
          })}
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="nav-mobile-link">
            Resume
          </a>
        </div>
      )}
    </div>
  );
}
