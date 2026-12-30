"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon, SunIcon } from "@/app/components/KahunaIcons";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        <a
          href="#top"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <SunIcon className="h-5 w-5 text-light-primary" />
          <span className="font-headline text-title-lg text-light-on-surface">
            Kahuna Stays
          </span>
          <span className="font-mono text-mono-sm text-light-secondary uppercase ml-1 hidden md:inline">
            Alola
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          <a
            href="#islands"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            Islands
          </a>
          <a
            href="#getaways"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            Getaways
          </a>
          <a
            href="#perks"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            Suites &amp; perks
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
          <a
            href="#islands"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
          >
            <span>Rotom Concierge</span>
          </a>
          <a
            href="#booking-bar"
            className="inline-flex items-center justify-center px-4 py-2 md:px-6 md:py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm md:text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"
          >
            <span className="md:hidden">Book stay</span>
            <span className="hidden md:inline">Book a stay</span>
          </a>
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant cursor-pointer"
          >
            {menuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Nav */}
      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden px-gutter-md py-4 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3"
        >
          <a
            href="#islands"
            onClick={() => setMenuOpen(false)}
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            Islands
          </a>
          <a
            href="#getaways"
            onClick={() => setMenuOpen(false)}
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            Curated getaways
          </a>
          <a
            href="#perks"
            onClick={() => setMenuOpen(false)}
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            Suites &amp; perks
          </a>
        </nav>
      ) : null}
    </header>
  );
}
