/* ===== ペット部分（TOEIC対策 v2.38.1 の index.html から切り出し） =====
   [A] 絵：index.html 1498〜2016行目
   [B] 動き：index.html 2386〜2791行目
   ※ この2つの区切りコメントは消さないでください（戻すときの目印です） */
/* ===== [A] 絵 ここから ===== */
/* ---------- ペットの絵（すべてこのアプリ用のオリジナル） ----------
  種族：犬・猫（ゆるかわ系）、鯉・竜（かっこいい系）。各5種類（卵からランダムに生まれる）
  stage 0 卵 / 1 ひびの入った卵 / 2〜8 成長段階
  mood: happy / normal / sad / limp
*/
const SPECIES = {
  dog:    {name:'犬', egg:['#fff4e3','#e3a35c'], v:[
    {n:'柴犬', br:'shiba', c:'#f08a3c', l:'#fffaf2'},
    {n:'ラブラドールレトリバー', br:'lab', c:'#7b5440', l:'#b08a70', d:'#5e3e2f'},
    {n:'ゴールデンレトリバー', br:'golden', c:'#f4b85e', l:'#fde8c2', d:'#e09a44'},
    {n:'ミニチュアシュナウザー', br:'schnauzer', c:'#a2a1ab', l:'#fbfaf7', d:'#74737e'},
    {n:'コーギー', br:'corgi', c:'#f0943e', l:'#fffaf2'}]},
  cat:    {name:'猫', egg:['#f8f2e6','#b9a48a'], v:[
    {n:'三毛猫', c:'#f6efd9', patch:['#a4886a','#6e6560']},
    {n:'黒猫', c:'#7e7d85', eye:'#86c3c0', dark:true},
    {n:'ハチワレ', c:'#7e7d85', mask:'#f6efd9'},
    {n:'茶トラ', c:'#ebc98e', stripe:'#d99a4c'},
    {n:'サバトラ', c:'#b0b1b0', stripe:'#8a8d94'}]},
  koi:    {name:'鯉', egg:['#eef6ff','#d8381f'], v:[
    {n:'紅白', c:'#f8f6f1', d:'#c7c2b8', fin:'#f4f5f6', ray:'#9ea4ac', pat:'kohaku'},
    {n:'大正三色', c:'#f8f6f1', d:'#c7c2b8', fin:'#f4f5f6', ray:'#8d939b', pat:'sanke'},
    {n:'黄金', c:'#f6ad32', d:'#d58715', fin:'#f9c35a', finBase:'#ee9a26', ray:'#d8831c', pat:'ogon'},
    {n:'昭和三色', c:'#2b2426', d:'#151112', fin:'#f2f2f3', finBase:'#3a3335', ray:'#6a6f77', pat:'showa'},
    {n:'丹頂', c:'#f8f6f1', d:'#c7c2b8', fin:'#f4f5f6', ray:'#9ea4ac', pat:'tancho'}]},
  dragon: {name:'竜', egg:['#2a2a30','#f3e8c8'], v:[
    {n:'灰色の竜', c:'#9b98a0', d:'#6f6c75', m:'#5b5957'},
    {n:'青い竜', c:'#7f9fd2', d:'#56739f', m:'#3f4f74'},
    {n:'赤い竜', c:'#e0806c', d:'#b2574a', m:'#7a3a32'},
    {n:'緑の竜', c:'#83b585', d:'#5a8a5e', m:'#3f5e44'},
    {n:'金の竜', c:'#e6c15c', d:'#b99331', m:'#8a6a2a', b:'#fbf2d2'}]}
};

const STAGES = [[0,'たまご'],[1,'ひびの入ったたまご'],[3,'あかちゃん'],[7,'こども'],[14,'わかもの'],[30,'おとな'],[90,'名人'],[180,'師範'],[365,'伝説の師範']];
const STAGE_SCALE = [1, 1, .58, .68, .78, .88, .94, 1, 1.04];
const INK = '#2a1d17';
let PUID = 0;
const puid = () => 'pg' + (++PUID);
const f1 = n => (+n).toFixed(1);
/* 4つ角のきらきら */
function twinkle(x, y, r, c = '#fff6a8'){
  return `<path d="M${f1(x)} ${f1(y-r)} Q${f1(x)} ${f1(y)} ${f1(x+r)} ${f1(y)} Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y+r)} Q${f1(x)} ${f1(y)} ${f1(x-r)} ${f1(y)} Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y-r)} Z" fill="${c}"/>`;
}

