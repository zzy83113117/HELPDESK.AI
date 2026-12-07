// 狮城头条 · 食阁精选 2027 —— 卡通狮子贴纸生成脚本
// 用法：node cartoon.js <输出目录>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = __dirname;
const OUT = process.argv[2] || path.join(DIR, 'out_dirs');
fs.mkdirSync(OUT, { recursive: true });

const C = {
  red: '#E5302A', redDark: '#B91E1A', ink: '#2E140C', face: '#FFD27E', muzzle: '#FFF4DE',
  yellow: '#FFC52E', yellowDark: '#E0901A', pink: '#FF7C8C', mouth: '#7A1C18', white: '#FFFFFF',
};
const f = (n) => n.toFixed(1);

// 鬃毛：极坐标波浪圆
function mane(cx, cy, R, A, n, p = 0.55, phase = 0) {
  let d = '';
  for (let i = 0; i <= 720; i++) {
    const t = (i / 720) * Math.PI * 2;
    const r = R + A * Math.abs(Math.cos((n * t) / 2 + phase)) ** p;
    d += (i ? 'L' : 'M') + f(cx + r * Math.cos(t)) + ',' + f(cy + r * Math.sin(t));
  }
  return d + 'Z';
}
function burst(cx, cy, R, r, n, rot = 0) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 ? r : R;
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    d += (i ? 'L' : 'M') + f(cx + rr * Math.cos(a)) + ',' + f(cy + rr * Math.sin(a));
  }
  return d + 'Z';
}

// ===== 狮仔（原创形象）=====
function lion() {
  const S = `stroke="${C.ink}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"`;
  return `
  <!-- 鬃毛 -->
  <path d="${mane(500, 450, 282, 80, 18, 0.5)}" fill="${C.red}" ${S}/>
  <path d="${mane(500, 450, 228, 34, 18, 0.6, Math.PI / 2)}" fill="${C.redDark}"/>
  <g transform="translate(500 452) scale(0.88) translate(-500 -455)">
  <!-- 耳朵 -->
  <g ${S}><circle cx="345" cy="300" r="40" fill="${C.face}"/><circle cx="655" cy="300" r="40" fill="${C.face}"/></g>
  <circle cx="345" cy="300" r="19" fill="${C.pink}"/><circle cx="655" cy="300" r="19" fill="${C.pink}"/>
  <!-- 脸 -->
  <ellipse cx="500" cy="455" rx="212" ry="196" fill="${C.face}" ${S}/>
  <!-- 腮红 -->
  <ellipse cx="370" cy="508" rx="34" ry="21" fill="${C.pink}" opacity=".75"/>
  <ellipse cx="630" cy="508" rx="34" ry="21" fill="${C.pink}" opacity=".75"/>
  <!-- 眉毛 -->
  <path d="M398,362 Q425,346 452,360 M548,360 Q575,346 602,362" fill="none" ${S} stroke-width="11"/>
  <!-- 眼睛 -->
  <ellipse cx="425" cy="420" rx="29" ry="37" fill="${C.ink}"/><ellipse cx="575" cy="420" rx="29" ry="37" fill="${C.ink}"/>
  <circle cx="435" cy="405" r="11" fill="#fff"/><circle cx="585" cy="405" r="11" fill="#fff"/>
  <circle cx="417" cy="433" r="5" fill="#fff"/><circle cx="567" cy="433" r="5" fill="#fff"/>
  <!-- 嘴 + 舌头（舔嘴 = 好吃） -->
  <path d="M452,560 Q500,578 548,560 Q544,628 500,632 Q456,628 452,560Z" fill="${C.mouth}" ${S} stroke-width="10"/>
  <path d="M470,612 Q500,596 530,612 Q520,630 500,631 Q480,630 470,612Z" fill="${C.pink}"/>
  <path d="M536,566 Q584,548 584,584 Q582,614 548,602 Q540,588 536,566Z" fill="${C.pink}" ${S} stroke-width="9"/>
  <path d="M560,572 Q566,584 560,596" fill="none" stroke="#E0566A" stroke-width="5" stroke-linecap="round"/>
  <!-- 嘴套 -->
  <g ${S}><circle cx="462" cy="515" r="56" fill="${C.muzzle}"/><circle cx="538" cy="515" r="56" fill="${C.muzzle}"/></g>
  <circle cx="462" cy="515" r="50" fill="${C.muzzle}"/><circle cx="538" cy="515" r="50" fill="${C.muzzle}"/>
  <rect x="470" y="470" width="60" height="80" fill="${C.muzzle}"/>
  <g fill="${C.ink}"><circle cx="440" cy="522" r="5"/><circle cx="426" cy="540" r="5"/><circle cx="452" cy="545" r="5"/>
  <circle cx="560" cy="522" r="5"/><circle cx="574" cy="540" r="5"/><circle cx="548" cy="545" r="5"/></g>
  <!-- 鼻子 -->
  <path d="M466,478 Q500,466 534,478 Q542,484 532,496 L508,516 Q500,522 492,516 L468,496 Q458,484 466,478Z" fill="${C.ink}"/>
  <ellipse cx="488" cy="482" rx="10" ry="5" fill="#fff" opacity=".7"/>
  </g>
  ${NOHAT ? '' : `
  <!-- 厨师帽（黑金帽带写「狮城头条」） -->
  <g transform="translate(500 236) rotate(-7) scale(0.92) translate(-500 -250)">
    <g ${S} fill="#fff"><circle cx="424" cy="168" r="60"/><circle cx="500" cy="132" r="72"/><circle cx="576" cy="168" r="60"/><rect x="398" y="150" width="204" height="80"/></g>
    <g fill="#fff"><circle cx="424" cy="168" r="54"/><circle cx="500" cy="132" r="66"/><circle cx="576" cy="168" r="54"/><rect x="404" y="150" width="192" height="80"/></g>
    <path d="M462,120 Q470,98 492,92" fill="none" stroke="#D9DEE6" stroke-width="8" stroke-linecap="round"/>
    <rect x="384" y="198" width="232" height="70" rx="14" fill="${C.brand}" ${S}/>
    <text x="500" y="243" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="27" fill="#fff" letter-spacing="1.5">SG HEADLINE</text>
  </g>`}`;
}

