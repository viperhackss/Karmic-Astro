// Where each graha is right now (sidereal), and whether it is vakri (retrograde).
import { GRAHAS, RASHIS } from './data.js';
import { siderealPositions } from './ephemeris.js';

export function livePositions(date = new Date()) {
  const now = siderealPositions(date).positions;
  const later = siderealPositions(new Date(date.getTime() + 86400000)).positions;
  return GRAHAS.map((g) => {
    const lon = now[g.key];
    let delta = later[g.key] - lon;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    const nodes = g.key === 'rahu' || g.key === 'ketu';
    return { ...g, lon, rashi: RASHIS[Math.floor(lon / 30)], degree: lon % 30, retro: !nodes && delta < 0 };
  });
}
