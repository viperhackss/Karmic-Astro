# KarmicAstro

**Who pulls the strings of your destiny?**

KarmicAstro (placeholder name) is the landing page for a live astrology consultation app: chat, call or video with Vedic astrologers, plus a free Kundli, daily rashiphal and Panchang. It is designed to be calm and fast. One dark night sky, one gold accent, and motion that plays on its own.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # astrology engine tests (node:test)
npm run build    # static site in dist/
```

Live: https://karmicastro.netlify.app

## The page

| Section | What it does |
|---|---|
| Hero | Headline and calls to action over a slowly turning zodiac ring and drifting stars. A short silent brand film (see `film/`) plays muted beneath it once rendered. |
| The sky right now | A self-scrolling ticker of where all nine grahas are at this moment, with retrograde marks. |
| Why us | Four promises: real-sky charts, verified Jyotishis, clear pricing, privacy. |
| Daily rashiphal | Twelve signs and one reading, based on the Moon's real transit. It moves through the signs by itself until the visitor picks theirs. |
| Astrologers | Four featured profiles; Chat or Call opens a demo consultation. |
| Free Kundli | North Indian birth chart with all nine grahas, drawn on the device. |
| Also free | Today's Panchang (live), Kundli Milan and remedies. |
| Stories, app | Three sample stories and the app preview. |

## Motion and performance

All motion is CSS transform and opacity, so it runs on the compositor: a star drift, a 5-minute zodiac rotation, the ticker, a one-time fade-up per block, the Kundli lines drawing on, and the horoscope crossfade. There is no scroll hijacking, no physics, no canvas and no sound. The page ships about 40 KB of JavaScript (17 KB gzipped). `prefers-reduced-motion` turns all of it off.

## The film

`film/` is a cinematic-film project: `script.json` (the narration lines, each with one hero and its on-screen type), `beats.md` (the beat table) and `scene.py` (the camera and items). The film plays muted in the hero with burned-in captions.

## The astrology is real

`src/astro/` is a small, dependency-free Jyotish engine:
- **ephemeris.js**: Sun, Moon (with the main perturbation terms), Mercury to Saturn (with Jupiter–Saturn perturbations) and the mean lunar nodes, after Paul Schlyter's method. It also provides Lahiri ayanamsa, the sidereal ascendant, and sunrise/sunset. Accuracy is roughly a few arcminutes for 1900–2100. Unit tests check it against J2000 reference positions and 2026 events (Diwali Amavasya on 8–9 Nov, Purnima on 24 Nov).
- **panchang.js**: tithi, nakshatra and pada, yoga, karana, moon illumination, and the birth chart with whole-sign houses.
- **matching.js**: Ashtakoota with Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot and Nadi. Yoni and Vashya use a simplified three-level scale.
- **horoscope.js**: daily rashiphal driven by the Moon's gochar (transit house from each sign), with seeded variety per sign per day.

Everything runs in the browser. Birth details never leave the page.

## Tech

Vite (vanilla JS, no framework) · CSS-only animation · self-hosted fonts (Instrument Serif, Manrope, Tiro Devanagari Hindi).

```
src/
  art/        line icons, zodiac ring and glyphs, palette
  puppet/     illustrated avatar parts (costumes.js)
  astro/      ephemeris, panchang, matching, horoscope, live positions
  sections/   horoscope, astrologers, kundli
  data/       sample stories
  styles/     site.css
film/         the hero film (cinematic-film project)
tests/        engine tests
```

Accessibility: semantic sections and headings, a skip link, keyboard-reachable sign buttons, `aria-live` readings, and `prefers-reduced-motion` support.

## Deploying

The build is a static site with relative asset paths, so `dist/` can be hosted anywhere. It is live on Netlify (`netlify.toml`: `npm run build`, publish `dist/`). `.github/workflows/deploy.yml` can also deploy to GitHub Pages on pushes to `main` once Pages is enabled.

## Placeholders to replace before launch

- Brand name, logo and domain ("KarmicAstro")
- Astrologer profiles, ratings, prices and order counts (`src/sections/astrologers.js`)
- Headline stats (300+ online, 5,000+ astrologers, 4.8★)
- Sample stories (`src/data/stories.js`)
- App Store / Google Play links
- The chat is a scripted demo; wire Chat/Call to the real consultation backend
