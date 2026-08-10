import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

// ============================================================
// app/layout.tsx — Root layout
// Wraps every page with Inter font + ThemeProvider.
// The "dark" class on <html> is the default; ThemeProvider
// corrects it from the cookie on the client after mount.
// ============================================================

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TruthLens — AI Fact Checker',
  description:
    'Fact-check news claims instantly with AI and live web evidence. Get a verdict, confidence score, and source-backed reasoning.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased
          bg-stone-50 dark:bg-stone-950
          text-stone-900 dark:text-stone-50
          min-h-screen transition-colors duration-200`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
