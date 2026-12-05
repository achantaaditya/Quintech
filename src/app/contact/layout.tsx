import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with QUINTECH TECHNOLOGIES for AI solutions, enterprise software engineering, partnerships, or project inquiries.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | QUINTECH TECHNOLOGIES',
    description:
      'Get in touch with QUINTECH TECHNOLOGIES for AI solutions, enterprise software engineering, partnerships, or project inquiries.',
    url: '/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
