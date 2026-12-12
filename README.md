# Tera Kaburlu · తెర కబుర్లు

A Telugu cinema news website in **Telugu and English**, built with [Astro](https://astro.build).
It builds to plain HTML files, so it's fast and free to host.

- Telugu pages live at `/te/...` (the main address opens these)
- English pages live at `/en/...`
- Every page has a **తెలుగు / English** button that opens the same page in the other language.

## Run it on your computer

Open a terminal in this folder, then:

```powershell
npm install
npm run dev
```

Open http://localhost:4321. The page reloads by itself whenever you save a file.

## Write a new article

Telugu:

```powershell
npm run new -- "మీ హెడ్‌లైన్ ఇక్కడ" movies te my-story
```

English version of the same story (use the **same last word**, the file name):

```powershell
npm run new -- "Your headline here" movies en my-story
```

- Categories: `movies`, `boxoffice`, `ott`, `music`, `stars`
- The file name (`my-story`) must use English letters. Giving the Telugu and English versions the
  same file name links them, so the language button jumps between them. A story can also exist in one language only.
- Files go in `src/content/news/te/` and `src/content/news/en/`. Open the file, write under the `---` lines,
  and delete `draft: true` when it's ready. Drafts show while you run `npm run dev`, but never on the live site.

**Adding a photo:** put the image (JPG/PNG/WebP) next to the article file and add these lines to the top section:

```yaml
image: ./my-photo.jpg
imageAlt: What the photo shows
```

Without a photo, a drawn picture is used: pick its style with `motif:` (`moon`, `city`, `wave`, `star`, `mic`, `film`, `peak`, `eye`, `theatre`) and its colours with `colors:`.

**Front page story:** add `featured: true` to one article in each language. Otherwise the newest is used.

**Reviews** work the same way, in `src/content/reviews/te/` and `src/content/reviews/en/` (copy an existing one).
`rating` is the CBFC certificate: `U`, `U/A` or `A`.

## Make it yours

- Site name (both languages) and the "sample content" notice: `src/config.ts`
- Category names: `src/config.ts`
- Every menu, button and label in both languages: `src/i18n.ts`
- Colours and fonts: `src/styles/global.css` (colours at the top; Telugu uses Ramabhadra and Noto Sans Telugu)
- Delete the sample articles and reviews once you have your own, and set `sampleNotice: false`.

## Real Telugu film data (optional)

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/signup).
2. In account settings → API, request an API key, then copy the **API Read Access Token**.
3. Copy `.env.example` to `.env` and paste the token after `TMDB_TOKEN=`. Also add it in Netlify (below).

"Now in theatres" and "Coming soon" then show real **Telugu** films (TMDB original language `te`, region `IN`)
with posters, using Telugu titles on Telugu pages and English titles on English pages.
They refresh each time the site is built. Without a token, the sample films in `src/data/films.ts` are used.

## Newsletter sign-ups (optional)

Sign up for a newsletter service such as Buttondown or Mailchimp, copy its embed form's address,
and set `PUBLIC_NEWSLETTER_ACTION` in `.env` and in Netlify.

## Put it online (Netlify)

The project is on GitHub at https://github.com/Trini379/reelhouse.

1. Open https://app.netlify.com/start, click **GitHub**, pick **reelhouse**.
2. On "We set up reelhouse for you", add **SITE_URL** with the address it shows (e.g. `https://reelhouse-tx77.netlify.app`).
3. Click **Start building**, and keep the page open until you land on the project's page and the deploy says **Published**.

After that, every change pushed to GitHub rebuilds and updates the site by itself.
You can rename the address under **Project configuration → Change project name**, or connect your own domain under **Domain management**.

To publish your changes:

```powershell
git add -A
git commit -m "Describe what you changed"
git push
```

## What's where

```
src/
  config.ts            site name, categories
  i18n.ts              all fixed text in Telugu and English
  content/news/te|en/  articles (Markdown)
  content/reviews/te|en/ reviews (Markdown)
  data/films.ts        sample films used without TMDB
  lib/tmdb.ts          real Telugu film data
  components/          cards, posters, theatre picture, sign-up form...
  layouts/Base.astro   header, language switch and footer for every page
  pages/[lang]/        every page, built once for /te and once for /en
  styles/global.css    all the styling
scripts/new-article.mjs
```
