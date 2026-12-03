import '../globals.css';
import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import { SiteDocument } from '@/components/site-document';
import { metadataFor } from '@/content/site';
import { en } from '@/content/en';

export const metadata = metadataFor(en);
export const viewport: Viewport = {
  width: 'device-width', initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFBFD' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1220' },
  ],
};

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
