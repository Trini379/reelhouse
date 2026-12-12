// Creates a new draft article.
//
//   npm run new -- "హెడ్‌లైన్ ఇక్కడ" movies te my-story-name
//   npm run new -- "Headline here" movies en my-story-name
//
// 1st: the headline, in quotes
// 2nd: category: movies, boxoffice, ott, music or stars (default movies)
// 3rd: language: te or en (default te)
// 4th: file name in English letters (optional). Use the SAME name for the Telugu and
//      English versions of one story, so the language button links them.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const [title, category = 'movies', lang = 'te', name] = process.argv.slice(2);
const cats = ['movies', 'boxoffice', 'ott', 'music', 'stars'];
const fail = (msg) => { console.error(msg); process.exit(1); };

if (!title) fail('Give the headline in quotes, e.g.  npm run new -- "My headline" movies en');
if (!cats.includes(category)) fail(`Category must be one of: ${cats.join(', ')}`);
if (!['te', 'en'].includes(lang)) fail('Language must be te or en');

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
// Telugu headlines have no English letters to build a file name from, so fall back to the date.
const fromTitle = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 70);
const slug = (name || fromTitle || `story-${today}-${pad(now.getHours())}${pad(now.getMinutes())}`).toLowerCase();

const dir = `src/content/news/${lang}`;
const file = `${dir}/${slug}.md`;
if (existsSync(file)) fail(`${file} already exists.`);
mkdirSync(dir, { recursive: true });

const motifs = ['moon', 'city', 'wave', 'star', 'mic', 'film', 'peak', 'eye'];
const body = lang === 'te'
  ? `మీ కథనం ఇక్కడ రాయండి. పేరాల మధ్య ఒక ఖాళీ లైన్ వదలండి.

## ఉపశీర్షిక

**బోల్డ్**, *ఇటాలిక్*, [లింక్‌లు](https://example.com) వాడొచ్చు.
సిద్ధమయ్యాక పైన ఉన్న "draft: true" లైన్ తీసేయండి.`
  : `Write your story here. Leave a blank line between paragraphs.

## A subheading

Use **bold**, *italic* and [links](https://example.com) as you like.
When it's ready, delete the line "draft: true" above to publish it.`;

writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
description: ${lang === 'te' ? 'కథనాన్ని ఒకటి రెండు వాక్యాల్లో చెప్పండి.' : 'One or two sentences that sum up the story.'}
category: ${category}
date: ${today}
draft: true
motif: ${motifs[Math.floor(Math.random() * motifs.length)]}
# author: Your name
# To use a photo, put it next to this file and uncomment:
# image: ./${slug}.jpg
# imageAlt: What the photo shows
---

${body}
`,
);
console.log(`Created ${file}`);
