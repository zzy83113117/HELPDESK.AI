const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = __dirname;
const OUT = process.argv[2] || path.join(DIR, 'out');
fs.mkdirSync(OUT, { recursive: true });

const THEMES = {
  heijin: { name: '黑金', bg1: '#1b1b1d', bg2: '#050505', band: '#0d0d0e', ink: '#0a0a0a' },
  zhuhong: { name: '朱红金', bg1: '#8f141b', bg2: '#4a070b', band: '#5c0a0f', ink: '#4a070b' },
};

const pt = (r, deg) => [500 + r * Math.cos((deg * Math.PI) / 180), 500 + r * Math.sin((deg * Math.PI) / 180)];
const f = (n) => n.toFixed(2);

function scallop(R, amp, n) {
  let d = '';
  for (let i = 0; i <= 720; i++) {
    const t = (i / 720) * Math.PI * 2;
    const r = R + amp * Math.abs(Math.cos((n * t) / 2)) ** 0.9;
    d += (i ? 'L' : 'M') + f(500 + r * Math.cos(t)) + ',' + f(500 + r * Math.sin(t));
  }
  return d + 'Z';
}

// 月桂枝：从 (x0,y0) 沿弧线向上生长；dir=1 在右侧（向右鼓出），-1 镜像到左侧
function laurel(cx, cy, dir, scale = 1) {
  let s = '';
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = 70 - i * 21; // 角度：自下而上
    const R = 78;
    const x = Math.cos((a * Math.PI) / 180) * R;
    const y = Math.sin((a * Math.PI) / 180) * R;
    const tang = a - 90;
    const sz = 1 - i * 0.045;
    s += `<ellipse cx="${f(x + 9)}" cy="${f(y)}" rx="${f(21 * sz)}" ry="${f(8 * sz)}" transform="rotate(${f(tang - 38)} ${f(x)} ${f(y)})"/>`;
    s += `<ellipse cx="${f(x + 9)}" cy="${f(y)}" rx="${f(19 * sz)}" ry="${f(7.4 * sz)}" transform="rotate(${f(tang + 38)} ${f(x)} ${f(y)})"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(${dir * scale} ${scale})" fill="url(#gold)"><path d="M26.7,73.3 A78,78 0 0 0 26.7,-73.3" fill="none" stroke="url(#gold)" stroke-width="3"/>${s}</g>`;
}

function star(x, y, r, rot = -90) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.42 : r;
    const a = ((rot + i * 36) * Math.PI) / 180;
    d += (i ? 'L' : 'M') + f(x + rr * Math.cos(a)) + ',' + f(y + rr * Math.sin(a));
  }
  return `<path d="${d}Z" fill="url(#gold)"/>`;
}

