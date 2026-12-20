// ─────────────────────────────────────────────────────────────
// src/data/profile.ts
//
// ✏️  EDIT THIS FILE with your real information.
// Every section of the website reads from here automatically.
// ─────────────────────────────────────────────────────────────

import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Farhan Fadhilah',
  title: 'Fullstack Mobile Developer',

  // Put your photo at public/images/avatar.jpg
  avatar: '/images/avatar.jpeg',

  summary:
    'Jakarta-based Fullstack Developer crafting reliable backend architectures and intuitive user interfaces. ' +
    'Committed to clean code standards, seamless developer experience, and AI-enhanced productivity. ' +
    'Open to work opportunities.',

  address: 'Jakarta, Indonesia',
  email: 'farhanfadhilah87@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/farhan-fadhilah-28146111b',
  githubUrl: 'https://github.com/bakwanx',

  // Place your resume PDF at public/resume.pdf
  resumeFile: '/CV Farhan Fadhilah.pdf',

  // ── Education ─────────────────────────────────────────────
  education: [
    {
      institution: 'Universitas Negeri Malang',
      degree: 'Bachelor of Informatics Engineering',
      field: 'Information Systems',
      startYear: '2018',
      endYear: '2022',
      gpa: '3.69 / 4.00',
    },
  ],

  // ── Work Experience ───────────────────────────────────────
  // Most recent first
  workExperience: [
    {
      company: 'PT. HPAI',
      role: 'Fullstack Developer',
      startDate: 'October 2024',
      endDate: 'Present',
      location: 'Jakarta, Indonesia',
      description: 'Building Halmall, an e-commerce, POS, and event ticketing platform with over 38,800 active users',
      highlights: [
        'Seller App (Flutter): Primary developer of the Android and iOS app for POS, product, order, and chat management, including releases to Google Play and the App Store',
        'Seller API (Node.js, TypeScript): Primary developer of the backend for POS checkout, orders, products, and vouchers, with QRIS payment and courier integrations',
        'Event API (Node.js, TypeScript): Primary developer of the ticketing backend, covering checkout, payments, vouchers, and ticket issuance. Built a BullMQ and Redis queue that expires unpaid checkouts to prevent overselling',
        'Marketplace API (Node.js, TypeScript): Built the product, merchant, and chat services, including Typesense search with scheduled index synchronization and Firestore-based chat with push notifications',
        'Customer App (Flutter): Set up the base project and modular architecture, and contributed to modules such as merchant registration, events, referrals, and chat',
        'Implemented Clean Architecture for mobile and backend, enabling separation of concerns and modularization',
        'Used in-memory stores (Redis, Typesense) to improve efficiency, data availability, and response times',
        'Implemented logging to monitor backend services',
        'Integrated native Kotlin and Swift code to support specific mobile SDKs',
      ],
    },
    {
      company: 'PT. Indocyber Global Teknologi',
      role: 'Fullstack Developer',
      startDate: 'September 2023',
      endDate: 'October 2024',
      location: 'Jakarta, Indonesia',
      description: 'Contracted to client BPJS Ketenagakerjaan as a Fullstack Developer',
      highlights: [
        'Assisted in migrating the backend of an existing internal application to Golang using the Fiber framework',
        'Worked with cross-functional teams to enhance and implement features for the new JMO (Jamsostek Mobile) app',
        'Developed and maintained internal applications using Flutter, Golang, and Oracle Database',
        'Monitored the existing JMO app through Firebase Crashlytics and fixed bugs',
        'Designed and implemented a robust MVVM architecture, enabling separation of concerns and end-to-end testing',
        'Integrated native Kotlin and Swift code to support specific mobile SDKs',
        'Implemented Clean Architecture and modularization for a new internal application',
      ],
    },
    {
      company: 'PT. BCA Multifinance',
      role: 'Software Development Analyst (Fullstack)',
      startDate: 'December 2022',
      endDate: 'September 2023',
      location: 'Jakarta, Indonesia',
      description: 'Results-oriented Fullstack Developer with experience working for a financial services company in Indonesia, specializing in building scalable fintech solutions',
      highlights: [
        'Developed and maintained cross-platform mobile applications using Flutter, ensuring a seamless and user-friendly UI/UX for credit applications and payment tracking',
        'Developed and maintained internal applications using PHP, Oracle Forms, Oracle Reports, and Oracle Database',
        'Collaborated with cross-functional teams to enhance existing features and implement new ones',
        'Integrated native Kotlin and Swift code to support specific mobile SDKs',
        'Developed a Flutter mobile application from scratch to support the company’s needs at the BCA Expo event',
        'Integrated Firebase Cloud Messaging (FCM) for push notifications',
      ],
    },
    {
      company: 'PT. Inovasi Utama Nusantara',
      role: 'Researcher & Flutter Developer',
      startDate: 'October 2021',
      endDate: 'November 2022',
      location: 'Malang, Indonesia',
      description: 'Conducted research and developed mobile applications using Flutter for various clients',
      highlights: [
        'Developed and maintained cross-platform mobile applications using Flutter, ensuring a seamless and user-friendly UI/UX for food delivery apps',
        'Integrated Firebase Firestore to provide real-time location and status updates',
        'Integrated Firebase Cloud Messaging (FCM) and Firebase Realtime Database',
      ],
    },
  ],

  // ── Bootcamps ─────────────────────────────────────────────
  bootcamps: [
    {
      name: 'Golang Backend Developer',
      organizer: 'BAZNAS & Alterra Academy',
      year: '2023',
      description: 'Intensive bootcamp covering backend development using Golang, Echo, MySQL, CI/CD, AWS and Docker',
      certificate: '/certificates/alterra_baznas.pdf',
    },
    {
      name: 'Android Kotlin Developer',
      organizer: 'BCA & Binar Academy',
      year: '2022',
      description: 'Intensive bootcamp covering android development using Kotlin, XML, Git, Jetpack Compose and Android Studio',
      certificate: '/certificates/binar_android.pdf',
    },
    {
      name: 'Fullstack Web Development',
      organizer: 'BCA & Binar Academy',
      year: '2022',
      description: 'Intensive bootcamp covering fullstack web development using HTML, CSS, JavaScript, Node.js, Express, and PostgreSQL',
      certificate: '/certificates/binar_fullstack.pdf',
    },
    {
      name: 'Android Java Developer',
      organizer: 'Oorth Academy',
      year: '2019',
      description: 'Intensive bootcamp covering Android development using Java and XML, focusing on building native Android applications.',
      certificate: '/certificates/oorth_android.pdf',
    },

  ],

  // ── Skills ────────────────────────────────────────────────
  skillGroups: [
    {
      category: 'Languages',
      skills: ['Dart', 'Kotlin', 'Swift', 'Go', 'TypeScript', 'JavaScript', 'SQL'],
    },
    {
      category: 'Frontend',
      skills: ['Flutter', 'XML Android', 'SwiftUI', 'Figma'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'Fiber', 'Echo', 'REST API', 'WebSocket', 'Firebase', 'WebRTC', 'TypeORM', 'BullMQ', 'gRPC'],
    },
    {
      category: 'Database',
      skills: ['PostgreSQL', 'MySQL', 'Redis', 'Oracle', 'Typesense'],
    },
    {
      category: 'DevOps & Tools',
      skills: ['Git', 'Docker', 'CI/CD', 'AWS'],
    },
  ],
};
