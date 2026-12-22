# 画像ペットのポーズを部位（頭・足・手・しっぽ・体）の層に切り分けて pets/<key>.js を作る
# python3 rig.py <key> <posesフォルダ> <spec.json> <k> <出力js> [ppu=4.5]
# spec.json: {"<ポーズ番号>": {"ks":1.2, "tail":{"poly":[[x,y],..],"pv":[x,y]},
#   "head":{"ln":[x1,y1,x2,y2],"sd":[x,y],"rad":R,"fill":0.35},
#   "arm":{"ln":[...],"sd":[x,y],"rad":R},
#   "legs":{"ln":[x1,y1,x2,y2],"split":[x,...],"min":0.01}}}
import sys, json, glob, io, base64, numpy as np, cv2
from PIL import Image
from scipy import ndimage as nd
key, pdir, specf, K, outjs = sys.argv[1:6]; K = eval(K); PPU = float(sys.argv[6]) if len(sys.argv) > 6 else 4.5
import os
DBG = os.environ.get('DBG')
spec = json.load(open(specf)); fs = sorted(glob.glob(pdir + '/p*.png'))

def side(ln, X, Y, sd):
    x1, y1, x2, y2 = ln; f = lambda x, y: (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)
    return np.sign(f(X, Y)) == np.sign(f(*sd))
def linedist(ln, X, Y):
    x1, y1, x2, y2 = ln; L = np.hypot(x2 - x1, y2 - y1)
    return np.abs((x2 - x1) * (Y - y1) - (y2 - y1) * (X - x1)) / L
def comp_at(m, pt):
    lab, n = nd.label(m)
    if n == 0: return m & False
    x, y = int(pt[0]), int(pt[1]); y = min(max(y, 0), m.shape[0] - 1); x = min(max(x, 0), m.shape[1] - 1)
    if lab[y, x]: return lab == lab[y, x]
    d, idx = nd.distance_transform_edt(lab == 0, return_indices=True)
    return lab == lab[idx[0][y, x], idx[1][y, x]]
def uri(im, f):
    w, h = im.size
    if im.mode == 'RGBA':
        a = np.array(im); t = a[..., 3] < 128
        if t.any() and (~t).any():
            idx = nd.distance_transform_edt(t, return_distances=False, return_indices=True)
            z = a[..., 3] == 0; a[z, :3] = a[idx[0], idx[1]][z, :3]
        im = Image.fromarray(a).convert('RGBa').resize((max(1, round(w * f)), max(1, round(h * f))), Image.BOX).convert('RGBA')
    else: im = im.resize((max(1, round(w * f)), max(1, round(h * f))), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=82, method=6, exact=True); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

def pmask(h, X, Y, ok):
    if 'poly' in h:
        pm = np.zeros(X.shape, np.uint8); cv2.fillPoly(pm, [np.array(h['poly'], np.int32)], 1)
        return (pm > 0) & ok, h['pv'], None
    ln = h['ln']; pv = h.get('pv', [(ln[0] + ln[2]) / 2, (ln[1] + ln[3]) / 2])
    m = side(ln, X, Y, h['sd']) & ok
    if 'rad' in h: m &= np.hypot(X - pv[0], Y - pv[1]) < h['rad']
    return comp_at(m, h['sd']), pv, ln
