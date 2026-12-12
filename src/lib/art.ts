import type { Motif } from '../config';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

let n = 0;

/** A drawn picture (SVG string) in the given colours and motif. */
export function art(colors: readonly string[], motif: Motif, w = 320, h = 200): string {
  const [a, b, c] = colors.map(esc);
  const shapes: Record<Motif, string> = {
    moon: `<circle cx="${w * 0.7}" cy="${h * 0.35}" r="${h * 0.2}" fill="${c}"/><path d="M0 ${h * 0.8} Q${w * 0.3} ${h * 0.55} ${w * 0.6} ${h * 0.75} T${w} ${h * 0.7} V${h} H0z" fill="${b}"/>`,
    city: `<g fill="${b}">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${(i * w) / 7 + 4}" y="${h * (0.35 + ((i * 37) % 5) / 12)}" width="${w / 7 - 8}" height="${h}"/>`).join('')}</g><circle cx="${w * 0.2}" cy="${h * 0.25}" r="${h * 0.1}" fill="${c}"/>`,
    wave: `<circle cx="${w * 0.5}" cy="${h * 0.45}" r="${h * 0.28}" fill="${c}"/><path d="M0 ${h * 0.6} q${w / 8} -${h * 0.15} ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0 V${h} H0z" fill="${b}"/>`,
    star: `<path d="M${w / 2} ${h * 0.15} L${w * 0.56} ${h * 0.4} L${w * 0.8} ${h * 0.42} L${w * 0.6} ${h * 0.56} L${w * 0.68} ${h * 0.82} L${w / 2} ${h * 0.66} L${w * 0.32} ${h * 0.82} L${w * 0.4} ${h * 0.56} L${w * 0.2} ${h * 0.42} L${w * 0.44} ${h * 0.4}z" fill="${c}"/>`,
    mic: `<rect x="${w * 0.44}" y="${h * 0.18}" width="${w * 0.12}" height="${h * 0.4}" rx="${w * 0.06}" fill="${c}"/><rect x="${w * 0.49}" y="${h * 0.58}" width="${w * 0.02}" height="${h * 0.3}" fill="${c}"/><ellipse cx="${w / 2}" cy="${h * 0.9}" rx="${w * 0.14}" ry="${h * 0.04}" fill="${b}"/>`,
    film: `<rect x="0" y="${h * 0.32}" width="${w}" height="${h * 0.36}" fill="${b}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${(i * w) / 12 + 6}" y="${h * 0.35}" width="${w / 12 - 12}" height="${h * 0.06}" fill="${c}"/><rect x="${(i * w) / 12 + 6}" y="${h * 0.59}" width="${w / 12 - 12}" height="${h * 0.06}" fill="${c}"/>`).join('')}`,
    peak: `<path d="M0 ${h} L${w * 0.35} ${h * 0.3} L${w * 0.55} ${h * 0.6} L${w * 0.75} ${h * 0.4} L${w} ${h} z" fill="${b}"/><circle cx="${w * 0.8}" cy="${h * 0.2}" r="${h * 0.08}" fill="${c}"/>`,
    theatre: `<rect x="${w * 0.15}" y="${h * 0.3}" width="${w * 0.7}" height="${h * 0.7}" fill="${b}"/><rect x="${w * 0.3}" y="${h * 0.12}" width="${w * 0.4}" height="${h * 0.22}" fill="${c}"/><rect x="${w * 0.42}" y="${h * 0.62}" width="${w * 0.16}" height="${h * 0.38}" fill="#120609"/>`,
    eye: `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${w * 0.32}" ry="${h * 0.2}" fill="${b}"/><circle cx="${w / 2}" cy="${h / 2}" r="${h * 0.14}" fill="${c}"/><circle cx="${w / 2}" cy="${h / 2}" r="${h * 0.06}" fill="${a}"/>`,
  };
  const id = `g${++n}`;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}" stop-opacity=".85"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>${shapes[motif]}</svg>`;
}

/** A drawn film poster with the title at the top. */
export function poster(title: string, colors: readonly string[], motif: Motif): string {
  const w = 200, h = 300;
  const telugu = /[ఀ-౿]/.test(title);
  const size = telugu ? (title.length > 12 ? 17 : 22) : title.length > 14 ? 16 : title.length > 10 ? 20 : 24;
  const font = telugu ? "Ramabhadra,'Noto Sans Telugu',sans-serif" : 'Anton,Impact,sans-serif';
  return art(colors, motif, w, h).replace(
    '</svg>',
    `<text x="${w / 2}" y="${h * 0.13}" text-anchor="middle" font-family="${font}" font-size="${size}" fill="#fff">${esc(telugu ? title : title.toUpperCase())}</text></svg>`,
  );
}

/** Picks colours and a motif from a title, so pictures stay the same between builds. */
export function styleFor(title: string): { colors: [string, string, string]; motif: Motif } {
  const sets: [string, string, string][] = [
    ['#0a4f3c', '#2fb37a', '#ffd23f'], ['#0b1b3a', '#1d4f8f', '#ffe9b0'], ['#3d1f00', '#c77d1a', '#fff1c9'],
    ['#111827', '#4b2a8c', '#7ef0ff'], ['#0b3d5c', '#2aa0c8', '#ffd6dd'], ['#5a0d1c', '#e14b5a', '#ffd23f'],
    ['#2a0f33', '#b3122e', '#ffd23f'], ['#151a2e', '#3a4b8c', '#ffb347'],
  ];
  const motifs: Motif[] = ['peak', 'moon', 'eye', 'star', 'wave', 'film', 'mic', 'city'];
  let h = 0;
  for (const ch of title) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { colors: sets[h % sets.length], motif: motifs[(h >> 3) % motifs.length] };
}
