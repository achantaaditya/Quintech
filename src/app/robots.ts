import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://quintech.vercel.app').replace(
    /\/+$/,
    ''
  );

  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/services',
          '/about',
          '/team',
          '/careers',
          '/contact',
          '/privacy-policy',
          '/terms-and-conditions',
          '/cookie-policy',
        ],
        disallow: [
          '/admin/',
          '/api/',
          '/dashboard/',
          '/account/',
          '/settings/',
          '/start-project/',
          '/solutions/',
          '/products/',
          '/projects/',
          '/login',
          '/signup',
          '/forgot-password',
          '/reset-password',
          '/verify-email',
          '/unauthorized',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
