// ─────────────────────────────────────────────────────────────
// src/App.tsx
//
// Root component. Wires everything together.
// The only things imported here are:
//   - the two data files (profile + projects)
//   - the layout components (Navbar, Footer)
//   - the section components
//   - the useDarkMode hook
// ─────────────────────────────────────────────────────────────

import React from 'react';
import { useDarkMode } from './hooks/useDarkMode';
import { profile }     from './data/profile';
import { projects }    from './data/projects';

import { Navbar }     from './components/layout/Navbar';
import { Footer }     from './components/layout/Footer';
import { Hero }       from './components/sections/Hero';
import { About }      from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Projects }   from './components/sections/Projects';
import { Skills }     from './components/sections/Skills';
import { Contact }    from './components/sections/Contact';

export default function App() {
  const [theme, toggleTheme] = useDarkMode();

  return (
    // The 'dark' class is toggled on <html> by useDarkMode.
    // Tailwind reads that class to apply dark: variants everywhere.
    <div className="min-h-screen bg-cream-50 dark:bg-night text-ink dark:text-cream-100
                    font-sans antialiased">

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        resumeFile={profile.resumeFile}
        name={profile.name}
      />

      <main>
        <Hero       profile={profile} />
        <About      profile={profile} />
        <Experience profile={profile} />
        <Projects   projects={projects} />
        <Skills     skillGroups={profile.skillGroups} />
        <Contact    profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