// 点赞爪
function thumb(x, y, s = 1, rot = 0, mx = 1) {
  const S = `stroke="${C.ink}" stroke-width="${12 / s}" stroke-linejoin="round" stroke-linecap="round"`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * mx} ${s})">
    <rect x="-34" y="-128" width="60" height="132" rx="30" fill="${C.face}" ${S} transform="rotate(-8)"/>
    <rect x="-62" y="-40" width="132" height="116" rx="44" fill="${C.face}" ${S}/>
    <path d="M14,-8 H58 M14,22 H62 M14,50 H56" fill="none" ${S} stroke-width="${9 / s}"/>
    <ellipse cx="-24" cy="14" rx="16" ry="12" fill="${C.pink}" opacity=".8"/>
  </g>`;
}

// ===== 多方向方案 =====
let NOHAT = true;
let F = { fam: 'NotoSerif', w: 900, hat: 40, hatLs: 4, hatY: 247 };
C.black = '#1E1210'; C.brand = '#E3161D'; C.brandDark = '#A80F14'; C.cream = '#FFF6E5';
const TITLES = { shige: { zh: '食阁精选', en: 'HAWKER SELECTION' }, shangjia: { zh: '商家精选', en: 'MERCHANT SELECTION' } };

// 单色狮头标志
function mark(cx, cy, s, col = C.brand, face = '#fff') {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <path d="${mane(0, 0, 268, 96, 14, 0.75)}" fill="${col}"/>
    <circle cx="-128" cy="-118" r="46" fill="${face}"/><circle cx="128" cy="-118" r="46" fill="${face}"/>
    <circle cx="-128" cy="-118" r="22" fill="${col}"/><circle cx="128" cy="-118" r="22" fill="${col}"/>
    <ellipse cx="0" cy="14" rx="184" ry="168" fill="${face}"/>
    <g fill="${col}">
      <ellipse cx="-70" cy="-26" rx="23" ry="30"/><ellipse cx="70" cy="-26" rx="23" ry="30"/>
      <path d="M-36,28 Q0,16 36,28 Q44,34 34,46 L8,68 Q0,74 -8,68 L-34,46 Q-44,34 -36,28Z"/>
      <circle cx="-74" cy="70" r="7"/><circle cx="-96" cy="88" r="7"/><circle cx="-66" cy="96" r="7"/>
      <circle cx="74" cy="70" r="7"/><circle cx="96" cy="88" r="7"/><circle cx="66" cy="96" r="7"/>
    </g>
    <path d="M0,70 V96 M-50,92 Q-24,124 0,96 Q24,124 50,92" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}
const star = (x, y, r, fill) => `<path d="${burst(x, y, r, r * 0.42, 5, -90)}" fill="${fill}"/>`;
function seal(x, y, s, rot, line2, line2Font) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="${mane(0, 0, 86, 12, 28, 0.6)}" fill="url(#gS)" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>
    <circle r="70" fill="none" stroke="${C.black}" stroke-width="2.5"/><circle r="64" fill="none" stroke="${C.black}" stroke-width="1" opacity=".6"/>
    <text x="0" y="2" text-anchor="middle" font-family="Playfair" font-weight="800" font-size="46" fill="${C.black}">2027</text>
    <text x="3" y="38" text-anchor="middle" font-family="${line2Font}" font-weight="900" font-size="25" letter-spacing="6" fill="${C.black}">${line2}</text>
  </g>`;
}
function qText(id, b, txt, attrs, x0, x1, h) {
  return `<path id="${id}" d="M${x0},${b + h / 2} Q500,${b - h / 2} ${x1},${b + h / 2}" fill="none"/><text ${attrs}><textPath href="#${id}" startOffset="50%" text-anchor="middle">${txt}</textPath></text>`;
}
// 圆弧文字（渲染后由 fixArcs 精确居中）
function circText(id, r, top, txt, attrs) {
  const d = top ? `M${500 - r},500 A${r},${r} 0 0 1 ${500 + r},500` : `M${500 - r},500 A${r},${r} 0 0 0 ${500 + r},500`;
  return `<path id="${id}" d="${d}" fill="none"/><text ${attrs}><textPath href="#${id}" startOffset="${(Math.PI * r) / 2}" text-anchor="middle" data-target="${top ? -90 : 90}" data-dir="${top ? 1 : -1}">${txt}</textPath></text>`;
}

