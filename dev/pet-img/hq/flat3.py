# 小さい基本のイラストを描き直して拡大（v3: 目・鼻・口を必ず残す／ふちの色にじみ・すき間なし）
# python3 flat3.py in.jpg out.png K S TH ref.png
import sys, numpy as np, cv2
from scipy import ndimage as nd
from sklearn.cluster import KMeans
src, out, K, S, TH, ref = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
MERGE = float(sys.argv[7]) if len(sys.argv) > 7 else 10
DK = float(sys.argv[8]) if len(sys.argv) > 8 else 0.55
MAXL = float(sys.argv[11]) if len(sys.argv) > 11 else 110
KF = float(sys.argv[12]) if len(sys.argv) > 12 else .012
a = cv2.cvtColor(cv2.imread(src), cv2.COLOR_BGR2RGB)
h, w = a.shape[:2]; H, W = h * S, w * S
b = cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC)
b = cv2.bilateralFilter(b, 9, 30, 9)
# 形
fg0 = b.min(2) < TH
lb, n = nd.label(fg0); sz = nd.sum(fg0, lb, range(1, n + 1)); fg0 = lb == np.argmax(sz) + 1
fg0 = nd.binary_fill_holes(fg0)
BGT = float(sys.argv[13]) if len(sys.argv) > 13 else 0
BOT = 0
if BGT:   # 足の間など、体に囲まれた背景（白）のすき間を切りぬく
    bgl = a.min(2) >= BGT
    lbg, nbg = nd.label(bgl)
    edge_ids = set(np.unique(np.concatenate([lbg[0], lbg[-1], lbg[:, 0], lbg[:, -1]]))) - {0}
    for i in range(1, nbg + 1):   # 下のほう（足の間）の白いすき間も背景
        ys_ = np.where(lbg == i)[0]
        if BOT and len(ys_) >= 2 and ys_.mean() > .68 * a.shape[0]: edge_ids.add(i)
    bgl = np.isin(lbg, list(edge_ids)).astype(np.float32)   # 外の背景につながる白だけ（毛の白い点は残す）
    bgu = cv2.resize(bgl, (W, H), interpolation=cv2.INTER_LINEAR) > .45
    fg0 &= ~bgu
ER = float(sys.argv[9]) if len(sys.argv) > 9 else 1.0
fg0 = nd.binary_erosion(fg0, iterations=int(S * ER))
fg0 = nd.binary_opening(fg0, iterations=S // 2)
lb, n = nd.label(fg0); sz = nd.sum(fg0, lb, range(1, n + 1)); fg0 = lb == np.argmax(sz) + 1
# 目・鼻・口（まわりより暗い小さな点）: 元の小さな絵で見つける
g0 = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY).astype(np.float32)
bh = cv2.morphologyEx(g0, cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
lum = g0
dark_small = (bh > 40) & (lum < 150)
lb2, n2 = nd.label(dark_small)
feat_lo = np.zeros_like(dark_small)
for i in range(1, n2 + 1):
    m = lb2 == i
    if m.sum() <= 40 and lum[m].min() < MAXL: feat_lo |= m; print('blob', np.argwhere(m).mean(0).round(), int(m.sum()), int(lum[m].min()))
# 拡大: 暗さの度合いを拡大してしきい値
gb = cv2.cvtColor(b, cv2.COLOR_RGB2GRAY).astype(np.float32)
bhb = cv2.morphologyEx(gb, cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7 * S, 7 * S)))
near = nd.binary_dilation(cv2.resize(feat_lo.astype(np.uint8), (W, H), interpolation=cv2.INTER_NEAREST) > 0, iterations=S)
fmask = np.zeros((H, W), bool)
lbn, nn = nd.label(near)
for i in range(1, nn + 1):
    m = lbn == i; fmask |= m & (bhb > bhb[m].max() * DK)
