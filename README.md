# Reelhouse

A movies, news and entertainment website built with [Astro](https://astro.build).
It builds to plain HTML files, so it's fast and free to host.

## Run it on your computer

Open a terminal in this folder, then:

```powershell
npm install
npm run dev
```

Open http://localhost:4321. The page reloads by itself whenever you save a file.

## Write a new article

```powershell
npm run new -- "Your headline here" movies
```

Categories: `movies`, `tv`, `music`, `celebrity`. This creates a file in `src/content/news/`.
Open it, write the story under the `---` lines, and delete `draft: true` when it's ready.
Drafts show while you run `npm run dev`, but never on the live site.

**Adding a photo:** put the image (JPG/PNG/WebP) next to the article file and add these lines to the top section:

```yaml
image: ./my-photo.jpg
imageAlt: What the photo shows
```

Astro resizes and compresses the photo for you. Without a photo, a drawn picture is used; pick its style with `motif:` (`moon`, `city`, `wave`, `star`, `mic`, `film`, `peak`, `eye`, `drivein`) and its colours with `colors:`.

**Front page story:** add `featured: true` to one article. Otherwise the newest article is used.

**Reviews** work the same way, in `src/content/reviews/` (copy an existing one).

## Make it yours

- Site name, tagline and the "sample content" notice: `src/config.ts`
- Colours and fonts: `src/styles/global.css` (the colours are at the top)
- Header and footer: `src/layouts/Base.astro`
- Delete the sample articles in `src/content/news/` and `src/content/reviews/` once you have your own, and set `sampleNotice: false`.

## Real movie data (optional)

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/signup).
2. In account settings → API, request an API key, then copy the **API Read Access Token**.
3. Copy `.env.example` to `.env` and paste the token after `TMDB_TOKEN=`.

"Now showing" and "Coming soon" then use real films and posters, refreshed each time the site is built.
The footer shows the attribution TMDB requires. Without a token, the sample films in `src/data/films.ts` are used.

## Newsletter sign-ups (optional)

Sign up for a newsletter service such as Buttondown or Mailchimp, copy its embed form's address,
and set `PUBLIC_NEWSLETTER_ACTION` in `.env` (and in your host's settings, below).

## Put it online (free)

The easiest way is **Netlify** or **Vercel**, connected to GitHub:

1. Create a free [GitHub](https://github.com) account and a new empty repository.
2. In this folder:
   ```powershell
   git init
   git add .
   git commit -m "First version of Reelhouse"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/reelhouse.git
   git push -u origin main
   ```
3. On [Netlify](https://app.netlify.com) choose **Add new site → Import an existing project**, pick the repository.
   Build command `npm run build`, publish directory `dist` (Netlify usually fills these in).
4. Under **Site configuration → Environment variables**, add `TMDB_TOKEN`, `SITE_URL` and anything else from your `.env`.

From then on, every time you push a change to GitHub, the site rebuilds and updates by itself.
To refresh movie listings daily without new articles, add a Netlify "build hook" and call it on a schedule.

You can also connect your own domain name in Netlify's **Domain management**.

## What's where

```
src/
  config.ts           site name, categories
  content/news/       articles (Markdown)
  content/reviews/    reviews (Markdown)
  data/films.ts       sample films used without TMDB
  lib/tmdb.ts         real movie data
  components/         cards, posters, sign-up form...
  layouts/Base.astro  header and footer for every page
  pages/              one file per page or page type
  styles/global.css   all the styling
scripts/new-article.mjs
```