// 方案A：圆形认证章
function dirA(T, intl) {
  return { w: 1000, h: 1000, body: `<g filter="url(#cut)">
    <circle cx="500" cy="500" r="470" fill="${C.brand}"/>
    <circle cx="500" cy="500" r="450" fill="none" stroke="#fff" stroke-width="3"/>
    <circle cx="500" cy="500" r="328" fill="none" stroke="#fff" stroke-width="3"/>
    <circle cx="500" cy="500" r="318" fill="${C.cream}"/>
    ${circText('aTop', 352, true, '狮城头条', `font-family="NotoSerif" font-weight="900" font-size="98" letter-spacing="26" fill="#fff"`)}
    ${circText('aBot', 403, false, intl ? 'SG HEADLINE · INTERNATIONAL' : 'SG HEADLINE · 2027', `font-family="Montserrat" font-weight="700" font-size="${intl ? 32 : 40}" letter-spacing="${intl ? 5 : 9}" fill="#fff"`)}
    ${star(112, 500, 20, '#fff')}${star(888, 500, 20, '#fff')}
    <g transform="translate(500 436) scale(0.5) translate(-500 -452)">${lion()}</g>
    <path d="M18,628 H112 V752 H18 L54,690Z M982,628 H888 V752 H982 L946,690Z" fill="#B5832A"/>
    <path d="M60,604 Q500,566 940,604 L940,726 Q500,688 60,726Z" fill="url(#gR)"/>
    <path d="M74,616 Q500,579 926,616 M74,714 Q500,677 926,714" fill="none" stroke="${C.brandDark}" stroke-width="2" opacity=".55"/>
    ${qText('aRib', 646 + 104 * 0.36, T.zh, `font-family="NotoSerif" font-weight="900" font-size="104" letter-spacing="18" fill="${C.brand}"`, 110, 890, 38)}
    <text x="503" y="764" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="20" letter-spacing="6" fill="${C.brandDark}">${T.en}</text>
    ${intl ? `<text x="503" y="252" text-anchor="middle" font-family="Playfair" font-weight="800" font-size="40" fill="${C.brand}">2027</text>` : ''}
  </g>` };
}

// 方案B：红色方印（2×2 大字）
function dirB(T, intl) {
  const ch = (c, x, y) => `<text x="${x}" y="${y + 240 * 0.36}" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="240" fill="#fff">${c}</text>`;
  return { w: 1000, h: 1000, body: `<g filter="url(#cut)">
    <rect x="160" y="50" width="680" height="880" rx="44" fill="${C.brand}"/>
    <rect x="180" y="70" width="640" height="840" rx="30" fill="none" stroke="#fff" stroke-width="3"/>
    ${ch('狮', 365, 222)}${ch('城', 635, 222)}${ch('头', 365, 482)}${ch('条', 635, 482)}
    <rect x="200" y="642" width="600" height="150" rx="14" fill="${C.cream}"/>
    <text x="507" y="${704 + 104 * 0.36}" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="104" letter-spacing="14" fill="${C.brand}">${T.zh}</text>
    <text x="503" y="776" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="18" letter-spacing="6" fill="${C.brandDark}">${T.en}</text>
    <text x="504" y="862" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="${intl ? 22 : 28}" letter-spacing="${intl ? 4 : 8}" fill="#fff">${intl ? 'SG HEADLINE · INTERNATIONAL · 2027' : 'SG HEADLINE · 2027'}</text>
    <circle cx="862" cy="152" r="104" fill="${C.cream}" stroke="${C.brand}" stroke-width="12"/>
    ${mark(862, 156, 0.24)}
  </g>` };
}

