import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CookieConsentBanner } from '@/components/legal/cookie-consent-banner';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'QUINTECH TECHNOLOGIES | Engineering the Future',
    template: '%s | QUINTECH TECHNOLOGIES',
  },
  description:
    'QUINTECH TECHNOLOGIES is an innovation-driven technology company focused on developing intelligent digital solutions, AI-powered platforms, and scalable technology products.',
  keywords: [
    'Quintech Technologies',
    'AI Development Company',
    'Software Development',
    'Artificial Intelligence',
    'Machine Learning',
    'Full-Stack Development',
    'Computer Vision',
    'Technology Company',
  ],
  authors: [{ name: 'QUINTECH TECHNOLOGIES' }],
  creator: 'QUINTECH TECHNOLOGIES',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'QUINTECH TECHNOLOGIES',
    title: 'QUINTECH TECHNOLOGIES | Engineering the Future',
    description:
      'Innovation-driven technology company building intelligent digital solutions and AI-powered platforms.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QUINTECH TECHNOLOGIES',
    description:
      'Innovation-driven technology company building intelligent digital solutions.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1 pt-16 lg:pt-20">{children}</main>
          <Footer />
          <CookieConsentBanner />
        </ThemeProvider>
      </body>
    </html>
  );
}
