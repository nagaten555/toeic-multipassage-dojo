import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
im=Image.open('lab/base.jpg').convert('RGB')
im=im.filter(ImageFilter.MedianFilter(3)) if False else im
S=6
big=im.resize((im.width*S,im.height*S),Image.LANCZOS).filter(ImageFilter.MedianFilter(7))
a=np.asarray(big).astype(int)
nonw=a.min(axis=2)<232
lab,n=nd.label(nonw); sz=nd.sum(nonw,lab,range(1,n+1)); m=lab==(np.argmax(sz)+1)
m=nd.binary_fill_holes(nd.binary_closing(m,iterations=3)); m=nd.binary_opening(m,iterations=3); m=nd.binary_erosion(m,iterations=7)
al=Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5))
al=np.asarray(al); al=np.clip((al.astype(int)-64)*255//128,0,255).astype(np.uint8)
out=np.dstack([a.astype(np.uint8),al]); o=Image.fromarray(out,'RGBA'); o=o.crop(o.getbbox())
o.save('lab/poses/p09.png'); print(o.size)
bg=Image.new('RGB',o.size,(120,160,200)); bg.paste(o,(0,0),o); bg.save('/tmp/p09v.png')
