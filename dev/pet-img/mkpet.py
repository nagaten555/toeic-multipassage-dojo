# python3 mkpet.py key posesdir k(px->unit) thumbIndex [i:ks ...]  -> v4/pets/key.js + thumb line
import sys, glob, base64, io
from PIL import Image
key, d, k, ti = sys.argv[1], sys.argv[2], eval(sys.argv[3]), int(sys.argv[4])
ks = {int(a.split(':')[0]): float(a.split(':')[1]) for a in sys.argv[5:]}
def uri(im, ppu, kk, q):
    w, h = im.size; im = im.resize((max(1, round(w*kk*ppu)), max(1, round(h*kk*ppu))), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
fs = sorted(glob.glob(d + '/p*.png')); out = []
for i, f in enumerate(fs):
    out.append(uri(Image.open(f).convert('RGBA'), 3, k*ks.get(i, 1), 80))
js = f"(window.PET_IMG = window.PET_IMG || {{}}).{key} = [\n" + ',\n'.join(f"'{u}'" for u in out) + "];\n"
open(f'v4/pets/{key}.js', 'w').write(js); print(len(fs), 'poses', len(js)//1024, 'KB')
t = uri(Image.open(fs[ti]).convert('RGBA'), 1.3, k*ks.get(ti, 1), 75)
open(f'v4/thumb_{key}.txt', 'w').write(f"PET_THUMB.{key} = '{t}';\n"); print('thumb', len(t)//1024, 'KB')
