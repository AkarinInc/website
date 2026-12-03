import type { Metadata } from 'next';
import type { Dictionary } from './types';

const configuredEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

if (configuredEmail && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(configuredEmail)) {
  throw new Error('NEXT_PUBLIC_CONTACT_EMAIL must be a valid public email address.');
}

export const site = {
  company: 'Akarin Inc.',
  email: configuredEmail || null,
  projectUrl: 'https://www.project-pigeon.com',
  repositoryUrl: 'https://github.com/Proj-Pigeon/GuEarth',
  photoUrl: 'https://unsplash.com/photos/star-trails-over-silhouetted-trees-at-night-0EggWy3ac68',
  year: new Date().getUTCFullYear(),
};

export function metadataFor(dictionary: Dictionary): Metadata {
  return {
    title: dictionary.meta.title,
    description: dictionary.meta.description,
    robots: { index: false, follow: true },
    icons: { icon: '/favicon.svg' },
    openGraph: {
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      type: 'website',
      locale: dictionary.locale === 'en' ? 'en_US' : 'zh_CN',
      siteName: 'Akarin',
    },
  };
}
