// Real Telugu film data from TMDB (themoviedb.org), fetched when the site is built.
// Set TMDB_TOKEN (the "API Read Access Token" from your TMDB account settings) to turn it on.
// Without it, or if TMDB can't be reached, the site uses the sample films in src/data/films.ts.
import { sampleReleases, sampleShowing, type Film, type Release } from '../data/films';
import type { Lang } from '../i18n';
import { styleFor } from './art';

const TOKEN = import.meta.env.TMDB_TOKEN || process.env.TMDB_TOKEN;
const REGION = import.meta.env.TMDB_REGION || process.env.TMDB_REGION || 'IN';
const ORIGINAL_LANGUAGE = 'te'; // Telugu films only
const API = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p/w342';

export const usingTmdb = Boolean(TOKEN);

interface TmdbMovie {
  id: number;
  title: string;
  original_title: string;
  genre_ids: number[];
  vote_average: number;
  vote_count: number;
  poster_path: string | null;
  release_date: string;
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { headers: { Authorization: `Bearer ${TOKEN}`, accept: 'application/json' } });
  if (!res.ok) throw new Error(`TMDB ${path} returned ${res.status}`);
  return res.json() as Promise<T>;
}

const day = (offset: number) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);

const cache = new Map<Lang, Promise<{ showing: Film[]; releases: Release[]; live: boolean }>>();

async function load(l: Lang) {
  const fallback = { showing: sampleShowing(l), releases: sampleReleases(l), live: false };
  if (!TOKEN) return fallback;
  console.log(`[tmdb] Loading Telugu films (${l}) from TMDB…`);
  const language = l === 'te' ? 'te-IN' : 'en-IN';
  const base = `/discover/movie?with_original_language=${ORIGINAL_LANGUAGE}&region=${REGION}&language=${language}&include_adult=false`;
  try {
    const [genres, now, upcoming] = await Promise.all([
      get<{ genres: { id: number; name: string }[] }>(`/genre/movie/list?language=${language}`),
      get<{ results: TmdbMovie[] }>(`${base}&sort_by=popularity.desc&release_date.gte=${day(-45)}&release_date.lte=${day(0)}&with_release_type=2%7C3`),
      get<{ results: TmdbMovie[] }>(`${base}&sort_by=primary_release_date.asc&primary_release_date.gte=${day(1)}&primary_release_date.lte=${day(120)}`),
    ]);
    const genre = new Map(genres.genres.map((g) => [g.id, g.name]));
    // Telugu pages show the Telugu title; English pages show the English title.
    const name = (m: TmdbMovie) => (l === 'te' ? m.original_title || m.title : m.title || m.original_title);
    const showing: Film[] = now.results.slice(0, 12).map((m) => ({
      title: name(m),
      genre: genre.get(m.genre_ids[0]) ?? '',
      score: m.vote_count >= 5 ? Math.round(m.vote_average * 10) / 10 : 0,
      posterUrl: m.poster_path ? IMG + m.poster_path : undefined,
      link: `https://www.themoviedb.org/movie/${m.id}`,
      ...styleFor(m.title),
    }));
    const releases: Release[] = upcoming.results.slice(0, 9).map((m) => ({
      date: m.release_date,
      title: name(m),
      kind: genre.get(m.genre_ids[0]) ?? '',
      where: 'theatres',
      link: `https://www.themoviedb.org/movie/${m.id}`,
    }));
    console.log(`[tmdb] ${l}: ${showing.length} in theatres, ${releases.length} upcoming`);
    if (!showing.length && !releases.length) return fallback;
    return { showing: showing.length ? showing : fallback.showing, releases, live: true };
  } catch (err) {
    console.warn(`[tmdb] Could not load movie data, using sample films instead. ${err}`);
    return fallback;
  }
}

/** Films now in theatres and upcoming releases (loaded once per build, per language). */
export function getMovies(l: Lang) {
  if (!cache.has(l)) cache.set(l, load(l));
  return cache.get(l)!;
}
