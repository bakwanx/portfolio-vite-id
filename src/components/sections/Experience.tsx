// src/components/sections/Experience.tsx

import React, { useState } from 'react';
import type { Profile } from '../../types';
import { SectionTitle, SectionSubtitle, Card } from '../ui';

type Tab = 'work' | 'bootcamp' | 'education';

export function Experience({ profile }: { profile: Profile }) {
  const [tab, setTab] = useState<Tab>('work');

  return (
    <section id="experience" className="py-20 max-w-5xl mx-auto px-4 sm:px-6">
      <SectionTitle>Experience</SectionTitle>
      <SectionSubtitle>Where I've worked and learned</SectionSubtitle>

      {/* Tab switcher */}
      <div className="flex gap-1 mb-8 p-1 w-fit
                      bg-cream-100 dark:bg-night-card
                      border border-cream-200 dark:border-night-border
                      rounded-2xl">
        {(['work', 'bootcamp', 'education'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-xl text-sm font-sans font-medium capitalize
                        transition-all duration-200
                        ${tab === t
                          ? 'bg-white dark:bg-night shadow-sm text-terra'
                          : 'text-ink-muted hover:text-ink-soft dark:hover:text-cream-200'}`}
          >
            {t === 'bootcamp' ? 'Courses' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Work */}
      {tab === 'work' && (
        <div className="space-y-6">
          {profile.workExperience.map((job, i) => (
            <Card key={i} className="p-6 hover:shadow-md hover:border-terra/20 cursor-default">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                <h3 className="font-display font-bold text-lg text-ink dark:text-cream-100">
                  {job.role}
                </h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full
                                 bg-terra/10 text-terra dark:bg-terra/20">
                  {job.startDate} → {job.endDate}
                </span>
              </div>
              <p className="text-ink-soft dark:text-ink-muted text-sm mb-3 font-sans">
                {job.company} · {job.location}
              </p>
              <p className="text-ink-soft dark:text-cream-200/70 text-sm mb-3">{job.description}</p>
              <ul className="space-y-1.5">
                {job.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2 text-sm text-ink-soft dark:text-ink-muted">
                    <span className="text-terra flex-shrink-0 mt-0.5">✦</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      )}

      {/* Bootcamps */}
      {tab === 'bootcamp' && (
        <div className="space-y-5">
          {profile.bootcamps.map((b, i) => (
            <Card key={i} className="p-6 hover:shadow-md hover:border-terra/20 cursor-default">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                <h3 className="font-display font-bold text-ink dark:text-cream-100">{b.name}</h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full
                                 bg-sage/15 text-sage-dark dark:bg-sage/20 dark:text-sage-light">
                  {b.year}
                </span>
              </div>
              <p className="text-ink-soft dark:text-ink-muted text-sm mb-2">{b.organizer}</p>
              <p className="text-ink-soft dark:text-cream-200/70 text-sm">{b.description}</p>
              {b.certificate && (
                <a
                  href={b.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-3 text-xs font-mono text-terra hover:underline"
                >
                  View Certificate →
                </a>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Education */}
      {tab === 'education' && (
        <div className="space-y-5">
          {profile.education.map((edu, i) => (
            <Card key={i} className="p-6 hover:shadow-md hover:border-terra/20 cursor-default">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                <h3 className="font-display font-bold text-ink dark:text-cream-100">
                  {edu.institution}
                </h3>
                <span className="text-xs font-mono text-ink-muted dark:text-night-border">
                  {edu.startYear} – {edu.endYear}
                </span>
              </div>
              <p className="text-ink-soft dark:text-cream-200/80 text-sm">
                {edu.degree} · {edu.field}
              </p>
              {edu.gpa && (
                <p className="text-xs font-mono text-ink-muted mt-1">GPA: {edu.gpa}</p>
              )}
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
