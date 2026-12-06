import './fonts.js';
import './styles/site.css';

import { paintIcons, zodiacRing } from './art/icons.js';
import { livePositions } from './astro/live.js';
import { panchang } from './astro/panchang.js';
import { dailyHoroscope } from './astro/horoscope.js';
import { RASHIS } from './astro/data.js';
import { STORIES } from './data/stories.js';
import { initHoroscope } from './sections/horoscope.js';
import { initAstrologers, ASTROLOGERS } from './sections/astrologers.js';
import { initKundli } from './sections/kundli.js';
import { bust } from './puppet/costumes.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

paintIcons();
document.querySelector('[data-ring]').innerHTML = zodiacRing();

// The sky right now: a slow, self-running ticker (content doubled for a seamless loop).
const sky = document.querySelector('[data-sky]');
const items = livePositions()
  .map((g) => `<span class="sky-item"><i style="background:${g.color}"></i><b>${g.name}</b> in ${g.rashi.sa} ${Math.floor(g.degree)}°${g.retro ? ' <em>℞</em>' : ''}</span>`)
  .join('');
sky.innerHTML = items + items;

initHoroscope({ reduced });
initAstrologers();
initKundli();

// Panchang card.
const p = panchang(new Date());
const t = (d) => new Date(d.getTime() + 5.5 * 3600000).toISOString().slice(11, 16);
document.querySelector('[data-panchang-list]').innerHTML = `
  <div><dt>Tithi</dt><dd>${p.tithi.paksha} ${p.tithi.name}</dd></div>
  <div><dt>Nakshatra</dt><dd>${p.nakshatra.name}</dd></div>
  <div><dt>Sunrise · Sunset</dt><dd>${t(p.sunrise)} · ${t(p.sunset)}</dd></div>`;

// Stories.
document.querySelector('[data-quotes]').innerHTML = STORIES.map(
  (s) => `<figure class="card quote reveal"><blockquote>${s.text}</blockquote><figcaption><b>${s.name}</b> ${s.meta}</figcaption></figure>`,
).join('');

// App preview.
const h = dailyHoroscope(RASHIS.indexOf(p.sunRashi));
document.querySelector('[data-phone]').innerHTML = `
  <p class="ps-date">${p.tithi.paksha} ${p.tithi.name}</p>
  <p class="ps-hello">Namaste, Aarav</p>
  <div class="ps-card"><small>${h.rashi.en} today</small><p>${h.summary}</p></div>
  <p class="ps-title">Online now</p>
  <div class="ps-row">${ASTROLOGERS.slice(0, 3).map((a) => `<span class="ps-av" style="--hue:${a.hue}">${bust(a.look)}</span>`).join('')}</div>
  <div class="ps-card"><small>Panchang</small><p>${p.nakshatra.name} nakshatra · ${p.yoga} yoga</p></div>`;
paintIcons();

// Reveal on scroll (one-time fade-up, compositor-only).
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
  { rootMargin: '0px 0px -8% 0px' },
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Header turns solid after the hero.
const header = document.querySelector('[data-header]');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Hero film: plays muted only while on screen.
const film = document.querySelector('[data-film]');
const video = document.querySelector('[data-film-video]');
if (video.querySelector('source') || video.getAttribute('src')) {
  film.hidden = false;
  new IntersectionObserver(([e]) => (e.isIntersecting && !reduced ? video.play().catch(() => {}) : video.pause()), { threshold: 0.25 }).observe(video);
}