// 碗 + 热气 + 筷子（自绘图形）
function bowl(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="url(#gold)" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-62,0 H62 C60,34 36,56 0,56 C-36,56 -60,34 -62,0 Z" fill="url(#gold)" stroke="none"/>
    <path d="M-24,56 H24 L20,68 H-20 Z" fill="url(#gold)" stroke="none"/>
    <path d="M-70,-9 H70" stroke-width="5"/>
    <path d="M22,-16 L74,-58 M36,-16 L88,-50" stroke-width="4.5"/>
    <path d="M-34,-24 c-10,-12 10,-20 0,-34 M-10,-26 c-11,-14 11,-24 0,-40 M14,-24 c-10,-12 10,-20 0,-34" stroke-width="4.5" opacity=".95"/>
  </g>`;
}

// 地球经纬线
function globe(x, y, r, sw, op) {
  let s = `<circle r="${r}"/>`;
  for (const k of [0.36, 0.72]) s += `<ellipse rx="${f(r * k)}" ry="${r}"/>`;
  s += `<path d="M0,${-r}V${r}M${-r},0H${r}"/>`;
  for (const k of [0.45, 0.8]) {
    const yy = r * k, xx = Math.sqrt(r * r - yy * yy);
    s += `<path d="M${f(-xx)},${f(-yy)} Q0,${f(-yy + r * 0.12)} ${f(xx)},${f(-yy)}"/><path d="M${f(-xx)},${f(yy)} Q0,${f(yy - r * 0.12)} ${f(xx)},${f(yy)}"/>`;
  }
  return `<g transform="translate(${x} ${y})" fill="none" stroke="url(#gold)" stroke-width="${sw}" opacity="${op}">${s}</g>`;
}

function svg(edition, themeKey) {
  const T = THEMES[themeKey];
  const intl = edition === 'intl';
  const [ax, ay] = pt(366, 180), [bx, by] = pt(366, 0);
  const [cx, cy] = pt(402, 180), [dx, dy] = pt(402, 0);
  const zh = '狮城头条 · 精选美食', en = 'SG HEADLINE · FOOD SELECTION';
  const off=(r,n,ls)=>f(Math.PI*r/2-(n*ls)/2);
  const topTxt = intl
    ? `<text font-family="Cinzel" font-weight="700" font-size="43" letter-spacing="7" fill="url(#gold)"><textPath href="#arcTop" startOffset="${off(366,en.length,7)}" text-anchor="middle">${en}</textPath></text>`
    : `<text font-family="NotoSerif" font-weight="800" font-size="58" letter-spacing="15" fill="url(#gold)"><textPath href="#arcTop" startOffset="${off(366,zh.length,15)}" text-anchor="middle">${zh}</textPath></text>`;
  const botTxt = intl
    ? `<text font-family="NotoSerif" font-weight="800" font-size="46" letter-spacing="16" fill="url(#gold)"><textPath href="#arcBot" startOffset="${off(402,zh.length,16)}" text-anchor="middle">${zh}</textPath></text>`
    : `<text font-family="Cinzel" font-weight="700" font-size="37" letter-spacing="7" fill="url(#gold)"><textPath href="#arcBot" startOffset="${off(402,en.length,7)}" text-anchor="middle">${en}</textPath></text>`;

  let ticks = '';
  for (let i = 0; i < 120; i++) {
    const [x1, y1] = pt(322, i * 3), [x2, y2] = pt(i % 5 ? 316 : 310, i * 3);
    ticks += `M${f(x1)},${f(y1)}L${f(x2)},${f(y2)}`;
  }

  const center = intl
    ? `
    ${globe(500, 500, 300, 1.6, 0.16)}
    ${bowl(500, 290, 0.78)}
    <text x="503" y="478" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="124" letter-spacing="6" fill="url(#gold)">食阁精选</text>
    <text x="503" y="528" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="21" letter-spacing="4.5" fill="url(#gold)">HAWKER · FOOD COURT SELECTION</text>
    <g>
      <path d="M118,566 L176,566 L176,644 L118,644 L140,605 Z" fill="url(#goldDark)"/>
      <path d="M882,566 L824,566 L824,644 L882,644 L860,605 Z" fill="url(#goldDark)"/>
      <path d="M176,644 L196,632 L196,566 L176,566 Z M824,644 L804,632 L804,566 L824,566 Z" fill="#6b4710"/>
      <rect x="160" y="554" width="680" height="78" fill="url(#goldBand)"/>
      <path d="M160,560.5H840M160,625.5H840" stroke="${T.ink}" stroke-width="1.2" opacity=".55"/>
      <text x="500" y="608" text-anchor="middle" fill="${T.ink}"><tspan font-family="NotoSerif" font-weight="900" font-size="44" letter-spacing="10">国际版</tspan><tspan font-family="Cinzel" font-weight="800" font-size="26" letter-spacing="5" dx="14" dy="-4">INTERNATIONAL EDITION</tspan></text>
    </g>
    <text x="500" y="752" text-anchor="middle" font-family="Playfair" font-weight="800" font-size="100" letter-spacing="4" fill="url(#gold)">2027</text>
    ${laurel(634, 718, 1, 0.58)}${laurel(366, 718, -1, 0.58)}
    ${star(500, 790, 9)}${star(470, 787, 6)}${star(530, 787, 6)}`
    : `
    ${bowl(500, 300, 0.92)}
    <text x="504" y="512" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="140" letter-spacing="8" fill="url(#gold)">食阁精选</text>
    <path d="M250,556H452M548,556H750" stroke="url(#gold)" stroke-width="2"/>
    <path d="M500,545 l11,11 l-11,11 l-11,-11Z" fill="url(#gold)"/>
    ${star(472, 556, 6)}${star(528, 556, 6)}
    <text x="503" y="606" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="21.5" letter-spacing="5" fill="url(#gold)">HAWKER · FOOD COURT SELECTION</text>
    <text x="500" y="738" text-anchor="middle" font-family="Playfair" font-weight="800" font-size="118" letter-spacing="4" fill="url(#gold)">2027</text>
    ${laurel(650, 696, 1, 0.66)}${laurel(350, 696, -1, 0.66)}
    <text x="502" y="782" text-anchor="middle" font-family="Cinzel" font-weight="600" font-size="19" letter-spacing="9" fill="url(#gold)">SINGAPORE</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(1000)">
      <stop offset="0" stop-color="#b98a2e"/><stop offset=".2" stop-color="#f7e7ad"/><stop offset=".42" stop-color="#d2a548"/>
      <stop offset=".6" stop-color="#fbeebd"/><stop offset=".8" stop-color="#c2913a"/><stop offset="1" stop-color="#ecd58c"/>
    </linearGradient>
    <linearGradient id="goldBand" x1="160" y1="0" x2="840" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#c2913a"/><stop offset=".25" stop-color="#f3dc98"/><stop offset=".5" stop-color="#fbeebd"/><stop offset=".75" stop-color="#e8cc80"/><stop offset="1" stop-color="#c2913a"/>
    </linearGradient>
    <linearGradient id="goldDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b88a34"/><stop offset="1" stop-color="#8f6a22"/></linearGradient>
    <radialGradient id="bg" cx="500" cy="420" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${T.bg1}"/><stop offset="1" stop-color="${T.bg2}"/></radialGradient>
    <path id="arcTop" d="M${f(ax)},${f(ay)} A366,366 0 0 1 ${f(bx)},${f(by)}"/>
    <path id="arcBot" d="M${f(cx)},${f(cy)} A402,402 0 0 0 ${f(dx)},${f(dy)}"/>
  </defs>
  <path d="${scallop(482, 10, 48)}" fill="#ffffff"/>
  <path d="${scallop(462, 9, 48)}" fill="url(#bg)"/>
  <circle cx="500" cy="500" r="446" fill="none" stroke="url(#gold)" stroke-width="5"/>
  <circle cx="500" cy="500" r="436" fill="none" stroke="url(#gold)" stroke-width="1.5"/>
  <circle cx="500" cy="500" r="383" fill="none" stroke="${T.band}" stroke-width="100" opacity=".55"/>
  <circle cx="500" cy="500" r="332" fill="none" stroke="url(#gold)" stroke-width="3.5"/>
  <path d="${ticks}" stroke="url(#gold)" stroke-width="1.6" opacity=".8"/>
  ${topTxt}${botTxt}
  ${star(116, 500, 15)}${star(884, 500, 15)}
  ${center}
</svg>`;
}

const fontCss = `
@font-face{font-family:NotoSerif;src:url('file://${DIR}/fonts/NotoSerifSC.ttf');font-weight:200 900}
@font-face{font-family:Playfair;src:url('file://${DIR}/fonts/Playfair.ttf');font-weight:400 900}
@font-face{font-family:Cinzel;src:url('file://${DIR}/fonts/Cinzel.ttf');font-weight:400 900}
html,body{margin:0;background:transparent}svg{display:block}`;

async function fixArcs(p){ await p.evaluate(() => { document.querySelectorAll('svg').forEach(svg => svg.querySelectorAll('textPath').forEach(tp => { const t = tp.parentNode; const top = tp.getAttribute('href').includes('arcTop'); const n = t.getNumberOfChars(); for (let k = 0; k < 3; k++) { const a = t.getStartPositionOfChar(0), b = t.getEndPositionOfChar(n - 1); const ang = (q) => Math.atan2(q.y - 500, q.x - 500); let a1 = ang(a), a2 = ang(b); const r = Math.hypot(a.x - 500, a.y - 500); let mid, d; if (top) { mid = (a1 + a2) / 2; d = (-Math.PI / 2 - mid) * r; } else { mid = (a1 + a2) / 2; d = (mid - Math.PI / 2) * r; } tp.setAttribute('startOffset', parseFloat(tp.getAttribute('startOffset')) + d); } })); }); }
(async () => {
  const b = await chromium.launch();
  const items = [];
  for (const ed of ['std', 'intl']) for (const th of ['heijin', 'zhuhong']) items.push([ed, th]);
  for (const [ed, th] of items) {
    const name = `狮城头条_食阁精选2027_${ed === 'intl' ? '国际版' : '标准版'}_${THEMES[th].name}`;
    const s = svg(ed, th);
    const html = `<!doctype html><meta charset="utf-8"><style>${fontCss}@page{size:1000px 1000px;margin:0}</style>${s}`;
    const hp = path.join(DIR, `tmp_${ed}_${th}.html`);
    fs.writeFileSync(hp, html);
    const p = await b.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 2 });
    await p.goto('file://' + hp);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400); await fixArcs(p);
    await p.screenshot({ path: path.join(OUT, name + '.png'), omitBackground: true });
    await p.pdf({ path: path.join(OUT, name + '.pdf'), width: '1000px', height: '1000px', printBackground: true, pageRanges: '1' });
    await p.close();
    console.log(name);
  }
  // 预览总览图
  const prev = `<!doctype html><meta charset="utf-8"><style>${fontCss}body{background:#d9d4cb;display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:30px;width:1640px}svg{width:800px;height:800px;filter:drop-shadow(0 10px 18px rgba(0,0,0,.35))}</style>` +
    items.map(([e, t]) => svg(e, t).replace(/id="(\w+)"/g, `id="$1_${e}${t}"`).replace(/url\(#(\w+)\)/g, `url(#$1_${e}${t})`).replace(/href="#(\w+)"/g, `href="#$1_${e}${t}"`)).join('');
  const hp = path.join(DIR, 'tmp_prev.html');
  fs.writeFileSync(hp, prev);
  const p = await b.newPage({ viewport: { width: 1700, height: 1700 }, deviceScaleFactor: 1 });
  await p.goto('file://' + hp);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600); await fixArcs(p);
  await p.screenshot({ path: path.join(OUT, '总览预览.png'), fullPage: true });
  await b.close();
})();
