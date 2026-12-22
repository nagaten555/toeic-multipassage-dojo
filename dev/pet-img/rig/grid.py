import sys, glob
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc', 15)
d = sys.argv[1]
for f in sorted(glob.glob(d + '/poses/p*.png')):
    im = Image.open(f); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, (0, 0), im); dr = ImageDraw.Draw(bg)
    for x in range(0, im.width, 25): dr.line([(x, 0), (x, im.height)], fill=(255, 0, 0) if x % 100 == 0 else (200, 200, 255) if x % 50 else (120, 120, 255))
    for y in range(0, im.height, 25): dr.line([(0, y), (im.width, y)], fill=(255, 0, 0) if y % 100 == 0 else (200, 200, 255) if y % 50 else (120, 120, 255))
    for x in range(0, im.width, 100):
        for y in range(0, im.height, 100): dr.text((x + 2, y + 1), f'{x},{y}', fill=(0, 0, 0), font=F)
    bg.save(f.replace('/poses/', '/g/'))
