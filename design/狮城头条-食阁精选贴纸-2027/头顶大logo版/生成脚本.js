// 狮城头条 · 食阁精选 2027 —— 卡通狮子贴纸生成脚本
// 用法：node cartoon.js <输出目录>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = __dirname;
const OUT = process.argv[2] || path.join(DIR, 'out_cartoon');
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

// ===== 字体方案 =====
const FONTS = {
  song: { key: '宋体', fam: 'NotoSerif', w: 900, ls: 16, size: 104, sizeI: 72, dy: 0.36, hat: 40, hatLs: 4, hatY: 247 },
  shufa: { key: '书法', fam: 'MSZ', w: 400, ls: 4, size: 122, sizeI: 86, dy: 0.36, hat: 46, hatLs: 2, hatY: 249 },
  xiaowei: { key: '雅宋', fam: 'XW', w: 400, ls: 16, size: 108, sizeI: 74, dy: 0.36, hat: 42, hatLs: 4, hatY: 247 },
};
let F = FONTS.song;
let NOHAT = false;
C.black = '#1E1210';
C.brand = '#E3161D';
C.brandDark = '#8E0B10';

const TITLES = {
  shige: { zh: '食阁精选', en: 'HAWKER SELECTION' },
  shangjia: { zh: '商家精选', en: 'MERCHANT SELECTION' },
};

function arcText(id, b, txt, attrs, x0 = 170, x1 = 830, h = 20) {
  const p = `<path id="${id}" d="M${x0},${b + h / 2} Q500,${b - h / 2} ${x1},${b + h / 2}" fill="none"/>`;
  return p + `<text ${attrs}><textPath href="#${id}" startOffset="50%" text-anchor="middle">${txt}</textPath></text>`;
}

function sticker(t, intl) {
  const T = TITLES[t];
  const S = `stroke="${C.ink}" stroke-width="12" stroke-linejoin="round"`;
  NOHAT = true;
  const lionSvg = lion();
  NOHAT = false;
  // 头顶大 logo：厨师帽 + 红色大帽带「狮城头条」
  const puffs = (g) => `<circle cx="392" cy="118" r="${64 - g}"/><circle cx="500" cy="88" r="${80 - g}"/><circle cx="608" cy="118" r="${64 - g}"/><rect x="${352 + g}" y="108" width="${296 - 2 * g}" height="80"/>`;
  const hat = `
    <g transform="rotate(-4 500 210)">
      <g fill="#fff" ${S}>${puffs(0)}</g><g fill="#fff">${puffs(6)}</g>
      <path d="M450,70 Q462,44 488,36" fill="none" stroke="#D9DEE6" stroke-width="9" stroke-linecap="round"/>
      <rect x="200" y="156" width="600" height="124" rx="22" fill="${C.brand}" ${S}/>
      <rect x="213" y="169" width="574" height="98" rx="13" fill="none" stroke="#fff" stroke-width="2.5" opacity=".9"/>
      <text x="506" y="${218 + 102 * 0.36 + 5}" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="102" letter-spacing="14" fill="${C.brandDark}">狮城头条</text>
      <text x="506" y="${218 + 102 * 0.36}" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="102" letter-spacing="14" fill="#fff">狮城头条</text>
    </g>`;
  // 红色大绶带：食阁精选 / 商家精选
  const big = 148, bigB = 668 + big * 0.36;
  const title = arcText('bA', bigB + 7, T.zh, `font-family="NotoSerif" font-weight="900" font-size="${big}" letter-spacing="14" fill="${C.brandDark}"`, 90, 910, 46) +
    arcText('bB', bigB, T.zh, `font-family="NotoSerif" font-weight="900" font-size="${big}" letter-spacing="14" fill="#fff"`, 90, 910, 46);
  const pillTxt = intl ? `${T.en} · INTERNATIONAL` : `SG HEADLINE · ${T.en}`;
  const pillW = Math.round(pillTxt.length * 18.6 + 50);
  const pill = `
    <rect x="${500 - pillW / 2}" y="816" width="${pillW}" height="62" rx="31" fill="${C.black}" ${S} stroke-width="9"/>
    <rect x="${500 - pillW / 2 + 8}" y="824" width="${pillW - 16}" height="46" rx="23" fill="none" stroke="url(#gS)" stroke-width="1.6"/>
    <text x="500" y="855" text-anchor="middle" font-family="Montserrat" font-weight="600" font-size="22" letter-spacing="4" fill="url(#gS)">${pillTxt}</text>`;
  const sealTxt = intl
    ? `<text x="0" y="2" text-anchor="middle" font-family="Playfair" font-weight="800" font-size="46" fill="${C.black}">2027</text>
       <text x="0" y="38" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="25" letter-spacing="3" fill="${C.black}">国际版</text>`
    : `<text x="0" y="2" text-anchor="middle" font-family="Playfair" font-weight="800" font-size="46" fill="${C.black}">2027</text>
       <text x="0" y="38" text-anchor="middle" font-family="NotoSerif" font-weight="900" font-size="26" letter-spacing="6" fill="${C.black}">年度</text>`;
  return `
  <g filter="url(#cut)"><g transform="translate(0 46)">
    <g transform="translate(500 430) scale(0.74) translate(-500 -452)">${lionSvg}</g>
    ${thumb(188, 500, 0.68, -10, -1)}
    <g transform="translate(836 430) rotate(10) scale(0.92)">
      <path d="${mane(0, 0, 86, 12, 28, 0.6)}" fill="url(#gS)" stroke="${C.ink}" stroke-width="10" stroke-linejoin="round"/>
      <circle r="70" fill="none" stroke="${C.black}" stroke-width="2.5"/>
      <circle r="64" fill="none" stroke="${C.black}" stroke-width="1" opacity=".6"/>
      ${sealTxt}
    </g>
    ${hat}
    <g ${S}>
      <path d="M32,618 H140 V796 H32 L78,707Z" fill="${C.brandDark}"/>
      <path d="M968,618 H860 V796 H968 L922,707Z" fill="${C.brandDark}"/>
      <path d="M90,600 Q500,554 910,600 L910,772 Q500,726 90,772Z" fill="${C.brand}"/>
    </g>
    <path d="M104,613 Q500,568 896,613 M104,759 Q500,714 896,759" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>
    ${title}
    ${pill}
  </g></g>`;
}

