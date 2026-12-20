// ─────────────────────────────────────────────────────────────
// src/components/ui/index.tsx
//
// Small, reusable building blocks.
// Think of these as your personal design system.
// If you want to change how ALL badges look, edit Badge here.
// ─────────────────────────────────────────────────────────────

import React from 'react';

// ── Badge — tech stack tags, skill chips ──────────────────────
export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-block px-2.5 py-0.5 text-xs font-mono rounded-full
                 bg-terra/10 text-terra-dark border border-terra/20
                 dark:bg-terra/20 dark:text-terra-light dark:border-terra/30"
    >
      {children}
    </span>
  );
}

// ── SectionTitle — consistent h2 for every section ────────────
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="font-display text-3xl sm:text-4xl font-bold
                 text-ink dark:text-cream-100 mb-1 leading-tight"
    >
      {children}
    </h2>
  );
}

// ── SectionSubtitle — decorative sub-line under SectionTitle ──
export function SectionSubtitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-sm text-ink-muted dark:text-cream-border mb-10">
      {children}
    </p>
  );
}

// ── Card — warm card container ────────────────────────────────
export function Card({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white dark:bg-night-card
                  border border-cream-200 dark:border-night-border
                  rounded-3xl shadow-sm
                  transition-all duration-300
                  ${className}`}
    >
      {children}
    </div>
  );
}

// ── ExternalLink — opens in new tab ───────────────────────────
export function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`transition-colors hover:text-terra ${className}`}
    >
      {children}
    </a>
  );
}

// ── Divider ───────────────────────────────────────────────────
export function Divider() {
  return (
    <hr className="border-cream-200 dark:border-night-border my-16" />
  );
}
