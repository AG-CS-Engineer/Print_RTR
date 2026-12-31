/* DRAWINGS: every picture is a small SVG written by hand. Nothing here moves by itself; motion.js does that. */
const QR = (() => {
  // decorative QR-style pattern
  let s = '',
    seed = 7;
  const eye = (x, y) =>
    `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`;
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      if ((x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)) continue;
      if (seed / 2147483648 > 0.52) s += `M${x} ${y}h1v1h-1z`;
    }
  return `<path d="${s}"/>${eye(0, 0)}${eye(14, 0)}${eye(0, 14)}`;
})();
/* flat, two-tone: every object is paper, wine and one accent, with its shaded side on the right */
const meter = (serial = 'SKY0007') => `<svg viewBox="0 0 200 260" aria-hidden="true">
<path d="M26 196h148v46a12 12 0 0 1-12 12H38a12 12 0 0 1-12-12z" fill="#7a3f4c"/><path d="M142 196h32v46a12 12 0 0 1-12 12h-20z" fill="#5f2d39"/>
${[44, 74, 104, 134].map((x) => `<circle cx="${x + 11}" cy="238" r="8" fill="#2a1018"/><path d="M${x + 6} 238h10" stroke="#d6bcb9" stroke-width="2.5"/>`).join('')}
<rect x="8" y="4" width="184" height="212" rx="20" fill="#fbf5f1"/><path d="M172 4a20 20 0 0 1 20 20v172a20 20 0 0 1-20 20h-14a20 20 0 0 0 20-20V24a20 20 0 0 0-20-20z" fill="#dfcdc6"/>
<rect x="26" y="22" width="140" height="56" rx="6" fill="#2a1018"/><rect x="32" y="28" width="128" height="44" rx="2" fill="#cdd6b8"/><path d="M32 28h128v7H32z" fill="#aab594"/>
<text class="lcd" x="39" y="63" font-size="30" font-weight="600" fill="#2a1018" textLength="86">00428</text><text x="131" y="63" font-size="12" font-weight="600" fill="#2a1018">kWh</text>
<rect x="26" y="90" width="140" height="112" rx="4" fill="#fff"/><rect x="26" y="90" width="140" height="30" rx="4" fill="#a8c3cf"/><path d="M26 112h140v8H26z" fill="#a8c3cf"/>
<text x="35" y="111" font-size="16" font-weight="700" fill="#2a1018">${serial}</text>
<g fill="#cbb5b1"><rect x="35" y="131" width="46" height="5"/><rect x="35" y="143" width="36" height="5"/><rect x="35" y="155" width="46" height="5"/></g>
<circle class="led" cx="41" cy="184" r="6" fill="#d9604c"/><rect x="53" y="181" width="26" height="6" fill="#cbb5b1"/>
<g transform="translate(94 129) scale(3.05)" fill="#2a1018">${QR}</g></svg>`;
const mini = (i) =>
  `<svg viewBox="0 0 200 260" aria-hidden="true"><path d="M26 206h148v48H26z" fill="#2a1018"/><rect x="8" y="4" width="184" height="212" rx="20" fill="#7a3340"/><path d="M172 4a20 20 0 0 1 20 20v172a20 20 0 0 1-20 20h-14V4z" fill="#5f2531"/><rect x="26" y="22" width="126" height="56" rx="6" fill="#e58b7b"/><rect x="26" y="92" width="126" height="108" rx="4" fill="#f2c4b9"/><path d="M88 128h52v58H88zM38 106h70v10H38z" fill="#7a3340"/></svg>`;
const svgText = (x, y, s, t, w = 400, a = 'middle') =>
  `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}">${t}</text>`;
