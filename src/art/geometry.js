// Small geometry helpers shared by the illustrations.
export const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2)];
};

/** A star with n points, centred on (cx, cy). */
export function starPath(cx, cy, r, n = 5, inner = 0.45) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 ? r * inner : r;
    const [x, y] = polar(rr, (i * 180) / n);
    d += `${i ? 'L' : 'M'}${(cx + x).toFixed(2)},${(cy + y).toFixed(2)} `;
  }
  return `${d}Z`;
}
