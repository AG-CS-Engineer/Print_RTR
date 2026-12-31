/* BLOCKS: small functions that each return a piece of HTML, so a slide reads like a list of its parts.
   text() is words, morph() a drawing, shape() a colour shape, backdrop() the big one behind, lines() arrows. */
/* ---------- slide building blocks ----------
   data-m   same name on two slides = the element morphs between them
   data-box shapes: position, size, corners and colour are tweened
   data-r   resting rotation   data-a entrance: up, scale, wipe, draw */
let slideW = 1600,
  slideH = 900; // size of the layout being written
const BLEED = 700; // how far colour shapes run past the slide, so they reach the screen edge
const at = (x, y, w, h) => `left:${x}px;top:${y}px;` + (w ? `width:${w}px;` : '') + (h ? `height:${h}px;` : '');
const morph = (k, x, y, w, h, html, r = 0) =>
  `<div data-m="${k}" data-r="${r}" style="${at(x, y, w, h)}"><div class="in">${html}</div></div>`;
const shape = (k, x, y, w, h, col, rad = 24, cls = 'bar') =>
  `<div class="${cls}" data-m="${k}" data-box style="${at(x, y, w, h)}background-color:${col};border-radius:${typeof rad === 'number' ? rad + 'px' : rad}"></div>`;
/* the big colour shape behind each slide: give its left, top, right and bottom; null = run off that edge of the screen */
const backdrop = (l, t, r, b, col, rad = 0, k = 'field') => {
  const x = l ?? -BLEED,
    y = t ?? -BLEED;
  return shape(
    k,
    x,
    y,
    (r ?? slideW + BLEED) - x + (k !== 'field') * 2,
    (b ?? slideH + BLEED) - y + (k !== 'field') * 2,
    col,
    rad,
    k === 'field' ? 'fld' : 'bar',
  );
};
const text = (a, x, y, w, html, cls = 'n') => `<div class="${cls}" data-a="${a}" style="${at(x, y, w)}">${html}</div>`;
const thing = (a, x, y, w, h, html, cls = '') => `<div class="${cls}" data-a="${a}" style="${at(x, y, w, h)}">${html}</div>`;
const lines = (d, col = 'var(--soft)') =>
  `<svg data-a="draw" style="left:0;top:0;width:${slideW}px;height:${slideH}px;color:${col}" viewBox="0 0 ${slideW} ${slideH}" aria-hidden="true">${[]
    .concat(d)
    .map((p) => `<path class="draw" pathLength="1" d="${p}"/>`)
    .join('')}</svg>`;
const title = (t, st = '') => {
  const seen = {};
  return `<h1 aria-label="${t}" style="${st}">${t
    .split(' ')
    .map((w) => {
      const k = w.toLowerCase().replace(/[^a-z0-9_]/g, '');
      seen[k] = (seen[k] || 0) + 1;
      return `<span data-m="w-${k}-${seen[k]}" data-word aria-hidden="true">${w}</span>`;
    })
    .join(' ')}</h1>`;
};
const ACCENTS = ['var(--r)', 'var(--y)', 'var(--b)'],
  ink = 'var(--wine)';
const brandAt = (x, y) =>
  [0, 1, 2].map((i) => shape('p' + i, x + i * 13, y, 9, 30, ACCENTS[i], 0)).join('') +
  `<div class="brand" data-m="brand" data-word style="left:${x + 52}px;top:${y - 4}px">Print_RTR</div>`;
const keep = (h) => h.replaceAll('data-m="p', 'data-m="k'); // for slides where p0-p2 are large shapes
const cornerBrand = brandAt(1300, 118),
  cornerBrandOnly = keep(cornerBrand);
const cols = (f) => [0, 1, 2].map(f).join('');
const waves = () =>
  `<svg class="waves" viewBox="0 0 ${slideW} ${slideH}" aria-hidden="true" style="left:0;top:0;width:${slideW}px;height:${slideH}px">${ACCENTS.map((c) => `<path fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`).join('')}</svg>`;
const bigBrand = (x, y, s) =>
  `<div class="brand" data-m="brand" data-word style="left:${x}px;top:${y}px;font-size:${s}px;line-height:1.05;letter-spacing:-.025em">${[...'Print_RTR'].map((c) => `<i class="ch" style="display:inline-block;font-style:normal">${c}</i>`).join('')}</div>`;
