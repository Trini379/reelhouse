// Site-wide settings. Change these to make the site your own.
export const SITE = {
  name: 'Reelhouse',
  tagline: 'Movies, TV, music and the people behind them.',
  description: 'Entertainment news, film reviews, what is showing and what is coming soon.',
  // Shows a "sample content" line in the footer. Set to false once you have replaced the sample articles.
  sampleNotice: true,
};

// News categories. The first part is the URL name, the second is what readers see.
export const CATEGORIES = {
  movies: 'Movies',
  tv: 'TV',
  music: 'Music',
  celebrity: 'Celebrity',
} as const;

export type Category = keyof typeof CATEGORIES;

// Picture styles for articles without a photo. Each article picks one in its front matter.
// 'drivein' is the large drive-in cinema scene from the home page.
export const MOTIFS = ['moon', 'city', 'wave', 'star', 'mic', 'film', 'peak', 'eye', 'drivein'] as const;
export type Motif = (typeof MOTIFS)[number];