// 极简单色图标
function icon() {
  const puffs = (g) => `<circle cx="424" cy="178" r="${60 + g}"/><circle cx="500" cy="142" r="${72 + g}"/><circle cx="576" cy="178" r="${60 + g}"/><rect x="${398 - g}" y="160" width="${204 + 2 * g}" height="80"/>`;
  return `<g filter="url(#cut)">
    <path d="${mane(500, 488, 282, 82, 18, 0.5)}" fill="${C.red}"/>
    <ellipse cx="500" cy="500" rx="190" ry="176" fill="#fff"/>
    <g fill="${C.red}">
      <ellipse cx="432" cy="470" rx="25" ry="32"/><ellipse cx="568" cy="470" rx="25" ry="32"/>
      <path d="M470,530 Q500,519 530,530 Q537,535 528,546 L507,564 Q500,569 493,564 L472,546 Q463,535 470,530Z"/>
    </g>
    <path d="M500,566 V590 M438,584 Q470,620 500,590 Q530,620 562,584" fill="none" stroke="${C.red}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(500 250) rotate(-7) scale(0.92) translate(-500 -250)">
      <g fill="#fff">${puffs(14)}<rect x="376" y="202" width="248" height="86" rx="22"/></g>
      <g fill="${C.red}">${puffs(0)}</g>
      <path d="M462,128 Q470,104 494,98" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <rect x="388" y="214" width="224" height="62" rx="14" fill="${C.red}" stroke="#fff" stroke-width="9"/>
      <text x="500" y="260" text-anchor="middle" font-family="${F.fam}" font-weight="${F.w}" font-size="${F.hat}" fill="#fff" letter-spacing="${F.hatLs}">狮城头条</text>
    </g>
  </g>`;
}

const defs = (shadow) => `<defs>
  <linearGradient id="gT" x1="0" y1="712" x2="0" y2="872" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#FFF3C4"/><stop offset=".38" stop-color="#F0CF7A"/><stop offset=".6" stop-color="#C99634"/><stop offset="1" stop-color="#F6DE97"/></linearGradient>
  <linearGradient id="gP" x1="0" y1="805" x2="0" y2="885" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".45" stop-color="#EBC46A"/><stop offset=".75" stop-color="#C08A2E"/><stop offset="1" stop-color="#F3D88E"/></linearGradient>
  <linearGradient id="gS" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F9E7A8"/><stop offset=".45" stop-color="#E2B657"/><stop offset=".7" stop-color="#C08A2E"/><stop offset="1" stop-color="#F3D88E"/></linearGradient>
  <filter id="cut" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/>
    <feComponentTransfer in="b" result="edge"><feFuncA type="linear" slope="40" intercept="-2.5"/></feComponentTransfer>
    <feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="white"/>
    ${shadow ? `<feGaussianBlur in="edge" stdDeviation="10" result="sb"/><feOffset in="sb" dy="10" result="so"/><feFlood flood-color="#3a2010" flood-opacity=".28"/><feComposite in2="so" operator="in" result="shadow"/>` : ''}
    <feMerge>${shadow ? '<feMergeNode in="shadow"/>' : ''}<feMergeNode in="white"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter></defs>`;