const count = (x, y, s) =>
  `<div class="cnt" data-a="scale" style="left:${x}px;top:${y}px;font-family:var(--serif);font-size:${s}px;line-height:1;letter-spacing:-.03em;transform-origin:0 50%">10,000</div>`;
const beam = (x, y, w, h) =>
  `<div class="beam" style="${at(x, y, w, h)}"><svg viewBox="0 0 170 96" preserveAspectRatio="none"><path d="M170 42L0 0v96z" fill="#d9604c" opacity=".55"/><path d="M170 44L0 48" stroke="#d9604c" stroke-width="4"/></svg></div>`;
const row = (x, y, w, a, b) => `<div class="f" data-a="wipe" style="${at(x, y, w, 60)}"><span>${a}</span><b>${b}</b></div>`;
const jobRows = (x, y, w) =>
  [
    ['Customer', 'Sunrise Power'],
    ['Meter type', '1 phase'],
    ['First meter', 'SKY0001'],
    ['Last meter', 'SKY0500'],
  ]
    .map((f, i) => row(x, y + i * 74, w, ...f))
    .join('');
const editRows = (x, y, w) =>
  row(x, y, w, 'Before', 'SKY0001 to 0500') +
  row(x, y + 76, w, 'After', 'SKY0001 to <em style="font-style:normal;color:#a83c2b">0600</em>');
const stamp = (x, y) => `<div class="stamp" style="${at(x, y, 240, 84)}">Approved</div>`;
const facts = [
  ['1 meter, 1 page', 'The server makes them by itself.'],
  ['Big order? Easy', 'Thousands of pages, no typing.'],
  ['Paper = PDF', 'What you see is what prints.'],
  ['Error % numbers', 'Filled in by the app, inside limits the admin sets.'],
];
const fact = (t) =>
  `<span class="big" style="font-size:36px;display:block;margin-bottom:6px">${t[0]}</span><span class="s">${t[1]}</span>`;
const results = [
  ['var(--g)', 'Green', 'Printed.'],
  ['var(--o)', 'Orange', 'Printed again, and counted.'],
  ['var(--r)', 'Red', 'Unknown. Nothing prints.'],
];
const result = (t) => `<span class="big">${t[1]}</span><br><span style="font-size:28px">${t[2]}</span>`;
const say = (a, b) => `<span class="big">${a}</span><span class="t">${b}</span>`;
const roles = [
  ['Admin', 'Can do everything', ['Adds people', 'Designs the label', 'Sets the rules', 'Says yes or no', 'Makes packing lists']],
  [
    'Manager',
    'Runs the jobs',
    ['Makes new jobs', 'Makes packing lists', 'Prints and exports', 'Closes jobs', 'Asks before editing'],
  ],
  ['Station', 'Scans and prints', ['Scan a meter', 'Take the label', 'Stick it on']],
];
const doors = [
  ['Admin', 'The boss'],
  ['Manager', 'The planner'],
  ['Station', 'The doer'],
];
const notes = [
  ['A diary', 'Every action is written down. Nobody can erase a line.', 90, 280],
  ['A spare copy', 'A backup every day. The last 30 are kept.', 90, 520],
  ['No internet needed', 'It all stays on your office network.', 1116, 280],
  ['Server off?', 'Printing waits until it is back, so every label is counted.', 1116, 520],
];
const key3 = [
  ['--r', 'Who it is for'],
  ['--y', 'The test numbers'],
  ['--b', 'Which meter it is'],
];
const swatch = (c, s = 28) =>
  `<i style="display:inline-block;width:${s}px;height:${s}px;background:var(${c});margin-right:18px;vertical-align:-3px"></i>`;
const highlight = (x, y, w, h, c) => `<div data-a="wipe" class="hl" style="${at(x, y, w, h)}background:var(${c})"></div>`;
/* packing list: six boxes of ten meters, and the paper that says what is in them */
const box = (n) =>
  `<svg viewBox="0 0 200 170" aria-hidden="true"><path d="M30 34L6 8h70l22 26zM170 34l24-26h-70l-22 26z" fill="#5f2d39"/><rect x="18" y="34" width="164" height="130" rx="4" fill="#7a3f4c"/><path d="M154 34h24a4 4 0 0 1 4 4v122a4 4 0 0 1-4 4h-24z" fill="#5f2d39"/><path d="M88 34h24v34H88z" fill="#e58b7b"/><rect x="36" y="80" width="84" height="66" rx="3" fill="#fbf5f1"/><text x="78" y="128" font-size="44" font-weight="700" text-anchor="middle" fill="#2a1018">${n}</text></svg>`;