fmask = cv2.GaussianBlur(fmask.astype(np.float32), (0, 0), S * .35) > .5
fcol = np.median(b[fmask], 0) if fmask.any() else np.array([60, 40, 30])
fcol = np.minimum(fcol * .5, 70).astype(np.uint8)  # 濃い焦げ茶に
# 色の面
labc = cv2.cvtColor(b, cv2.COLOR_RGB2LAB).astype(np.float32)
gr = sum(np.hypot(cv2.Sobel(labc[..., c], cv2.CV_32F, 1, 0, ksize=3), cv2.Sobel(labc[..., c], cv2.CV_32F, 0, 1, ksize=3)) for c in range(3))
inner = nd.binary_erosion(fg0, iterations=int(S * 1.2)) & ~nd.binary_dilation(fmask, iterations=S)
stable = inner & (gr < np.percentile(gr[inner], 55))
X = labc[stable]
km = KMeans(K, n_init=4, random_state=0).fit(X[np.random.RandomState(0).choice(len(X), min(40000, len(X)), replace=False)])
C = km.cluster_centers_; M = list(range(K))
for i in range(K):
    for j in range(i):
        if np.linalg.norm(C[i] - C[j]) < MERGE: M[i] = M[j]; break
L = np.full((H, W), -1); L[stable] = np.array(M)[km.predict(X)]
idx = nd.distance_transform_edt(L < 0, return_distances=False, return_indices=True)
L = L[idx[0], idx[1]]
P = np.stack([cv2.GaussianBlur((L == i).astype(np.float32), (0, 0), S * .45) for i in range(K)])
L2 = P.argmax(0)
# 小さすぎる色のかけらは、まわりの色に
for i in range(K):
    m = L2 == i; lb3, n3 = nd.label(m)
    if not n3: continue
    s3 = nd.sum(m, lb3, range(1, n3 + 1))
    for j in np.where(s3 < (S * 2.2) ** 2)[0]:
        mm = lb3 == j + 1; ring = nd.binary_dilation(mm, iterations=2) & ~mm
        if ring.any(): L2[mm] = np.bincount(L2[ring]).argmax()
cen = cv2.cvtColor(km.cluster_centers_.astype(np.uint8)[None], cv2.COLOR_LAB2RGB)[0]
img = cen[L2].copy()
# 目などをのせる（ふちはなめらかに）
fa = cv2.GaussianBlur(fmask.astype(np.float32), (0, 0), 1.0)[..., None]
img = (img * (1 - fa) + fcol * fa).astype(np.uint8)
LT = float(sys.argv[10]) if len(sys.argv) > 10 else 0
if LT:
    light = np.array([c.min() > LT for c in cen])
    lm = light[L2] & fg0
    edge = nd.binary_dilation(~fg0, iterations=3)
    lb4, n4 = nd.label(lm)
    if n4:
        s4 = nd.sum(lm, lb4, range(1, n4 + 1)); te = nd.maximum(edge, lb4, range(1, n4 + 1))
        kill = np.zeros(n4 + 1, bool); kill[1:] = (te > 0) & (s4 < fg0.sum() * KF)
        fg0 = fg0 & ~kill[lb4]
        fg0 = nd.binary_opening(fg0, iterations=S // 2); fg0 = nd.binary_fill_holes(fg0)
        lb, n = nd.label(fg0); sz = nd.sum(fg0, lb, range(1, n + 1)); fg0 = lb == np.argmax(sz) + 1
alpha = cv2.GaussianBlur(fg0.astype(np.float32), (0, 0), S * .5)
alpha = np.clip((alpha - .5) * 5 + .5, 0, 1)
alpha = cv2.GaussianBlur(alpha, (0, 0), 1.0)
o = np.dstack([img, (alpha * 255).astype(np.uint8)])
ys, xs = np.where(alpha > .04); o = o[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
r = cv2.imread(ref, cv2.IMREAD_UNCHANGED); o = cv2.resize(o, (r.shape[1], r.shape[0]), interpolation=cv2.INTER_AREA)
cv2.imwrite(out, cv2.cvtColor(o, cv2.COLOR_RGBA2BGRA)); print(o.shape, int(fmask.sum()), n2)