const label = (serial = 'SKY0007') => {
  const rows = [
    ['Current', 'Imax', 'Ib', '0.1Ib', 'Imax', 'Ib', '0.2Ib'],
    ['Limit high', '0.8', '0.8', '0.8', '0.9', '0.9', '0.9'],
    ['Limit low', '-0.8', '-0.8', '-0.8', '-0.9', '-0.9', '-0.9'],
    ['PF', 'UPF', 'UPF', 'UPF', '0.5L', '0.5L', '0.5L'],
    ['Error %', '+0.12', '-0.25', '+0.08', '-0.31', '+0.17', '-0.06'],
  ];
  let g = '<g stroke="#2a1018" stroke-width=".8" fill="none"><path d="M14 72h272v100H14zM74 72v100';
  for (let i = 1; i < 5; i++) g += i < 4 ? `M74 ${72 + i * 20}h212` : 'M14 152h272';
  for (let i = 0; i < 6; i++) g += `M${118 + i * 28} 72v100`;
  g += '"/></g>';
  rows.forEach((r, i) =>
    r.forEach(
      (c, j) =>
        (g += j
          ? svgText(118 + (j - 1) * 28 + 14, 85 + i * 20, 7.5, c, i === 4 ? 700 : 400)
          : svgText(78, 85 + i * 20, 7.5, c, 600, 'start')),
    ),
  );
  return `<svg class="lab" viewBox="0 0 300 200" aria-hidden="true"><rect width="300" height="200" rx="7" fill="#fffdfb"/><g fill="#2a1018"><text x="150" y="23" font-size="15" text-anchor="middle" style="font-family:var(--serif)">Routine Test Certificate</text>${svgText(150, 36, 9, 'Happy Meters Ltd', 600)}${svgText(150, 49, 8, 'Customer: Sunrise Power, PO 777')}${svgText(150, 62, 8, '1 phase, 230 V, 10-60 A')}${g}${svgText(44, 113, 8, 'Mfg date')}${svgText(44, 125, 8, '12/2026', 600)}${svgText(44, 165, 10, serial, 700)}${svgText(150, 187, 8, 'Meter type: 1 phase')}</g></svg>`;
};
const server = `<svg viewBox="0 0 150 200" aria-hidden="true"><path d="M24 180h20v16H24zM106 180h20v16h-20z" fill="#5f2d39"/>
<rect x="8" y="4" width="134" height="182" rx="16" fill="#a8c3cf"/><path d="M126 4a16 16 0 0 1 16 16v150a16 16 0 0 1-16 16h-8V4z" fill="#7f9fae"/>
<rect x="18" y="16" width="92" height="74" rx="8" fill="#2a1018"/><g class="eyes" fill="#fbf5f1"><rect x="40" y="36" width="10" height="20" rx="5"/><rect x="78" y="36" width="10" height="20" rx="5"/></g><path d="M52 67q12 9 24 0" fill="none" stroke="#fbf5f1" stroke-width="4" stroke-linecap="round"/>
${[102, 128, 154].map((y, i) => `<rect x="18" y="${y}" width="92" height="18" rx="3" fill="#486674"/><circle class="blink" cx="29" cy="${y + 9}" r="4.2" fill="${['#e58b7b', '#ebbb6c', '#fbf5f1'][i]}"/><path d="M44 ${y + 9}h56" stroke="#a8c3cf" stroke-width="3"/>`).join('')}</svg>`;
const key = `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#2a1018" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="50" r="19"/><path d="M50 50h40v17M73 50v13"/></g></svg>`;
const clip = `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="17" y="16" width="66" height="78" rx="6" fill="#2a1018"/><path d="M25 26h50v60H25z" fill="#fbf5f1"/><rect x="35" y="7" width="30" height="18" rx="4" fill="#b5503f"/><path d="M34 42h32M34 55h32M34 68h20" stroke="#2a1018" stroke-width="5"/></svg>`;
const scanner = (a, b, c) =>
  `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 50l27 8-8 35a6 6 0 0 1-7 4l-12-3a6 6 0 0 1-4-7z" fill="${b}"/><path d="M12 14l66 6a14 14 0 0 1 13 14v10a14 14 0 0 1-14 14H22L12 52z" fill="${a}"/><rect x="6" y="14" width="10" height="38" rx="3" fill="${c}"/><path d="M47 59l-5 13" stroke="${a}" stroke-width="5" stroke-linecap="round"/></svg>`;
const scan = scanner('#2a1018', '#7a3f4c', '#b5503f'),
  scanLit = scanner('#ebbb6c', '#c08f45', '#d9604c');
const printer = `<svg viewBox="0 0 380 270" aria-hidden="true"><path d="M50 246h54v20H50zM276 246h54v20h-54z" fill="#2a1018"/><rect x="14" y="20" width="352" height="230" rx="22" fill="#fbf5f1"/><path d="M14 176h352v52a22 22 0 0 1-22 22H36a22 22 0 0 1-22-22z" fill="#dfcdc6"/><rect x="40" y="14" width="300" height="20" rx="4" fill="#2a1018"/><rect x="46" y="66" width="164" height="60" rx="6" fill="#2a1018"/><text x="128" y="105" font-size="27" fill="#fbf5f1" text-anchor="middle" class="ps">Ready</text><circle class="plight" cx="314" cy="96" r="16" fill="#7fa36c"/><path d="M46 212h288" stroke="#b99f98" stroke-width="5"/></svg>`;
const pc = (v) =>
  `<svg viewBox="0 0 200 160" aria-hidden="true"><path d="M82 120h36l6 26H76z" fill="#5f2d39"/><path d="M50 144h100v11H50z" fill="#2a1018"/><rect x="6" y="4" width="188" height="120" rx="10" fill="#2a1018"/><path d="M16 14h168v100H16z" fill="#481d29"/><text class="old" x="100" y="73" font-size="27" fill="#d6bcb9" text-anchor="middle">Old</text><g class="new"><path d="M16 14h168v100H16z" fill="#fbf5f1"/><path d="M76 64l17 18 33-36" fill="none" stroke="#b5503f" stroke-width="12"/></g></svg>`;
