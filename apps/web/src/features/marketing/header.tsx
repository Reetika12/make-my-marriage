"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { navigationLinks } from "./content";
import { PreviewButton } from "./preview-notice";

export function MarketingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="marketing-container header-inner">
        <Brand />
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <a className="navigation-link" key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <PreviewButton variant="text">Sign in</PreviewButton>
        </nav>
        <PreviewButton className="header-cta">Start planning</PreviewButton>
        <button
          ref={menuButtonRef}
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        <div className="marketing-container mobile-navigation-inner">
          {navigationLinks.map((link) => (
            <a
              className="navigation-link"
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <PreviewButton variant="text">Sign in</PreviewButton>
          <PreviewButton>Start planning</PreviewButton>
        </div>
      </nav>
    </header>
  );
}
