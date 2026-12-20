// src/components/layout/Footer.tsx

import React from 'react';
import type { Profile } from '../../types';

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-cream-200 dark:border-night-border py-10 text-center">
      <p className="text-ink-muted dark:text-night-border text-sm font-sans">
        Designed & built by{' '}
        <span className="text-terra font-medium">{profile.name}</span>
        {profile.githubUrl && (
          <>
            {' · '}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-terra transition-colors"
            >
              View Source
            </a>
          </>
        )}
      </p>
      <p className="text-ink-muted/50 dark:text-night-border/50 text-xs mt-1 font-mono">
        © {new Date().getFullYear()}
      </p>
    </footer>
  );
}
