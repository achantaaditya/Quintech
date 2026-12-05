import type { Metadata } from 'next';
import TermsAndConditionsPage from '../terms-and-conditions/page';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing the use of QUINTECH TECHNOLOGIES website, digital solutions, products, and enterprise platforms.',
  alternates: {
    canonical: '/terms-and-conditions',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default TermsAndConditionsPage;
