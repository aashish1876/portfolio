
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