out = []
for i, f in enumerate(fs):
    im = np.array(Image.open(f).convert('RGBA')); H, W = im.shape[:2]; A = im[..., 3] > 8
    sp = spec.get(str(i)); ks = (sp or {}).get('ks', 1); fac = K * ks * PPU
    if not sp or not any(k in sp for k in ('head', 'legs', 'arm', 'tail')):
        out.append("'" + uri(Image.fromarray(im), fac) + "'"); continue
    Y, X = np.mgrid[0:H, 0:W]; used = np.zeros((H, W), bool); parts = []   # [role, mask, pv, ov-mask, fillmask]
    hp = None
    if 'head' in sp:
        h = sp['head']; hp = h['pv'] if 'pv' in h else [(h['ln'][0] + h['ln'][2]) / 2, (h['ln'][1] + h['ln'][3]) / 2]
    if 'legs' in sp and 'list' in sp['legs']:
        g = sp['legs']
        for e in g['list']:
            pm = np.zeros((H, W), np.uint8); cv2.fillPoly(pm, [np.array(e['poly'], np.int32)], 1)
            m = (pm > 0) & A & ~used
            lab_, n_ = nd.label(m)
            if n_ > 1: m = lab_ == (np.argmax(nd.sum(m, lab_, range(1, n_ + 1))) + 1)
            parts.append([e['r'], m, e['pv'], g.get('ov', 16), g.get('fill', 14)]); used |= m
    elif 'legs' in sp:
        g = sp['legs']; ln = g['ln']; below = side(ln, X, Y, [(ln[0] + ln[2]) / 2, H + 10]) & A & ~used
        if 'xr' in g: below &= (X >= g['xr'][0]) & (X <= g['xr'][1])
        for sx in g.get('split', []):
            if isinstance(sx, list): # [x1,y1,x2,y2] 斜めの切れ目
                d = linedist(sx, X, Y); below &= ~(d < 2.5)
            else: below[:, max(0, int(sx) - 2):int(sx) + 3] = False
        lab, n = nd.label(below); comps = []
        for c in range(1, n + 1):
            m = lab == c; a = m.sum()
            if a < g.get('min', .012) * A.sum(): continue
            ys, xs = np.where(m); top = ys.min(); band = m & (Y < top + 14)
            px = xs[ys < top + 14].mean(); py = top - 4
            comps.append(dict(m=m, pv=[float(px), float(py)], bot=int(ys.max()), cx=float(xs.mean())))
        # 前足・後ろ足（頭に近いほうが前）、手前・奥（足先が下にあるほうが手前）
        hx = hp[0] if hp else 0
        comps.sort(key=lambda c: abs(c['cx'] - hx)); nf = (len(comps) + 1) // 2 if len(comps) != 3 else 2
        if 'front' in g: nf = g['front']
        for grp, cs in (('F', comps[:nf]), ('B', comps[nf:])):
            cs = sorted(cs, key=lambda c: -c['bot'])
            for j, c in enumerate(cs):
                role = 'l' + grp + ('' if len(cs) == 1 else 'n' if j == 0 else 'f')
                parts.append([role, c['m'], c['pv'], g.get('ov', 16), g.get('fill', 14)])
                used |= c['m']
    if 'arm' in sp:
        h = sp['arm']; m, pv, ln = pmask(h, X, Y, A & ~used)
        if 'head' in sp and h.get('nohead', 0):
            hm = pmask(sp['head'], X, Y, A & ~used)[0]; m2 = m & ~hm
            lb_, n_ = nd.label(m2)
            if n_: m = lb_ == (np.argmax(nd.sum(m2, lb_, range(1, n_ + 1))) + 1)
        parts.append(['arm', m, pv, h.get('ov', 8), h.get('fill', 10)] + ([ln] if ln else [])); used |= m
    if 'tail' in sp:
        t = sp['tail']; poly = np.array(t['poly'], np.int32); pm = np.zeros((H, W), np.uint8); cv2.fillPoly(pm, [poly], 1)
        m = (pm > 0) & A & ~used; parts.append(['tail', m, t['pv'], t.get('ov', 36), t.get('fill', 10)]); used |= m
    if 'head' in sp:
        h = sp['head']; m, pv, ln = pmask(h, X, Y, A & ~used)
        ext = np.ptp(np.where(m)[0]) if m.any() else 1
        parts.append(['head', m, pv, h.get('ov', 14), int(ext * h.get('fill', .38))] + ([ln] if ln else [])); used |= m
    if DBG:
        cols = {'head': (255, 0, 0), 'arm': (0, 200, 0), 'tail': (0, 0, 255), 'lFn': (255, 160, 0), 'lFf': (160, 80, 0), 'lBn': (200, 0, 200), 'lBf': (100, 0, 100), 'lF': (255, 160, 0), 'lB': (200, 0, 200)}
        dbg = im[..., :3].copy(); dbg[~A] = 255
        for p in parts: dbg[p[1]] = (dbg[p[1]] * .4 + np.array(cols[p[0]]) * .6).astype(np.uint8)
        for p in parts: cv2.circle(dbg, (int(p[2][0]), int(p[2][1])), 8, (0, 0, 0), -1)
        Image.fromarray(dbg).save(f'{DBG}/d{i:02d}.png')
    # 体：部位を抜き、付け根の下は周りの色でうめる
    body = im.copy(); body[used, 3] = 0
    fillm = np.zeros((H, W), bool); keepm = np.zeros((H, W), bool); KEEP = sp.get('keep', [])
    for p in parts:
        role, m, pv, ov, fd = p[:5]
        if fd <= 0: continue
        if role in ('lBf', 'lFf', 'tail'):   # 体の後ろの部位：付け根は元の絵のまま体に残す（うめ色の線が出ない）
            if len(p) > 5: d = linedist(p[5], X, Y)
            elif role[0] == 'l': d = np.maximum(0, Y - pv[1] - 4)
            else: d = np.hypot(X - pv[0], Y - pv[1])
            k = m if role in KEEP else m & (d < (fd if role != 'tail' else max(fd, 28)))
            keepm |= k; continue
        if len(p) > 5: d = linedist(p[5], X, Y)
        elif role[0] == 'l': d = np.maximum(0, Y - pv[1] - 4)
        else: d = np.hypot(X - pv[0], Y - pv[1])
        if role in ('head', 'arm'):
            ys, xs = np.where(m); wd = max(1, np.ptp(xs))
            core = nd.binary_erosion(m, iterations=16) & (np.abs(X - pv[0]) < .3 * wd)
            seam = m & (nd.distance_transform_edt(~(A & ~used)) < 18) & nd.binary_erosion(A, iterations=8)
            fillm |= (core & (d < fd)) | seam
        else:
            fillm |= nd.binary_dilation(m, iterations=2) & A & (d < (fd if role != 'tail' else max(fd, 28)))
    if fillm.any():
        known = body[..., 3] > 200
        src = np.ascontiguousarray(body[..., :3]); src[~known] = 0
        rgb = cv2.inpaint(src, (~known).astype(np.uint8) * 255, 9, cv2.INPAINT_TELEA)
        body[fillm, :3] = rgb[fillm]; body[fillm, 3] = np.maximum(body[fillm, 3], im[fillm, 3])
    body[keepm] = im[keepm]
    layers = []
    def add(role, arr, pv):
        ys, xs = np.where(arr[..., 3] > 0)
        if not len(ys): return
        x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        crop = Image.fromarray(arr[y0:y1, x0:x1])
        layers.append(f"['{role}',{x0},{y0},{x1 - x0},{y1 - y0},{pv[0]:.0f},{pv[1]:.0f},'{uri(crop, fac)}']")
    order = {'lBf': 0, 'lFf': 1, 'tail': 2, 'body': 3, 'lB': 4, 'lF': 5, 'lBn': 4, 'lFn': 5, 'arm': 7, 'head': 6}
    items = [('body', None, [0, 0], 0)] + [(p[0], p[1], p[2], p[3]) for p in parts]
    items.sort(key=lambda t: order[t[0]])
    for role, m, pv, ov in items:
        if role == 'body': add('body', body, pv); continue
        mm = m | (nd.binary_dilation(m, iterations=ov) & A & ~used)   # 付け根は少し重ねる
        arr = im.copy(); arr[~mm, 3] = 0; add(role, arr, pv)
    out.append('[' + ',\n '.join(layers) + ']')
    print(i, [l.split(',')[0] for l in layers])
js = f"(window.PET_IMG = window.PET_IMG || {{}}).{key} = [\n" + ',\n'.join(out) + "];\n"
open(outjs, 'w').write(js); print(len(js) // 1024, 'KB')
