// Creates a new draft article.
// Usage: npm run new -- "My headline" movies
//        (category is one of: movies, tv, music, celebrity; default movies)
import { existsSync, writeFileSync } from 'node:fs';

const [title, category = 'movies'] = process.argv.slice(2);
const cats = ['movies', 'tv', 'music', 'celebrity'];
if (!title) {
  console.error('Give the headline in quotes, e.g.  npm run new -- "My headline" tv');
  process.exit(1);
}
if (!cats.includes(category)) {
  console.error(`Category must be one of: ${cats.join(', ')}`);
  process.exit(1);
}

const slug = title.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 70);
const file = `src/content/news/${slug}.md`;
if (existsSync(file)) {
  console.error(`${file} already exists.`);
  process.exit(1);
}
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const motifs = ['moon', 'city', 'wave', 'star', 'mic', 'film', 'peak', 'eye'];

writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
description: One or two sentences that sum up the story.
category: ${category}
date: ${today}
author: Reelhouse desk
draft: true
motif: ${motifs[Math.floor(Math.random() * motifs.length)]}
# To use a photo, put it next to this file and uncomment:
# image: ./${slug}.jpg
# imageAlt: What the photo shows
---

Write your story here. Leave a blank line between paragraphs.

## A subheading

Use **bold**, *italic* and [links](https://example.com) as you like.
When it's ready, delete the line "draft: true" above to publish it.
`,
);
console.log(`Created ${file}`);
