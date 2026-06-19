import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Otemure Avwoghoke George — Frontend Developer',
  description:
    'Frontend developer based in Lagos, Nigeria, building fast and accessible web interfaces with React, Next.js, and TypeScript.',
  openGraph: {
    title: 'Otemure Avwoghoke George — Frontend Developer',
    description:
      'Frontend developer based in Lagos, Nigeria, building fast and accessible web interfaces with React, Next.js, and TypeScript.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
