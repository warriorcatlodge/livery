/* STARFALL — hero sky. Fills every `.hero .sky` with a seeded star field,
   three meteors on one radiant, the fence line, and the hill cut from the page ground.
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
  // A three-board fence runs along the crest from mid-hill off the right edge, in silhouette.
  const bez = (t, a, b, c, d) => a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3;
  let posts = '', rails = ['', '', ''];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, x = bez(t, 520, 740, 900, 1200).toFixed(1), y = bez(t, 8, 13, 70, 50) + 22;   // hill sits 22 lower to give the fence headroom
    if (i % 3 === 0) posts += `M${x} ${y.toFixed(1)}v-21`;   // a post every third sample; rails use them all to stay smooth
    rails = rails.map((r, k) => r + `${i ? 'L' : 'M'}${x} ${(y - 5 - k * 6.5).toFixed(1)}`);
  }
  const hill = `<svg class="hill" viewBox="0 0 1200 122" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 122 V84 C180 56 330 26 520 30 C740 35 900 92 1200 72 V122 Z" fill="var(--bg)"/><path class="fence" d="${posts}${rails.join('')}" fill="none" stroke="var(--bg)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="stars" preserveAspectRatio="xMaxYMin slice" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="sf-tail" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${star}" stop-opacity="0"/><stop offset="1" stop-color="${star}"/></linearGradient></defs>${g}</svg>${hill}`;
  const draw = () => document.querySelectorAll('.hero .sky').forEach(el => { el.innerHTML = svg; });
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', draw) : draw();
})();
