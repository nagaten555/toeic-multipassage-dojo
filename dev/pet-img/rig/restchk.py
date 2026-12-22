# 層を静止状態で重ねて、元の絵と比べる（すき間＝元は不透明なのに重ねると透ける所）
import sys, re, json, base64, io, glob, numpy as np
from PIL import Image
key = sys.argv[1]; js = open(f'/home/user/work/rig/{key}/{key}.js').read()
body = js[js.index('= [') + 2: js.rindex(';')]
arr = json.loads(body.replace("'", '"'))
fs = sorted(glob.glob(f'/home/user/work/rig/{key}/poses/p*.png'))
sheet = []
for i, (p, f) in enumerate(zip(arr, fs)):
    if isinstance(p, str): continue
    o = np.array(Image.open(f).convert('RGBA')); H, W = o.shape[:2]
    can = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for role, x, y, w, h, px, py, u in p:
        im = Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA').resize((w, h), Image.LANCZOS)
        can.alpha_composite(im, (x, y))
    ca = np.array(can)[..., 3].astype(int)
    dark = (ca < 190) & (o[..., 3] > 250)
    from scipy import ndimage as nd
    dark = nd.binary_opening(dark, np.ones((1, 2))) | nd.binary_opening(dark, np.ones((2, 1)))
    print(key, i, 'holes', int(dark.sum()))
    bg = Image.new('RGBA', (W, H), (28, 30, 40, 255)); bg.alpha_composite(can); v = np.array(bg)[..., :3].copy(); v[dark] = [255, 0, 0]
    Image.fromarray(v.astype(np.uint8)).save(f'/tmp/chk/{key}_{i:02d}.png')
