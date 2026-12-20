// src/components/sections/Hero.tsx

import React from 'react';
import type { Profile } from '../../types';

interface HeroProps { profile: Profile }

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden
                 bg-cream-50 dark:bg-night"
    >
      {/* Warm decorative blobs — pure CSS, no images needed */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[420px] h-[420px] rounded-full
                   bg-terra/10 dark:bg-terra/5 blur-3xl pointer-events-none animate-blob"
      />
      <div
        className="absolute bottom-[-5%] left-[-10%] w-[360px] h-[360px] rounded-full
                   bg-sage/15 dark:bg-sage/8 blur-3xl pointer-events-none animate-blob"
        style={{ animationDelay: '4s' }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-24 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Text side */}
          <div className="animate-fade-up">
            {/* Greeting */}
            <p className="font-mono text-terra text-sm tracking-widest mb-4 uppercase">
              Hi there, I'm
            </p>

            {/* Name */}
            <h1 className="font-display text-5xl sm:text-6xl font-bold
                           text-ink dark:text-cream-100 leading-[1.1] mb-3">
              {profile.name}
            </h1>

            {/* Title with italic serif flair */}
            <h2 className="font-display text-xl sm:text-2xl italic font-semibold
                           text-terra mb-6">
              {profile.title}
            </h2>

            <p className="font-sans text-ink-soft dark:text-ink-muted leading-relaxed
                          max-w-md mb-10 text-base">
              {profile.summary}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-6 py-3 rounded-full bg-terra text-white font-sans font-medium
                           hover:bg-terra-dark transition-colors shadow-md shadow-terra/20"
              >
                See My Work
              </a>
              <a
                href={profile.resumeFile}
                download
                className="px-6 py-3 rounded-full border-2 border-terra text-terra font-sans font-medium
                           hover:bg-terra hover:text-white transition-all"
              >
                Download CV
              </a>
            </div>

            {/* Quick links */}
            <div className="flex items-center gap-4 mt-8">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-muted hover:text-terra transition-colors"
                title="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted hover:text-terra transition-colors"
                  title="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="text-ink-muted hover:text-terra transition-colors"
                title="Email"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Avatar side */}
          <div className="flex justify-center md:justify-end animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-[-8px] rounded-full border-2 border-dashed
                              border-terra/30 animate-spin" style={{ animationDuration: '20s' }} />
              {/* Avatar */}
              <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden
                              border-4 border-white dark:border-night-card shadow-xl shadow-terra/10">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                  onError={e => {
                    (e.target as HTMLImageElement).src =
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.name)}&background=f4e9d0&color=c96a3a&size=300&font-size=0.4`;
                  }}
                />
              </div>
              {/* Status badge */}
              <div className="absolute bottom-4 right-0 bg-white dark:bg-night-card
                              border border-cream-200 dark:border-night-border
                              rounded-full px-3 py-1.5 shadow-md flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
                <span className="text-xs font-mono text-ink-soft dark:text-ink-muted">
                  Open to work
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
