// Sample Telugu films, used when no TMDB key is set (see README). All titles are made up.
import type { Motif } from '../config';
import type { Lang } from '../i18n';

type Both = Record<Lang, string>;

export interface Film {
  title: string;
  genre: string;
  score: number; // out of 10; 0 hides it
  rating?: string; // CBFC certificate
  posterUrl?: string; // real poster (from TMDB)
  colors: [string, string, string]; // drawn poster when there is no real one
  motif: Motif;
  link?: string;
}

export interface Release {
  date: string; // YYYY-MM-DD
  title: string;
  kind: string;
  where: 'theatres' | 'ott';
  link?: string;
}

const films: (Omit<Film, 'title' | 'genre'> & { title: Both; genre: Both })[] = [
  { title: { te: 'పతంగుల పండుగ', en: 'Pathangula Panduga' }, genre: { te: 'యానిమేషన్', en: 'Animation' }, rating: 'U', score: 8.6, colors: ['#0a4f3c', '#2fb37a', '#f2b705'], motif: 'peak' },
  { title: { te: 'అర్ధరాత్రి రైలు', en: 'Ardharathri Railu' }, genre: { te: 'థ్రిల్లర్', en: 'Thriller' }, rating: 'U/A', score: 7.9, colors: ['#0b1b3a', '#1d4f8f', '#ffe9b0'], motif: 'moon' },
  { title: { te: 'మామిడి తోట', en: 'Mamidi Thota' }, genre: { te: 'డ్రామా', en: 'Drama' }, rating: 'U', score: 8.2, colors: ['#3d1f00', '#c77d1a', '#fff1c9'], motif: 'eye' },
  { title: { te: 'చివరి సందేశం', en: 'Chivari Sandesham' }, genre: { te: 'సైన్స్ ఫిక్షన్', en: 'Sci-fi' }, rating: 'U/A', score: 7.4, colors: ['#111827', '#4b2a8c', '#7ef0ff'], motif: 'star' },
  { title: { te: 'అలల మీద', en: 'Alala Meeda' }, genre: { te: 'ప్రేమకథ', en: 'Romance' }, rating: 'U', score: 7.1, colors: ['#0b3d5c', '#2aa0c8', '#ffd6dd'], motif: 'wave' },
  { title: { te: 'లాంగ్ డ్రైవ్', en: 'Long Drive' }, genre: { te: 'కామెడీ', en: 'Comedy' }, rating: 'U/A', score: 6.8, colors: ['#5a0d1c', '#e14b5a', '#f2b705'], motif: 'film' },
  { title: { te: 'డప్పు కొట్టి', en: 'Dappu Kotti' }, genre: { te: 'మాస్ ఎంటర్‌టైనర్', en: 'Mass entertainer' }, rating: 'U/A', score: 8.0, colors: ['#5c0a12', '#b3122e', '#f2b705'], motif: 'mic' },
  { title: { te: 'ఓల్డ్ సిటీ', en: 'Old City' }, genre: { te: 'క్రైమ్', en: 'Crime' }, rating: 'A', score: 7.6, colors: ['#151a2e', '#3a4b8c', '#ffb347'], motif: 'city' },
];

const releases: (Omit<Release, 'title' | 'kind'> & { title: Both; kind: Both })[] = [
  { date: '2026-12-19', title: { te: 'కొత్త వెలుగు', en: 'Kotha Velugu' }, kind: { te: 'ఫ్యామిలీ డ్రామా', en: 'Family drama' }, where: 'theatres' },
  { date: '2026-12-25', title: { te: 'చలి కాలం', en: 'Chali Kalam' }, kind: { te: 'రొమాంటిక్ కామెడీ', en: 'Romantic comedy' }, where: 'ott' },
  { date: '2027-01-01', title: { te: 'కాలం చెప్పిన కథ', en: 'Kaalam Cheppina Katha' }, kind: { te: 'పీరియడ్ డ్రామా', en: 'Period drama' }, where: 'theatres' },
  { date: '2027-01-12', title: { te: 'రంగోలి', en: 'Rangoli' }, kind: { te: 'సంక్రాంతి ఫ్యామిలీ ఎంటర్‌టైనర్', en: 'Sankranti family entertainer' }, where: 'theatres' },
  { date: '2027-01-14', title: { te: 'సింహపురి రక్షకుడు', en: 'Simhapuri Rakshakudu' }, kind: { te: 'యాక్షన్', en: 'Action' }, where: 'theatres' },
  { date: '2027-01-23', title: { te: 'డప్పు కొట్టి', en: 'Dappu Kotti' }, kind: { te: 'ఓటీటీ ప్రీమియర్', en: 'OTT premiere' }, where: 'ott' },
];

export const sampleShowing = (l: Lang): Film[] => films.map((f) => ({ ...f, title: f.title[l], genre: f.genre[l] }));
export const sampleReleases = (l: Lang): Release[] => releases.map((r) => ({ ...r, title: r.title[l], kind: r.kind[l] }));
