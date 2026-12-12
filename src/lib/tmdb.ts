// Real movie data from TMDB (themoviedb.org), fetched when the site is built.
// Set TMDB_TOKEN (the "API Read Access Token" from your TMDB account settings) to turn it on.
// Without it, or if TMDB can't be reached, the site uses the sample films in src/data/films.ts.
import { sampleReleases, sampleShowing, type Film, type Release } from '../data/films';
import { styleFor } from './art';

const TOKEN = import.meta.env.TMDB_TOKEN || process.env.TMDB_TOKEN;
const REGION = import.meta.env.TMDB_REGION || process.env.TMDB_REGION || 'US';
const API = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p/w342';

export const usingTmdb = Boolean(TOKEN);

interface TmdbMovie {
  id: number;
  title: string;
  genre_ids: number[];
  vote_average: number;
  poster_path: string | null;
  release_date: string;
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${TOKEN}`, accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`TMDB ${path} returned ${res.status}`);
  return res.json() as Promise<T>;
}

let cache: Promise<{ showing: Film[]; releases: Release[]; live: boolean }> | undefined;

async function load() {
  if (!TOKEN) return { showing: sampleShowing, releases: sampleReleases, live: false };
  try {
    const [genres, now, upcoming] = await Promise.all([
      get<{ genres: { id: number; name: string }[] }>('/genre/movie/list?language=en'),
      get<{ results: TmdbMovie[] }>(`/movie/now_playing?language=en-US&region=${REGION}&page=1`),
      get<{ results: TmdbMovie[] }>(`/movie/upcoming?language=en-US&region=${REGION}&page=1`),
    ]);
    const genreName = new Map(genres.genres.map((g) => [g.id, g.name]));
    const showing: Film[] = now.results.slice(0, 12).map((m) => ({
      title: m.title,
      genre: genreName.get(m.genre_ids[0]) ?? 'Film',
      score: Math.round(m.vote_average * 10) / 10,
      posterUrl: m.poster_path ? IMG + m.poster_path : undefined,
      link: `https://www.themoviedb.org/movie/${m.id}`,
      ...styleFor(m.title),
    }));
    const today = new Date().toISOString().slice(0, 10);
    const releases: Release[] = upcoming.results
      .filter((m) => m.release_date >= today)
      .sort((a, b) => a.release_date.localeCompare(b.release_date))
      .slice(0, 9)
      .map((m) => ({
        date: m.release_date,
        title: m.title,
        kind: genreName.get(m.genre_ids[0]) ?? 'Film',
        where: 'Cinemas',
        link: `https://www.themoviedb.org/movie/${m.id}`,
      }));
    return { showing, releases, live: true };
  } catch (err) {
    console.warn(`[tmdb] Could not load movie data, using sample films instead. ${err}`);
    return { showing: sampleShowing, releases: sampleReleases, live: false };
  }
}

/** Films now showing and upcoming releases (loaded once per build). */
export const getMovies = () => (cache ??= load());
