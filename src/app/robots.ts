import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://quintech.vercel.app';

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/services', '/about', '/team', '/careers', '/contact', '/privacy-policy', '/terms'],
        disallow: [
          '/admin/',
          '/api/',
          '/dashboard/',
          '/account/',
          '/settings/',
          '/verify-email',
          '/unauthorized',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