/* ---- 卵 ---- */
function petEgg(sp, stage){
  const [base, acc] = SPECIES[sp].egg, id = puid();
  const shell = 'M60 28 C82 28 92 58 92 76 C92 96 78 108 60 108 C42 108 28 96 28 76 C28 58 38 28 60 28 Z';
  let fill, pat = '', crack = '', glow = '';
  if (sp === 'dog' || sp === 'cat'){
    fill = `<defs><radialGradient id="${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${acc}" stop-opacity=".55"/></radialGradient></defs>`;
    const paw = (x, y, s) => `<g fill="${acc}" opacity=".7" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="3" rx="4.2" ry="3.4"/><circle cx="-4.4" cy="-2.6" r="1.8"/><circle cx="-1.5" cy="-4.8" r="1.8"/><circle cx="1.5" cy="-4.8" r="1.8"/><circle cx="4.4" cy="-2.6" r="1.8"/></g>`;
    const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 3 C-6 -2 -4 -7 0 -4 C4 -7 6 -2 0 3 Z" fill="${acc}" opacity=".75"/>`;
    pat = sp === 'dog' ? paw(48, 58, 1) + paw(72, 80, 1.1) + paw(50, 92, .8) + heart(72, 50, .9) : heart(46, 56, 1.1) + heart(74, 84, 1.2) + heart(52, 92, .8) + paw(73, 54, .85);
    if (stage === 1) crack = `<polyline points="30,70 38,62 45,71 53,61 60,71 67,61 75,71 82,62 90,70" fill="none" stroke="#8a6a3a" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="52" cy="80" rx="3.6" ry="4.4" fill="${INK}"/><ellipse cx="68" cy="80" rx="3.6" ry="4.4" fill="${INK}"/><circle cx="53.3" cy="78.4" r="1.4" fill="#fff"/><circle cx="69.3" cy="78.4" r="1.4" fill="#fff"/><ellipse cx="45" cy="86" rx="3.4" ry="2" fill="#ff7f9a" opacity=".5"/><ellipse cx="75" cy="86" rx="3.4" ry="2" fill="#ff7f9a" opacity=".5"/>` + twinkle(88, 44, 4);
    return `<ellipse cx="60" cy="110" rx="26" ry="4.5" fill="#000" opacity=".12"/>${fill}<path d="${shell}" fill="url(#${id})" stroke="${acc}" stroke-width="2" stroke-opacity=".6"/>${pat}${crack}<ellipse cx="48" cy="44" rx="6" ry="9" fill="#fff" opacity=".6" transform="rotate(25 48 44)"/>`;
  }
  const cid = puid();
  if (sp === 'koi'){
    fill = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e6f0ff"/><stop offset=".75" stop-color="#ffe9f1"/><stop offset="1" stop-color="#bcd2f0"/></linearGradient><clipPath id="${cid}"><path d="${shell}"/></clipPath></defs>`;
    let waves = '';
    for (let r = 0; r < 6; r++) for (let c = -1; c < 6; c++){ const x = 24 + c*16 + (r % 2)*8, y = 50 + r*11; waves += `<path d="M${x-8} ${y} A8 8 0 0 1 ${x+8} ${y} M${x-5} ${y} A5 5 0 0 1 ${x+5} ${y}" fill="none" stroke="#7ea4d6" stroke-width="1.1" opacity=".55"/>`; }
    pat = `<g clip-path="url(#${cid})">${waves}<path d="M30 62 C46 46 70 44 88 56" stroke="${acc}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
    if (stage === 1) crack = `<polyline points="30,72 39,63 46,73 54,62 61,72 68,61 76,72 84,63 90,70" fill="none" stroke="#ffcf4a" stroke-width="2.6" stroke-linejoin="round"/>` + twinkle(86, 40, 5) + twinkle(36, 46, 3);
    return `<ellipse cx="60" cy="110" rx="26" ry="4.5" fill="#000" opacity=".14"/>${fill}<path d="${shell}" fill="url(#${id})" stroke="#9fb6d8" stroke-width="1.6"/>${pat}${crack}<ellipse cx="47" cy="44" rx="5" ry="10" fill="#fff" opacity=".8" transform="rotate(25 47 44)"/>`;
  }
  /* dragon */
  fill = `<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#5f8a72"/><stop offset=".6" stop-color="${base}"/><stop offset="1" stop-color="#14221b"/></radialGradient><clipPath id="${cid}"><path d="${shell}"/></clipPath></defs>`;
  let scales = '';
  for (let r = 0; r < 9; r++) for (let c = -1; c < 7; c++){ const x = 22 + c*12 + (r % 2)*6, y = 30 + r*9; scales += `<path d="M${x-6} ${y} Q${x} ${y+9} ${x+6} ${y}" fill="none" stroke="#0e1813" stroke-width="1.3" opacity=".55"/>`; }
  pat = `<g clip-path="url(#${cid})">${scales}</g>`;
  glow = `<path d="M60 40 L56 52 L63 60 L57 72" fill="none" stroke="${acc}" stroke-width="1.6" opacity=".45"/>`;
  if (stage === 1) crack = `<polyline points="30,70 38,60 46,72 54,58 61,71 69,59 77,72 84,61 90,68" fill="none" stroke="${acc}" stroke-width="3" stroke-linejoin="round"/><polyline points="30,70 38,60 46,72 54,58 61,71 69,59 77,72 84,61 90,68" fill="none" stroke="#fff" stroke-width="1" stroke-linejoin="round"/><path d="M50 84 Q55 80 60 84 Q55 86 50 84 Z M64 84 Q69 80 74 84 Q69 86 64 84 Z" fill="#ffe066"/><path d="M55 81 v6 M69 81 v6" stroke="${INK}" stroke-width="1.4"/>`;
  return `<ellipse cx="60" cy="110" rx="27" ry="4.5" fill="#000" opacity=".2"/><ellipse cx="60" cy="72" rx="40" ry="46" fill="${acc}" opacity=".12"/>${fill}<path d="${shell}" fill="url(#${id})" stroke="#0e1813" stroke-width="2"/>${pat}${glow}${crack}<ellipse cx="46" cy="46" rx="4" ry="9" fill="#fff" opacity=".25" transform="rotate(25 46 46)"/>`;
}

/* ---- かっこいい系の共通：曲線に沿った胴体 ---- */
function cubicPt(p0, p1, p2, p3, t){ const u = 1 - t; return [0, 1].map(k => u*u*u*p0[k] + 3*u*u*t*p1[k] + 3*u*t*t*p2[k] + t*t*t*p3[k]); }
/* 背骨を細かく曲げる（泳ぐ・飛ぶ動き用）：頭から尾へ伝わる波。SPINE_WAVE = {amp, pow, k, ph} */
let SPINE_WAVE = null, SPINE_DISP = null;
function spineOf(segs, n = 16){
  let pts = [];
  segs.forEach((s, si) => { for (let i = si ? 1 : 0; i <= n; i++) pts.push(cubicPt(...s, i / n)); });
  SPINE_DISP = null;
  if (SPINE_WAVE){
    const W = SPINE_WAVE, N = pts.length;
    const nrm = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; });
    SPINE_DISP = pts.map((p, i) => { const t = i / (N - 1), d = W.amp * Math.pow(t, W.pow) * Math.sin(2 * Math.PI * (W.k * t - W.ph)); return [p[0], p[1], nrm[i][0] * d, nrm[i][1] * d]; });
    pts = SPINE_DISP.map(([x, y, dx, dy]) => [x + dx, y + dy]);
  }
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    return {x: p[0], y: p[1], tx: dx / L, ty: dy / L, nx: -dy / L, ny: dx / L, t: i / (pts.length - 1)};
  });
}
function smoothPath(P, closed){
  /* 点列を滑らかな曲線に（Catmull-Rom） */
  const f = p => f1(p[0]) + ' ' + f1(p[1]); let d = 'M' + f(P[0]);
  for (let i = 0; i < P.length - 1; i++){
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    d += ' C' + f([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + ' ' + f([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + ' ' + f(p2);
  }
  return d + (closed ? ' Z' : '');
}
/* 胴体の帯。wf(t)=太さ、cf=中心のずれ（太さに対する割合）、wr=帯の幅の割合 */
function ribbon(S, wf, cf = 0, wr = 1, from = 0, to = 1){
  const L = [], R = [];
  S.filter(s => s.t >= from - 1e-6 && s.t <= to + 1e-6).forEach(s => {
    const W = wf(s.t), c = cf * W, h = wr * W / 2;
    L.push([s.x + s.nx * (c + h), s.y + s.ny * (c + h)]);
    R.push([s.x + s.nx * (c - h), s.y + s.ny * (c - h)]);
  });
  const P = L.concat(R.reverse());
  return smoothPath(P, true);
}
const at = (S, t) => S[Math.round(t * (S.length - 1))];
const off = (s, a, b) => [s.x + s.nx * a + s.tx * b, s.y + s.ny * a + s.ty * b];
const pp = p => f1(p[0]) + ' ' + f1(p[1]);

/* ---- ゆるかわ系（犬・猫）の顔：茶色の線・小さな点の目 ---- */
const LINE = '#5a3a28';
function yuruFace(x1, x2, ey, mx, my, mood, o = {}){
  const ink = o.ink || '#3d2e26', r = o.r || 1;
  const blush = mood === 'limp' ? '' : `<ellipse cx="${x1-6.5}" cy="${ey+5.5}" rx="3.8" ry="3" fill="#f3a29a" opacity=".6"/><ellipse cx="${x2+6.5}" cy="${ey+5.5}" rx="3.8" ry="3" fill="#f3a29a" opacity=".6"/>`;
  const dot = x => (o.eye
      ? `<ellipse cx="${x}" cy="${ey}" rx="${3.1*r}" ry="${3.7*r}" fill="${o.eye}" stroke="${ink}" stroke-width=".8"/><ellipse cx="${x}" cy="${ey+.3}" rx="${1.5*r}" ry="${2.6*r}" fill="${ink}"/>`
      : `<ellipse cx="${x}" cy="${ey}" rx="${2.8*r}" ry="${3.4*r}" fill="${ink}"${o.ring ? ` stroke="${o.ring}" stroke-width=".9"` : ''}/>`)
    + `<circle cx="${f1(x+1.1*r)}" cy="${f1(ey-1.4*r)}" r="${f1(1.1*r)}" fill="#fff"/>`;
  const w = `stroke="${ink}" stroke-width="1.5" stroke-linecap="round" fill="none"`;
  let e, m, extra = '';
  if (mood === 'happy'){
    e = [x1, x2].map(x => `<path d="M${x-3.8} ${ey+1.4} Q${x} ${ey-3.8} ${x+3.8} ${ey+1.4}" ${w} stroke-width="1.9"/>`).join('');
    m = `<path d="M${mx-3.6} ${my} Q${mx} ${my+7} ${mx+3.6} ${my} Z" fill="#e8727f" stroke="${ink}" stroke-width="1" stroke-linejoin="round"/><path d="M${mx-1.8} ${my+3.2} Q${mx} ${my+5.6} ${mx+1.8} ${my+3.2}" fill="#ffadb8"/>`;
    extra = `<path d="M${x1-15} ${ey-14} l0 0" />` + `<g fill="#f08a8a" opacity=".85"><path d="M${x2+16} ${ey-18} c-2 -3 -6 -1 -3 3 l3 3 l3 -3 c3 -4 -1 -6 -3 -3 z"/></g>` + `<g fill="#f6c453">${twinkle(x1-15, ey-12, 3.2, '#f6c453')}</g>`;
  } else if (mood === 'sad'){
    e = dot(x1) + dot(x2) + `<path d="M${x1-4} ${ey-5} L${x1+3} ${ey-7.5} M${x2+4} ${ey-5} L${x2-3} ${ey-7.5}" ${w} stroke-width="1.3"/>` + `<path d="M${x2+1.5} ${ey+4} q-2.2 4.4 0 6.6 q2.2 -2.2 0 -6.6" fill="#8cc8f0"/>`;
    m = `<path d="M${mx-3} ${my+2.4} Q${mx} ${my-.6} ${mx+3} ${my+2.4}" ${w}/>`;
  } else if (mood === 'limp'){
    e = [x1, x2].map(x => `<path d="M${x-3.6} ${ey} L${x+3.6} ${ey+.8}" ${w} stroke-width="1.7"/>`).join('');
    m = `<path d="M${mx-4} ${my+1.6} q2 -2 4 0 q2 2 4 0" ${w} stroke-width="1.2"/>`;
    extra = `<path d="M${x1-3} ${ey-12} v5 M${x1+1} ${ey-13} v6 M${x1+5} ${ey-12} v5" stroke="#9ab0d8" stroke-width="1.2" stroke-linecap="round"/>`;
  } else {
    e = dot(x1) + dot(x2);
    m = o.open ? `<path d="M${mx-3.4} ${my-.4} Q${mx} ${my+.6} ${mx+3.4} ${my-.4} Q${mx+3} ${my+5.6} ${mx} ${my+5.8} Q${mx-3} ${my+5.6} ${mx-3.4} ${my-.4} Z" fill="#d9606b" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"/><path d="M${mx-2} ${my+3.4} Q${mx} ${my+1.8} ${mx+2} ${my+3.4} Q${mx+1.8} ${my+5.4} ${mx} ${my+5.4} Q${mx-1.8} ${my+5.4} ${mx-2} ${my+3.4} Z" fill="#f59aa5"/>` : `<path d="M${mx-3.6} ${my} q1.8 2.4 3.6 0 q1.8 2.4 3.6 0" ${w} stroke-width="1.3"/>`;
  }
  return blush + e + m + extra;
}
/* もこもこの輪郭 */
function fluff(cx, cy, rx, ry, n, b, rot = 0){
  const P = i => { const a = rot + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
  let d = 'M' + pp(P(0));
  for (let i = 0; i < n; i++){ const a = rot + (i + .5) * 2 * Math.PI / n; d += ` Q${pp([cx + rx * (1 + b) * Math.cos(a), cy + ry * (1 + b) * Math.sin(a)])} ${pp(P(i + 1))}`; }
  return d + ' Z';
}
const ST = `stroke="${LINE}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"`;
function paws(c, y = 111, gap = 9){
  return `<ellipse cx="${60-gap}" cy="${y}" rx="5.6" ry="4.2" fill="${c}" ${ST}/><ellipse cx="${60+gap}" cy="${y}" rx="5.6" ry="4.2" fill="${c}" ${ST}/><path d="M${60-gap-1.4} ${y+2.6} v-2.2 M${60-gap+1.4} ${y+2.6} v-2.2 M${60+gap-1.4} ${y+2.6} v-2.2 M${60+gap+1.4} ${y+2.6} v-2.2" stroke="${LINE}" stroke-width="1" stroke-linecap="round"/>`;
}

/* ---- 猫（ゆるかわ） ---- */

/* ---- 犬（ちびキャラ：大きな丸い頭・開いた口と舌・ふさふさの尾・首輪） ---- */
const DOL = '#3a2a24';
let DOG_ANCH = {neck: [62, 80], top: [60, 20]};
function dshade(hex, k){
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = x => Math.max(0, Math.min(255, Math.round(k < 0 ? x * (1 + k) : x + (255 - x) * k)));
  return '#' + [f(r), f(g), f(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function petDog(v, mood){
  const br = v.br, c = v.c, l = v.l, d = v.d || dshade(c, -.15);
  const S = (w = 2.6) => `stroke="${DOL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const happy = mood === 'happy', sad = mood === 'sad', limp = mood === 'limp';
  const short = br === 'corgi';
  const hid = puid(), bid = puid(), tid = puid();
  const G = 107;
  /* 耳を左右べつべつの部品に */
  const earSplit = e => { if (!e) return ''; const i = e.search(/<path d="M[78]\d/); return i > 0 ? `<g data-p="earL">${e.slice(0, i)}</g><g data-p="earR">${e.slice(i)}</g>` : e; };
  /* 体（小さく丸い） */
  const body = `M40 100 C34 92 36 77 48 73 L74 73 C84 75 88 86 86 98 C85 104 80 ${G-1} 74 ${G-1} L46 ${G-1} C42 ${G-1} 41 104 40 100 Z`;
  const legTop = short ? 98 : 92;
  const leg = (x, col) => {
    const dd = `M${x} ${legTop} L${x} ${G-3} Q${x} ${G+.6} ${x+4.6} ${G+.6} Q${x+9.4} ${G+.6} ${x+9.4} ${G-3} L${x+9.4} ${legTop}`;
    return `<path d="${dd} Z" fill="${col}"/><path d="${dd}" fill="none" ${S()}/><path d="M${x+3.4} ${G-2} v2 M${x+6} ${G-2} v2" ${S(1.2)}/>`;
  };
  const haunch = col => `<path d="M36 99 C32 90 38 82 46 84 C53 86 55 96 51 104 L41 ${G} C37 ${G-1} 36 102 36 99 Z" fill="${col}" ${S()}/>`;
  const tr = happy ? -14 : mood === 'normal' ? 0 : 34;
  /* 犬種ごとの部品 */
  let earsB = '', earsF = '', tail = '', mask = '', brows = '', beard = '', chestC = l, legC = c, legFar = d, haunchC = c;
  const fluffyTail = (col, tip) => `<g transform="rotate(${tr} 42 86)"><path d="M44 88 C34 92 20 86 17 72 L14 70 L18 68 C17 62 18 58 22 54 L20 50 L25 51 C28 49 32 50 34 53 C29 58 29 66 33 72 C36 77 41 79 46 80 Z" fill="${col}" ${S()}/>${tip ? `<path d="M22 54 L20 50 L25 51 C28 49 32 50 34 53 C31 56 30 59 30 62 C26 60 23 58 22 54 Z" fill="${tip}"/>` : ''}<path d="M24 66 q2 6 8 9 M27 60 q1 4 4 6" fill="none" stroke="${DOL}" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></g>`;
  if (br === 'shiba' || br === 'corgi'){
    const k = short ? 1.25 : 1;
    const y = yy => f1(40 - (40 - yy) * k);
    earsB = `<path d="M34 40 C31 30 33 ${y(20)} 37 ${y(14)} C44 ${y(16)} 50 22 53 27 Z" fill="${c}" ${S()}/><path d="M38 36 C37 30 38 ${y(23)} 40 ${y(20)} C44 ${y(22)} 47 26 48 29 Z" fill="${l}"/>`
      + `<path d="M76 26 C80 ${y(18)} 86 ${y(13)} 91 ${y(14)} C94 ${y(22)} 93 32 90 40 Z" fill="${c}" ${S()}/><path d="M80 28 C83 ${y(22)} 86 ${y(19)} 89 ${y(20)} C90 ${y(25)} 89 31 88 35 Z" fill="${l}"/>`;
    mask = `<path d="M28 58 C38 60 46 60 52 54 C56 50 60 49 66 49 C73 49 78 51 82 55 C86 58 90 58 96 56 L96 80 L28 80 Z" fill="${l}"/>`;
    if (br === 'shiba') brows = `<ellipse cx="53" cy="38.6" rx="3" ry="1.9" fill="${l}" transform="rotate(-10 53 38.6)"/><ellipse cx="74" cy="37.6" rx="3" ry="1.9" fill="${l}" transform="rotate(10 74 37.6)"/>`;
    else mask += `<path d="M61 22 C63 32 62 40 61 48 L71 48 C70 40 69 32 66 22 Z" fill="${l}"/>`;
    tail = short ? `<path d="${fluff(40, 84, 7, 6, 9, .3)}" fill="${c}" ${S()}/>` : fluffyTail(c, dshade(c, .45));
    legC = l; legFar = dshade(l, -.1); haunchC = c;
  } else if (br === 'lab' || br === 'golden'){
    const gd = br === 'golden';
    earsF = gd
      ? `<path d="M38 30 C28 30 22 42 23 54 L21 58 L25 59 L25 63 L29 61 L32 64 L34 58 C36 48 38 40 44 33 Z" fill="${d}" ${S()}/><path d="M80 29 C90 28 97 38 97 50 L99 54 L95 55 L95 59 L91 57 L88 60 L87 54 C85 46 83 38 77 32 Z" fill="${d}" ${S()}/>`
      : `<path d="M38 30 C28 31 22 42 23 53 C24 60 31 61 34 55 C36 47 38 40 44 33 Z" fill="${d}" ${S()}/><path d="M80 29 C90 29 96 39 96 50 C96 57 90 59 87 53 C85 46 83 38 77 32 Z" fill="${d}" ${S()}/>`;
    mask = `<ellipse cx="66" cy="59" rx="14" ry="10" fill="${l}"/>`;
    tail = gd ? fluffyTail(c, '') : `<g transform="rotate(${tr} 42 88)"><path d="M44 90 C34 90 24 84 21 74" fill="none" stroke="${DOL}" stroke-width="9" stroke-linecap="round"/><path d="M44 90 C34 90 24 84 21 74" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></g>`;
    chestC = l; legC = c; legFar = d;
  } else if (br === 'schnauzer'){
    earsF = `<path d="M35 38 C32 27 38 20 48 22 C48 29 44 35 38 42 Z" fill="${d}" ${S()}/><path d="M76 22 C85 20 92 27 89 38 C85 35 80 30 76 26 Z" fill="${d}" ${S()}/>`;
    mask = `<ellipse cx="66" cy="60" rx="15" ry="11" fill="${l}"/>`;
    beard = `<path d="${fluff(66, 62, 15, 9.6, 12, .28, .2)}" fill="${l}" ${S(2)}/>`;
    brows = `<path d="M46 41 C48 35 55 34 60 38 L57 39.6 L55 38.4 L53 40 L50 39 L48 41 Z M84 40 C82 34 75 33 70 37 L73 38.6 L75 37.4 L77 39 L80 38 L82 40 Z" fill="${l}" ${S(1.6)}/>`;
    tail = `<g transform="rotate(${tr} 40 84)"><path d="M41 86 C37 80 33 76 30 72 C28 70 30 67 32 69 C36 73 40 77 44 81 Z" fill="${d}" ${S()}/></g>`;
    legC = l; legFar = dshade(l, -.1); haunchC = c;
  }
  /* 顔 */
  const ex1 = 54, ex2 = 76, ey = 46, ny = 52;
  let eyes, mouth, fx = '';
  if (happy || limp){
    eyes = happy
      ? [ex1, ex2].map(x => `<path d="M${x-3.6} ${ey+1.4} Q${x} ${ey-3.4} ${x+3.6} ${ey+1.4}" fill="none" ${S(2.4)}/>`).join('')
      : [ex1, ex2].map(x => `<path d="M${x-3.4} ${ey} L${x+3.4} ${ey+.8}" fill="none" ${S(2.4)}/>`).join('');
  } else {
    eyes = [ex1, ex2].map(x => `<ellipse cx="${x}" cy="${ey}" rx="3.2" ry="3.8" fill="${DOL}"/><circle cx="${x+1.2}" cy="${ey-1.4}" r="1.2" fill="#fff"/>`).join('');
    if (sad) eyes += `<path d="M49 40 L57 38 M81 39 L73 37" fill="none" ${S(1.8)}/><path d="M79 50 q-2 4 0 6 q2 -2 0 -6" fill="#8cc8f0"/>`;
  }
  const nose = `<path d="M62.4 ${ny-1.6} Q66 ${ny-3.6} 69.6 ${ny-1.6} Q69 ${ny+1.6} 66 ${ny+2.2} Q63 ${ny+1.6} 62.4 ${ny-1.6} Z" fill="${DOL}"/><path d="M66 ${ny+2.2} V${ny+4}" ${S(1.6)}/>`;
  if (happy || mood === 'normal'){
    const h = happy ? 11 : 8;
    mouth = `<path d="M59 ${ny+4} Q62.5 ${ny+6} 66 ${ny+4} Q69.5 ${ny+6} 73 ${ny+4} Q72.4 ${ny+4+h} 66 ${ny+4+h} Q59.6 ${ny+4+h} 59 ${ny+4} Z" fill="#b8323e" ${S(1.8)}/><path d="M61.6 ${ny+3+h} Q62 ${ny+h-1} 66 ${ny+h-1.4} Q70 ${ny+h-1} 70.4 ${ny+3+h} Q66 ${ny+5+h} 61.6 ${ny+3+h} Z" fill="#f27c8c"/>`;
  } else if (sad) mouth = `<path d="M61.4 ${ny+8} Q66 ${ny+4.4} 70.6 ${ny+8}" fill="none" ${S(1.8)}/>`;
  else mouth = `<path d="M60 ${ny+6.4} q3 -2.4 6 0 q3 2.4 6 0" fill="none" ${S(1.8)}/>`;
  if (happy) fx = `<path d="M100 30 c-1.8 -2.8 -5.6 -1 -3 2.8 l3 3 l3 -3 c2.6 -3.8 -1.2 -5.6 -3 -2.8 z" fill="#ef7f86"/>` + twinkle(24, 34, 3.4, '#f6c453');
  if (limp) fx = `<path d="M44 16 v5 M48 15 v6 M52 16 v5" stroke="#8aa6d6" stroke-width="1.6" stroke-linecap="round"/>`;
  const blush = limp ? '' : `<ellipse cx="46" cy="56" rx="4.6" ry="3" fill="#f58f8f" opacity=".6"/><ellipse cx="86" cy="55" rx="4.2" ry="2.8" fill="#f58f8f" opacity=".6"/>`;
  /* 頭：ほっぺがふくらんだ丸 */
  const head = 'M30 50 C30 32 44 22 62 22 C80 22 93 32 93 49 C93 55 95 58 92 61 C88 70 77 76 62 76 C48 76 37 71 32 63 C29 60 29 56 30 50 Z';
  const tilt = sad ? 'rotate(5 62 74) translate(0 2)' : limp ? 'rotate(9 62 74) translate(0 4)' : happy ? 'rotate(-5 62 74)' : '';
  const collar = `<path d="M42 72 Q62 84 84 72" fill="none" stroke="${DOL}" stroke-width="6.4" stroke-linecap="round"/><path d="M42 72 Q62 84 84 72" fill="none" stroke="#d9483f" stroke-width="3.4" stroke-linecap="round"/><circle cx="64" cy="80.6" r="2.6" fill="#f5c84c" ${S(1.4)}/>`;
  DOG_ANCH = {neck: [62, 80], top: [60, 20]};
  return `<defs><clipPath id="${hid}"><path d="${head}"/></clipPath><clipPath id="${bid}"><path d="${body}"/></clipPath></defs>
    <g data-p="tail" id="${tid}">${tail}</g><g data-p="legB">${leg(70, legFar)}</g>
    <g data-p="body"><path d="${body}" fill="${c}" ${S()}/><g clip-path="url(#${bid})"><g data-p="chest"><ellipse cx="65" cy="86" rx="12" ry="14" fill="${chestC}"/></g>${br === 'schnauzer' ? `<path d="M74 70 L90 70 L90 100 C84 92 80 82 74 70 Z" fill="${d}"/>` : ''}</g>
    ${haunch(haunchC)}</g><g data-p="leg1">${leg(56, legC)}</g><g data-p="leg2">${leg(67, legC)}</g>
    <g data-p="head">${collar}<g transform="${tilt}">${earSplit(earsB)}<path d="${head}" fill="${c}"/><g clip-path="url(#${hid})"><g data-p="mask">${mask}</g></g><path d="${head}" fill="none" ${S()}/>${earSplit(earsF)}<g data-p="face">${brows}${beard}${blush}<g data-p="eyes">${eyes}</g><g data-p="nose">${nose}</g><g data-p="mouth">${mouth}</g></g></g></g><use data-p="tailF" href="#${tid}" style="display:none"/>${fx}`;
}

/* ---- 猫（ゆるかわ：線は途切れた手描き風、目は小さな楕円） ---- */
const CLINE = '#6b5a52';
/* 塗り＋少しずらした途切れ線 */
function sk(d, fill, dash = '34 5 20 8 46 6'){
  return `<path d="${d}" fill="${fill}"/><path d="${d}" fill="none" stroke="${CLINE}" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="${dash}" transform="translate(.7 .9)"/>`;
}
function catFace(mood, v){
  const ey = 64, x1 = 50, x2 = 70, mx = 60, my = 71;
  const eyeC = v.eye || CLINE;
  const nose = `<path d="M58.6 ${my-3.2} h2.8 l-1.4 1.8 z" fill="${CLINE}"/>`;
  const mouthN = `<path d="M${mx} ${my-1.4} v1.2 M${mx-5.4} ${my+2.2} Q${mx-2.4} ${my+1.6} ${mx} ${my-.2} Q${mx+2.4} ${my+1.6} ${mx+5.4} ${my+2.2}" fill="none" stroke="${CLINE}" stroke-width="1.1" stroke-linecap="round"/>`;
  const w = `fill="none" stroke="${CLINE}" stroke-linecap="round"`;
  let e, m = mouthN, extra = '';
  if (mood === 'happy'){
    e = [x1, x2].map(x => `<path d="M${x-3.4} ${ey+1} Q${x} ${ey-3.4} ${x+3.4} ${ey+1}" ${w} stroke-width="1.6"/>`).join('');
    m = `<path d="M${mx} ${my-1.4} v1.2" ${w} stroke-width="1.1"/><path d="M${mx-4.6} ${my} Q${mx} ${my+.8} ${mx+4.6} ${my} Q${mx+3} ${my+6} ${mx} ${my+6} Q${mx-3} ${my+6} ${mx-4.6} ${my} Z" fill="#e88c95" stroke="${CLINE}" stroke-width="1"/><path d="M${mx-2} ${my+4} Q${mx} ${my+2.6} ${mx+2} ${my+4} Q${mx} ${my+5.6} ${mx-2} ${my+4} Z" fill="#f6b3bb"/>`;
    extra = `<path d="M86 40 c-1.6 -2.4 -5 -.8 -2.6 2.4 l2.6 2.6 l2.6 -2.6 c2.4 -3.2 -1 -4.8 -2.6 -2.4 z" fill="#e8706a"/>`;
  } else if (mood === 'sad'){
    e = [x1, x2].map(x => `<ellipse cx="${x}" cy="${ey+1}" rx="2.4" ry="3" fill="${eyeC}"/>`).join('') + `<path d="M${x1-4} ${ey-4} L${x1+2.6} ${ey-6.4} M${x2+4} ${ey-4} L${x2-2.6} ${ey-6.4}" ${w} stroke-width="1.2"/><path d="M${x2+1} ${ey+4.6} q-2 4 0 6 q2 -2 0 -6" fill="#8cc8f0"/>`;
    m = `<path d="M${mx} ${my-1.4} v1.2" ${w} stroke-width="1.1"/><path d="M${mx-3.6} ${my+3} Q${mx} ${my} ${mx+3.6} ${my+3}" ${w} stroke-width="1.1"/>`;
  } else if (mood === 'limp'){
    e = [x1, x2].map(x => `<path d="M${x-3.4} ${ey} L${x+3.4} ${ey+.6}" ${w} stroke-width="1.5"/>`).join('');
    extra = `<path d="M${x1-3} ${ey-12} v5 M${x1+1} ${ey-13} v6 M${x1+5} ${ey-12} v5" stroke="#9ab0d8" stroke-width="1.1" stroke-linecap="round"/>`;
  } else {
    e = [x1, x2].map(x => `<ellipse cx="${x}" cy="${ey}" rx="2.6" ry="3.4" fill="${eyeC}"/>`).join('');
  }
  const wh = `<path d="M44 69 Q34 67 22 69 M45 72 Q34 73 24 77 M76 69 Q86 67 98 69 M75 72 Q86 73 96 77" fill="none" stroke="${CLINE}" stroke-width=".8" stroke-linecap="round"/>`;
  return `<g data-p="face"><g data-p="wh">${wh}</g><g data-p="eyes">${e}</g>${nose}<g data-p="mouth">${m}</g>${extra}</g>`;
}
function petCat(v, mood){
  const c = v.c, cid = puid(), bid = puid(), tid = puid();
  const head = 'M27 66 C26 54 33 44 40 42 C46 41 52 40.5 60 40.5 C68 40.5 74 41 80 42 C87 44 94 54 93 66 C92 79 78 86 60 86 C42 86 28 79 27 66 Z';
  const earL = 'M30 55 C30 45 33 35 36 29 C37.5 27 39.5 27 41 28.5 C45 32 50 37 53 41.5 Z';
  const earR = 'M90 55 C90 45 87 35 84 29 C82.5 27 80.5 27 79 28.5 C75 32 70 37 67 41.5 Z';
  const body = 'M35 112 C31 96 41 81 60 81 C79 81 89 96 85 112 Z';
  const sway = mood === 'happy' ? '' : mood === 'normal' ? 'rotate(8 76 108)' : 'rotate(50 76 108)';
  const tailP = 'M76 109 C92 111 99 99 95 88 C93.5 84.5 90.5 85 90.5 88';
  const tailC = v.patch ? v.patch[0] : c;
  let hm = '', bm = '';
  if (v.patch){ hm = `<path d="M64 38 C76 37 92 44 94 62 C84 58 74 51 68 45 Z" fill="${v.patch[0]}"/><path d="M26 58 C28 47 35 41 44 41 C44 48 38 54 28 61 Z" fill="${v.patch[1]}"/>`; bm = `<path d="M70 92 C80 90 86 98 84 108 C76 110 68 104 70 92 Z" fill="${v.patch[0]}"/><ellipse cx="44" cy="106" rx="5.5" ry="4.5" fill="${v.patch[1]}"/>`; }
  if (v.mask){ hm = `<path d="M60 55 C55 64 46 70 24 73 L24 92 L96 92 L96 73 C74 70 65 64 60 55 Z" fill="${v.mask}"/>`; bm = `<path d="M48 84 C45 96 47 106 50 114 L70 114 C73 106 75 96 72 84 Z" fill="${v.mask}"/>`; }
  if (v.stripe){
    const s = `fill="none" stroke="${v.stripe}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;
    hm = `<path d="M54.5 51 L56.5 45 L59 50 L60 44.5 L61 50 L63.5 45 L65.5 51" ${s}/><path d="M51 43 q-1 4 0 7 M69 43 q1 4 0 7" ${s}/>`
       + `<path d="M28 60 Q34 61 40 64 M29 65 Q34 65.5 40 67 M92 60 Q86 61 80 64 M91 65 Q86 65.5 80 67" ${s}/><path d="M32 74 Q36 75 39 78 M88 74 Q84 75 81 78" ${s}/>`;
    bm = `<path d="M38 96 q5 1 9 4 M36 103 q5 1 9 4 M82 96 q-5 1 -9 4 M84 103 q-5 1 -9 4" fill="none" stroke="${v.stripe}" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  const tailStripe = v.stripe ? `<path d="${tailP}" fill="none" stroke="${v.stripe}" stroke-width="5" stroke-dasharray="1.6 3.4"/>` : '';
  const pawC = v.mask || c;
  const pawsC = `<g data-p="leg1"><ellipse cx="51.5" cy="111" rx="5" ry="3.6" fill="${pawC}"/><path d="M46.6 111.6 Q47 114.6 51.5 114.6 Q56 114.6 56.4 111.6" fill="none" stroke="${CLINE}" stroke-width="1.3" stroke-linecap="round"/></g><g data-p="leg2"><ellipse cx="68.5" cy="111" rx="5" ry="3.6" fill="${pawC}"/><path d="M63.6 111.6 Q64 114.6 68.5 114.6 Q73 114.6 73.4 111.6" fill="none" stroke="${CLINE}" stroke-width="1.3" stroke-linecap="round"/></g>`;
  const earHi = v.c === '#f6efd9' || v.mask ? '#b9b6b0' : '#ffffff';
  return `<defs><clipPath id="${cid}"><path d="${head}"/></clipPath><clipPath id="${bid}"><path d="${body}"/></clipPath></defs>
    <g data-p="tail" id="${tid}"><g transform="${sway}"><path d="${tailP}" fill="none" stroke="${tailC}" stroke-width="6" stroke-linecap="round"/>${tailStripe}<path d="${tailP}" fill="none" stroke="${CLINE}" stroke-width="1.4" stroke-linecap="round" transform="translate(2.6 1.6)" stroke-dasharray="20 6 40"/></g></g>
    <g data-p="body">${sk(body, c, '60 8 40 6 80')}<g clip-path="url(#${bid})">${bm}</g></g>
    ${pawsC}
    <g data-p="head"><g data-p="earL"><path d="${earL}" fill="${v.patch ? v.patch[1] : c}"/><path d="M36.5 44 Q35.5 37 38 31.5" fill="none" stroke="${earHi}" stroke-width="1.7" stroke-linecap="round"/></g><g data-p="earR"><path d="${earR}" fill="${v.patch ? v.patch[0] : c}"/><path d="M83.5 44 Q84.5 37 82 31.5" fill="none" stroke="${earHi}" stroke-width="1.7" stroke-linecap="round"/></g>
    <path d="${head}" fill="${c}"/><g clip-path="url(#${cid})"><g data-p="mask">${hm}</g></g>
    <path d="M42 41.5 Q60 39.5 78 41.5" fill="none" stroke="${CLINE}" stroke-width="1.4" stroke-linecap="round" transform="translate(0 .6)"/>
    <path d="M90.6 54 C90.4 45 88 36 84.6 29.6" fill="none" stroke="${CLINE}" stroke-width="1.4" stroke-linecap="round" transform="translate(1 .4)"/>
    <path d="M94 64 C93.6 76 82 86 62 86.6 M40 85 Q50 87.6 58 87.2" fill="none" stroke="${CLINE}" stroke-width="1.5" stroke-linecap="round" transform="translate(.6 1)"/>
    <path d="M27 72 Q29 78 34 81" fill="none" stroke="${CLINE}" stroke-width="1.3" stroke-linecap="round"/>
    ${catFace(mood, v)}</g><use data-p="tailF" href="#${tid}" style="display:none"/>`;
}

/* ---- 鯉（上から見た錦鯉：大きくしなる体、筋の入った透けるひれ） ---- */
const rnd = (seed, i) => { const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return x - Math.floor(x); };
let PET_BEND = 0;
/* 泳ぐ姿勢（上から見た鯉）：まっすぐの背骨を、曲がる向きに合わせて左右にしならせる。KOI_SWIM = {bend: -1.5〜1.5} */
let KOI_SWIM = null;
function petKoi(v, mood, stage = 5, photo = false){
  const C = KOI_SWIM ? (b => [[58 + b * 3, 4], [58 + b * 16, 34], [58 + b * 16, 66], [58 + b * 3, 96]])(KOI_SWIM.bend) : {
    happy:  [[82, 16], [18, 12], [16, 96], [84, 94]],
    normal: [[76, 12], [26, 20], [22, 92], [80, 100]],
    sad:    [[66, 12], [36, 34], [40, 84], [70, 104]],
    limp:   [[60, 14], [52, 42], [56, 78], [66, 104]]
  }[mood] || [[76, 12], [26, 20], [22, 92], [80, 100]];
  /* 泳ぐ動き用：体を左右にくねらせる（PET_BEND：-1〜1） */
  const bd = SPINE_WAVE ? Math.sin(2 * Math.PI * (SPINE_WAVE.k - SPINE_WAVE.ph)) * SPINE_WAVE.amp / 6 : 0;
  const S = spineOf([C], 48);
  const wf = t => t < .2 ? 30 * Math.pow(Math.max(0, 1 - Math.pow((.2 - t) / .2, 2)), .5) : 30 - Math.pow((t - .2) / .8, .8) * 25;
  const body = ribbon(S, wf);
  const clip = puid(), sc = puid(), fg = puid();
  const fs = mood === 'sad' ? .85 : mood === 'limp' ? .72 : 1;
  const finOp = mood === 'limp' ? .65 : .95;
  const fin = v.fin, ray = v.ray, edge = v.pat === 'ogon' ? '#e0951f' : '#aeb3ba';
  const finSt = `stroke="${edge}" stroke-width=".7" stroke-linejoin="round"`;
  /* 胸びれ・腹びれ（左右） */
  const sideFin = (t, k) => [1, -1].map(g => {
    const s = at(S, t), w = wf(t) / 2, K = k * fs;
    const base = off(s, g * w * .7, 1 * K);
    const P = [off(s, g * w * .8, -2 * K), off(s, g * (w + 9 * K), -3 * K), off(s, g * (w + 17 * K), 4 * K), off(s, g * (w + 16 * K), 11 * K), off(s, g * (w + 12 * K), 17 * K), off(s, g * (w + 5 * K), 15 * K), off(s, g * w * .75, 8 * K)];
    let rays = ''; for (let i = 1; i < 9; i++){ const u = i / 9, a = P[2], b = P[4]; const e = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; const mid = [(base[0] + e[0]) / 2 + (P[1][0] - base[0]) * .12, (base[1] + e[1]) / 2 + (P[1][1] - base[1]) * .12]; rays += `M${pp(base)} Q${pp(mid)} ${pp(e)} `; }
    return `<path d="${smoothPath(P, true)}" fill="url(#${fg})" ${finSt} opacity="${finOp}"/><path d="${rays}" fill="none" stroke="${ray}" stroke-width=".6" opacity=".75"/>`;
  }).join('');
  /* 尾びれ */
  const E = S[S.length - 1], d = [E.tx, E.ty], n = [E.nx, E.ny];
  const sway = (KOI_SWIM ? 0 : mood === 'happy' ? 7 : mood === 'limp' ? -2 : 4) + 9 * bd;
  const q = (a, b) => [E.x + d[0] * a + n[0] * (b + sway * a / 30), E.y + d[1] * a + n[1] * (b + sway * a / 30)];
  const TP = [q(-3, 3), q(6, 11), q(17, 20), q(28, 22), q(25, 15), q(21, 8), q(17, 1), q(21, -7), q(25, -14), q(28, -21), q(17, -19), q(6, -10), q(-3, -3)];
  const tail = smoothPath(TP, true);
  let trays = ''; [-18, -14, -10, -6, -2, 2, 6, 10, 14, 18].forEach(b => { trays += `M${pp(q(0, b / 9))} Q${pp(q(12, b * .7))} ${pp(q(24, b * 1.1))} `; });
  /* 背びれ */
  const dorsal = ribbon(S, t => 4 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - .3) / .34))), .15, 1, .3, .64);
  /* 模様：ふちが不規則なまだら */
  const blob = (t, a, rx, ry, col, seed) => {
    const s = at(S, t), p = off(s, a * wf(t) / 2, 0), ang = Math.atan2(s.ty, s.tx);
    const P = []; for (let i = 0; i < 11; i++){ const th = i / 11 * 2 * Math.PI, r = .72 + .42 * rnd(seed, i); const x = Math.cos(th) * rx * r, y = Math.sin(th) * ry * r; P.push([p[0] + x * Math.cos(ang) - y * Math.sin(ang), p[1] + x * Math.sin(ang) + y * Math.cos(ang)]); }
    P.push(P[0]);
    return `<path d="${smoothPath(P, true)}" fill="${col}"/>`;
  };
  const R = '#e0331d', K = '#33201f', W = '#f8f6f1';
  let pat = '';
  if (v.pat === 'kohaku' || v.pat === 'sanke') pat = blob(.12, .1, 9, 11, R, 1) + blob(.3, .3, 12, 13, R, 2) + blob(.46, -.3, 10, 11, R, 3) + blob(.6, .25, 8, 8, R, 4) + blob(.38, -.7, 5, 6, R, 5);
  if (v.pat === 'sanke') pat += blob(.24, -.55, 4, 3.4, K, 6) + blob(.4, .65, 4.6, 3.6, K, 7) + blob(.53, -.55, 3.6, 3, K, 8) + blob(.68, .35, 3, 2.4, K, 9) + blob(.33, 0, 2.6, 2.4, K, 10);
  if (v.pat === 'showa') pat = blob(.1, .1, 8, 9, R, 11) + blob(.33, -.25, 11, 10, R, 12) + blob(.55, .35, 8, 8, R, 13) + blob(.22, .65, 6, 6, W, 14) + blob(.44, -.7, 7, 6, W, 15) + blob(.66, -.25, 5, 4, W, 16) + blob(.04, 0, 4, 4, W, 17);
  if (v.pat === 'tancho') pat = blob(.12, 0, 6.5, 6.5, R, 18);
  if (v.pat === 'ogon') pat = Array.from({length: 26}, (_, i) => { const t = .08 + .7 * rnd(30, i), a = (rnd(31, i) - .5) * 1.4, s = at(S, t), p = off(s, a * wf(t) / 2, 0); return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(.7 + rnd(32, i) * .8)}" fill="#ffe08a" opacity=".8"/>`; }).join('');
  const scaleCol = v.pat === 'showa' ? '#5a4a4c' : v.pat === 'ogon' ? '#e08f1a' : '#d6d0c6';
  /* 目・ひげ */
  const hs = at(S, .08), hw = wf(.08) / 2;
  const eyes = [1, -1].map(g => { const p = off(hs, g * hw * .74, 0), x = f1(p[0]), y = f1(p[1]);
    if (mood === 'limp') return `<path d="M${f1(p[0]-1.6)} ${f1(p[1]-1.6)} l3.2 3.2 M${f1(p[0]+1.6)} ${f1(p[1]-1.6)} l-3.2 3.2" stroke="#2a2020" stroke-width="1" stroke-linecap="round"/>`;
    return `<circle cx="${x}" cy="${y}" r="1.7" fill="#c9922a"/><circle cx="${x}" cy="${y}" r="1" fill="#2a2020"/><circle cx="${f1(p[0]+.4)}" cy="${f1(p[1]-.5)}" r=".4" fill="#fff"/>`; }).join('');
  const m0 = S[0];
  const barb = [1, -1].map(g => `M${pp(off(m0, g * 2.6, 2.4))} Q${pp(off(m0, g * 7, -1))} ${pp(off(m0, g * 8.5, 4))}`).join(' ');
  let fx = '';
  if (mood === 'happy') fx = twinkle(100, 26, 4.5, '#f6c453') + twinkle(104, 60, 3, '#f6c453') + `<g fill="none" stroke="#8ccbf0" stroke-width="1"><circle cx="${f1(m0.x+7)}" cy="${f1(m0.y-4)}" r="2"/><circle cx="${f1(m0.x+12)}" cy="${f1(m0.y-8)}" r="1.4"/></g>`;
  else if (mood === 'sad' || mood === 'limp') fx = `<g fill="none" stroke="#8ccbf0" stroke-width="1.1"><circle cx="${f1(m0.x+7)}" cy="${f1(m0.y+2)}" r="2.2"/><circle cx="${f1(m0.x+12)}" cy="${f1(m0.y-3)}" r="1.5"/><circle cx="${f1(m0.x+15)}" cy="${f1(m0.y-8)}" r="1"/></g>`;
  const glow = stage >= 7 ? `<circle cx="58" cy="60" r="50" fill="none" stroke="#9fd6f0" stroke-width="1.2" opacity=".5"/><circle cx="58" cy="60" r="44" fill="none" stroke="#9fd6f0" stroke-width=".9" opacity=".35"/>` : '';
  const crown = stage >= 7 ? (() => { const p = off(at(S, .13), 0, 0); return twinkle(p[0], p[1], 4.5, '#ffe680') + `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="1.2" fill="#fff"/>`; })() : '';
  return `<defs>
      <linearGradient id="${fg}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${v.finBase || '#c3c7cd'}"/><stop offset=".45" stop-color="${fin}"/><stop offset="1" stop-color="${fin}" stop-opacity=".85"/></linearGradient>
      <clipPath id="${clip}"><path d="${body}"/></clipPath>
      <pattern id="${sc}" width="4.6" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 A2.3 2.3 0 0 1 4.6 4" fill="none" stroke="${scaleCol}" stroke-width=".55"/></pattern>
    </defs>${photo ? '' : glow}<g transform="translate(60 61) scale(.82) translate(-58 -58)">
    <path d="${tail}" fill="url(#${fg})" ${finSt} opacity="${finOp}"/><path d="${trays}" fill="none" stroke="${ray}" stroke-width=".6" opacity=".75"/>
    ${sideFin(.5, .62)}${sideFin(.2, 1.15)}
    <path d="${body}" fill="${v.c}"/>
    <g clip-path="url(#${clip})">${pat}<rect x="0" y="0" width="120" height="120" fill="url(#${sc})" opacity=".3"/><path d="${ribbon(S, wf, .1, .22, .03, .75)}" fill="#fff" opacity="${v.pat === 'showa' ? .1 : .22}"/><path d="${ribbon(S, wf, .4, .2)}" fill="#000" opacity=".09"/><path d="${ribbon(S, wf, -.4, .2)}" fill="#000" opacity=".09"/></g>
    <path d="${dorsal}" fill="${v.finBase || '#c3c7cd'}" opacity=".55"/>
    <path d="${body}" fill="none" stroke="${v.d}" stroke-width=".8"/>
    <path d="${barb}" fill="none" stroke="${v.pat === 'showa' ? '#6a5a5c' : '#b9a89a'}" stroke-width="1" stroke-linecap="round"/>
    ${eyes}${crown}</g>${fx}`;
}

/* ---- 竜（ゆるい手描き風：茶色の線・灰色の胴・S字に横へうねる） ---- */
let DRAGON_TAIL = [107, 54], DRAGON_ELBOW = {}, DRAGON_SHOULDER = {};
function petDragon(v, mood, stage = 5){
  const C = v.c, D = v.d, B = v.b || '#ece2c2', M = v.m || '#5b5957', OL = v.ol || '#9a5d27', H = '#e8c25f';
  const S = (w = 1.8) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const droop = mood === 'sad' ? 5 : mood === 'limp' ? 10 : 0;
  const Sp = spineOf([
    [[36, 50], [26, 62], [24, 82], [42, 84]],
    [[42, 84], [58, 86], [60, 58], [76, 56]],
    [[76, 56], [92, 54], [92, 84], [102, 80]],
    [[102, 80], [110, 76], [110, 64], [107, 54]]
  ], 22);
  /* 背骨が曲がったとき、腕のつけ根もいっしょに動かす */
  const disp = SPINE_DISP;
  const dsp = (x, y) => { if (!disp) return [0, 0]; let b = null, bd = 1e9; for (const q of disp){ const d = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (d < bd){ bd = d; b = q; } } return [b[2], b[3]]; };
  const wf = t => t < .12 ? 21 - t / .12 * 3 : 18 - 13 * Math.pow((t - .12) / .88, 1.2);
  const body = ribbon(Sp, wf);
  const belly = ribbon(Sp.filter(s => s.t < .9), wf, .3, .42);
  const bid = puid();
  /* 背中のたてがみ（こげ茶のぎざぎざ） */
  let spk = '';
  Sp.forEach((s, i) => {
    if (s.t < .12 || s.t > .9 || i % 2) return;
    const W = wf(s.t) / 2, k = 1 - s.t * .4;
    spk += `M${pp(off(s, -W + 1, -2.6 * k))} Q${pp(off(s, -W - 3.4 * k, -1.6 * k))} ${pp(off(s, -W - 4.4 * k, 1.8 * k))} Q${pp(off(s, -W - 1.6 * k, 1.4 * k))} ${pp(off(s, -W + 1, 2.4 * k))} Z `;
  });
  /* うろこの「く」の字 */
  let sc = '';
  Sp.forEach((s, i) => {
    if (s.t < .14 || s.t > .86 || i % 3) return;
    const W = wf(s.t) / 2;
    sc += `M${pp(off(s, -W * .5, -1.2))} q${f1(s.tx * 1.6 + s.nx * 1)} ${f1(s.ty * 1.6 + s.ny * 1)} ${f1(s.nx * 2.2)} ${f1(s.ny * 2.2)} `;
  });
  /* 腹の節 */
  let seg = '';
  Sp.forEach((s, i) => { if (i % 2 || s.t > .88 || s.t < .04) return; const W = wf(s.t) / 2; seg += `M${pp(off(s, W * .2, 0))} L${pp(off(s, W * .95, 0))} `; });
  /* 房状の尾 */
  const T = Sp[Sp.length - 1]; DRAGON_TAIL = [T.x, T.y];
  const tuft = `M${pp(off(T, -3.4, -2))} C${pp(off(T, -9, 2))} ${pp(off(T, -10, 8))} ${pp(off(T, -7, 12))} L${pp(off(T, -9, 14))} C${pp(off(T, -6, 16))} ${pp(off(T, -4, 18))} ${pp(off(T, -3, 21))} L${pp(off(T, -1, 18))} C${pp(off(T, 0, 21))} ${pp(off(T, 2, 22))} ${pp(off(T, 4, 23))} C${pp(off(T, 4, 19))} ${pp(off(T, 6, 17))} ${pp(off(T, 8, 15))} L${pp(off(T, 6, 13))} C${pp(off(T, 9, 9))} ${pp(off(T, 8, 3))} ${pp(off(T, 3.4, -2))} Z`;
  /* 足：短い腕＋黄色い爪 */
  const claw = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})"><path d="M${x-3} ${y} q-2 2 -1.4 4.4 M${x} ${y+.6} q-1 2.6 0 4.8 M${x+3} ${y} q0 2.6 1.4 4.4" fill="none" stroke="${H}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x-3} ${y} q-2 2 -1.4 4.4 M${x} ${y+.6} q-1 2.6 0 4.8 M${x+3} ${y} q0 2.6 1.4 4.4" fill="none" ${S(.8)}/></g>`;
  const arm = (a, b, cc) => `<path d="M${pp(a)} Q${pp(b)} ${pp(cc)}" stroke="${OL}" stroke-width="8.4" fill="none" stroke-linecap="round"/><path d="M${pp(a)} Q${pp(b)} ${pp(cc)}" stroke="${C}" stroke-width="5.2" fill="none" stroke-linecap="round"/>`;
  const holds = stage >= 6;
  const orb = (x, y) => { const id = puid(); return `<defs><radialGradient id="${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#ffd77a"/><stop offset="1" stop-color="#f0a540"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="4.6" fill="url(#${id})" ${S(1.4)}/><ellipse cx="${x-1.4}" cy="${y-1.6}" rx="1.3" ry=".8" fill="#fff"/>`; };
  /* 腕：肩とひじの2つの関節（曲線を半分に分けて、ひじから先を別に動かす） */
  const half = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const armG = (k, a, b, cc, clawS) => {
    const m1 = half(a, b), m2 = half(b, cc), mid = half(m1, m2); DRAGON_ELBOW[k] = mid; DRAGON_SHOULDER[k] = a;
    const q = (p0, p1, p2, w, col) => `<path d="M${pp(p0)} Q${pp(p1)} ${pp(p2)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    const [dx, dy] = dsp(a[0], a[1]), tr = `translate(${f1(dx)} ${f1(dy)})`;
    return `<g transform="${tr}"><g data-p="${k}">${q(a, m1, mid, 8.4, OL)}<g data-p="${k}2">${q(mid, m2, cc, 8.4, OL)}</g></g><g data-p="${k}">${q(a, m1, mid, 5.2, C)}<g data-p="${k}2">${q(mid, m2, cc, 5.2, C)}${clawS}</g></g></g>`;
  };
  const legsB = armG('armA', [30, 80], [22, 86], [16, 90], claw(14, 90, 70)) + armG('armB', [82, 66], [84, 74], [80, 78], claw(79, 79, 20));
  const legsF = armG('armC', [40, 78], [36, 92], [30, 98], claw(29, 99, 30) + (holds ? orb(20, 96) : '')) + armG('armD', [92, 74], [96, 80], [94, 85], claw(93, 86, 10));
  /* 頭（左向き） */
  const rot = (mood === 'happy' ? -6 : 0) + droop * 1.6;
  let eye;
  if (mood === 'happy') eye = `<path d="M-7 -9.6 Q-4 -13.2 -1 -9.6" fill="none" ${S(1.6)}/>`;
  else if (mood === 'limp') eye = `<path d="M-7 -10 L-1 -9.4" fill="none" ${S(1.6)}/>`;
  else eye = `<ellipse cx="-4" cy="-10" rx="1.8" ry="2.3" fill="#3a2a22"/><circle cx="-3.4" cy="-10.8" r=".6" fill="#fff"/>` + (mood === 'sad' ? `<path d="M-7 -12 L-1 -13.4" fill="none" ${S(1.3)}/><path d="M-4 -4.6 q-1.4 3 0 4.4 q1.4 -1.4 0 -4.4" fill="#8cc8f0"/>` : '');
  const mouthOpen = mood === 'happy' ? 4 : mood === 'normal' ? 2.4 : 1;
  const head = `<g transform="translate(36 46) rotate(${rot}) scale(1.1)">
    <path d="${fluff(12, -6, 13, 15, 9, .5, .3)}" fill="${M}" ${S()}/><path d="M14 -14 q3 4 2 9 M18 -6 q2 4 0 8 M10 2 q3 3 2 7" fill="none" stroke="#3b3a39" stroke-width="1" stroke-linecap="round"/>
    <path d="M-7 -19 C-9 -25 -13 -29 -16 -30 C-14 -27 -12 -24 -12 -21 M-12 -24 C-15 -24 -17 -22 -18 -19" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M-7 -19 C-9 -25 -13 -29 -16 -30 C-14 -27 -12 -24 -12 -21 M-12 -24 C-15 -24 -17 -22 -18 -19" fill="none" stroke="${H}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M2 -20 C3 -27 8 -32 11 -33 C9 -29 9 -26 10 -23 M9 -28 C12 -29 15 -28 16 -26" fill="none" stroke="${OL}" stroke-width="4.4" stroke-linecap="round"/><path d="M2 -20 C3 -27 8 -32 11 -33 C9 -29 9 -26 10 -23 M9 -28 C12 -29 15 -28 16 -26" fill="none" stroke="${H}" stroke-width="2.4" stroke-linecap="round"/>
    <g data-p="jaw"><path d="M-28 ${2 + mouthOpen} C-22 ${4 + mouthOpen} -12 ${4 + mouthOpen} -4 ${2 + mouthOpen * .6} L2 2 L-26 1 Z" fill="#e9784a" ${S(1.4)}/>
    <path d="M-27 ${1.6 + mouthOpen} C-27 ${6 + mouthOpen} -20 ${7 + mouthOpen} -12 ${6 + mouthOpen} C-6 ${5.4 + mouthOpen} -1 ${4 + mouthOpen} 2 2" fill="${C}" ${S()}/></g>
    <path d="M9 -3 C11 -14 4 -21 -5 -21 C-12 -21 -15 -15 -19 -13 C-25 -11.6 -30 -11 -32 -7 C-34 -3 -31 1 -27 1.4 L-14 2 C-5 2.6 7 4 9 -3 Z" fill="${C}" ${S()}/>
    <path d="M-23 1.6 l1 2.4 l1 -2.4 M-16 2 l1 2.2 l1 -2.2" fill="#fff" ${S(.8)}/>
    <path d="M-31 -8 c-1 -1.4 .4 -2.6 1.6 -1.6" fill="none" ${S(1.2)}/>
    <path d="M-32 -6 C-38 -8 -40 -14 -36 -17 C-34 -18.6 -32 -17 -33.4 -15.4" fill="none" ${S(1)}/>
    <path d="M-10 -16 C-8 -18.4 -4 -18.4 -2 -17" fill="none" ${S(1.2)}/>
    <ellipse cx="1" cy="-6" rx="3.6" ry="2.3" fill="#f2a08e" opacity=".85"/>
    <g data-p="eyes">${eye}</g></g>`;
  const fx = mood === 'happy' ? twinkle(60, 26, 4, '#f6c453') + twinkle(96, 36, 3, '#f6c453') : '';
  const glow = stage >= 7 ? `<path d="${body}" fill="none" stroke="#ffe680" stroke-width="5" opacity=".35"/>` : '';
  return `<defs><clipPath id="${bid}"><path d="${body}"/></clipPath></defs><g transform="translate(7 10) scale(.9)">${glow}
    <g data-p="tail"><path d="${tuft}" fill="${M}" ${S()}/></g>
    <path d="${spk}" fill="${M}" ${S(1.4)}/>
    ${legsB}
    <path d="${body}" fill="${C}"/>
    <g clip-path="url(#${bid})"><path d="${belly}" fill="${B}"/><path d="${seg}" stroke="${OL}" stroke-width=".8" opacity=".55"/><path d="${sc}" fill="none" stroke="${D}" stroke-width="1.1" stroke-linecap="round"/></g>
    <path d="${body}" fill="none" ${S()}/>
    ${legsF}<g data-p="head">${head}</g></g>${fx}`;
}

/* ゆるかわ系の飾り（成長ごと） */
const HEADTOP = {dog:[51,33], cat:[60,40]};
function petAcc(sp, stage, v){
  if (!HEADTOP[sp]) return '';
  let [x, y] = HEADTOP[sp], a = '';
  if (sp === 'dog'){
    const [nx, ny] = DOG_ANCH.neck; [x, y] = DOG_ANCH.top; x += 2;
    if (stage >= 5) a += `<path d="M${nx-7} ${ny-3} Q${nx} ${ny+2} ${nx+7} ${ny-4} L${nx+3} ${ny+3} Q${nx} ${ny+8} ${nx-3} ${ny+10} Q${nx-6} ${ny+4} ${nx-7} ${ny-3} Z" fill="#e8737a" stroke="${DOL}" stroke-width="1" stroke-linejoin="round"/><circle cx="${nx-3}" cy="${ny+3}" r=".9" fill="#fff"/><circle cx="${nx+1}" cy="${ny+3}" r=".9" fill="#fff"/>`;
    if (stage >= 6) a += `<path d="M${nx-7} ${ny-3} Q${nx} ${ny+2} ${nx+7} ${ny-4}" stroke="#6fa8d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="${nx-1}" cy="${ny+1.4}" r="2.6" fill="#f3cf5a" stroke="${DOL}" stroke-width=".9"/>`;
    if (stage >= 7) a += `<g transform="rotate(-8 ${x} ${y})"><path d="M${x-7} ${y+1} l-1 -7 l4 3 l4 -6 l4 6 l4 -3 l-1 7 z" fill="#d6c25e" stroke="${DOL}" stroke-width="1" stroke-linejoin="round"/><circle cx="${x}" cy="${y-1.6}" r="1.1" fill="#e8737a"/></g>`;
    return a;
  }
  if (stage >= 5) a += `<g transform="translate(82 42) rotate(18)"><path d="M0 0 L-8 -5 Q-10 0 -8 5 Z M0 0 L8 -5 Q10 0 8 5 Z" fill="#f0909a" stroke="${LINE}" stroke-width=".9" stroke-linejoin="round"/><circle r="2.4" fill="#f7c1c6" stroke="${LINE}" stroke-width=".9"/></g>`;
  if (stage >= 6) a += `<path d="M45 85 Q60 90 75 85" stroke="#6fa8d8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="60" cy="91" r="3.2" fill="#f3cf5a" stroke="${LINE}" stroke-width=".9"/>`;
  if (stage >= 7) a += `<path d="M${x-9} ${y+1} l-1 -9 l5 4 l5 -7 l5 7 l5 -4 l-1 9 z" fill="#d6c25e" stroke="${LINE}" stroke-width="1" stroke-linejoin="round"/><circle cx="${x}" cy="${y-2}" r="1.3" fill="#e8737a"/>`;
  return a;
}
/* 内側の <g> を返す。bonus: 継続日数による成長ボーナス（1〜1.12） */
function petG(p, stage, mood, bonus = 1, photo = false){
  const sp = p.sp, v = SPECIES[sp].v[p.v || 0];
  if (stage <= 1) return petEgg(sp, stage);
  const cool = sp === 'koi' || sp === 'dragon';
  const body = sp === 'dog' ? petDog(v, mood) : sp === 'cat' ? petCat(v, mood) : sp === 'koi' ? petKoi(v, mood, stage, photo) : petDragon(v, mood, stage);
  const s = STAGE_SCALE[stage] * bonus;
  let aura = '';
  if (stage >= 8){
    const aid = puid();
    const rays = cool ? `<g stroke="#ffd84a" stroke-width="2" opacity=".35" stroke-linecap="round">${Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${f1(60 + Math.cos(a) * 42)} ${f1(64 + Math.sin(a) * 42)} L${f1(60 + Math.cos(a) * 56)} ${f1(64 + Math.sin(a) * 56)}"/>`; }).join('')}</g>` : '';
    aura = `<defs><radialGradient id="${aid}"><stop offset="0" stop-color="${cool ? '#ffe680' : '#fff3a8'}" stop-opacity=".7"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="64" r="56" fill="url(#${aid})"/>${rays}`;
  }
  const anchor = sp === 'koi' ? 62 : 114;
  const limp = mood === 'limp' && !cool ? ' translate(0 14) scale(1.06 .84)' : '';
  const sweat = mood === 'limp' && !cool ? `<path d="M92 40 q-3 6 0 9 q3 -3 0 -9" fill="#8cc8f0"/>` : '';
  const shadow = sp === 'koi' ? '' : `<ellipse class="psh" cx="60" cy="115" rx="${f1(30*s)}" ry="4" fill="#000" opacity=".1"/>`;
  return `${aura}${shadow}<g transform="translate(60 ${anchor}) scale(${s.toFixed(3)}) translate(-60 -${anchor})${limp}">${body}${petAcc(sp, stage, v)}</g>${sweat}`;
}

function petSvgOf(p, stage, mood, bonus, label){
  return `<svg viewBox="0 0 120 120" role="img" aria-label="${esc(label || 'ペット')}">${petG(p, stage, mood, bonus)}</svg>`;
}
/* ===== [A] 絵 ここまで ===== */

/* ===== [B] 動き ここから ===== */
/* ===== ペットの動き =====
   絵を部品（頭・目・胴・足・しっぽ・腕）に分けて、それぞれを動かす。鯉は体をくねらせた絵を何枚も用意して、パラパラ漫画のように泳がせる。
   動きは実際の動物を参考に：
   犬：小走り・においをかぐ・首をかしげる・寝そべる・ためてから跳ぶ・遊びに誘うおじぎ・ブルブル・後ろ足でかく・しっぽを振る・走り回る（ズーミー）
   猫：しなやかな歩き・忍び寄って、おしりをふって、跳びかかる・香箱座り・毛づくろい・のび・ふみふみ・首をかしげる・ゆっくりまばたき
   鯉：尾びれでけって加速 → すーっとすべる・ゆっくりUターン・ただよう・水面でパクパク
   竜：アニメの竜のように宙を泳いで飛ぶ（腕で空をかく）・宙返り・急降下・ほえる・降りて休む */
const RAND = (a, b) => a + Math.random() * (b - a);
const ROAM_SPEC = {
  trot: {sp: 62, d: [70, 240]}, sniff: {sp: 14, d: [30, 70]}, zoom: {sp: 175, legs: 3},
  walk: {sp: 40, d: [60, 220]}, creep: {sp: 15, d: [40, 80]}, pounce: {sp: 230, d: [60, 90]}, dash: {sp: 185, legs: 1},
  swim: {sp: 42, d: [90, 260]}, glide: {sp: 24, d: [50, 140]}, dart: {sp: 175, d: [120, 220]},
  fly: {sp: 56, d: [100, 280]}, swoop: {sp: 105, d: [120, 240]}, loop: {sp: 34, d: [50, 80]},
  roll: {sp: 26, d: [40, 110]},
  idle: {t: [1500, 3500]}, look: {t: [2600, 2600]}, tilt: {t: [1800, 2600]}, lie: {t: [4500, 8000]}, sleep: {t: [7000, 12000]}, sit: {t: [3000, 5000]},
  hop: {t: [950, 950]}, hop2: {t: [1700, 1700]}, jump: {t: [1250, 1250]},
  playbow: {t: [1900, 1900]}, shake: {t: [1000, 1000]}, wag: {t: [1600, 2600]}, scratch: {t: [1600, 1600]},
  loaf: {t: [4500, 8000]}, groom: {t: [2400, 3800]}, arch: {t: [2200, 2200]}, knead: {t: [2200, 3200]}, wiggleb: {t: [900, 1300]},
  hover: {t: [2000, 4000]}, turn: {t: [1800, 1800]}, surface: {t: [2600, 2600]},
  hoverd: {t: [2000, 4000]}, roar: {t: [1500, 1500]}, perch: {t: [3500, 6000]},
  wobble: {t: [1600, 1600]}, rest: {t: [2000, 4000]}, talk: {t: [3200, 3200]},
  belly: {t: [4200, 6000]}, sidelie: {t: [6000, 10000]}, back: {t: [3500, 6000]}, yawn: {t: [2000, 2000]}, bark: {t: [1300, 1300]}, meow: {t: [1300, 1300]},
  flip: {t: [1600, 1600]}, dbelly: {t: [3500, 5000]}, screw: {t: [1800, 1800]},
};
const ROAM_W = {
  dog: {trot: 8, zoom: 1, sniff: 3, wag: 2.5, look: 1.5, tilt: 2, lie: 1.5, playbow: 1.2, shake: 1, sit: 1, sleep: .8, hop: 1.2, hop2: .6, scratch: 1, belly: 1, sidelie: .8, back: 1.2, yawn: .8, bark: 1},
  cat: {walk: 6, creep: 2, loaf: 2.5, look: 1.5, tilt: 1.5, groom: 2.5, arch: 1.5, knead: 1, lie: 1.2, sleep: 2, jump: 1, dash: .7, belly: 1, sidelie: 1.2, back: 1.2, yawn: .8, meow: 1},
  koi: {swim: 8, glide: 3, hover: 3, turn: 2, surface: 1.5, dart: 1.2, flip: .8},
  dragon: {fly: 7, hoverd: 3, loop: 1.5, swoop: 2, roar: 1, perch: 1.5, sleep: 1, dbelly: 1, screw: 1},
  egg: {wobble: 3, roll: 3, hop: 1.5, rest: 2.5},
};
/* その場で動く（ホームの一番上のペット）：移動しない動きだけ */
const CARD_W = {
  dog: {idle: 3, wag: 3, tilt: 2.5, look: 1.5, sniff: 1.5, lie: 1.5, playbow: 1, shake: 1, hop: 1.2, scratch: .8, sleep: .6, belly: 1, sidelie: .7, back: 1, yawn: .8, bark: 1},
  cat: {idle: 3, tilt: 2, look: 1.5, groom: 2.5, loaf: 2, knead: 1.2, arch: 1.2, lie: 1, jump: .8, sleep: 1, belly: .9, sidelie: 1, back: 1, yawn: .8, meow: 1},
  koi: {swim: 5, hover: 3, turn: 1.5, surface: 1.2, flip: .6},
  dragon: {hoverd: 5, fly: 2, roar: 1, perch: 1.2, dbelly: .8, screw: .8},
  egg: {wobble: 3, hop: 1, rest: 3},
};
const ROAM_MOVE = new Set(Object.keys(ROAM_SPEC).filter(k => ROAM_SPEC[k].sp));
const RIGP = {
  dog: {head: [62, 74], tail: [42, 86], G: 107.6, H: 15, eyes: 46, body: [62, 106], earL: [42, 33], earR: [82, 32], mouth: [66, 56], nose: [66, 51],
    hip: {leg1: [60.7, 92], leg2: [71.7, 92], legB: [74.7, 92]}},
  cat: {head: [60, 86], tail: [76, 108], G: 114.6, H: 6, eyes: 64, body: [60, 112], earL: [44, 44], earR: [76, 44], mouth: [60, 69.6], wh: [60, 70],
    hip: {leg1: [51.5, 108], leg2: [68.5, 108], legB: [60, 108]}},
  dragon: {eyes: -10, jaw: [2, 2], head: [38, 52]},
};
/* 部品に姿勢をあてはめる（同じ名前の部品が複数あれば全部） */
function rigApply(A, P){
  const R = A.parts, Q = RIGP[A.sp]; if (!R || !Q) return;
  const f = n => (+n || 0).toFixed(2), set = (k, t) => { const gs = R[k]; if (gs) for (const g of gs) if (g._t !== t){ g._t = t; g.setAttribute('transform', t); } };
  if (A.sp === 'dragon'){
    set('head', `translate(0 ${f(P.hty)}) rotate(${f(P.hrot)} ${Q.head[0]} ${Q.head[1]})`);
    for (const k of ['armA', 'armB', 'armC', 'armD']){
      const s0 = DRAGON_SHOULDER[k] || [0, 0], e0 = DRAGON_ELBOW[k] || [0, 0];
      set(k, `rotate(${f((P.arms || {})[k])} ${f(s0[0])} ${f(s0[1])})`);
      set(k + '2', `rotate(${f((P.arms || {})[k + '2'])} ${f(e0[0])} ${f(e0[1])})`);
    }
    set('tail', `rotate(${f(P.tail)} ${f(DRAGON_TAIL[0])} ${f(DRAGON_TAIL[1])})`);
    set('jaw', `rotate(${f(-(P.jaw || 0))} ${Q.jaw[0]} ${Q.jaw[1]})`);
  } else {
    const d = P.down || 0, [hx, hy] = Q.head, [bx, by] = Q.body, G = Q.G, auto = Math.max(.2, (Q.H - d) / Q.H);
    set('body', `translate(0 ${f(d)}) translate(${bx} ${by}) scale(${f(P.bsx ?? 1)} ${f(P.bsy ?? 1)}) translate(${-bx} ${-by})`);
    set('tail', `translate(0 ${f(d * .8)}) rotate(${f(P.tail)} ${Q.tail[0]} ${Q.tail[1]})`);
    set('head', `translate(${f(P.hx)} ${f(d + (P.hty || 0))}) rotate(${f(P.hrot)} ${hx} ${hy})`);
    const L = P.lift || [0, 0, 0], LR = P.legR || [0, 0, 0], K = P.legK ?? auto, KF = P.legKF ?? K;
    [['leg1', 0, KF], ['leg2', 1, KF], ['legB', 2, K]].forEach(([k, i, kk]) => { const h = Q.hip[k]; kk *= (P.legKs ? P.legKs[i] : 1); set(k, `translate(0 ${f(-L[i])}) rotate(${f(LR[i])} ${h[0]} ${h[1]}) translate(0 ${G}) scale(1 ${f(kk)}) translate(0 ${-G})`); });
    /* 耳（ピクッと動く・ねかせる）・口（あける・とじる）・鼻・ひげ */
    set('earL', `rotate(${f(P.earL)} ${Q.earL[0]} ${Q.earL[1]})`); set('earR', `rotate(${f(-(P.earR || 0))} ${Q.earR[0]} ${Q.earR[1]})`);
    set('mouth', `translate(${Q.mouth[0]} ${Q.mouth[1]}) scale(${f(P.mx ?? 1)} ${f(P.mouth ?? 1)}) translate(${-Q.mouth[0]} ${-Q.mouth[1]})`);
    if (Q.nose) set('nose', `translate(0 ${f(P.nose)})`);
    if (Q.wh) set('wh', `rotate(${f(P.wh)} ${Q.wh[0]} ${Q.wh[1]})`);
  }
  if (R.eyes) set('eyes', `translate(0 ${Q.eyes}) scale(1 ${f(Math.max(.08, P.eye ?? 1))}) translate(0 ${-Q.eyes})`);
  /* 後ろ向き：顔をかくして、しっぽを前に */
  const bk = !!P.back; if (A.bk !== bk){ A.bk = bk; A.box.classList.toggle('bk', bk); }
}
/* 動くペット（画面を歩き回るペット・一番上のペット） */
function petActor(box, card){
  return {box, card, x: 0, v: 0, face: card ? -1 : 1, faceT: card ? -1 : 1, ph: 0, kph: 0, alt: 0, altT: 0, act: null, art: '', blinkAt: performance.now() + 2000, blinkT: 0, calm: matchMedia('(prefers-reduced-motion: reduce)').matches ? .4 : 1};
}
function actorArt(A, bonus, label){
  const st = petStage(), mood = petMood(), key = `${G.sp}${G.v}${st.i}${mood}${bonus}`;
  if (A.art === key) return;
  A.art = key; A.egg = st.i <= 1; A.slow = mood === 'limp'; A.sp = A.egg ? 'egg' : G.sp; A.act = null;
  const one = () => petSvgOf(petNow(), st.i, mood, bonus, label);
  const partsOf = root => { const o = {}; root.querySelectorAll('[data-p]').forEach(g => { (o[g.dataset.p] = o[g.dataset.p] || []).push(g); }); return o; };
  if (A.sp === 'koi'){
    /* 鯉：泳ぐ姿（尾の振り幅×波の位置×体のしなり）の絵を、必要になったときに作って覚えておく */
    A.kc = new Map(); A.kone = one; A.kshowK = ''; A.kf = null; A.parts = {}; A.box.innerHTML = '';
  } else if (A.sp === 'dragon'){
    /* 背骨を細かく曲げた絵を用意：頭から尾へ波が伝わるように少しずつずらす（竜は16枚） */
    let h = '';
    for (let i = 0; i < 16; i++){
      SPINE_WAVE = {amp: 3.2, pow: .5, k: 1.3, ph: i / 16};
      h += `<div class="kf" style="visibility:hidden">${one()}</div>`;
    }
    SPINE_WAVE = null; A.box.innerHTML = h; A.kf = [...A.box.querySelectorAll('.kf')]; A.kshow = -1; A.fparts = A.kf.map(partsOf); A.parts = A.fparts[0];
  } else { A.box.innerHTML = one(); A.kf = null; A.parts = partsOf(A.box); }
  if (A.box.parentNode && A.box.parentNode.dataset) A.box.parentNode.dataset.sp = A.sp;
}
function actorAct(A, k, o = {}){
  const W = window.innerWidth, max = Math.max(10, W - 70), sp = ROAM_SPEC[k] || {t: [1500, 1500]};
  let tx = A.x, dur = 0;
  if (sp.t) dur = RAND(sp.t[0], sp.t[1]);
  if (!A.card){
    if (sp.legs) tx = A.x < max / 2 ? RAND(max * .65, max) : RAND(6, max * .35);
    else if (sp.d){
      const d = RAND(sp.d[0], Math.min(sp.d[1], W * .7)), dir = k === 'pounce' || k === 'creep' ? (o.dir || A.faceT) : (Math.random() < .5 ? -1 : 1);
      tx = Math.max(6, Math.min(max, A.x + d * dir));
      if (Math.abs(tx - A.x) < 25) tx = Math.max(6, Math.min(max, A.x - d * dir));
    }
  } else if (sp.sp) dur = RAND(2500, 4500);       // その場で：泳ぐ・飛ぶは時間で区切る
  A.act = {k, t0: performance.now(), dur, tx, x0: A.x, side: Math.random() < .5 ? -1 : 1, ...o};
  A.altT = A.card ? (A.sp === 'dragon' && k !== 'perch' && k !== 'sleep' ? 4 : 0) : A.sp === 'koi' ? (k === 'surface' ? 46 : 16) : A.sp === 'dragon' ? (k === 'perch' || k === 'sleep' ? 0 : k === 'hoverd' ? RAND(40, 60) : RAND(30, 55)) : 0;
  if (A.onAct) A.onAct(k);
}
function actorNext(A){
  const a = A.act;
  if (!A.card){
    if (a && a.k === 'creep') return actorAct(A, 'wiggleb', {dir: A.faceT});
    if (a && a.k === 'wiggleb') return actorAct(A, 'pounce', {dir: a.dir});
    if (a && a.k === 'zoom' && (a.n || 1) < 3) return actorAct(A, 'zoom', {n: (a.n || 1) + 1});
  }
  const w = Object.assign({}, (A.card ? CARD_W : ROAM_W)[A.sp] || ROAM_W.dog);
  if (A.peek) for (const k of ['belly', 'sidelie', 'back', 'bark', 'meow']) delete w[k];   // 解説画面ではおとなしく
  if (A.slow) for (const k in w) w[k] *= ROAM_MOVE.has(k) || ['zoom', 'dash', 'hop', 'hop2', 'jump', 'loop', 'swoop', 'dart', 'playbow', 'roar', 'shake'].includes(k) ? .3 : 2;
  const tot = Object.values(w).reduce((s, b) => s + b, 0); let r = Math.random() * tot;
  for (const [k, v] of Object.entries(w)){ if ((r -= v) < 0) return actorAct(A, k); }
  actorAct(A, 'idle');
}
/* 鯉の絵を切りかえる（作った絵は覚えておく） */
function koiFrame(A, key, wave, bend){
  if (A.kshowK === key) return;
  let s = A.kc.get(key);
  if (s == null){ SPINE_WAVE = wave; KOI_SWIM = bend == null ? null : {bend}; try { s = A.kone(); } finally { SPINE_WAVE = null; KOI_SWIM = null; } A.kc.set(key, s); }
  A.box.innerHTML = s; A.kshowK = key;
}
/* 鯉の泳ぎ（上から見た池の鯉）：
   ・向きは急に変えず、進みたい方へ少しずつ舵を切る。曲がるときは体を曲がる側へしならせる
   ・尾を数回ゆったり振って進み、そのあと体をのばしてスーッとすべる（振る→すべる のくり返し）
   ・尾の振りは頭から尾へ伝わる波。速く泳ぐときほど大きく速く、すべるときは小さくゆっくり
   ・Uターンは向きを反転させず、弧をえがいてぐるっと回る */
const KOI_AMP = [1.2, 2.6, 4, 5.4];
const wrapDeg = d => ((d + 180) % 360 + 360) % 360 - 180;
function koiStep(A, a, dt, W, now){
  const k = a.k, T = now / 1000, el = (now - a.t0) / 1000, u = a.dur ? Math.min(1, (now - a.t0) / a.dur) : 0, max = Math.max(10, W - 70), card = A.card, D = Math.PI / 180;
  const cbase = () => A.peek ? -15 : (A.face > 0 ? -15 : 195);
  if (A.hd == null || A.kleg){ A.hd = card ? cbase() : (A.face > 0 ? 0 : 180); A.kleg = false; A.om = A.om || 0; A.th = A.th ?? .3; A.spd = 0; A.bend = A.bend || 0; A.cb = cbase(); }
  if (!a.init){
    a.init = 1;
    if (card){ if (k === 'turn' && !A.peek) A.cb = wrapDeg(A.cb + 180 + RAND(-20, 20)); else if (A.peek) A.cb = -15; }
    else {
      if (k === 'turn') a.tx = Math.max(6, Math.min(max, A.x - Math.cos(A.hd * D) * RAND(70, 130)));
      a.ty = k === 'surface' ? 40 : k === 'hover' ? A.alt : RAND(2, 40);
    }
  }
  /* 進みたい向き */
  let des, dist = 99;
  const wander = Math.sin(T * .35 + a.side) * 18 + Math.sin(T * .9) * 6;
  if (card) des = A.cb + wander;
  else if (k === 'hover' || k === 'surface'){ des = (A.hdW ?? A.hd) + Math.sin(T * .5) * 25 * dt; A.hdW = des; A.alt += (a.ty - A.alt) * Math.min(1, dt * .6); }
  else { const dx = a.tx - A.x, dy = -(a.ty - A.alt); dist = Math.hypot(dx, dy); des = Math.atan2(dy, dx) / D;
    des = dx >= 0 ? Math.max(-20, Math.min(20, des)) : 180 + Math.max(-20, Math.min(20, wrapDeg(des - 180))); }   // 池の下のほうを横に泳ぐので、上下へは浅い角度で
  if (k !== 'hover' && k !== 'surface') A.hdW = null;
  /* 舵を切る：曲がる速さには上限があり、なめらかに変わる */
  const maxW = (k === 'dart' ? 150 : k === 'turn' ? 100 : card ? 45 : 70) * (A.slow ? .5 : 1);
  let dh = wrapDeg(des - A.hd);
  if (Math.abs(dh) > 110){   // Uターン：上下の余裕がある側へ回る
    const sg = (card ? (A.cb > 90 || A.cb < -90 ? -1 : 1) : (A.alt > 23 ? 1 : -1)) * (Math.cos(A.hd * D) >= 0 ? 1 : -1);
    if (Math.sign(dh) !== sg) dh -= Math.sign(dh) * 360;
  }
  const omT = Math.max(-maxW, Math.min(maxW, dh * 1.2));
  A.om += (omT - A.om) * Math.min(1, dt * 4); A.hd = wrapDeg(A.hd + A.om * dt);
  /* 尾を振る強さ：振る→すべる をくり返す */
  const cyc = (el + (a.side > 0 ? .8 : 0)) % 2.8;
  const thT = (k === 'dart' ? 1 : k === 'swim' ? (cyc < 1.5 ? .8 : .12) : k === 'turn' ? .55 : k === 'glide' ? .1 : .12) * (A.slow ? .6 : 1);
  A.th += (thT - A.th) * Math.min(1, dt * 1.6);
  if (!card){
    let spdT = {swim: 10 + 52 * A.th, glide: 14, dart: 170 * A.th, turn: 34, hover: 4, surface: 6}[k] ?? 6;
    if (dist < 50) spdT *= .2 + .8 * dist / 50;
    A.spd += (spdT - A.spd) * Math.min(1, dt * (spdT > A.spd ? 2 : .6));   // すべるときはゆっくり減速
    A.x = Math.max(6, Math.min(max, A.x + Math.cos(A.hd * D) * A.spd * dt));
    A.alt = Math.max(0, Math.min(46, A.alt - Math.sin(A.hd * D) * A.spd * dt));
    A.v = Math.cos(A.hd * D) * A.spd;
    if ((k === 'swim' || k === 'glide' || k === 'dart' || k === 'turn') && (dist < 8 || el > 14)) A.act = null;
  }
  const fc = Math.cos(A.hd * D) >= 0 ? 1 : -1; A.face = A.faceT = fc;   // 跳ねるときの向き・吹き出しの位置用
  /* 尾の振り（頭から尾へ伝わる波）としなり */
  A.kph += dt * (.35 + 1.4 * A.th) * (k === 'dart' ? 1.5 : 1) * (A.slow ? .6 : 1);
  const bT = Math.max(-1.5, Math.min(1.5, -A.om / 40));
  A.bend += (bT - A.bend) * Math.min(1, dt * 4);
  const ai = Math.min(3, Math.floor(A.th * 4.4)), pi = Math.floor(((A.kph % 1) + 1) % 1 * 16), bi = Math.round(A.bend * 2);
  koiFrame(A, `${ai}_${pi}_${bi}`, {amp: KOI_AMP[ai], pow: 1.6, k: .85, ph: pi / 16}, bi / 2);
  const C = A.calm;
  let sy = 1;
  if (k === 'surface' && u > .35 && u < .8) sy = 1 + Math.abs(Math.sin(T * 11)) * .05;
  if (a.dur && u >= 1) actorNext(A);
  return {ty: (card ? Math.sin(T * .9) * 3 : 0) * C, rot: -Math.sin(2 * Math.PI * A.kph) * 1.5 * A.th * C, sx: 1, sy, sk: 0, org: '50% 50%', kr: A.hd + 90};
}
/* 1フレーム進める。外側（絵全体）の動き {ty, rot, sx, sy, sk} を返し、部品の姿勢は rigApply で */
function actorStep(A, dt, W){
  if (!A.act) actorNext(A);
  if (A.sp === 'koi' && A.act.k !== 'flip') return koiStep(A, A.act, dt, W, performance.now());
  const a = A.act, k = a.k, now = performance.now(), el2 = now - a.t0, u = a.dur ? Math.min(1, el2 / a.dur) : 0, max = Math.max(10, W - 70), spec = ROAM_SPEC[k] || {}, SP = A.sp, T = now / 1000;
  let vd = 0, beat = 0;
  if (SP === 'koi' && (k === 'swim' || A.card && k !== 'hover')){ const c = (el2 / 1000) % 1.5; beat = c < .45 ? 1 : 0; }
  if (!A.card && ROAM_MOVE.has(k)){
    const dx = a.tx - A.x; let top = spec.sp * (A.slow ? .5 : 1);
    if (k === 'swim') top *= beat ? 1.7 : .45;
    vd = Math.sign(dx) * top * Math.min(1, Math.abs(dx) / (top > 120 ? 70 : 40));
    if (Math.abs(dx) < 1.5 && Math.abs(A.v) < 6) A.act = null;
  }
  const acc = SP === 'koi' ? (beat || k === 'dart' ? 5 : 1.2) : k === 'pounce' ? 12 : SP === 'dragon' ? 2.2 : 4;
  A.v += (vd - A.v) * Math.min(1, dt * acc);
  if (!A.card){ A.x = Math.max(6, Math.min(max, A.x + A.v * dt)); if (Math.abs(A.v) > 3) A.faceT = Math.sign(A.v); }
  if (k === 'look'){ a.f0 = a.f0 ?? A.faceT; A.faceT = u < .3 ? a.f0 : u < .65 ? -a.f0 : a.f0; }
  if (k === 'turn'){ a.f0 = a.f0 ?? A.faceT; A.faceT = u < .25 ? a.f0 : -a.f0; }
  A.face += (A.faceT - A.face) * Math.min(1, dt * (SP === 'koi' ? 2.6 : SP === 'dragon' ? 4 : SP === 'cat' ? 7 : 9));
  /* 歩くリズム：その場の動き（一番上のペット）では時間で進める */
  const moving = ROAM_MOVE.has(k) && (A.card ? SP === 'koi' || SP === 'dragon' : Math.abs(A.v) > 2);
  A.ph += (A.card ? (moving ? 6 : 0) * dt : Math.abs(A.v) * dt / ({trot: 4.5, zoom: 9, walk: 7.5, dash: 10, sniff: 4, creep: 6}[k] || 6.5));
  A.alt += (A.altT - A.alt) * Math.min(1, dt * (k === 'swoop' && !A.card ? 0 : 1.8));
  /* まばたき（ときどき2回） */
  if (now > A.blinkAt){ A.blinkT = now; A.blinkAt = now + (Math.random() < .2 ? 260 : RAND(2500, 6000)); }
  const bl = now - A.blinkT < 150 ? Math.abs(Math.cos((now - A.blinkT) / 150 * Math.PI)) : 1;
  const P = {eye: bl, tail: 0, hrot: 0, hty: 0, down: 0, lift: [0, 0, 0], arms: {}};
  let ty = 0, rot = 0, sx = 1, sy = 1, sk = 0;
  const br = Math.sin(T * 2.4), s = Math.sin(A.ph), as = Math.abs(s), bell = Math.sin(u * Math.PI), ease = Math.min(1, u * 5, (1 - u) * 5), f = A.face, side = a.side;
  P.bsy = 1 + br * .015; P.hty = br * .5;
  P.tail = SP === 'dog' ? Math.sin(T * 2.2) * 8 : SP === 'cat' ? Math.sin(T * 1.2) * 9 : 0;
  /* 耳がときどきピクッ・ひげがそよぐ・あごは閉じたまま（細かい部品のふだんの動き） */
  if (!A.earAt || now > A.earAt){ A.earT0 = now; A.earSide = Math.random() < .5 ? 0 : Math.random() < .5 ? 1 : 2; A.earAt = now + RAND(1800, 5200); }
  const ef = now - (A.earT0 || 0) < 280 ? Math.sin((now - A.earT0) / 280 * Math.PI) * 15 : 0;
  P.earL = Math.sin(T * 1.3) * 2 - (A.earSide !== 1 ? ef : 0); P.earR = Math.sin(T * 1.1 + 1) * 2 - (A.earSide !== 0 ? ef : 0);
  P.mouth = 1; P.mx = 1; P.nose = 0; P.wh = Math.sin(T * .8) * 2.5; P.legR = [0, 0, 0]; P.jaw = 0; let org = '';
  /* ためてから跳ぶ：しゃがむ(ため) → 跳ぶ(足がのびる) → 着地(ひざを曲げて受け止める) */
  const hop = (uu, H) => {
    if (uu < .32){ const e = Math.sin(uu / .32 * Math.PI / 2); P.down = 6 * e; P.hty += 1.5 * e; P.tail -= 14 * e; P.eye = Math.min(P.eye, 1 - .3 * e); }
    else if (uu < .82){ const q = (uu - .32) / .5; ty = -4 * H * q * (1 - q); P.legK = 1 + .14 * Math.sin(q * Math.PI); P.lift = [-1.5, -1.5, -1.5].map(x => x * Math.sin(q * Math.PI)); P.hty -= 2 * Math.sin(q * Math.PI); P.tail += 18 * Math.sin(q * Math.PI); }
    else { const e = Math.sin((uu - .82) / .18 * Math.PI); P.down = 4.5 * e; }
  };
  const step = h => { P.lift = [Math.max(0, s) * h, Math.max(0, -s) * h, Math.max(0, s) * h]; P.legR = [s * 7, -s * 7, s * 5]; P.legKs = P.lift.map(l => 1 - l * .025); P.earL -= as * 4; P.earR -= as * 4; P.down += as * .8; P.hty += -as * .6; P.hrot += s * 2.5; };
  switch (k){
    case 'trot': step(4); P.tail = Math.sin(T * 12) * 16; break;
    case 'zoom': step(6); P.tail = Math.sin(T * 16) * 20; rot = -A.v / 40; P.hty += 1; break;
    case 'walk': step(SP === 'cat' ? 3 : 3.5); if (SP === 'cat') P.tail = -12 + Math.sin(T * 2) * 6; break;
    case 'dash': step(5); P.tail = -20; rot = -A.v / 45; break;
    case 'sniff': step(1.5); P.hty += 6 * Math.max(ease, .6); P.hrot += Math.sin(T * 11) * 3; P.nose = Math.max(0, Math.sin(T * 22)) * -.9; P.earL += 6; P.earR += 6; P.tail = Math.sin(T * 9) * 10; break;
    case 'creep': step(1.4); P.earL -= 4; P.earR -= 4; P.wh = 6; P.down = 6; P.hty += 3; P.tail = 24 + Math.sin(T * 3) * 4; break;
    case 'wiggleb': P.earL += 10; P.earR += 10; P.down = 6; P.hty += 3; P.tail = 24 + Math.sin(el2 / 1000 * 25) * 10; rot = Math.sin(el2 / 1000 * 22) * 2.2; P.lift = [0, 0, Math.max(0, Math.sin(el2 / 1000 * 22)) * 1.5]; break;
    case 'pounce': { const d0 = Math.abs(a.tx - a.x0) || 1, q = Math.min(1, Math.abs(A.x - a.x0) / d0); ty = -4 * 20 * q * (1 - q); P.legK = 1.15; P.lift = [3, 3, -1.5]; P.tail = -25; P.hty -= 2; break; }
    case 'wag': P.tail = Math.sin(T * 14) * 24; rot = Math.sin(T * 7) * 1.4; P.hrot = Math.sin(T * 3.5) * 5; P.lift = [0, Math.max(0, Math.sin(T * 3)) * 1.5, 0]; break;
    case 'tilt': P.hrot = 15 * side * Math.min(1, u * 4, (1 - u) * 4); P.earL += (side > 0 ? 10 : -6) * bell; P.earR += (side > 0 ? -6 : 10) * bell; P.mouth = 1 - .25 * bell; P.hty += -1.5 * bell; P.tail = SP === 'dog' ? Math.sin(T * 10) * 10 : P.tail; break;   // 首をかしげる
    case 'look': P.hrot = 7 * Math.sin(u * Math.PI * 2); break;
    case 'lie': { const e = Math.min(1, u * 3, (1 - u) * 4); P.earL -= 10 * e; P.earR -= 10 * e; P.legR = [-12 * e, 12 * e, 0]; P.down = 10 * e; P.hty += 4 * e; P.hrot = 9 * e * side; P.tail = SP === 'dog' ? 34 * e + Math.sin(T * 2) * 4 : 30 * e; P.bsx = 1 + .06 * e; P.legK = 1 - .72 * e; break; } // 寝そべる
    case 'sleep': { const e = Math.min(1, u * 3, (1 - u) * 4); P.earL -= 16 * e; P.earR -= 16 * e; P.mouth = 1 - .3 * e; P.wh = 0; P.down = (SP === 'dragon' ? 0 : 10) * e; P.hty += 5 * e + br * 1.2 * e; P.hrot = (SP === 'dragon' ? -14 : 12 * side) * e; P.tail = SP === 'dragon' ? 0 : 36 * e; P.eye = 1 - e; P.bsy = 1 + br * .03 * e; P.legK = SP === 'dragon' ? 1 : 1 - .75 * e; break; }
    case 'sit': { const e = ease; P.down = 2 * e; P.eye = Math.min(P.eye, 1 - .35 * e); break; }
    case 'loaf': { const e = Math.min(1, u * 4, (1 - u) * 4); P.down = 6 * e; P.legK = 1 - .8 * e; P.hty += 1.5 * e; P.bsx = 1 + .05 * e; P.eye = Math.min(P.eye, 1 - .45 * e * (Math.sin(T * .7) > .6 ? 1.6 : 1)); P.tail = 26 * e; break; } // 香箱座り（ゆっくりまばたき）
    case 'groom': { const e = Math.min(1, u * 4, (1 - u) * 4); P.mouth = 1 + .35 * e * Math.abs(Math.sin(T * 9)); P.legR = [side > 0 ? -25 * e : 0, side < 0 ? 25 * e : 0, 0]; P.legKs = [side > 0 ? 1 - .3 * e : 1, side < 0 ? 1 - .3 * e : 1, 1]; P.hrot = 14 * e * side; P.hty += 3 * e + Math.abs(Math.sin(T * 9)) * 1.2 * e; P.lift = [(side > 0 ? 7 : 0) * e + Math.sin(T * 9) * e, (side < 0 ? 7 : 0) * e, 0]; P.eye = 1 - .65 * e; break; }
    case 'arch': if (u < .5){ const e = Math.sin(u * 2 * Math.PI); P.mouth = 1 + .9 * e; P.earL -= 14 * e; P.earR -= 14 * e; P.bsy = 1 + .14 * e; P.bsx = .96; P.hty -= 3 * e; P.tail = -30 * e; } else { const e = Math.sin((u - .5) * 2 * Math.PI); P.down = 5 * e; P.legKF = .5; P.hty += 5 * e; P.eye = 1 - .8 * e; P.tail = -15 * e; } break;
    case 'knead': P.lift = [Math.max(0, Math.sin(T * 6)) * 4, Math.max(0, -Math.sin(T * 6)) * 4, 0]; P.legKs = P.lift.map(l => 1 - l * .04); P.earL -= 6; P.earR -= 6; P.eye = .35; P.hrot = Math.sin(T * 3) * 3; P.down = 1.5; break; // ふみふみ
    case 'playbow': { const e = Math.min(1, u * 4, (1 - u) * 2.5); P.mouth = 1 + .35 * e; P.earL += 8 * e; P.earR += 8 * e; P.legR = [-14 * e, 14 * e, 0]; P.legKF = 1 - .55 * e; P.hty += 7 * e; P.tail = Math.sin(T * 16) * 26 * e; if (u > .75) hop((u - .75) / .25, 9); break; } // 遊びに誘うおじぎ
    case 'shake': { const w = Math.sin(u * Math.PI * 16) * (1 - u); P.earL = P.earR = w * 30; P.wh = w * 12; P.hrot = w * 16; rot = w * 6; P.tail = w * 30; P.eye = .3; P.bsx = 1 + Math.abs(w) * .04; break; } // ブルブル
    case 'scratch': { const e = ease; P.legR = [0, 0, (-25 + Math.sin(T * 26) * 8) * e]; P.earL -= 12 * e; P.mouth = 1 + .3 * e; P.lift = [0, 0, (5 + Math.sin(T * 26) * 3) * e]; P.hrot = 10 * e; P.hty += 2 * e; P.eye = 1 - .6 * e; P.down = 2 * e; break; } // 後ろ足でかく
    case 'hop': if (A.egg) { hop(u, 8); sy = 1 - P.down * .02; break; } hop(u, A.card ? 10 : 20); break;
    case 'hop2': hop((u * 2) % 1, A.card ? 9 : 18); break;
    case 'jump': hop(u, A.card ? 14 : 34); break;
    /* 鯉：絵を切りかえて体をくねらせる */
    case 'swim': case 'glide': case 'dart': case 'hover': case 'turn': case 'surface': {
      const fast = k === 'dart' || beat, amp = fast || k === 'turn' ? 0 : 1;   // 0＝大きくくねる
      A.kph += dt * (k === 'dart' ? 3.2 : fast ? 2.4 : k === 'hover' ? .5 : k === 'glide' ? .7 : .9);
      A.kidx = (amp ? 16 : 0) + Math.floor(((A.kph % 1) + 1) % 1 * 16);
      ty = Math.sin(T * .9) * 4; rot = (k === 'turn' ? 14 * bell * f : Math.sin(T * 1.5) * 2);
      if (k === 'surface'){ sy = 1 + (u > .35 && u < .8 ? Math.abs(Math.sin(T * 11)) * .05 : 0); }
      break; }
    /* 竜：腕で空をかき、しっぽをなびかせて宙を泳ぐ */
    case 'fly': case 'hoverd': case 'loop': case 'swoop': {
      const sp = k === 'hoverd' ? 2.6 : 4;
      P.arms = {armA: Math.sin(T * sp) * 22, armB: Math.sin(T * sp + Math.PI) * 18, armC: Math.sin(T * sp + Math.PI) * 24, armD: Math.sin(T * sp) * 18,   // 肩
        armA2: Math.sin(T * sp - .9) * 26, armB2: Math.sin(T * sp + Math.PI - .9) * 22, armC2: Math.sin(T * sp + Math.PI - .9) * 28, armD2: Math.sin(T * sp - .9) * 22}; // ひじは少し遅れて曲がる
      P.jaw = Math.max(0, Math.sin(T * .9)) * 5;
      P.tail = Math.sin(T * 3) * 20; P.hrot = Math.sin(T * 1.7 + 1) * 6;
      ty = Math.sin(T * (k === 'hoverd' ? 2 : 1.7)) * (A.card ? 4 : k === 'hoverd' ? 7 : 10); rot = k === 'fly' ? Math.cos(T * 1.7) * 6 * -f : Math.sin(T) * 3; sk = Math.sin(T * 3.4) * (k === 'fly' ? 4 : 2);
      if (k === 'loop' && !A.card){ const q = Math.min(1, Math.abs(A.x - a.x0) / (Math.abs(a.tx - a.x0) || 1)); rot = 360 * q * -f; ty = -(1 - Math.cos(2 * Math.PI * q)) * 26; P.arms = {armA: 30, armB: 30, armC: 30, armD: 30, armA2: 35, armB2: 35, armC2: 35, armD2: 35}; }
      if (k === 'swoop' && !A.card){ const q = Math.min(1, Math.abs(A.x - a.x0) / (Math.abs(a.tx - a.x0) || 1)); A.alt = 50 - 42 * Math.sin(q * Math.PI); rot = 16 * f * Math.cos(q * Math.PI); P.arms = {armA: 35, armB: 35, armC: 35, armD: 35, armA2: 40, armB2: 40, armC2: 40, armD2: 40}; P.tail = -20; P.jaw = 8; }
      break; }
    case 'roar': { const e = Math.min(1, u * 5, (1 - u) * 3); P.hrot = 20 * e; P.hty = -2 * e; P.arms = {armA: -25 * e, armB: -20 * e, armC: -30 * e, armD: -20 * e, armA2: -30 * e, armB2: -25 * e, armC2: -35 * e, armD2: -25 * e}; P.jaw = 26 * e + Math.sin(T * 24) * 2 * e; P.tail = 25 * e + Math.sin(T * 20) * 4 * e; ty = Math.sin(T * 2) * 4; sx = 1 + Math.sin(T * 30) * .01 * e; break; }
    case 'perch': { const e = ease; P.hrot = -6 * e + Math.sin(T * 1.2) * 3; P.tail = Math.sin(T * 1.5) * 10; P.arms = {armA: -8 * e, armB: -6 * e, armC: -10 * e, armD: -6 * e, armA2: 20 * e, armC2: 20 * e}; break; }
    /* 仰向け：ころんと転がっておなかを見せ、足をばたばた（絵の中心で回す） */
    case 'belly': { const e = Math.min(1, u * 3.5, (1 - u) * 3.5), ee = e * e * (3 - 2 * e); org = '50% 58%';
      rot = 180 * ee * side; ty = 4 * ee;
      const kk = i => Math.sin(T * 8 + i * 2.1);
      P.lift = [0, 1, 2].map(i => -(1.5 + kk(i) * 1.5) * ee); P.legR = [0, 1, 2].map(i => kk(i) * 16 * ee); P.legKs = [0, 1, 2].map(i => 1 + kk(i + 1) * .08 * ee);
      P.tail = Math.sin(T * 12) * 22; P.mouth = 1 + .45 * ee; P.eye = Math.min(P.eye, 1 - .45 * ee); P.earL -= 22 * ee; P.earR -= 22 * ee; P.hrot = Math.sin(T * 2) * 8 * ee; P.wh = Math.sin(T * 6) * 5; break; }
    /* 横向きに寝る：ごろんと横になって、ゆっくり呼吸 */
    case 'sidelie': { const e = Math.min(1, u * 3, (1 - u) * 4), ee = e * e * (3 - 2 * e); org = '50% 58%';
      rot = 90 * ee * side; ty = 6 * ee;
      P.legR = [16 * ee, 10 * ee, 8 * ee]; P.legKs = [1 - .15 * ee, 1 - .1 * ee, 1]; P.bsy = 1 + br * .04 * ee; P.hty += br * 1.2 * ee;
      P.eye = u > .25 && u < .9 ? .08 : Math.min(P.eye, 1 - .8 * ee); P.earL -= 20 * ee; P.earR -= 20 * ee; P.tail = 30 * ee + Math.sin(T * 1.2) * 3; P.mouth = 1 - .25 * ee; P.wh = 0; break; }
    /* 後ろ向き：くるっと向きを変えて背中を見せ、ときどき肩ごしにふり返る */
    case 'back': { const q = Math.min(1, u / .12, (1 - u) / .12); sx = Math.max(.06, Math.abs(Math.cos(q * Math.PI))); P.back = q > .5;
      const peek = Math.sin(u * Math.PI * 3); P.hrot = (P.back ? 9 * Math.max(0, peek) * side : 0); P.hx = P.back ? 2 * Math.max(0, peek) * side : 0;
      P.tail = Math.sin(T * (SP === 'dog' ? 10 : 2)) * (SP === 'dog' ? 22 : 14); P.earL += P.back ? 6 * Math.max(0, peek) : 0; P.earR += P.back ? 6 * Math.max(0, -peek) : 0; break; }
    /* あくび：目を閉じ、口を大きくあけ、耳を後ろへ */
    case 'yawn': { const e = Math.sin(Math.min(1, u * 1.15) * Math.PI); P.mouth = 1 + 1.3 * e; P.mx = 1 - .15 * e; P.eye = Math.min(P.eye, 1 - .92 * e); P.hty -= 2.5 * e; P.hrot = 4 * e * side; P.earL -= 18 * e; P.earR -= 18 * e; P.bsy = 1 + .04 * e; break; }
    /* ほえる（犬）・鳴く（猫） */
    case 'bark': { const pu = Math.max(0, Math.sin(u * Math.PI * 6)) * (u < .85 ? 1 : 0); P.mouth = .7 + pu * 1.1; P.hty -= pu * 2.5; P.lift = [pu * 2, pu * 2, 0]; P.earL += 8; P.earR += 8; P.tail = Math.sin(T * 14) * 18; P.down = -pu * .8; break; }
    case 'meow': { const e = Math.sin(Math.min(1, u * 1.3) * Math.PI); P.mouth = 1 + .9 * Math.max(0, Math.sin(u * Math.PI * 2.6)) * e; P.mx = 1 - .1 * e; P.hty -= 3 * e; P.hrot = -5 * e * side; P.eye = Math.min(P.eye, 1 - .3 * e); P.earL += 6 * e; P.earR += 6 * e; P.tail = -15 * e; break; }
    /* 鯉：水面から跳ねて体をひねる */
    case 'flip': { A.kph += dt * 2.6; A.kidx = Math.floor(((A.kph % 1) + 1) % 1 * 16); if (A.kc){ A.kleg = true; koiFrame(A, 'L' + A.kidx, {amp: 6, pow: 1.6, k: .85, ph: A.kidx / 16}, null); } const q = u; ty = -4 * (A.card ? 12 : 34) * q * (1 - q); sy = Math.cos(2 * Math.PI * q); rot = 30 * f * Math.sin(Math.PI * q); break; }
    /* 竜：おなかを上にして漂う・きりもみ飛行 */
    case 'dbelly': { const e = Math.min(1, u * 3, (1 - u) * 3), ee = e * e * (3 - 2 * e); sy = Math.cos(Math.PI * ee); ty = Math.sin(T * 1.6) * 5;
      P.arms = {armA: Math.sin(T * 2) * 15, armB: Math.sin(T * 2 + 2) * 12, armC: Math.sin(T * 2 + 1) * 15, armD: Math.sin(T * 2 + 3) * 12, armA2: 20 + Math.sin(T * 2 - .8) * 15, armC2: 20 + Math.sin(T * 2 + .2) * 15};
      P.tail = Math.sin(T * 1.4) * 18; P.eye = Math.min(P.eye, 1 - .5 * ee); P.jaw = 6 * ee; P.hrot = Math.sin(T * 1.1) * 6; break; }
    case 'screw': { sy = Math.cos(2 * Math.PI * 2 * u); rot = Math.sin(u * Math.PI) * 12 * -f; ty = -Math.sin(u * Math.PI) * (A.card ? 4 : 16);
      P.arms = {armA: 32, armB: 32, armC: 32, armD: 32, armA2: 38, armB2: 38, armC2: 38, armD2: 38}; P.tail = Math.sin(T * 6) * 22; P.jaw = 10 * Math.sin(u * Math.PI); break; }
    /* たまご */
    case 'wobble': rot = Math.sin(u * Math.PI * 6) * 14 * (1 - u); break;
    case 'roll': rot = Math.sin(A.ph * .7) * 14; break;
    case 'rest': sy = 1 + br * .02; break;
    default: if (SP === 'dragon'){ P.arms = {armA: Math.sin(T * 2) * 8, armC: Math.sin(T * 2 + 1) * 8}; P.tail = Math.sin(T * 1.5) * 12; ty = Math.sin(T * 2) * 4; }
  }
  /* 竜：背骨のうねりの絵を順に切りかえる（飛ぶときは速く、休むときはゆっくり） */
  if (SP === 'dragon'){ A.kph += dt * ({fly: 1.3, swoop: 1.8, loop: 1.5, screw: 1.6, hoverd: .8, roar: .5}[k] || .35); A.kidx = Math.floor(((A.kph % 1) + 1) % 1 * 16); }
  if (a.dur && u >= 1) actorNext(A);
  if (A.egg && k === 'hop'){ sx = 1 + P.down * .015; }
  /* 鯉の絵の切りかえ */
  if (A.kf){ const i = Math.min(A.kf.length - 1, A.kidx ?? 0); if (i !== A.kshow){ if (A.kshow >= 0 && A.kf[A.kshow]) A.kf[A.kshow].style.visibility = 'hidden'; A.kf[i].style.visibility = 'visible'; A.kshow = i; A.parts = A.fparts[i]; } }
  const C = A.calm;
  if (C < 1){ ty *= C; rot *= C; sk *= C; P.tail *= C; P.hrot *= C; }
  rigApply(A, P);
  const rl = !!org || Math.abs(sy) < .9 && (k === 'dbelly' || k === 'screw' || k === 'flip'); if (A.rl !== rl){ A.rl = rl; A.box.classList.toggle('rl', rl); }
  if (Math.abs(sy) < .3) sy = sy < 0 ? -.3 : .3;   // 真横になる一瞬は線に見えないよう少し厚みを残す
  return {ty, rot, sx, sy, sk, org};
}
/* ---- 画面を歩き回るペット ---- */
function roamInit(){
  if (roam || G.roam === false || !G.named) return;
  const el = document.createElement('div'); el.id = 'roam'; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="rbub" hidden></div><div class="rsh"></div><div class="rzz" hidden>z<i>z</i><b>z</b></div><div class="rbb" hidden><i></i><i></i><i></i></div><div class="rpet"><div class="rig"></div></div>';
  document.body.appendChild(el);
  const now = Date.now();
  const A = petActor(el.querySelector('.rig'), false); A.x = 30;
  A.onAct = k => { el.querySelector('.rzz').hidden = k !== 'sleep' && k !== 'sidelie'; if (k === 'bark' || k === 'meow') setTimeout(() => roam && roam.mode === 'free' && roam.A.act && roam.A.act.k === k && roamSay(k === 'bark' ? 'ワン！ワン！' : 'ニャ〜ン', 1300), 250); el.querySelector('.rbb').hidden = k !== 'surface'; if (k === 'roar') setTimeout(() => roam && roam.A.act && roam.A.act.k === 'roar' && roamSay('ガオー！', 1400), 300); };
  roam = {el, A, talkAt: now + 6000, bubTo: 0, mode: '', peekAt: now + 60000, last: 0};
  el.addEventListener('click', () => { if (roam.mode !== 'free') return; roamSay(roamTalk()); actorAct(A, roamTapAct()); });
  petLoopStart();
}
function roamStop(){ if (!roam) return; roam.el.remove(); roam = null; }
function roamSay(t, ms = 5500){
  const b = roam.el.querySelector('.rbub'); b.textContent = t; b.hidden = false; b.classList.toggle('rt', roam.mode === 'free' && roam.A.x > window.innerWidth / 2); roam.bubTo = Date.now() + ms;
}
function roamHop(){ if (roam) actorAct(roam.A, roamTapAct()); }
function roamTapAct(){ const sp = roam ? roam.A.sp : G.sp; return {dog: ['hop2', 'playbow', 'wag'], cat: ['jump', 'knead', 'tilt'], koi: ['surface'], dragon: ['loop', 'roar'], egg: ['wobble']}[sp]?.[Math.floor(Math.random() * 3)] || {dog: 'tilt', cat: 'groom', koi: 'surface', dragon: 'roar', egg: 'hop'}[sp] || 'hop'; }
function roamTick(dt = .016){
  if (!roam) return;
  const m = roamMode(), el = roam.el, A = roam.A, now = Date.now(), W = window.innerWidth;
  if (m !== roam.mode){ roam.mode = m; el.className = 'r-' + m; el.querySelector('.rbub').hidden = true; el.querySelector('.rzz').hidden = true; el.querySelector('.rbb').hidden = true; if (m === 'study'){ roam.peekAt = now + 400; roam.peekTo = 0; roam.nAns = (roam.nAns || 0) + 1; } else { el.classList.remove('peek'); A.act = null; } }
  if (m === 'hide') return;
  actorArt(A, 1, G.pet || 'ペット');
  if (roam.bubTo && now > roam.bubTo){ el.querySelector('.rbub').hidden = true; roam.bubTo = 0; }
  const p = el.querySelector('.rpet'), sh = el.querySelector('.rsh'), SP = A.sp;
  const base = SP === 'koi' ? 'rotate(-70deg)' : '';
  if (m === 'study'){
    /* 解答後の解説画面：左はしから顔を出す。まばたき・首かしげなど、その場の動きだけ */
    if (!A.card){ A.card = true; A.peek = true; A.act = null; A.faceT = A.face = 1; }
    const o = actorStep(A, dt, W);
    if (p._org !== o.org){ p._org = o.org; p.style.transformOrigin = o.org; }
    p.style.transform = o.kr != null ? `translateY(${(o.ty * .5).toFixed(2)}px) rotate(${(o.kr + o.rot * .5).toFixed(2)}deg)` : `translateY(${(o.ty * .5).toFixed(2)}px) rotate(${(o.rot * .5).toFixed(2)}deg) scale(-1, 1) ${base}`;
    if (!roam.peekTo && now > roam.peekAt){ roam.peekTo = 1; el.classList.add('peek'); if (roam.nAns % 3 === 1) setTimeout(() => roam && roam.mode === 'study' && roamSay(TIPS_STUDY[Math.floor(Math.random() * TIPS_STUDY.length)], 4000), 500); }
    return;
  }
  if (A.card){ A.card = false; A.peek = false; A.act = null; }
  if (now > roam.talkAt && (!A.act || !ROAM_MOVE.has(A.act.k) && !['hop', 'hop2', 'jump', 'shake', 'loop', 'roar', 'playbow'].includes(A.act.k))){ roamSay(roamTalk()); roam.talkAt = now + 20000 + Math.random() * 20000; actorAct(A, SP === 'dragon' ? 'hoverd' : SP === 'koi' ? 'hover' : SP === 'egg' ? 'rest' : Math.random() < .5 ? 'tilt' : 'wag'); }
  const o = actorStep(A, dt, W);
  if (p._org !== o.org){ p._org = o.org; p.style.transformOrigin = o.org; }
  el.style.transform = `translateX(${A.x.toFixed(1)}px)`;
  const fx = -A.face;
  p.style.transform = o.kr != null ? `translateY(${(o.ty - A.alt).toFixed(2)}px) rotate(${(o.kr + o.rot).toFixed(2)}deg) scale(${o.sx.toFixed(3)}, ${o.sy.toFixed(3)})` : `translateY(${(o.ty - A.alt).toFixed(2)}px) rotate(${o.rot.toFixed(2)}deg) skewY(${o.sk.toFixed(2)}deg) scale(${(fx * o.sx).toFixed(3)}, ${o.sy.toFixed(3)}) ${base}`;
  const h = A.alt - o.ty, kk = Math.max(.35, 1 - h / 80);
  sh.style.transform = `scale(${kk.toFixed(3)}, ${kk.toFixed(3)})`; sh.style.opacity = ((SP === 'koi' ? .08 : .22) * kk).toFixed(3);
}
/* ---- ホームの一番上のペット：その場で動く ---- */
let cardA = null;
function cardTick(dt){
  const box = document.getElementById('pet');
  if (!box){ cardA = null; return; }
  if (!cardA || cardA.host !== box){
    box.innerHTML = '<div class="rig"></div>'; cardA = petActor(box.firstChild, true); cardA.host = box; cardA.art = '';
  }
  const st = petStage();
  actorArt(cardA, sizeBonus(), st.i >= 2 ? SPECIES[G.sp].v[G.v].n : `${SPECIES[G.sp].name}の卵`);
  const o = actorStep(cardA, dt, 200), SP = cardA.sp;
  if (cardA.box._org !== o.org){ cardA.box._org = o.org; cardA.box.style.transformOrigin = o.org; }
  cardA.box.style.transform = o.kr != null ? `translateY(${o.ty.toFixed(2)}px) rotate(${(o.kr + o.rot).toFixed(2)}deg) scale(${(.92 * o.sx).toFixed(3)}, ${(.92 * o.sy).toFixed(3)})` : `translateY(${(o.ty - cardA.alt).toFixed(2)}px) rotate(${o.rot.toFixed(2)}deg) skewY(${o.sk.toFixed(2)}deg) scale(${(-cardA.face * o.sx).toFixed(3)}, ${o.sy.toFixed(3)})${SP === 'koi' ? ' rotate(-70deg) scale(.92)' : ''}`;
}
window.__pet = {card: () => cardA, roam: () => roam && roam.A, act: (A, k) => actorAct(A, k)}; /* テスト用 */
/* 1つのループで両方を動かす */
let petLoop = 0;
function petLoopStart(){
  if (petLoop) return;
  let last = 0;
  const loop = t => { const dt = Math.min(.05, last ? (t - last) / 1000 : .016); last = t; try { roamTick(dt); cardTick(dt); } catch (e) { console.error(e); } petLoop = requestAnimationFrame(loop); };
  petLoop = requestAnimationFrame(loop);
}
/* ===== [B] 動き ここまで ===== */
