// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL to your real address once you have one (e.g. https://reelhouse.netlify.app).
// It is used for links in the RSS feed and for social previews.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
});
