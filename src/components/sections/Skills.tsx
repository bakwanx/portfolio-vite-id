// src/components/sections/Skills.tsx

import React from 'react';
import type { SkillGroup } from '../../types';
import { SectionTitle, SectionSubtitle, Badge, Card } from '../ui';

// Warm icon per skill category
const CATEGORY_ICONS: Record<string, string> = {
  Languages:        '💬',
  Frontend:         '🎨',
  Backend:          '⚙️',
  Database:         '🗄️',
  'DevOps & Tools': '🛠️',
};

export function Skills({ skillGroups }: { skillGroups: SkillGroup[] }) {
  return (
    <section id="skills" className="py-20 max-w-5xl mx-auto px-4 sm:px-6">
      <SectionTitle>Skills</SectionTitle>
      <SectionSubtitle>Technologies I work with</SectionSubtitle>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map(group => (
          <Card
            key={group.category}
            className="p-5 hover:shadow-md hover:border-terra/20 transition-all cursor-default"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">
                {CATEGORY_ICONS[group.category] ?? '✦'}
              </span>
              <h3 className="font-sans font-semibold text-sm text-ink dark:text-cream-100">
                {group.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map(skill => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
