
import { Project, Skill, Achievement } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'SentinaX Security',
    category: 'Cybersecurity',
    description: 'Advanced vulnerability assessment platform for enterprise networks.',
    longDescription: 'SentinaX is a flagship cybersecurity suite designed to provide real-time monitoring and automated threat detection using AI-driven heuristics. It integrates seamlessly with cloud infrastructures to provide a holistic view of security posture.',
    image: 'https://picsum.photos/seed/cyber/1200/800',
    tags: ['Python', 'Docker', 'React', 'ELK Stack'],
    link: '#'
  },
  {
    id: '2',
    title: 'Lumina UI Kit',
    category: 'Web Development',
    description: 'Premium React component library focusing on accessibility and glassmorphism.',
    longDescription: 'Lumina is a highly opinionated design system built for speed and aesthetics. It features over 50+ accessible components with built-in dark mode support and ultra-smooth Framer Motion transitions.',
    image: 'https://picsum.photos/seed/design/1200/800',
    tags: ['TypeScript', 'Tailwind', 'Framer Motion'],
    link: '#'
  },
  {
    id: '3',
    title: 'Aether Crypt',
    category: 'Cryptography',
    description: 'End-to-end encrypted messaging service with zero-knowledge architecture.',
    longDescription: 'Aether Crypt prioritizes user privacy through decentralized key management and military-grade encryption standards (AES-256-GCM). No user data ever touches the server in unencrypted form.',
    image: 'https://picsum.photos/seed/crypto/1200/800',
    tags: ['WebCrypto API', 'Next.js', 'PostgreSQL'],
    link: '#'
  },
  {
    id: '4',
    title: 'Plan My Trip',
    category: 'AI Travel Planning',
    description: 'AI-powered travel planning web application that helps you discover the best places, restaurants, accommodations, and local insights for any destination.',
    longDescription: 'Plan My Trip is a comprehensive travel planning web application that leverages Google Gemini AI to provide personalized travel recommendations. Simply enter your destination, and get detailed information about places to visit, best restaurants, accommodations, local apps, and essential travel tips. Built as a first-year project at KL University, this application demonstrates modern web development practices, API integration, and AI implementation. Features include Google Sign-In authentication, AI-powered recommendations for places, food, accommodations, travel tips, and local apps, with a beautiful Apple-inspired minimalist design.',
    image: 'https://picsum.photos/seed/travel/1200/800',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Google Gemini API', 'OAuth 2.0'],
    link: 'https://plan-my-tripp.vercel.app'
  },
  {
    id: '5',
    title: 'Weather Forecast',
    category: 'Weather Application',
    description: 'Real-time weather forecasting application with detailed meteorological data and location-based predictions.',
    longDescription: 'Weather Forecast is a modern weather application that provides real-time weather data, forecasts, and detailed meteorological information. The application offers accurate weather predictions, location-based services, and an intuitive user interface for checking current conditions and future forecasts.',
    image: 'https://picsum.photos/seed/weather/1200/800',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Weather API'],
    link: 'https://weatherforcast-ash.vercel.app/weather'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Penetration Testing', category: 'Cybersecurity', level: 90 },
  { name: 'Network Security', category: 'Cybersecurity', level: 85 },
  { name: 'React / Next.js', category: 'Web Development', level: 95 },
  { name: 'TypeScript', category: 'Web Development', level: 90 },
  { name: 'Node.js', category: 'Web Development', level: 80 },
  { name: 'Cloud Infrastructure (AWS)', category: 'Tools', level: 75 },
  { name: 'Docker & K8s', category: 'Tools', level: 80 },
  { name: 'UI/UX Design', category: 'Web Development', level: 85 }
];

export const ACHIEVEMENTS: Achievement[] = [
  { title: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council', date: '2023' },
  { title: 'CompTIA Security+', issuer: 'CompTIA', date: '2022' },
  { title: 'Meta Front-End Developer', issuer: 'Coursera', date: '2023' },
  { title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2021' }
];
