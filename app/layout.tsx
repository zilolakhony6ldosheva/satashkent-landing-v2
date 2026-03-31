import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "SATashkent - Central Asia's #1 College Prep Community",
  description: 'SATashkent landing page rebuilt in a structured Next.js project.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/css2" />
      </head>
      <body>{children}</body>
    </html>
  );
}
