/* eslint-disable @next/next/no-head-element -- App Router root documents allow head for a pre-paint theme script. */
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import type { Locale } from '@/content/types';
import { ThemeProvider } from './theme-provider';
import { themeBootstrap } from '@/lib/theme';

const fraunces = localFont({
  src: '../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2',
  variable: '--font-fraunces',
  display: 'swap',
  weight: '100 900',
  adjustFontFallback: 'Times New Roman',
});
const plex = localFont({
  src: '../../node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2',
  variable: '--font-plex',
  display: 'swap',
  weight: '100 700',
});

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${fraunces.variable} ${plex.variable}`} data-brand="akarin" data-style="neutral" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body id="top"><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}
