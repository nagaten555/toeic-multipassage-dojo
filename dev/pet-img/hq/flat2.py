# 小さい基本のイラストを、色の面ごとになめらかに描き直して拡大する（ふちの中間色を残さない）
# python3 flat2.py in.jpg out.png K [S=8] [bgthr=246]
import sys, numpy as np, cv2
from scipy import ndimage as nd
from sklearn.cluster import KMeans
src, out, K = sys.argv[1], sys.argv[2], int(sys.argv[3])
S = int(sys.argv[4]) if len(sys.argv) > 4 else 8; TH = int(sys.argv[5]) if len(sys.argv) > 5 else 246
a = cv2.cvtColor(cv2.imread(src), cv2.COLOR_BGR2RGB)
h, w = a.shape[:2]; H, W = h * S, w * S
b = cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC)
b = cv2.bilateralFilter(b, 9, 30, 9)
# 形（背景との境）
fg0 = (b.min(2) < TH).astype(np.float32)
lab0, n = nd.label(fg0 > 0); sz = nd.sum(fg0 > 0, lab0, range(1, n + 1)); fg0 = (lab0 == np.argmax(sz) + 1).astype(np.float32)
fg0 = nd.binary_fill_holes(fg0 > 0)
ER = float(sys.argv[7]) if len(sys.argv) > 7 else 0
if ER: fg0 = nd.binary_erosion(fg0, iterations=int(S * ER))
fg0 = fg0.astype(np.float32)
fg = cv2.GaussianBlur(fg0, (0, 0), S * .6)
# 色が安定しているところだけで色を決める
labc = cv2.cvtColor(b, cv2.COLOR_RGB2LAB).astype(np.float32)
g = sum(np.hypot(cv2.Sobel(labc[..., c], cv2.CV_32F, 1, 0, ksize=3), cv2.Sobel(labc[..., c], cv2.CV_32F, 0, 1, ksize=3)) for c in range(3))
inner = nd.binary_erosion(fg0 > 0, iterations=int(S * 1.2))
stable = inner & (g < np.percentile(g[inner], 55))
X = labc[stable]
km = KMeans(K, n_init=4, random_state=0).fit(X[np.random.RandomState(0).choice(len(X), min(40000, len(X)), replace=False)])
C = km.cluster_centers_.copy(); M = list(range(K))
for i in range(K):
    for j in range(i):
        if np.linalg.norm(C[i] - C[j]) < float(sys.argv[6]) if len(sys.argv) > 6 else 10: M[i] = M[j]; break
L = np.full((H, W), -1); L[stable] = np.array(M)[km.predict(X)]
# 不安定なところは、いちばん近い安定したところの色
idx = nd.distance_transform_edt(L < 0, return_distances=False, return_indices=True)
L = L[idx[0], idx[1]]
P = np.stack([cv2.GaussianBlur((L == i).astype(np.float32), (0, 0), S * .45) for i in range(K)])
L2 = P.argmax(0)
cen = cv2.cvtColor(km.cluster_centers_.astype(np.uint8)[None], cv2.COLOR_LAB2RGB)[0]
img = cen[L2]
alpha = np.clip((fg - .5) * 6 + .5, 0, 1)
# ふちに残った白っぽい小さなかけら（元画像のにじみ）は消す
LT = float(sys.argv[9]) if len(sys.argv) > 9 else 222
light = np.array([c.min() > LT for c in cen])
lm = light[L2] & (alpha > .5)
edge = nd.binary_dilation(alpha <= .5, iterations=3)
lab3, n3 = nd.label(lm); tot = (alpha > .5).sum()
if n3:
    sz3 = nd.sum(lm, lab3, range(1, n3 + 1)); te = nd.maximum(edge, lab3, range(1, n3 + 1))
    kill = np.zeros(n3 + 1, bool); kill[1:] = (te > 0) & (sz3 < tot * float(sys.argv[8] if len(sys.argv) > 8 else .006))
    km_ = kill[lab3]; alpha[km_] = 0
    RIM = float(sys.argv[10]) if len(sys.argv) > 10 else 0
    if RIM: alpha[lm & nd.binary_dilation(alpha <= .5, iterations=int(S * RIM))] = 0
    alpha = cv2.GaussianBlur(alpha.astype(np.float32), (0, 0), 1.2)
o = np.dstack([img, (alpha * 255).astype(np.uint8)])
ys, xs = np.where(alpha > .04); o = o[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
cv2.imwrite(out, cv2.cvtColor(o, cv2.COLOR_RGBA2BGRA)); print(o.shape, cen.tolist())