const boxes = (x, y, w, dx, dy) =>
  [1, 2, 3, 4, 5, 6]
    .map(
      (n) =>
        `<div class="bx" style="${at(x + ((n - 1) % 3) * dx, y + Math.floor((n - 1) / 3) * dy, w, w * 0.85)}">${box(n)}</div>`,
    )
    .join('');
const serialNo = (n) => 'SKY' + String(n).padStart(4, '0');
const listRow = (x, y, w, h, c, cls, head) =>
  `<div class="${cls}" style="${at(x, y, w, h)}display:grid;grid-template-columns:1fr 1.6fr 1.6fr 1fr;align-items:center;text-align:center;color:var(--wine);font-size:27px;font-weight:${head ? 650 : 400};border-bottom:2px solid #e4d5cf">${c.map((t) => `<span>${t}</span>`).join('')}</div>`;
const list = (x, y, w, h) =>
  listRow(x, y, w, h, ['Box', 'From', 'To', 'Meters'], 'lh', 1) +
  [1, 2, 3, 4, 5, 6].map((n) => listRow(x, y + n * h, w, h, [n, serialNo(n * 10 - 9), serialNo(n * 10), 10], 'rw')).join('');
const packs = [
  ['It checks', 'Wrong serial, or the count does not fit? No list.'],
  ['It remembers', 'Kept on the server. Export it again any time.'],
];
/* ---------- the links on the last slide ----------
   On GitHub Pages (name.github.io) the GitHub name and the repository come from the address by themselves. OWNER and REPO are for everywhere else. */
const OWNER = 'AG-CS-Engineer',
  REPO = 'Print_RTR';
const owner = (location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i) || [])[1] || OWNER;
const part = location.pathname.split('/')[1] || '',
  repo = location.hostname.endsWith('.github.io') && part && !/\.html?$/i.test(part) ? part : REPO;
const profileUrl = 'https://github.com/' + owner,
  repoUrl = profileUrl + (owner ? '/' + repo : '');
const out =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="draw" d="M8 16L18 6M9 6h9v9" style="stroke-width:3"/></svg>';
const link = (url, text, cls = '') => `<a class="go ${cls}" href="${url}" target="_blank" rel="noopener">${text}${out}</a>`;
const story = `<svg viewBox="0 0 640 470" aria-hidden="true"><rect width="640" height="470" rx="22" fill="#fbf5f1"/><path d="M604 0h14a22 22 0 0 1 22 22v426a22 22 0 0 1-22 22h-14z" fill="#dfcdc6"/><path d="M0 22a22 22 0 0 1 22-22h582v62H0z" fill="#2a1018"/>
<circle cx="36" cy="31" r="10" fill="#e58b7b"/><circle cx="68" cy="31" r="10" fill="#ebbb6c"/><circle cx="100" cy="31" r="10" fill="#a8c3cf"/>
${[
  [300, 30, '#b5503f'],
  [500, 14],
  [460, 14],
  [380, 14],
  [220, 24, '#7f9fae'],
  [490, 14],
  [430, 14],
  [470, 14],
]
  .map(
    (l, i) => `<rect class="cl" x="48" y="${98 + i * 42}" width="${l[0]}" height="${l[1]}" rx="4" fill="${l[2] || '#cbb5b1'}"/>`,
  )
  .join('')}</svg>`;
const inside = [
  ['The problem', 'What went wrong by hand.'],
  ['The choices', 'Why it works this way.'],
  ['The team', 'What I did, and what AI did.'],
];
const arrow = 'm-20-18l20 18-20 18',
  down = 'm-14-14l14 14 14-14';
const stack = (x, y, w, h, d) =>
  [3, 2, 1]
    .map(
      (i) =>
        `<div class="pg" data-a="up" style="${at(x + i * d, y - i * d, w, h)}background:${['', '#ead9d0', '#d3b9ac', '#b9988a'][i]};border-radius:8px"></div>`,
    )
    .join('');
