// Site-wide settings. Change these to make the site your own.
import type { Lang } from './i18n';

export const SITE = {
  name: { te: 'తెర కబుర్లు', en: 'Tera Kaburlu' } as Record<Lang, string>,
  // Shows a "sample content" line in the footer. Set to false once you have replaced the sample articles.
  sampleNotice: true,
};

// News categories: the URL name, then what readers see in each language.
export const CATEGORIES = {
  movies: { te: 'సినిమా', en: 'Movies' },
  boxoffice: { te: 'బాక్సాఫీస్', en: 'Box office' },
  ott: { te: 'ఓటీటీ', en: 'OTT' },
  music: { te: 'సంగీతం', en: 'Music' },
  stars: { te: 'తారలు', en: 'Stars' },
} as const;

export type Category = keyof typeof CATEGORIES;

// Picture styles for articles without a photo. Each article picks one in its front matter.
// 'theatre' is the big single-screen cinema scene from the front page.
export const MOTIFS = ['moon', 'city', 'wave', 'star', 'mic', 'film', 'peak', 'eye', 'theatre'] as const;
export type Motif = (typeof MOTIFS)[number];
