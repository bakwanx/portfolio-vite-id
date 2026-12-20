// ─────────────────────────────────────────────────────────────
// src/types/index.ts
//
// All TypeScript interfaces live here.
// When you add a new field (e.g. a "blog" link on a project),
// add it to the interface first — TypeScript will tell you
// everywhere else you need to update. This is "clean architecture"
// in practice: one place to change the contract.
// ─────────────────────────────────────────────────────────────

/** Platform icon for a project link */
export type LinkIcon = 'github' | 'web' | 'appstore' | 'playstore';

/** A single link shown on a project card */
export interface ProjectLink {
  label: string;   // e.g. "GitHub", "Live Site"
  url:   string;
  icon:  LinkIcon;
}

/** One project in the Projects section */
export interface Project {
  id:               string;
  title:            string;
  description:      string;        // Short summary on the card
  responsibilities: string[];      // What YOU specifically did
  thumbnail:        string;        // Image path, e.g. '/images/projects/foo/thumb.png'
  images:           string[];      // Additional screenshots
  techStack:        string[];      // ['React', 'Node.js', ...]
  links:            ProjectLink[];
  featured?:        boolean;       // Shown first when true
}

/** One entry in Work Experience */
export interface WorkExperience {
  company:     string;
  role:        string;
  startDate:   string;   // e.g. 'Jan 2022'
  endDate:     string;   // e.g. 'Present'
  location:    string;
  description: string;
  highlights:  string[];
}

/** One bootcamp / short course */
export interface BootcampExperience {
  name:         string;   // Course name
  organizer:    string;
  year:         string;
  description:  string;
  certificate?: string;   // Optional link to certificate PDF
}

/** One education entry */
export interface Education {
  institution: string;
  degree:      string;
  field:       string;
  startYear:   string;
  endYear:     string;
  gpa?:        string;
}

/** A group of skills in one category */
export interface SkillGroup {
  category: string;    // e.g. 'Frontend', 'Languages'
  skills:   string[];
}

/** Your full profile — everything shown on the site */
export interface Profile {
  name:         string;
  title:        string;        // e.g. 'Full Stack Developer'
  avatar:       string;        // Path to your photo in /public
  summary:      string;        // "About me" paragraph
  address:      string;
  email:        string;
  linkedinUrl:  string;
  githubUrl?:   string;
  resumeFile:   string;        // e.g. '/resume.pdf' — place file in /public
  education:         Education[];
  workExperience:    WorkExperience[];
  bootcamps:         BootcampExperience[];
  skillGroups:       SkillGroup[];
}
