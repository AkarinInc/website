import '../globals.css';
import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import { SiteDocument } from '@/components/site-document';
import { metadataFor } from '@/content/site';
import { zhCN } from '@/content/zh-CN';

export const metadata = metadataFor(zhCN);
export const viewport: Viewport = {
  width: 'device-width', initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFBFD' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1220' },
  ],
};

export default function ChineseLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="zh-CN">{children}</SiteDocument>;
}