// 方案C：横版门贴
function dirC(T, intl) {
  return { w: 1000, h: 560, body: `<g filter="url(#cut)">
    <rect x="18" y="18" width="964" height="524" rx="50" fill="${C.cream}" stroke="${C.brand}" stroke-width="16"/>
    <rect x="40" y="40" width="920" height="480" rx="34" fill="none" stroke="${C.brand}" stroke-width="2.5"/>
    ${mark(258, 290, 0.56)}
    <path d="M492,118 V442" stroke="${C.brand}" stroke-width="3"/>
    <text x="526" y="222" font-family="NotoSansSC" font-weight="900" font-size="96" letter-spacing="6" fill="${C.brand}">狮城头条</text>
    <text x="530" y="346" font-family="NotoSerif" font-weight="900" font-size="88" letter-spacing="12" fill="${C.black}">${T.zh}</text>
    <rect x="528" y="388" width="426" height="54" rx="27" fill="${C.brand}"/>
    <text x="741" y="424" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="${intl ? 17 : 20}" letter-spacing="3" fill="#fff">${intl ? T.en + ' · INTERNATIONAL' : T.en + ' · 2027'}</text>
  </g>` };
}

// 方案D：狮仔探头 + 招牌
function dirD(T, intl) {
  NOHAT = false;
  const L = lion();
  NOHAT = true;
  const paw = (x) => `<g transform="translate(${x} 488)"><ellipse rx="58" ry="40" fill="${C.face}" stroke="${C.ink}" stroke-width="10"/>
    <path d="M-22,10 V34 M0,12 V38 M22,10 V34" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/></g>`;
  return { w: 1000, h: 1000, body: `<g filter="url(#cut)">
    <g transform="translate(500 318) scale(0.62) translate(-500 -452)">${L}</g>
    ${seal(842, 250, 0.95, 10, intl ? '国际版' : '年度', 'NotoSerif')}
    <rect x="66" y="480" width="868" height="452" rx="36" fill="${C.cream}" stroke="${C.ink}" stroke-width="14"/>
    <rect x="90" y="504" width="820" height="404" rx="22" fill="none" stroke="${C.brand}" stroke-width="5"/>
    <text x="507" y="${612 + 146 * 0.36}" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="146" letter-spacing="14" fill="${C.brand}">狮城头条</text>
    <rect x="128" y="702" width="744" height="138" rx="16" fill="${C.brand}"/>
    <text x="508" y="${771 + 104 * 0.36}" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="104" letter-spacing="16" fill="#fff">${T.zh}</text>
    <text x="502" y="884" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="22" letter-spacing="5" fill="${C.black}">SG HEADLINE · ${T.en}</text>
    ${paw(318)}${paw(682)}
  </g>` };
}

const defs = (shadow) => `<defs>
  <linearGradient id="gS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F9E7A8"/><stop offset=".45" stop-color="#E2B657"/><stop offset=".7" stop-color="#C08A2E"/><stop offset="1" stop-color="#F3D88E"/></linearGradient>
  <linearGradient id="gR" x1="0" y1="570" x2="0" y2="726" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFF0BE"/><stop offset=".45" stop-color="#F2CF77"/><stop offset=".8" stop-color="#D9A848"/><stop offset="1" stop-color="#F6DC92"/></linearGradient>
  <filter id="cut" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="b"/>
    <feComponentTransfer in="b" result="edge"><feFuncA type="linear" slope="40" intercept="-2.5"/></feComponentTransfer>
    <feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="white"/>
    ${shadow ? `<feGaussianBlur in="edge" stdDeviation="10" result="sb"/><feOffset in="sb" dy="10" result="so"/><feFlood flood-color="#3a2010" flood-opacity=".25"/><feComposite in2="so" operator="in" result="shadow"/>` : ''}
    <feMerge>${shadow ? '<feMergeNode in="shadow"/>' : ''}<feMergeNode in="white"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter></defs>`;
