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
  <!-- 厨师帽（帽带写「狮城头条」） -->
  <g transform="translate(500 236) rotate(-7) scale(0.92) translate(-500 -250)">
    <g ${S} fill="#fff"><circle cx="424" cy="168" r="60"/><circle cx="500" cy="132" r="72"/><circle cx="576" cy="168" r="60"/><rect x="398" y="150" width="204" height="80"/></g>
    <g fill="#fff"><circle cx="424" cy="168" r="54"/><circle cx="500" cy="132" r="66"/><circle cx="576" cy="168" r="54"/><rect x="404" y="150" width="192" height="80"/></g>
    <path d="M462,120 Q470,98 492,92" fill="none" stroke="#D9DEE6" stroke-width="8" stroke-linecap="round"/>
    <rect x="390" y="200" width="220" height="66" rx="16" fill="#fff" ${S}/>
    <text x="500" y="250" text-anchor="middle" font-family="QK" font-size="47" fill="${C.red}" letter-spacing="2">狮城头条</text>
  </g>`;
}

// 点赞爪
function thumb(x, y, s = 1, rot = 0) {
  const S = `stroke="${C.ink}" stroke-width="${12 / s}" stroke-linejoin="round" stroke-linecap="round"`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <rect x="-34" y="-128" width="60" height="132" rx="30" fill="${C.face}" ${S} transform="rotate(-8)"/>
    <rect x="-62" y="-40" width="132" height="116" rx="44" fill="${C.face}" ${S}/>
    <path d="M14,-8 H58 M14,22 H62 M14,50 H56" fill="none" ${S} stroke-width="${9 / s}"/>
    <ellipse cx="-24" cy="14" rx="16" ry="12" fill="${C.pink}" opacity=".8"/>
  </g>`;
}


function arcText(id, b, txt, attrs) {
  const p = `<path id="${id}" d="M170,${b + 20} Q500,${b - 20} 830,${b + 20}" fill="none"/>`;
  return p + `<text ${attrs}><textPath href="#${id}" startOffset="50%" text-anchor="middle">${txt}</textPath></text>`;
}
function ribbonText(intl) {
  const main = (b, size) =>
    arcText('ribA', b + 6, '食阁精选', `font-family="QK" font-size="${size}" letter-spacing="12" fill="${C.ink}"`) +
    arcText('ribB', b, '食阁精选', `font-family="QK" font-size="${size}" letter-spacing="12" fill="${C.red}"`);
  return intl
    ? main(796, 80) + arcText('ribC', 831, 'HAWKER PICKS', `font-family="Fredoka" font-weight="700" font-size="22" letter-spacing="6" fill="${C.ink}"`)
    : main(830, 106);
}
function sticker(intl) {
  const ribbonSubUnused = intl ? `<text x="500" y="806" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="25" letter-spacing="5" fill="${C.ink}">HAWKER PICKS</text>` : '';
  const ribbonMainY = intl ? 770 : 792;
  const pillTxt = intl ? 'SG HEADLINE · INTERNATIONAL EDITION' : 'SG HEADLINE · HAWKER PICKS';
  const pillW = intl ? 640 : 520;
  const burstTxt = intl
    ? `<text x="0" y="-4" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="${C.red}">2027</text>
       <text x="0" y="40" text-anchor="middle" font-family="QK" font-size="34" fill="${C.ink}">国际版</text>`
    : `<text x="0" y="6" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="54" fill="${C.red}">2027</text>
       <text x="0" y="40" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="17" letter-spacing="3" fill="${C.ink}">SINGAPORE</text>`;
  return `
  <g filter="url(#cut)">
    ${lion()}
    <!-- 2027 爆炸贴 -->
    <g transform="translate(168 236) rotate(-12)">
      <path d="${burst(0, 0, 100, 84, 16)}" fill="${C.yellow}" stroke="${C.ink}" stroke-width="11" stroke-linejoin="round"/>
      ${burstTxt}
    </g>
    <!-- 绶带 -->
    <g stroke="${C.ink}" stroke-width="12" stroke-linejoin="round">
      <path d="M84,752 H196 V880 H84 L124,816Z" fill="${C.yellowDark}"/>
      <path d="M916,752 H804 V880 H916 L876,816Z" fill="${C.yellowDark}"/>
      <path d="M150,740 Q500,700 850,740 L850,870 Q500,830 150,870Z" fill="${C.yellow}"/>
    </g>
    ${ribbonText(intl)}
    ${thumb(790, 640, 0.9, 10)}
    <!-- 底部胶囊 -->
    <rect x="${500 - pillW / 2}" y="886" width="${pillW}" height="62" rx="31" fill="${C.ink}"/>
    <text x="500" y="927" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="27" letter-spacing="2" fill="#fff">${pillTxt}</text>
  </g>`;
}

// 极简单色图标（类似「一个红叉子」那样的识别符号）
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
      <text x="500" y="262" text-anchor="middle" font-family="QK" font-size="46" fill="#fff" letter-spacing="2">狮城头条</text>
    </g>
  </g>`;
}

const defs = (shadow) => `<defs>
  <filter id="cut" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/>
    <feComponentTransfer in="b" result="edge"><feFuncA type="linear" slope="40" intercept="-2.5"/></feComponentTransfer>
    <feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="white"/>
    ${shadow ? `<feGaussianBlur in="edge" stdDeviation="10" result="sb"/><feOffset in="sb" dy="10" result="so"/><feFlood flood-color="#3a2010" flood-opacity=".28"/><feComposite in2="so" operator="in" result="shadow"/>` : ''}
    <feMerge>${shadow ? '<feMergeNode in="shadow"/>' : ''}<feMergeNode in="white"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter></defs>`;

const wrap = (body, shadow, id = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">${defs(shadow)}${body}</svg>`
    .replace(/id="(cut|rib[A-C]?)"/g, `id="$1${id}"`).replace(/url\(#cut\)/g, `url(#cut${id})`).replace(/href="#(rib[A-C]?)"/g, `href="#$1${id}"`);

const fontCss = `
@font-face{font-family:QK;src:url('file://${DIR}/fonts/ZCOOLQingKeHuangYou.ttf')}
@font-face{font-family:Fredoka;src:url('file://${DIR}/fonts/Fredoka.ttf');font-weight:300 700}
html,body{margin:0;background:transparent}svg{display:block}`;

(async () => {
  const b = await chromium.launch();
  const jobs = [
    ['狮城头条_食阁精选2027_卡通_标准版', sticker(false)],
    ['狮城头条_食阁精选2027_卡通_国际版', sticker(true)],
    ['狮城头条_狮仔图标_单色', icon()],
  ];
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
    console.log(name);
  }
  const prev = `<!doctype html><meta charset="utf-8"><style>${fontCss}body{background:#efe6d6;display:flex;gap:10px;padding:30px;width:2310px}svg{width:760px;height:760px}</style>` +
    jobs.map(([, body], i) => wrap(body, true, 'p' + i)).join('');
  const hp = path.join(DIR, 'tmp_c.html');
  fs.writeFileSync(hp, prev);
  const p = await b.newPage({ viewport: { width: 2370, height: 820 }, deviceScaleFactor: 1 });
  await p.goto('file://' + hp);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, '卡通版总览.png'), fullPage: true });
  await b.close();
  fs.unlinkSync(hp);
})();
