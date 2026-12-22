import sys, io, base64
from PIL import Image
# python3 mkthumb.py key png k ks
key, f, k, ks = sys.argv[1], sys.argv[2], eval(sys.argv[3]), float(sys.argv[4])
im = Image.open(f).convert('RGBA'); w, h = im.size; s = k * ks * 1.3
im = im.resize((round(w * s), round(h * s)), Image.LANCZOS); b = io.BytesIO(); im.save(b, 'WEBP', quality=78, method=6)
print(f"PET_THUMB.{key} = 'data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}';")
