import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CookieConsentBanner } from '@/components/legal/cookie-consent-banner';
import './globals.css';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://quintech.vercel.app').replace(/\/+$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'QUINTECH TECHNOLOGIES | Engineering the Future',
    template: '%s | QUINTECH TECHNOLOGIES',
  },
  description:
    'QUINTECH TECHNOLOGIES is an innovation-driven technology company focused on developing intelligent digital solutions, AI-powered platforms, and scalable technology products.',
  keywords: [
    'Quintech Technologies',
    'QUINTECH',
    'AI Development Company',
    'Software Development',
    'Artificial Intelligence',
    'Machine Learning',
    'Full-Stack Development',
    'Computer Vision',
    'Enterprise Software India',
    'Technology Company',
  ],
  authors: [{ name: 'QUINTECH TECHNOLOGIES', url: SITE_URL }],
  creator: 'QUINTECH TECHNOLOGIES',
  publisher: 'QUINTECH TECHNOLOGIES',
  alternates: {
    canonical: '/',
  },
  verification: {
    google: '3Nz1rMNw7_mxz99cOzKhtKkR-9WNiVsnU95jXR3EFMo',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'QUINTECH TECHNOLOGIES',
    title: 'QUINTECH TECHNOLOGIES | Engineering the Future',
    description:
      'Innovation-driven technology company building intelligent digital solutions, enterprise software, and AI-powered platforms.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QUINTECH TECHNOLOGIES | Engineering the Future',
    description:
      'Innovation-driven technology company building intelligent digital solutions and AI-powered platforms.',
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

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'QUINTECH TECHNOLOGIES',
      alternateName: 'QUINTECH',
      url: SITE_URL,
      email: 'quintech.info@gmail.com',
      telephone: '+91-90006-31550',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        addressCountry: 'IN',
      },
      description:
        'QUINTECH TECHNOLOGIES is an innovation-driven technology company focused on developing intelligent digital solutions, AI-powered platforms, and scalable technology products.',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'QUINTECH TECHNOLOGIES',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="dark h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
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
