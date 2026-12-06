// Flat line icons (48 × 48, 1.8px strokes) and the hero's zodiac ring.
import { GLYPHS } from './zodiac.js';
import { RASHIS } from '../astro/data.js';

const S = (inner, extra = '') =>
  `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${inner}</svg>`;

export const ICONS = {
  logo: () =>
    `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 8a17 17 0 1 0 10 28A14 14 0 0 1 30 8z" fill="#f6c65b"/><path d="M36 9l1.6 4.2L42 14.8l-4.4 1.6L36 20.6l-1.6-4.2L30 14.8l4.4-1.6z" fill="#fff4d6"/></svg>`,
  sky: () => S('<circle cx="22" cy="26" r="9"/><ellipse cx="22" cy="26" rx="17" ry="5.5" transform="rotate(-18 22 26)"/><path d="M38 7l1.2 3 3 1.2-3 1.2L38 15.4l-1.2-3-3-1.2 3-1.2z" fill="currentColor" stroke="none"/>'),
  shield: () => S('<path d="M24 5l15 6v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z"/><path d="M17 24l5 5 9-10"/>'),
  price: () => S('<path d="M8 22V9h13l19 19-13 13z"/><circle cx="15" cy="15" r="2.4"/><path d="M22 26h9M22 30h9M25 26c3 0 4 1.5 4 2.5S28 31 25 31l5 5"/>'),
  lock: () => S('<rect x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6M24 29v5"/>'),
  moon: () => S('<path d="M30 8a17 17 0 1 0 10 28A14 14 0 0 1 30 8z"/><circle cx="22" cy="26" r="2" fill="currentColor"/><circle cx="16" cy="18" r="1.4" fill="currentColor"/>'),
  match: () => S('<circle cx="18" cy="24" r="10"/><circle cx="30" cy="24" r="10"/><path d="M24 7l1 2.6 2.6 1-2.6 1L24 14.2l-1-2.6-2.6-1 2.6-1z" fill="currentColor" stroke="none"/>'),
  diya: () => S('<path d="M8 28c3 7 9 10 16 10s13-3 16-10z"/><path d="M24 24c-4-3-4-8 0-14 4 6 4 11 0 14z"/><path d="M16 44h16"/>'),
};

export function paintIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    const fn = ICONS[el.dataset.icon];
    if (fn && !el.firstChild) el.innerHTML = fn();
  });
}

/** A thin zodiac ring: two circles, 72 ticks and the twelve glyphs. viewBox -500..500. */
export function zodiacRing() {
  let ticks = '';
  for (let i = 0; i < 72; i++) {
    const a = (i * 5 * Math.PI) / 180;
    const r1 = i % 6 ? 408 : 398;
    ticks += `<line x1="${(Math.sin(a) * r1).toFixed(1)}" y1="${(-Math.cos(a) * r1).toFixed(1)}" x2="${(Math.sin(a) * 416).toFixed(1)}" y2="${(-Math.cos(a) * 416).toFixed(1)}"/>`;
  }
  let glyphs = '';
  RASHIS.forEach((r, i) => {
    const a = ((i * 30 + 15) * Math.PI) / 180;
    const x = Math.sin(a) * 460;
    const y = -Math.cos(a) * 460;
    glyphs += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i * 30 + 15}) scale(1.5) translate(-12 -12)"><path d="${GLYPHS[r.key]}"/></g>`;
  });
  let spokes = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    spokes += `<line x1="${(Math.sin(a) * 416).toFixed(1)}" y1="${(-Math.cos(a) * 416).toFixed(1)}" x2="${(Math.sin(a) * 500).toFixed(1)}" y2="${(-Math.cos(a) * 500).toFixed(1)}"/>`;
  }
  return `<svg viewBox="-505 -505 1010 1010" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" aria-hidden="true">
    <circle r="500"/><circle r="416"/><circle r="300" stroke-dasharray="2 10"/>
    ${ticks}${spokes}<g stroke-width="1.4">${glyphs}</g></svg>`;
}