const wrap = (body, shadow, id = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">${defs(shadow)}${body}</svg>`
    .replace(/id="(cut|rib[A-C]?|b[AB]|gT|gS|gP)"/g, `id="$1${id}"`).replace(/url\(#(cut|gT|gS|gP)\)/g, `url(#$1${id})`).replace(/href="#(rib[A-C]?|b[AB])"/g, `href="#$1${id}"`);

const fontCss = `
@font-face{font-family:NotoSerif;src:url('file://${DIR}/fonts/NotoSerifSC.ttf');font-weight:200 900}
@font-face{font-family:MSZ;src:url('file://${DIR}/fonts/MaShanZheng.ttf')}
@font-face{font-family:XW;src:url('file://${DIR}/fonts/ZCOOLXiaoWei.ttf')}
@font-face{font-family:Playfair;src:url('file://${DIR}/fonts/Playfair.ttf');font-weight:400 900}
@font-face{font-family:Montserrat;src:url('file://${DIR}/fonts/Montserrat.ttf');font-weight:100 900}
html,body{margin:0;background:transparent}svg{display:block}`;

async function sheet(b, bodies, cols, file) {
  const W = 700, gap = 10, pad = 30;
  const html = `<!doctype html><meta charset="utf-8"><style>${fontCss}body{background:#efe6d6;display:grid;grid-template-columns:repeat(${cols},${W}px);gap:${gap}px;padding:${pad}px;width:${cols * W + (cols - 1) * gap}px}
    figure{margin:0;text-align:center;font:600 26px NotoSerif;color:#3a2418}svg{width:${W}px;height:${W}px}</style>` +
    bodies.map(([label, body], i) => `<figure>${wrap(body, true, 'p' + i)}<figcaption>${label}</figcaption></figure>`).join('');
  const hp = path.join(DIR, 'tmp_sheet.html');
  fs.writeFileSync(hp, html);
  const p = await b.newPage({ viewport: { width: cols * W + (cols - 1) * gap + pad * 2, height: 800 }, deviceScaleFactor: 1 });
  await p.goto('file://' + hp);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600);
  await p.screenshot({ path: file, fullPage: true });
  await p.close();
  fs.unlinkSync(hp);
}

(async () => {
  const mode = process.argv[3] || 'all';
  const b = await chromium.launch();
  if (mode === 'compare') {
    const bodies = [];
    for (const k of ['song', 'shufa', 'xiaowei']) { F = FONTS[k]; bodies.push([`${F.key} · 食阁精选`, sticker('shige', false)]); }
    for (const k of ['song', 'shufa', 'xiaowei']) { F = FONTS[k]; bodies.push([`${F.key} · 商家精选（国际版）`, sticker('shangjia', true)]); }
    await sheet(b, bodies, 3, path.join(OUT, '字体对比.png'));
    await b.close();
    return;
  }
  F = FONTS[process.argv[4] || 'song'];
  const jobs = [];
  for (const t of ['shige', 'shangjia']) for (const intl of [false, true])
    jobs.push([`狮城头条_${TITLES[t].zh}2027_${intl ? '国际版' : '标准版'}`, sticker(t, intl)]);
  jobs.push(['狮城头条_狮仔图标_单色', icon()]);
  for (const [name, body] of jobs) {
    const hp = path.join(DIR, 'tmp_c.html');
    fs.writeFileSync(hp, `<!doctype html><meta charset="utf-8"><style>${fontCss}@page{size:1000px 1000px;margin:0}</style>${wrap(body, false)}`);
    const p = await b.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 2 });
    await p.goto('file://' + hp);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, name + '.png'), omitBackground: true });
    await p.pdf({ path: path.join(OUT, name + '.pdf'), width: '1000px', height: '1000px', printBackground: true, pageRanges: '1' });
    await p.close();
    fs.unlinkSync(hp);
    console.log(name);
  }
  await sheet(b, jobs.slice(0, 4).map(([n, body]) => [n.replace('狮城头条_', '').replace('2027_', ' · '), body]), 2, path.join(OUT, '总览.png'));
  await b.close();
})();