const IDS = /id="(cut|gS|gR|aTop|aBot|aRib)"/g;
const wrap = (d, shadow, id = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d.w} ${d.h}" width="${d.w}" height="${d.h}">${defs(shadow)}${d.body}</svg>`
    .replace(IDS, `id="$1${id}"`).replace(/url\(#(cut|gS|gR)\)/g, `url(#$1${id})`).replace(/href="#(aTop|aBot|aRib)"/g, `href="#$1${id}"`);

const fontCss = `
@font-face{font-family:NotoSerif;src:url('file://${DIR}/fonts/NotoSerifSC.ttf');font-weight:200 900}
@font-face{font-family:NotoSansSC;src:url('file://${DIR}/fonts/NotoSansSC.ttf');font-weight:100 900}
@font-face{font-family:Playfair;src:url('file://${DIR}/fonts/Playfair.ttf');font-weight:400 900}
@font-face{font-family:Montserrat;src:url('file://${DIR}/fonts/Montserrat.ttf');font-weight:100 900}
html,body{margin:0;background:transparent}svg{display:block}`;

async function fixArcs(p) {
  await p.evaluate(() => document.querySelectorAll('textPath[data-target]').forEach((tp) => {
    const t = tp.parentNode, n = t.getNumberOfChars();
    const target = (+tp.dataset.target * Math.PI) / 180, dir = +tp.dataset.dir;
    for (let k = 0; k < 3; k++) {
      const a = t.getStartPositionOfChar(0), b = t.getEndPositionOfChar(n - 1);
      const r = Math.hypot(a.x - 500, a.y - 500);
      const a1 = Math.atan2(a.y - 500, a.x - 500), a2 = Math.atan2(b.y - 500, b.x - 500);
      const mid = Math.atan2(Math.sin(a1) + Math.sin(a2), Math.cos(a1) + Math.cos(a2));
      let d = target - mid; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      tp.setAttribute('startOffset', parseFloat(tp.getAttribute('startOffset')) + d * r * dir);
    }
  }));
}
async function render(b, d, file) {
  const hp = path.join(DIR, 'tmp_d.html');
  fs.writeFileSync(hp, `<!doctype html><meta charset="utf-8"><style>${fontCss}@page{size:${d.w}px ${d.h}px;margin:0}</style>${wrap(d, false)}`);
  const p = await b.newPage({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: 2 });
  await p.goto('file://' + hp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); await fixArcs(p);
  await p.screenshot({ path: file + '.png', omitBackground: true });
  await p.pdf({ path: file + '.pdf', width: d.w + 'px', height: d.h + 'px', printBackground: true, pageRanges: '1' });
  await p.close(); fs.unlinkSync(hp);
}
async function sheet(b, items, file) {
  const W = 640;
  const html = `<!doctype html><meta charset="utf-8"><style>${fontCss}body{background:#efe6d6;display:grid;grid-template-columns:repeat(2,${W}px);gap:30px 40px;padding:36px;width:${W * 2 + 40}px;align-items:center}
    figure{margin:0;text-align:center;font:700 28px NotoSerif;color:#3a2418}svg{width:${W}px;height:auto}figcaption{margin-top:6px}</style>` +
    items.map(([label, d], i) => `<figure>${wrap(d, true, 'p' + i)}<figcaption>${label}</figcaption></figure>`).join('');
  const hp = path.join(DIR, 'tmp_s.html');
  fs.writeFileSync(hp, html);
  const p = await b.newPage({ viewport: { width: W * 2 + 40 + 72, height: 900 }, deviceScaleFactor: 1 });
  await p.goto('file://' + hp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600); await fixArcs(p);
  await p.screenshot({ path: file, fullPage: true }); await p.close(); fs.unlinkSync(hp);
}

const DIRS = { A: ['方案A 圆形认证章', dirA], B: ['方案B 红色方印', dirB], C: ['方案C 横版门贴', dirC], D: ['方案D 狮仔探头招牌', dirD] };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const only = process.argv[3];
  if (!only) {
    const items = Object.values(DIRS).map(([label, fn]) => [label, fn(TITLES.shige, false)]);
    await sheet(b, items, path.join(OUT, '四个方向对比.png'));
    for (const [k, [label, fn]] of Object.entries(DIRS)) await render(b, fn(TITLES.shige, false), path.join(OUT, label.replace(' ', '_')));
  } else {
    const [label, fn] = DIRS[only];
    const items = [];
    for (const t of ['shige', 'shangjia']) for (const intl of [false, true]) {
      const d = fn(TITLES[t], intl), name = `狮城头条_${TITLES[t].zh}2027_${intl ? '国际版' : '标准版'}`;
      await render(b, d, path.join(OUT, name)); items.push([name.replace('狮城头条_', '').replace('2027_', ' · '), d]);
    }
    await sheet(b, items, path.join(OUT, '总览.png'));
  }
  await b.close();
})();
