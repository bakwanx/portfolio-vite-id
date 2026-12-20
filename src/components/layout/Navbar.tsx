// ─────────────────────────────────────────────────────────────
// src/components/layout/Navbar.tsx
// ─────────────────────────────────────────────────────────────

import React, { useState, useEffect } from 'react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  resumeFile: string;
  name: string;
}

const NAV_LINKS = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Skills',     href: '#skills'     },
  { label: 'Contact',    href: '#contact'    },
];

export function Navbar({ theme, onToggleTheme, resumeFile, name }: NavbarProps) {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const firstName = name.split(' ')[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
                  ${scrolled
                    ? 'bg-cream-50/90 dark:bg-night/90 backdrop-blur-md shadow-sm border-b border-cream-200 dark:border-night-border'
                    : 'bg-transparent'}`}
    >
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Wordmark */}
        <a
          href="#hero"
          className="font-display text-lg font-bold text-ink dark:text-cream-100
                     hover:text-terra dark:hover:text-terra-light transition-colors"
        >
          {firstName}<span className="text-terra">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7 text-sm font-sans">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-ink-soft dark:text-ink-muted
                           hover:text-terra dark:hover:text-terra-light
                           transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">

          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            title="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center
                       text-ink-soft dark:text-ink-muted
                       hover:bg-cream-200 dark:hover:bg-night-card
                       transition-all"
          >
            {theme === 'dark' ? (
              /* Sun */
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5" strokeWidth="2" />
                <path strokeWidth="2" strokeLinecap="round"
                  d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              /* Moon */
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="2" strokeLinecap="round"
                  d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
              </svg>
            )}
          </button>

          {/* Resume download — desktop only */}
          <a
            href={resumeFile}
            download
            className="hidden md:inline-flex items-center gap-1.5
                       px-4 py-1.5 rounded-full text-sm font-sans font-medium
                       bg-terra text-white hover:bg-terra-dark
                       transition-colors duration-200 shadow-sm"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round"
                d="M12 16l-4-4h3V4h2v8h3l-4 4zM4 18h16v2H4z" />
            </svg>
            Resume
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full
                       text-ink-soft dark:text-ink-muted
                       hover:bg-cream-200 dark:hover:bg-night-card transition-all"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeWidth="2" strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream-50/95 dark:bg-night/95 backdrop-blur-md
                        border-b border-cream-200 dark:border-night-border px-6 pb-5 pt-2">
          <ul className="flex flex-col gap-3 text-sm font-sans">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-1 text-ink-soft dark:text-ink-muted
                             hover:text-terra dark:hover:text-terra-light transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={resumeFile}
                download
                className="inline-flex items-center gap-1.5 text-terra font-medium text-sm"
              >
                ↓ Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
