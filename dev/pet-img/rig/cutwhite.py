# ポーズ画像に残った背景の白（足の間など）を切りぬく。目の光（暗い色に囲まれた白）は残す
# python3 cutwhite.py <posesフォルダ> <しきい値> [最小の大きさ=60] [除外するポーズ番号,..] [dry]
import sys, glob, numpy as np
from PIL import Image
from scipy import ndimage as nd
d, TH = sys.argv[1], int(sys.argv[2]); MN = int(sys.argv[3]) if len(sys.argv) > 3 else 60
skip = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 and sys.argv[4] else []
dry = len(sys.argv) > 5
for i, f in enumerate(sorted(glob.glob(d + '/p*.png'))):
    if i in skip: continue
    a = np.array(Image.open(f).convert('RGBA')); A = a[..., 3] > 128
    w = (a[..., :3].min(2) >= TH) & A
    lb, n = nd.label(w); cut = np.zeros_like(w); info = []
    for c in range(1, n + 1):
        m = lb == c; s = m.sum()
        if s < MN: continue
        ring = nd.binary_dilation(m, iterations=4) & ~m & A
        lum = a[..., :3][ring].mean(1) if ring.any() else np.array([255])
        if np.mean(lum < 110) > .5: continue   # 目の光
        cut |= m; info.append(int(s))
    if not cut.any(): continue
    cut = nd.binary_dilation(cut, iterations=2) & (a[..., :3].min(2) >= TH - 25)   # にじんだふちも
    print(f, info, int(cut.sum()))
    if not dry:
        a[cut, 3] = 0
        Image.fromarray(a).save(f)
