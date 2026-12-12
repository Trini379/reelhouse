// Sample films, used when no TMDB key is set (see README).
import type { Motif } from '../config';

export interface Film {
  title: string;
  genre: string;
  score: number; // out of 10
  rating?: string;
  posterUrl?: string; // real poster (from TMDB)
  colors: [string, string, string]; // drawn poster when there is no real one
  motif: Motif;
  link?: string;
}

export interface Release {
  date: string; // YYYY-MM-DD
  title: string;
  kind: string;
  where: 'Cinemas' | 'Streaming';
  link?: string;
}

export const sampleShowing: Film[] = [
  { title: 'Kite Season', genre: 'Animation', rating: 'PG', score: 8.6, colors: ['#0a4f3c', '#2fb37a', '#ffd23f'], motif: 'peak' },
  { title: 'Night Ferry', genre: 'Thriller', rating: '15', score: 7.9, colors: ['#0b1b3a', '#1d4f8f', '#ffe9b0'], motif: 'moon' },
  { title: 'Glass Orchard', genre: 'Drama', rating: '12A', score: 8.2, colors: ['#3d1f00', '#c77d1a', '#fff1c9'], motif: 'eye' },
  { title: 'Signal Lost', genre: 'Sci-fi', rating: '12A', score: 7.4, colors: ['#111827', '#4b2a8c', '#7ef0ff'], motif: 'star' },
  { title: 'Low Tide', genre: 'Romance', rating: 'PG', score: 7.1, colors: ['#0b3d5c', '#2aa0c8', '#ffd6dd'], motif: 'wave' },
  { title: 'The Long Cut', genre: 'Comedy', rating: '15', score: 6.8, colors: ['#5a0d1c', '#e14b5a', '#ffd23f'], motif: 'film' },
  { title: 'Concrete Bloom', genre: 'Musical', rating: 'PG', score: 8.0, colors: ['#2a0f33', '#b3122e', '#ffd23f'], motif: 'mic' },
  { title: 'Downtown', genre: 'Crime', rating: '18', score: 7.6, colors: ['#151a2e', '#3a4b8c', '#ffb347'], motif: 'city' },
];

export const sampleReleases: Release[] = [
  { date: '2026-12-19', title: 'Northern Ember', kind: 'Fantasy epic', where: 'Cinemas' },
  { date: '2026-12-24', title: 'Snowbound Café', kind: 'Holiday comedy', where: 'Streaming' },
  { date: '2026-12-26', title: 'Harbor Lights: the story so far', kind: 'TV special', where: 'Streaming' },
  { date: '2027-01-02', title: 'The Cartographer', kind: 'Period drama', where: 'Cinemas' },
  { date: '2027-01-09', title: 'Voltage', kind: 'Action', where: 'Cinemas' },
  { date: '2027-01-16', title: 'Static Bloom: Live', kind: 'Concert film', where: 'Cinemas' },
];
