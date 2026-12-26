/* STARFALL — hero sky. Fills every `.hero .sky` with a seeded star field,
   three meteors on one radiant, and the hill cut from the page ground.
   Static: nothing moves, so there is nothing to pause. Same seed, same sky.
   The hill fill is var(--bg), so it follows the shade with no redraw. */
(() => {
  let s = 1983;                                   // seed: change it and every page gets a new sky
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const W = 1200, H = 400, star = 'var(--starlight)';
  let g = '';
  for (let i = 0; i < 150; i++) {
    const y = r() * r() * H * 1.1;                // denser toward the zenith
    g += `<circle cx="${(r() * W).toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.4 + r() * 1.1).toFixed(2)}" fill="${star}" opacity="${(0.25 + r() * 0.65).toFixed(2)}"/>`;
  }
  // Three meteors, parallel, falling toward the lower left. Head is bright, tail fades.
  for (const [x, y, len] of [[1150, 50, 260], [1180, 175, 150], [960, 30, 120]]) {
    g += `<line x1="${x}" y1="${y}" x2="${x - len}" y2="${y + len * 0.42}" class="meteor" stroke="url(#sf-tail)" stroke-width="2" stroke-linecap="round"/>`;
  }
  // The hill is its own strip pinned to the bottom, so its height never depends on the hero's.
  const hill = `<svg class="hill" viewBox="0 0 1200 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 100 V62 C180 34 330 4 520 8 C740 13 900 70 1200 50 V100 Z" fill="var(--bg)"/></svg>`;
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="stars" preserveAspectRatio="xMaxYMin slice" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="sf-tail" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${star}" stop-opacity="0"/><stop offset="1" stop-color="${star}"/></linearGradient></defs>${g}</svg>${hill}`;
  const draw = () => document.querySelectorAll('.hero .sky').forEach(el => { el.innerHTML = svg; });
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', draw) : draw();
})();
