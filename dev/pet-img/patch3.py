import sys
src, part, thumbs, out = sys.argv[1:5]
s = open(src, encoding='utf-8').read(); p = open(part, encoding='utf-8').read(); th = open(thumbs, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b)
rep("function petG(p, stage, mood, bonus = 1, photo = false){\n", p + th + "let PET_IMG_CUR = '';\nfunction petG(p, stage, mood, bonus = 1, photo = false){\n")
rep("  const body = sp === 'dog' ? petDog(v, mood) :", "  const ik = petImgKey(p); PET_IMG_CUR = ik;\n  const body = ik ? petImgSvg(ik, mood) : sp === 'dog' ? petDog(v, mood) :")
rep("    if (stage >= 5) a += `<path d=\"M${nx-7} ${ny-3}", "    if (stage >= 5 && !PET_IMG_CUR) a += `<path d=\"M${nx-7} ${ny-3}")
rep("  const partsOf = root =>", "  A.ik = A.egg ? '' : petImgKey(petNow()); A.pf = null;\n  { const host = A.box.parentNode; if (host && host.classList){ host.classList.toggle('pimg', !!A.ik); const r = host.parentNode; if (r && r.id === 'roam') r.classList.toggle('pimg', !!A.ik); } }   // 画像のペットは1.5倍の枠\n  const partsOf = root =>")
rep("  } else { A.box.innerHTML = one(); A.kf = null; A.parts = partsOf(A.box); }",
    "  } else if (A.ik && petImgReady(A.ik)){\n    /* 画像のペット：動作ごとの基本の絵を用意して、動きに合わせて切りかえる */\n    let h = '';\n    for (let i = 0; i < PET_IMG_DEF[A.ik].poses.length; i++){ PET_POSE_SEL = i; h += `<div class=\"kf\" style=\"visibility:hidden\">${one()}</div>`; }\n    PET_POSE_SEL = null; A.box.innerHTML = h; A.pf = [...A.box.querySelectorAll('.kf')]; A.pparts = A.pf.map(partsOf); A.pose = null; A.kf = null; A.parts = {};\n  } else { if (A.ik) petImgLoad(A.ik); A.box.innerHTML = one(); A.kf = null; A.parts = partsOf(A.box); }")
rep("function rigApply(A, P){\n", "function rigApply(A, P){\n  if (A.pf) return petImgApply(A, P);\n")
rep("const w = Object.assign({}, (A.card ? CARD_W : ROAM_W)[A.sp] || ROAM_W.dog);", "const w = Object.assign({}, A.ik ? (A.card ? PET_IMG_DEF[A.ik].cardW : PET_IMG_DEF[A.ik].roamW) : (A.card ? CARD_W : ROAM_W)[A.sp] || ROAM_W.dog);")
rep("  rigApply(A, P);\n", "  if (A.pf){\n    /* 画像のペット：絵そのものがポーズなので、ひっくり返す・横にたおす動きはやめて、その場でゆらす */\n    if (k === 'belly' || k === 'sidelie'){ rot = Math.sin(T * 2.2) * 5; ty = 0; org = ''; }\n    else if (k === 'back'){ sx = 1; }\n    else if (k === 'wave') rot = Math.sin(T * 5) * 2.5;\n    else if (k === 'laugh') ty = -Math.abs(Math.sin(T * 9)) * 1.6;\n    else if (k === 'sniff') rot = Math.sin(T * 11) * .8;\n  }\n  rigApply(A, P);\n")
rep("  wobble: {t: [1600, 1600]},", "  wave: {t: [2200, 2200]}, laugh: {t: [2000, 2600]},\n  wobble: {t: [1600, 1600]},")
n = s.count('max = Math.max(10, W - 70)'); assert n == 3, n
s = s.replace('max = Math.max(10, W - 70)', 'max = Math.max(10, W - (A.ik && !A.card ? 100 : 70))')
open(out, 'w', encoding='utf-8').write(s)
