import type { Project } from '../types/portfolio';

/**
 * Single source of truth for portfolio case studies.
 * Add new projects here — the Work tunnel grid and `/work/:slug` case-study
 * pages automatically update without touching any UI component.
 */
export const projects: Project[] = [
  {
    slug: 'brahma-23',
    index: '01',
    title: "BRAHMA '23 EVENT WEBSITE",
    shortTitle: "BRAHMA '23",
    category: 'WEB DESIGN · EVENT PLATFORM',
    year: '2023',
    role: 'Front-End Developer',
    tagline: 'Responsive digital hub for Adi Shankara Institute’s flagship tech & cultural festival.',
    overview:
      "Designed and developed a responsive, user-friendly website showcasing comprehensive event information, schedules, and festival highlights for Brahma '23 — Adi Shankara Institute of Engineering & Technology's college tech and cultural fest.",
    problem:
      'Students, guests, and festival participants needed one fast, mobile-friendly destination to discover tech competitions, cultural events, and key festival details across desktop and phone screens.',
    approach: [
      'Structured clear information architecture so visitors could browse festival categories and event details quickly.',
      'Built responsive layouts tailored for mobile-first student traffic without compromising desktop visual energy.',
      'Focused on crisp visual hierarchy, intuitive navigation, and fast initial load times for high-burst event traffic.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX'],
    highlights: [
      { label: 'TYPE', value: 'College Tech & Cultural Fest' },
      { label: 'ROLE', value: 'Front-End Developer' },
      { label: 'FOCUS', value: 'Mobile-First Event Discovery' },
      { label: 'INSTITUTE', value: 'ASIET, Kalady' },
    ],
    coverKey: 'brahma-hero',
    coverIsConceptVisual: true,
    accentHex: '#3b82f6',
    gallery: [
      {
        id: 'brahma-hero',
        caption: "Concept showcase visual for the Brahma '23 festival web experience (replace anytime with live captures in assets/projects/).",
        aspect: 'video',
        imageKey: 'brahma-hero',
        isConceptVisual: true,
      },
      {
        id: 'brahma-modules',
        caption: 'Information architecture covering festival highlights, category navigation, and participant event details.',
        aspect: 'wide',
        mockKind: 'brahma-modules',
      },
      {
        id: 'brahma-responsive',
        caption: 'Responsive viewport adaptability across mobile, tablet, and widescreen festival visitors.',
        aspect: 'wide',
        mockKind: 'brahma-responsive',
      },
    ],
  },
  {
    slug: 'song-recommending-chatbot',
    index: '02',
    title: 'SONG RECOMMENDING CHAT BOT',
    shortTitle: 'SONG BOT AI',
    category: 'REACT APP · AI INTERACTION',
    year: '2023',
    role: 'React Developer',
    tagline: 'Interactive React messaging web app delivering AI-driven song recommendations.',
    overview:
      'Developed a responsive, user-friendly messaging web application using React featuring an integrated AI-powered bot that recommends songs dynamically based on user interactions and listening preferences.',
    problem:
      'Traditional music discovery relies heavily on scrolling static playlists. The goal was to make finding the right song feel conversational, instant, and tailored to a user’s mood or prompt.',
    approach: [
      'Engineered a clean, component-driven messaging interface in React for smooth real-time prompt and reply flows.',
      'Integrated conversational preference capture so recommendations adapt naturally to user input and mood cues.',
      'Optimized the layout for effortless use across both mobile messaging viewports and desktop screens.',
    ],
    techStack: ['React JS', 'JavaScript', 'CSS3', 'AI Chat Integration', 'Responsive UI'],
    highlights: [
      { label: 'TYPE', value: 'Conversational Web App' },
      { label: 'ROLE', value: 'React Developer' },
      { label: 'CORE', value: 'AI-Powered Music Discovery' },
      { label: 'UI', value: 'Responsive Messaging Interface' },
    ],
    coverKey: 'song-bot-hero',
    coverIsConceptVisual: true,
    accentHex: '#38bdf8',
    gallery: [
      {
        id: 'song-bot-hero',
        caption: 'Concept showcase visual for the Song Recommending Chat Bot React interface (replace anytime with live captures in assets/projects/).',
        aspect: 'video',
        imageKey: 'song-bot-hero',
        isConceptVisual: true,
      },
      {
        id: 'song-flow',
        caption: 'Conversational prompt → intent matching → curated track recommendation pipeline.',
        aspect: 'wide',
        mockKind: 'song-flow',
      },
      {
        id: 'song-architecture',
        caption: 'Component-based React architecture supporting clean message state and scalable recommendation modules.',
        aspect: 'wide',
        mockKind: 'song-architecture',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
