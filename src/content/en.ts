import type { Dictionary } from './types';

export const en = {
  locale: 'en',
  path: '/',
  brand: 'Akarin',
  meta: {
    title: 'Akarin — Software, AI and network services',
    description: 'Akarin Inc. is a technology startup incorporated in Delaware, building across SaaS, AI model services, and network services. Explore GuEarth, our open-source geography project.',
  },
  navigation: { label: 'Main navigation', work: 'Our work', services: 'What we do', about: 'About us', contact: 'Get in touch', menu: 'Open navigation', skip: 'Skip to content' },
  language: { label: '中文 — Change language to Chinese', targetLabel: '中文', targetPath: '/zh/', targetLang: 'zh-CN' },
  theme: { label: 'Choose appearance', light: 'Light', dark: 'Dark', system: 'System' },
  hero: {
    lines: ['Never let waiting', 'become regret.'],
    description: 'We work in computer technology, helping advanced technology become equally accessible worldwide.',
    action: 'See our work',
    secondary: 'More about Akarin',
  },
  project: {
    heading: 'A project of ours',
    category: 'Geography, for learning and teaching',
    name: 'GuEarth',
    secondaryName: '咕咕地球',
    photoCredit: 'Photography: Travis Fish / Unsplash',
    tagline: 'Less memorising.\nMore exploring.',
    description: 'The next generation of AI-powered geography teaching tools, open source on GitHub.',
    owner: 'Developed by Akarin as part of Project Pigeon.',
    website: 'Visit GuEarth',
    source: 'Source on GitHub',
    features: ['Multi-source 3D Earth', 'EOQ AI assistant', 'Geography laboratory', 'Classroom teaching scenes'],
  },
  services: {
    heading: 'What we work on.',
    items: [
      { title: 'Software as a Service', description: 'Building software that is genuinely valuable.' },
      { title: 'AI model services', description: 'Providing advanced, cutting-edge large language models to developers and residents around the world.' },
      { title: 'Network services', description: 'Connecting the world together.' },
    ],
  },
  about: {
    heading: 'A little\nabout Akarin.',
    description: 'We’re a technology startup incorporated in Delaware, United States, mainly providing internet-related services. Our team is made up mostly of Chinese people, with people from all over the world helping to run this great company.',
    legalLabel: 'Company',
    legalValue: 'Akarin Inc.',
    locationLabel: 'Incorporated in',
    locationValue: 'Delaware, United States',
    focusLabel: 'Working in',
    focusValue: 'Software, AI and networks',
  },
  contact: { heading: 'Talk to us.', description: 'For questions about our work or to discuss working together.', action: 'Email Akarin' },
  footer: { description: 'Software, with something to do.', copyright: 'Akarin Inc. All rights reserved.', backToTop: 'Back to top', language: 'Language' },
} satisfies Dictionary;
