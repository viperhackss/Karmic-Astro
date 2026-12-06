// Daily rashiphal: twelve sign buttons and one reading. It moves through the
// signs on its own until the visitor picks theirs.
import { RASHIS } from '../astro/data.js';
import { dailyHoroscope } from '../astro/horoscope.js';
import { glyphIcon } from '../art/zodiac.js';

const ordinal = (n) => n + (['th', 'st', 'nd', 'rd'][((n % 100) - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th');

export function initHoroscope({ reduced }) {
  const signs = document.querySelector('[data-signs]');
  const card = document.querySelector('[data-reading]');
  signs.innerHTML = RASHIS.map(
    (r, i) => `<button role="tab" aria-selected="false" data-i="${i}">${glyphIcon(r.key)}<span>${r.en}</span></button>`,
  ).join('');
  const buttons = [...signs.children];
  let active = -1;

  function show(i) {
    active = i;
    buttons.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    const h = dailyHoroscope(i);
    const r = h.rashi;
    card.innerHTML = `
      <div class="reading-head"><span class="glyph">${glyphIcon(r.key)}</span><div><h3>${r.en} <span class="deva">${r.hi}</span></h3><p>${r.dates}</p></div></div>
      <p class="transit">Moon in ${h.moonRashi.sa} · your ${ordinal(h.house)} house</p>
      <p class="summary">${h.summary}</p>
      <dl class="areas"><div><dt>Love</dt><dd>${h.love}</dd></div><div><dt>Career</dt><dd>${h.career}</dd></div><div><dt>Health</dt><dd>${h.health}</dd></div></dl>
      <p class="lucky">Lucky colour <b>${h.luckyColor}</b> · Number <b>${h.luckyNumber}</b></p>`;
    card.classList.remove('swap');
    void card.offsetWidth;
    card.classList.add('swap');
  }

  // Open on the sign for today's date (Western ranges, as listed).
  const now = new Date();
  const md = (now.getMonth() + 1) * 100 + now.getDate();
  const starts = [321, 420, 521, 621, 723, 823, 923, 1023, 1122, 1222, 120, 219];
  let start = 9;
  starts.forEach((s, i) => {
    const next = starts[(i + 1) % 12];
    if (s < next ? md >= s && md < next : md >= s || md < next) start = i;
  });
  show(start);

  // Auto-advance while visible; stop for good once the visitor chooses.
  let auto = !reduced;
  let visible = false;
  let paused = false;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 }).observe(card);
  card.addEventListener('pointerenter', () => (paused = true));
  card.addEventListener('pointerleave', () => (paused = false));
  setInterval(() => {
    if (auto && visible && !paused && !document.hidden) show((active + 1) % 12);
  }, 6000);
  signs.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    auto = false;
    show(Number(b.dataset.i));
  });
}
