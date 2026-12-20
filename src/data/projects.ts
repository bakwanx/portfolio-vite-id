// ─────────────────────────────────────────────────────────────
// src/data/projects.ts
//
// ✏️  EDIT THIS FILE to add or update your projects.
//
// HOW TO ADD A NEW PROJECT:
//   1. Copy one object from below and paste it at the top of the array.
//   2. Give it a unique `id` (used for image folder naming).
//   3. Add images to: public/images/projects/<your-id>/
//   4. Fill in all the fields and save.
//      The site will reflect your changes automatically!
// ─────────────────────────────────────────────────────────────

import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'halmall',
    title: 'Halal E-Commerce',
    description:
      'Halmall is a halal-focused marketplace where users can buy and sell halal food, beverages, and daily necessities. Beyond commerce, the platform also enables users to create and share events, allowing others to discover and enroll in them. The platform has already gained a strong daily user base, and we recently launched the mobile application version to expand accessibility.',
    responsibilities: [
      'Set up the base project and modular architecture of the customer app',
      'Contributed to customer app modules such as merchant registration, events, referrals, and chat',
      'Developed the seller app for POS, product, order, and chat management as the primary developer',
      'Built the product, merchant, and chat services of the marketplace backend',
      'Developed the event ticketing and seller backends as the primary developer',
      'Integrated QRIS payments and courier services',
      'Implemented Typesense product search and push notifications via Firebase Cloud Messaging',
      'Managed app releases to Google Play and the App Store',
    ],
    thumbnail: '/images/projects/halmall/halmall-thumbnail.png',
    images: [
      '/images/projects/halmall/halmall-thumbnail.png',
      '/images/projects/halmall/halmall-visual.png',
    ],
    techStack: ['Flutter', 'Node.js', 'Express.js', 'TypeScript', 'MySQL', 'TypeORM', 'Redis', 'BullMQ', 'Typesense', 'Firebase'],
    links: [
      { label: 'Live Site', url: 'https://halmall.id/', icon: 'web' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=id.halmall.id&referrer=utm_source%3Dapkpure.com', icon: 'playstore' },
      { label: 'App Store', url: 'https://apps.apple.com/id/app/halmall/id6756595812?l=id', icon: 'appstore' },
    ],
    featured: true,
  },
  {
    id: 'bincang-visual',
    title: 'Bincang Visual',
    description:
      'Bincang Visual is a web-based meeting platform built with Flutter and Go. It allows users to create meetings within seconds—no cost, no fees, and no login required. Simply create a new meeting, and you’re ready to go!',
    responsibilities: [
      'Built the entire frontend and backend architecture with Flutter and Go Fiber',
      'Integrated WebRTC for real-time video and audio calls',
      'Implemented WebSocket for real-time messaging and notifications',
      'Monitoring trough log and fix bugs',
      'Implemented BLOC/Cubit State Management',
      'Adjust UI responsiveness for various device',
      'Implemented clean architecture'
    ],
    thumbnail: '/images/projects/bincang-visual/bincang-visual thumbnail.png',
    images: [
      '/images/projects/bincang-visual/bincang-visual thumbnail.png',
      '/images/projects/bincang-visual/bincang-visual visual.png',
    ],
    techStack: ['Flutter', 'WebRTC', 'GO', 'Fiber', 'WebSocket', 'Redis', 'Docker', 'Github Actions'],
    links: [
      { label: 'GitHub', url: 'https://github.com/bakwanx/bincang-visual', icon: 'github' },
      { label: 'Live Site', url: 'https://bincang-visual.cloud/', icon: 'web' },
    ],
    featured: true,
  },
  {
    id: 'jmo',
    title: 'Jamsostek Mobile (JMO)',
    description:
      'JMO or Jamsostek Mobile, is a mobile application developed by BPJS Ketenagakerjaan (the Indonesian social security agency for employment). It serves as a digital platform for accessing and managing BPJS Ketenagakerjaan services, including information about the program, reporting discrepancies, and filing claims. The app aims to provide convenient access to BPJS Ketenagakerjaan services without requiring users to visit a physical branch',
    responsibilities: [
      'Monitoring existing JMO app through Firebase Crashlytics and fix bugs',
      'Collaborate with a cross team to enhance and implement new features',
      'Adjust security configuration',
      'End to end test for new features',
      'Adjust UI responsiveness for various device',
      'SIT and UAT coordination',
      'Making technical documentation for new features',
      'Implemented MVVM architecture'
    ],
    thumbnail: '/images/projects/jmo/JMO thumbnail.png',
    images: [
      '/images/projects/jmo/JMO thumbnail.png',
      '/images/projects/jmo/JMO visual.png',
    ],
    techStack: ['Kotlin', 'XML', 'Firebase', 'Crashlytics'],
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.bpjstku&hl=en', icon: 'playstore' },
    ],
    featured: true
  },
  {
    id: 'hsis',
    title: 'HNI Sales Integration System',
    description:
      'HSIS Mobile is an application to facilitate HNI Stock Agents in managing sales. With this application, The agents can manage sales and activities easier anywhere and anytime! This application is present for HNI HPAI stock agents.',
    responsibilities: [
      'Update all outdated packages',
      'Fix bluetooth printing',
      'Fix UI bugs',
      'Monitoring and fix bugs',
      'Implemented MVVM architecture'
    ],
    thumbnail: '/images/projects/hsis/hsis thumbnail.png',
    images: [
      '/images/projects/hsis/hsis thumbnail.png',
      '/images/projects/hsis/hsis visual.png',
    ],
    techStack: ['Swift', 'REST API', 'UIKit', 'SwiftUI'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/sg/app/hsis-mobile/id1542136779', icon: 'appstore' },
    ],
    featured: true,
  },
];
