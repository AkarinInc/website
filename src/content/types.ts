export type Locale = 'en' | 'zh-CN';

export interface Dictionary {
  locale: Locale;
  path: '/' | '/zh/';
  brand: string;
  meta: { title: string; description: string };
  navigation: { label: string; work: string; services: string; about: string; contact: string; menu: string; skip: string };
  language: { label: string; targetLabel: string; targetPath: '/' | '/zh/'; targetLang: 'en' | 'zh-CN' };
  theme: { label: string; light: string; dark: string; system: string };
  hero: { lines: [string, string]; description: string; action: string; secondary: string };
  project: { heading: string; category: string; name: string; secondaryName: string; tagline: string; description: string; owner: string; openSource: string; website: string; source: string; photoCredit: string; features: [string, string, string, string] };
  services: { heading: string; description: string; items: [{ title: string; description: string }, { title: string; description: string }, { title: string; description: string }] };
  about: { heading: string; description: string; legalLabel: string; legalValue: string; locationLabel: string; locationValue: string; focusLabel: string; focusValue: string };
  contact: { heading: string; description: string; action: string };
  footer: { description: string; copyright: string; backToTop: string; language: string };
}
