import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
f = sys.argv[1]; A = np.array(Image.open(f))[..., 3] > 8; H = A.shape[0]
for y in range(int(sys.argv[2]), int(sys.argv[3]), 10):
    m = A.copy(); m[:y] = False; lab, n = nd.label(m); sz = nd.sum(m, lab, range(1, n + 1))
    big = [(int(s), [int(v) for v in np.where(lab == i + 1)[1][[0, -1]]] if False else None) for i, s in enumerate(sz) if s > .01 * A.sum()]
    spans = []
    for i, s in enumerate(sz):
        if s > .01 * A.sum(): xs = np.where(lab == i + 1)[1]; spans.append((xs.min(), xs.max()))
    print(y, len(spans), sorted(spans))
