// src/components/sections/About.tsx

import React from 'react';
import type { Profile } from '../../types';
import { SectionTitle, SectionSubtitle, Card, ExternalLink } from '../ui';

export function About({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="py-20 max-w-5xl mx-auto px-4 sm:px-6">
      <SectionTitle>About Me</SectionTitle>
      <SectionSubtitle>A little about who I am</SectionSubtitle>

      <div className="grid md:grid-cols-5 gap-8 items-start">

        {/* Summary card */}
        <Card className="md:col-span-3 p-7">
          <p className="font-sans text-ink-soft dark:text-cream-200 leading-relaxed text-base">
            {profile.summary}
          </p>
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full
                       bg-terra/10 dark:bg-terra/20 text-terra font-sans font-medium text-sm
                       hover:bg-terra hover:text-white transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round"
                d="M12 16l-4-4h3V4h2v8h3l-4 4zM4 18h16v2H4z" />
            </svg>
            Download Resume
          </a>
        </Card>

        {/* Contact info card */}
        <Card className="md:col-span-2 p-7">
          <h3 className="font-display font-bold text-ink dark:text-cream-100 mb-4">
            Get in touch
          </h3>
          <ul className="space-y-3 text-sm font-sans">
            <li className="flex items-start gap-3">
              <span className="text-terra mt-0.5">📍</span>
              <span className="text-ink-soft dark:text-ink-muted">{profile.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-terra mt-0.5">✉️</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-ink-soft dark:text-ink-muted hover:text-terra transition-colors"
              >
                {profile.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-terra mt-0.5 font-bold text-xs">in</span>
              <ExternalLink
                href={profile.linkedinUrl}
                className="text-ink-soft dark:text-ink-muted text-sm break-all"
              >
                LinkedIn Profile
              </ExternalLink>
            </li>
            {profile.githubUrl && (
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-terra mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <ExternalLink
                  href={profile.githubUrl}
                  className="text-ink-soft dark:text-ink-muted text-sm"
                >
                  GitHub Profile
                </ExternalLink>
              </li>
            )}
          </ul>
        </Card>

      </div>
    </section>
  );
}
