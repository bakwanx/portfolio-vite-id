// src/components/sections/Projects.tsx

import React, { useState } from 'react';
import type { Project } from '../../types';
import { SectionTitle, SectionSubtitle, Badge, Card, ExternalLink } from '../ui';

// ── Icon for project links ────────────────────────────────────
function LinkIcon({ icon }: { icon: Project['links'][0]['icon'] }) {
  if (icon === 'github')
    return (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    );
  if (icon === 'playstore')
    return (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M3.18 23.76c.3.17.65.2.97.08l11.65-6.74-2.6-2.6L3.18 23.76zm-1.14-1.1V1.34L13.13 12 2.04 22.66zM20.6 10.4l-2.49-1.44-2.93 2.93 2.93 2.93 2.51-1.45c.72-.42.72-1.56-.02-1.97zM4.15.16c-.32-.12-.67-.09-.97.08l11 9.86 2.6-2.6L4.15.16z" />
      </svg>
    );
  if (icon === 'appstore')
    return (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    );
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth="2" />
      <path strokeWidth="2" d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
    </svg>
  );
}

// ── Project card ──────────────────────────────────────────────
function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group text-left w-full"
    >
      <Card className="overflow-hidden hover:shadow-lg hover:border-terra/30 hover:-translate-y-1 transition-all duration-300">
        {/* Thumbnail */}
        <div className="relative h-48 overflow-hidden bg-cream-100 dark:bg-night-border">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => {
              (e.target as HTMLImageElement).src =
                `https://via.placeholder.com/600x300/f4e9d0/c96a3a?text=${encodeURIComponent(project.title)}`;
            }}
          />
          {project.featured && (
            <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-mono
                             bg-terra text-white shadow-sm">
              ✦ Featured
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-display font-bold text-ink dark:text-cream-100 mb-2
                         group-hover:text-terra transition-colors">
            {project.title}
          </h3>
          <p className="text-ink-soft dark:text-ink-muted text-sm leading-relaxed mb-4 line-clamp-2">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map(t => <Badge key={t}>{t}</Badge>)}
            {project.techStack.length > 3 && (
              <span className="text-xs text-ink-muted font-mono self-center">
                +{project.techStack.length - 3}
              </span>
            )}
          </div>
        </div>
      </Card>
    </button>
  );
}

// ── Project detail modal ──────────────────────────────────────
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4
                 bg-ink/60 dark:bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-cream-50 dark:bg-night-card
                   border border-cream-200 dark:border-night-border
                   rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl
                   max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center
                     bg-cream-100 dark:bg-night text-ink-soft dark:text-ink-muted
                     hover:text-terra transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="2" strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Drag handle on mobile */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-cream-200 dark:bg-night-border" />
        </div>

        <div className="p-6">
          {/* Image gallery */}
          {project.images.length > 0 && (
            <div className="mb-6">
              <div className="rounded-2xl overflow-hidden bg-cream-100 dark:bg-night">
                <img
                  src={project.images[activeImg]}
                  alt={`${project.title} screenshot`}
                  className="w-full object-cover max-h-70"
                  onError={e => {
                    (e.target as HTMLImageElement).src =
                      `https://via.placeholder.com/800x400/f4e9d0/c96a3a?text=${encodeURIComponent(project.title)}`;
                  }}
                />
              </div>
              {project.images.length > 1 && (
                <div className="flex gap-2 mt-2">
                  {project.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition-colors flex-shrink-0
                                  ${activeImg === i ? 'border-terra' : 'border-transparent'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Title */}
          <h2 className="font-display font-bold text-2xl text-ink dark:text-cream-100 mb-3">
            {project.title}
          </h2>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.map(t => <Badge key={t}>{t}</Badge>)}
          </div>

          {/* Description */}
          <p className="text-ink-soft dark:text-cream-200/80 text-sm leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Responsibilities */}
          <h4 className="font-display font-bold text-ink dark:text-cream-100 mb-2">
            My Responsibilities
          </h4>
          <ul className="space-y-2 mb-6">
            {project.responsibilities.map((r, i) => (
              <li key={i} className="flex gap-2 text-sm text-ink-soft dark:text-ink-muted">
                <span className="text-terra flex-shrink-0 mt-0.5">✦</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>

          {/* Links */}
          <div className="flex flex-wrap gap-2">
            {project.links.map(link => (
              <ExternalLink
                key={link.url}
                href={link.url}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-sans
                           border border-cream-200 dark:border-night-border
                           text-ink-soft dark:text-ink-muted
                           hover:border-terra hover:text-terra transition-all"
              >
                <LinkIcon icon={link.icon} />
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────
export function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  const sorted = [...projects].sort((a, b) =>
    a.featured === b.featured ? 0 : a.featured ? -1 : 1
  );

  return (
    <section id="projects" className="py-20 max-w-5xl mx-auto px-4 sm:px-6">
      <SectionTitle>Projects</SectionTitle>
      <SectionSubtitle>Things I've built</SectionSubtitle>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map(p => (
          <ProjectCard key={p.id} project={p} onClick={() => setSelected(p)} />
        ))}
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
