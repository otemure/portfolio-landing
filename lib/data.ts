export type ProjectStatus = 'live' | 'in-progress';

export interface Project {
  filename: string;
  title: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    filename: 'loan-dashboard.tsx',
    title: 'Fintech loan dashboard',
    description:
      'A dashboard for tracking loan applications, repayment schedules, and borrower risk profiles, built for a fintech use case.',
    status: 'live',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    filename: 'invoice-gen.tsx',
    title: 'Invoice generator',
    description:
      'A tool for creating, previewing, and exporting professional invoices as PDF, with line-item calculations handled client-side.',
    status: 'in-progress',
    stack: ['React', 'TypeScript', 'Tailwind'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    filename: 'portfolio.tsx',
    title: 'This page',
    description:
      'The landing page you are looking at right now — a hand-built portfolio styled after a code editor.',
    status: 'live',
    stack: ['Next.js', 'TypeScript', 'Tailwind'],
    liveUrl: '#',
    repoUrl: '#',
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Head of Operations',
    org: 'SendBaba Internet Solution Ltd',
    period: '2026 — present',
    points: [
      'Lead operations, sales, and business development for an email marketing and transactional email platform serving African businesses.',
      'Run field outreach across Lagos\u2019s financial services sector, producing sales materials and compliance documentation.',
    ],
  },
  {
    role: 'Frontend Developer',
    org: 'Aella Microfinance Bank',
    period: '2022 — 2026',
    points: [
      'Build interfaces with React, Next.js, TypeScript, and Tailwind CSS for client and personal projects.',
      'BSc Computer Science, Federal University of Petroleum Resources.',
    ],
  },
];

export const stack = ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'];
