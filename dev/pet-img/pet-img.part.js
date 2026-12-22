/* ---- 画像のペット：Tenさん提供の画像を「動作ごとの基本の絵」にして動かす ----
   画像は pets/<種類><番号>.js（例：pets/dog0.js）にあり、むかえたペットの分だけ読みこむ（window.PET_IMG[key] = [data URI, ...]）。
   種類をえらぶ画面などは、小さな見本画像（PET_THUMB）を使う。
   座標は元画像（切りぬき後）のピクセル。各ポーズ：sz＝大きさ、e＝目の中心（まばたき用）、t＝しっぽの範囲、tp＝しっぽの付け根、
   nk＝首（飾り用）、hd＝頭の上（王冠用）、flip＝左右反転して使う、peek＝画面のはしからのぞく絵 */
const PET_IMG_DEF = {
  /* 犬-1 柴犬 */
  dog0: {k: 100 / 883, fur: '#e0a98b', still: {happy: 1, normal: 2, sad: 2, limp: 1}, poses: [
    /* 0 走る   */ {sz: [618, 842], e: [[162, 281], [347, 292]], t: [[470, 430], [600, 415], [618, 520], [575, 630], [470, 610]], tp: [490, 520], nk: [255, 470], hd: [255, 40]},
    /* 1 目を閉じてにっこり */ {sz: [627, 856], e: [], t: [[465, 460], [627, 455], [627, 735], [468, 725]], tp: [475, 690], nk: [250, 490], hd: [245, 50]},
    /* 2 すわる（基本） */ {sz: [604, 883], e: [[161, 339], [345, 298]], t: [[450, 520], [604, 515], [604, 760], [455, 760]], tp: [460, 690], nk: [270, 525], hd: [260, 50]},
    /* 3 手をふる */ {sz: [676, 852], e: [[241, 286], [430, 291]], t: [[520, 490], [676, 490], [676, 770], [520, 720]], tp: [528, 700], nk: [330, 490], hd: [330, 60]},
    /* 4 歩く   */ {sz: [690, 727], e: [[447, 260], [608, 250]], t: [[0, 190], [205, 185], [215, 385], [80, 430], [0, 430]], tp: [205, 375], nk: [520, 420], hd: [500, 70], flip: true},
    /* 5 においをかぐ */ {sz: [778, 701], e: [[109, 539], [258, 530]], t: [[505, 0], [778, 0], [778, 245], [600, 255], [515, 175]], tp: [585, 230], nk: [340, 420], hd: [160, 240]},
    /* 6 遊ぼうのおじぎ */ {sz: [761, 805], e: [[176, 452], [344, 457]], t: [[470, 0], [761, 0], [761, 250], [600, 265], [480, 185]], tp: [565, 225], nk: [270, 620], hd: [260, 190]},
    /* 7 おなかを見せる */ {sz: [821, 702], e: [], t: [[0, 465], [135, 465], [150, 702], [0, 702]], tp: [130, 560], nk: [570, 330], hd: [600, 60]},
    /* 8 はしゃぐ */ {sz: [619, 861], e: [[197, 265], [370, 286]], t: [[457, 520], [619, 520], [619, 705], [457, 705]], tp: [470, 640], nk: [290, 460], hd: [290, 80]},
    /* 9 笑う   */ {sz: [589, 852], e: [], t: [[440, 490], [589, 490], [589, 705], [440, 705]], tp: [452, 640], nk: [330, 500], hd: [270, 50]},
    /* 10 のぞく */ {sz: [456, 832], e: [[202, 376], [371, 294]], t: [], tp: [0, 0], nk: [330, 530], hd: [270, 40], peek: true}
  ],
  /* どの動きで、どの基本の絵を使うか */
  act: {idle: 2, look: 2, sit: 2, tilt: 2, scratch: 2, back: 2, lie: 1, sleep: 1, wag: 1, trot: 4, walk: 4, sniff: 5, zoom: 0, dash: 0,
    playbow: 6, belly: 7, sidelie: 7, hop: 8, hop2: 8, jump: 8, shake: 8, bark: 8, wave: 3, laugh: 9, yawn: 9, peek: 10},
  /* 動きの出やすさ（後ろ向きは使わない） */
  cardW: {idle: 2.5, wag: 3, tilt: 2, look: 1.4, sniff: 1.4, playbow: 1.4, wave: 1.6, laugh: 1.4, hop: 1.2, shake: .9, bark: .9, belly: 1, lie: 1, sleep: .6, scratch: .6, yawn: .6},
  roamW: {trot: 7, zoom: 1.2, sniff: 3, wag: 2.5, tilt: 1.5, look: 1.4, playbow: 1.4, wave: 1.4, laugh: 1.2, hop: 1.2, hop2: .6, shake: .9, bark: .9, belly: 1, sidelie: .6, lie: 1, sleep: .8, yawn: .6}}
  ,
  /* 犬-2 ラブラドール（線のない、やわらかい絵） */
  dog1: {k: 100 / 807, fur: '#fde6b4', er: 18, lid: '#5a3e2e', still: {happy: 0, normal: 9, sad: 9, limp: 8}, poses: [
    /* 0 立ってしっぽを振る */ {sz: [662, 656], e: [[123, 92], [222, 99]], t: [[500, 40], [662, 40], [662, 190], [560, 270], [500, 240]], tp: [540, 245], nk: [170, 240], hd: [170, 10]},
    /* 1 すわる（基本） */ {sz: [629, 807], e: [[131, 156], [232, 118]], t: [[490, 620], [629, 620], [629, 807], [480, 807], [470, 690]], tp: [500, 650], nk: [210, 300], hd: [200, 10]},
    /* 2 手をふる */ {sz: [625, 743], e: [[252, 96], [347, 116]], t: [[520, 450], [625, 450], [625, 660], [500, 660], [500, 580]], tp: [520, 620], nk: [280, 250], hd: [270, 10]},
    /* 3 歩く   */ {sz: [674, 570], e: [[528, 89], [609, 83]], t: [[0, 40], [110, 40], [140, 190], [110, 240], [0, 230]], tp: [115, 215], nk: [520, 230], hd: [540, 10], flip: true},
    /* 4 においをかぐ */ {sz: [728, 624], e: [[63, 492], [137, 493]], t: [[590, 0], [728, 0], [728, 160], [620, 200], [580, 170]], tp: [610, 185], nk: [180, 440], hd: [120, 330]},
    /* 5 遊ぼうのおじぎ */ {sz: [678, 630], e: [[156, 338], [233, 338]], t: [[560, 0], [678, 0], [678, 180], [590, 210], [550, 180]], tp: [580, 195], nk: [200, 450], hd: [190, 250]},
    /* 6 おなかを見せる */ {sz: [845, 432], e: [], t: [[700, 280], [845, 280], [845, 432], [700, 432]], tp: [720, 340], nk: [290, 250], hd: [180, 120]},
    /* 7 はしゃぐ */ {sz: [550, 675], e: [], t: [[450, 300], [550, 300], [550, 460], [430, 460], [420, 420]], tp: [440, 430], nk: [240, 300], hd: [150, 10]},
    /* 8 あくび（前足を口に） */ {sz: [551, 704], e: [], t: [[470, 440], [551, 440], [551, 620], [450, 620], [450, 560]], tp: [470, 590], nk: [240, 300], hd: [150, 10]},
    /* 9 立つ（基本のイラスト・小さい元絵を拡大） */ {sz: [582, 518], ks: 1.2, e: [[92, 75], [158, 75]], t: [[480, 170], [582, 170], [582, 380], [520, 380], [490, 260]], tp: [500, 205], nk: [130, 175], hd: [110, 0]}
  ],
  act: {idle: 9, look: 9, sit: 1, tilt: 9, scratch: 1, back: 1, lie: 1, sleep: 8, wag: 0, bark: 0, trot: 3, walk: 3, zoom: 3, dash: 3, sniff: 4,
    playbow: 5, belly: 6, sidelie: 6, hop: 7, hop2: 7, jump: 7, shake: 7, laugh: 7, wave: 2, yawn: 8, peek: 1},
  cardW: {idle: 2.5, wag: 3, tilt: 2, look: 1.4, sniff: 1.4, playbow: 1.4, wave: 1.6, laugh: 1.2, hop: 1.2, shake: .9, bark: .9, belly: 1, lie: 1, sleep: .6, yawn: .8},
  roamW: {trot: 7, zoom: 1.2, sniff: 3, wag: 2.5, tilt: 1.5, look: 1.4, playbow: 1.4, wave: 1.4, laugh: 1, hop: 1.2, hop2: .6, shake: .9, bark: .9, belly: 1, lie: 1, sleep: .8, yawn: .8}}
  ,
  /* 犬-3 ゴールデン（ふわふわの毛） */
  dog2: {k: 100 / 802, fur: '#f1aa56', er: 15, lid: '#5a3a20', still: {happy: 1, normal: 10, sad: 10, limp: 9}, poses: [
    /* 0 走る */ {sz: [725, 643], e: [[160, 97], [249, 105]], t: [[560, 130], [725, 130], [725, 330], [600, 340], [555, 290]], tp: [580, 300], nk: [200, 230], hd: [200, 0]},
    /* 1 立ってしっぽを振る */ {sz: [772, 712], e: [[122, 91], [223, 93]], t: [[560, 20], [772, 20], [772, 300], [650, 320], [560, 290]], tp: [600, 290], nk: [170, 240], hd: [170, 0]},
    /* 2 すわる */ {sz: [558, 802], e: [[134, 125], [229, 162]], t: [[420, 640], [558, 640], [558, 802], [400, 802], [400, 720]], tp: [430, 700], nk: [200, 270], hd: [200, 0]},
    /* 3 手をふる */ {sz: [674, 761], e: [[253, 108], [356, 125]], t: [[540, 450], [674, 450], [674, 700], [530, 700], [520, 600]], tp: [545, 640], nk: [310, 260], hd: [310, 0]},
    /* 4 歩く */ {sz: [774, 668], e: [[611, 90], [697, 86]], t: [[0, 40], [150, 40], [190, 230], [150, 270], [0, 260]], tp: [160, 230], nk: [620, 230], hd: [620, 0], flip: true},
    /* 5 においをかぐ */ {sz: [738, 572], e: [], t: [[620, 0], [738, 0], [738, 180], [650, 220], [600, 190]], tp: [630, 200], nk: [150, 380], hd: [120, 270]},
    /* 6 遊ぼうのおじぎ */ {sz: [745, 722], e: [[167, 359], [246, 360]], t: [[600, 0], [745, 0], [745, 200], [660, 240], [600, 210]], tp: [640, 220], nk: [200, 450], hd: [200, 240]},
    /* 7 おなかを見せる */ {sz: [822, 484], e: [], t: [[660, 250], [822, 250], [822, 484], [650, 484], [640, 400]], tp: [690, 400], nk: [200, 250], hd: [150, 200]},
    /* 8 はしゃぐ */ {sz: [697, 750], e: [[279, 91], [357, 118]], t: [[540, 240], [697, 240], [697, 500], [560, 500], [520, 420]], tp: [550, 450], nk: [320, 230], hd: [320, 0]},
    /* 9 あくび（前足を口に） */ {sz: [581, 764], e: [], t: [[430, 600], [581, 600], [581, 764], [420, 764], [410, 680]], tp: [440, 690], nk: [200, 250], hd: [180, 0]},
    /* 10 立つ（基本のイラスト・小さい元絵を拡大） */ {sz: [655, 524], ks: 1.3, e: [[83, 86], [159, 86]], t: [[520, 120], [655, 120], [655, 380], [560, 380], [520, 250]], tp: [530, 170], nk: [110, 160], hd: [100, 0]}
  ],
  act: {idle: 10, look: 10, sit: 2, tilt: 10, scratch: 2, back: 2, lie: 2, sleep: 9, wag: 1, bark: 1, trot: 4, walk: 4, zoom: 0, dash: 0, sniff: 5,
    playbow: 6, belly: 7, sidelie: 7, hop: 8, hop2: 8, jump: 8, shake: 8, laugh: 8, wave: 3, yawn: 9, peek: 2},
  cardW: {idle: 2.5, wag: 3, tilt: 2, look: 1.4, sniff: 1.4, playbow: 1.4, wave: 1.6, laugh: 1.2, hop: 1.2, shake: .9, bark: .9, belly: 1, lie: 1, sleep: .6, yawn: .8},
  roamW: {trot: 7, zoom: 1.2, sniff: 3, wag: 2.5, tilt: 1.5, look: 1.4, playbow: 1.4, wave: 1.4, laugh: 1, hop: 1.2, hop2: .6, shake: .9, bark: .9, belly: 1, lie: 1, sleep: .8, yawn: .8}}
  ,
  /* 犬-4 シュナウザー（白いひげと足） */
  dog3: {k: 100 / 698, fur: '#a1a1a1', er: 18, lid: '#3a3a3a', still: {happy: 2, normal: 10, sad: 10, limp: 4}, poses: [
    /* 0 おなかを見せる */ {sz: [823, 427], e: [], t: [[720, 280], [823, 280], [823, 400], [700, 400]], tp: [720, 330], nk: [260, 230], hd: [120, 300]},
    /* 1 はしゃぐ */ {sz: [501, 713], e: [[210, 152], [322, 180]], t: [[410, 380], [501, 380], [501, 500], [400, 500], [395, 450]], tp: [415, 460], nk: [270, 300], hd: [270, 0]},
    /* 2 立ってしっぽを振る */ {sz: [629, 626], e: [[148, 173], [282, 173]], t: [[570, 150], [629, 150], [629, 300], [580, 310], [560, 260]], tp: [575, 280], nk: [215, 330], hd: [215, 0]},
    /* 3 歩く */ {sz: [692, 628], e: [[434, 175], [557, 167]], t: [[0, 180], [90, 180], [100, 300], [60, 320], [0, 310]], tp: [80, 295], nk: [500, 330], hd: [500, 0], flip: true},
    /* 4 あくび */ {sz: [578, 694], e: [], t: [[500, 460], [578, 460], [578, 580], [500, 580], [490, 530]], tp: [505, 550], nk: [180, 330], hd: [180, 0]},
    /* 5 遊ぼうのおじぎ */ {sz: [716, 616], e: [], t: [[600, 0], [716, 0], [716, 140], [640, 160], [600, 130]], tp: [610, 130], nk: [240, 420], hd: [240, 120]},
    /* 6 手をふる */ {sz: [545, 730], e: [[162, 207], [297, 183]], t: [[0, 480], [80, 480], [90, 580], [40, 600], [0, 590]], tp: [70, 575], nk: [230, 330], hd: [230, 0]},
    /* 7 走る */ {sz: [621, 569], e: [[138, 152], [262, 163]], t: [[500, 180], [580, 180], [580, 320], [520, 320], [500, 290]], tp: [510, 305], nk: [210, 320], hd: [210, 30]},
    /* 8 においをかぐ */ {sz: [730, 524], e: [[87, 334], [177, 330]], t: [[590, 0], [680, 0], [680, 130], [620, 140], [590, 110]], tp: [610, 120], nk: [130, 430], hd: [150, 150]},
    /* 9 すわる */ {sz: [484, 698], e: [[180, 194], [314, 239]], t: [[390, 470], [484, 470], [484, 600], [400, 600], [385, 550]], tp: [405, 570], nk: [250, 330], hd: [250, 0]},
    /* 10 立つ（基本のイラスト・小さい元絵を拡大） */ {sz: [448, 445], ks: 1.4, e: [[105, 124], [204, 123]], t: [[390, 140], [448, 140], [448, 260], [400, 260], [385, 220]], tp: [400, 240], nk: [155, 220], hd: [150, 0]}
  ],
  act: {idle: 10, look: 10, sit: 9, tilt: 10, scratch: 9, back: 9, lie: 9, sleep: 4, wag: 2, bark: 2, trot: 3, walk: 3, zoom: 7, dash: 7, sniff: 8,
    playbow: 5, belly: 0, sidelie: 0, hop: 1, hop2: 1, jump: 1, shake: 1, laugh: 1, wave: 6, yawn: 4, peek: 9},
  cardW: {idle: 2.5, wag: 3, tilt: 2, look: 1.4, sniff: 1.4, playbow: 1.4, wave: 1.6, laugh: 1.2, hop: 1.2, shake: .9, bark: .9, belly: 1, lie: 1, sleep: .6, yawn: .8},
  roamW: {trot: 7, zoom: 1.2, sniff: 3, wag: 2.5, tilt: 1.5, look: 1.4, playbow: 1.4, wave: 1.4, laugh: 1, hop: 1.2, hop2: .6, shake: .9, bark: .9, belly: 1, lie: 1, sleep: .8, yawn: .8}}
};
/* 種類えらび・読みこみ前に使う小さな見本（すわった姿） */
const PET_THUMB = window.PET_THUMB || {};
window.PET_IMG = window.PET_IMG || {};
const petImgKey = p => p && PET_IMG_DEF[`${p.sp}${p.v || 0}`] ? `${p.sp}${p.v || 0}` : '';
const petImgReady = key => !!(key && (window.PET_IMG[key] || []).length);
/* むかえたペットの画像を読みこむ（読みこめたら、動くペットを描き直す） */
const PET_IMG_LOADING = {};
function petImgLoad(key){
  if (!key || petImgReady(key) || PET_IMG_LOADING[key]) return;
  PET_IMG_LOADING[key] = 1;
  const s = document.createElement('script'); s.src = `pets/${key}.js`; s.async = true;
  s.onload = () => { if (typeof cardA !== 'undefined' && cardA) cardA.art = ''; if (typeof roam !== 'undefined' && roam) roam.A.art = ''; };
  s.onerror = () => { PET_IMG_LOADING[key] = 0; };
  document.head.appendChild(s);
}
let PET_POSE_SEL = null;   // 動くペットの絵を作るとき、どのポーズにするか
/* 1つのポーズの絵（120×120 の座標）。地面は y=110、左右の真ん中は x=60。src がなければ見本画像 */
function petImgPoseSvg(key, i, mood){
  const D = PET_IMG_DEF[key];
  const imgs = window.PET_IMG[key], thumb = !(imgs && imgs[i]);
  const src = thumb ? PET_THUMB[key] : imgs[i];
  if (thumb) i = D.still.normal;
  const Q = D.poses[i], k = D.k * (Q.ks || 1), er = (D.er || 26) / (Q.ks || 1), W = Q.sz[0] * k, H = Q.sz[1] * k;
  const x0 = Q.peek ? 112 - W : 60 - W / 2, y0 = 110 - H;
  const X = x => f1(x0 + x * k), Y = y => f1(y0 + y * k);
  const img = `<image href="${src || ''}" x="${f1(x0)}" y="${f1(y0)}" width="${f1(W)}" height="${f1(H)}"/>`;
  const mid = puid(), cid = puid();
  const poly = !thumb && Q.t.length ? Q.t.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ') : '';
  let s = '';
  if (poly){
    s += `<defs><mask id="${mid}"><rect x="-20" y="-20" width="160" height="160" fill="#fff"/><polygon points="${poly}" fill="#000"/></mask><clipPath id="${cid}"><polygon points="${poly}"/></clipPath></defs>`;
    s += `<g data-p="stail" data-px="${X(Q.tp[0])}" data-py="${Y(Q.tp[1])}"><g clip-path="url(#${cid})">${img}</g></g><g data-p="sbody"><g mask="url(#${mid})">${img}</g>`;
  } else s += `<g data-p="sbody">${img}`;
  /* まばたき用のまぶた（ふだんは見えない） */
  if (!thumb && Q.e.length) s += `<g data-p="slid" style="display:none">${Q.e.map(([x, y]) => `<ellipse cx="${X(x)}" cy="${Y(y)}" rx="${f1(er * k)}" ry="${f1(er * k)}" fill="${D.fur}"/><path d="M${X(x - er * .77)} ${Y(y)} Q${X(x)} ${Y(y + er * .54)} ${X(x + er * .77)} ${Y(y)}" fill="none" stroke="${D.lid || '#4a4342'}" stroke-width="${f1(er * .27 * k)}" stroke-linecap="round"/>`).join('')}</g>`;
  if (mood === 'sad' && Q.e.length){ const [x, y] = Q.e[1]; s += `<path d="M${X(x + 18)} ${Y(y + 40)} q-2 4 0 6 q2 -2 0 -6" fill="#8cc8f0"/>`; }
  s += '</g>';
  const fx = x => Q.flip ? 120 - x : x;
  DOG_ANCH = {neck: [fx(+X(Q.nk[0])), +Y(Q.nk[1])], top: [fx(+X(Q.hd[0])) - 2, +Y(Q.hd[1]) - 2]};
  return Q.flip ? `<g transform="translate(120 0) scale(-1 1)">${s}</g>` : s;
}
/* 静止画（写真・お祝い・種類えらび）と、動くペットの各ポーズ */
function petImgSvg(key, mood){
  const D = PET_IMG_DEF[key];
  return petImgPoseSvg(key, PET_POSE_SEL != null ? PET_POSE_SEL : (D.still[mood] ?? D.still.normal), mood);
}
/* 動くペット：今の動きに合わせてポーズを切りかえ、しっぽ・まばたき・体のゆれをつける */
function petImgApply(A, P){
  const D = PET_IMG_DEF[A.ik], a = A.act, k = a ? a.k : 'idle';
  const want = A.peek ? (D.act.peek ?? D.still.normal) : (D.act[k] ?? D.still.normal);
  if (want !== A.pose){
    if (A.pose != null && A.pf[A.pose]) A.pf[A.pose].style.visibility = 'hidden';
    A.pf[want].style.visibility = 'visible'; A.pose = want;
  }
  const R = A.pparts[want], f = n => (+n || 0).toFixed(2), set = (key, t) => { const gs = R[key]; if (gs) for (const g of gs) if (g._t !== t){ g._t = t; g.setAttribute('transform', t); } };
  const T = performance.now() / 1000;
  /* 体：呼吸・歩くときの上下・しゃがみ */
  const moving = ['trot', 'walk', 'zoom', 'dash'].includes(k) && Math.abs(A.v) > 2;
  const by = (moving ? -Math.abs(Math.sin(A.ph)) * (k === 'zoom' || k === 'dash' ? 4 : 2.4) : 0) + (P.down || 0) * .35;
  const sy = (P.bsy ?? 1) * (k === 'sleep' || k === 'lie' ? 1 + Math.sin(T * 2.4) * .02 : 1);
  set('sbody', `translate(0 ${f(by)}) translate(60 110) scale(${f(P.bsx ?? 1)} ${f(sy)}) translate(-60 -110)`);
  /* しっぽ：付け根を中心に回す（回しすぎるとすき間が見えるので控えめに） */
  const tg = R.stail && R.stail[0];
  if (tg){ const tl = Math.max(-14, Math.min(14, (P.tail || 0) * .55)); set('stail', `translate(0 ${f(by)}) rotate(${f(tl)} ${tg.dataset.px} ${tg.dataset.py})`); }
  /* まばたき（ねむるときは目を閉じたまま） */
  const closed = (P.eye ?? 1) < .45 || k === 'sleep';
  if (R.slid) for (const g of R.slid){ const d = closed ? '' : 'none'; if (g.style.display !== d) g.style.display = d; }
}
