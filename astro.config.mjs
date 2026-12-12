// @ts-check
import { defineConfig } from 'astro/config';

// The site's public address, used for links in the RSS feed, WhatsApp shares and social previews.
// If you rename the site on Netlify or add your own domain, change it here
// (or set SITE_URL in Netlify's environment variables, which takes priority).
export default defineConfig({
  site: process.env.SITE_URL || 'https://reelhouse-vjz1.netlify.app',
});
