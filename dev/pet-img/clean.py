import numpy as np, glob, re, sys
from PIL import Image
from scipy import ndimage as nd
fs=sorted(glob.glob('/mnt/user-data/uploads/*Gemini_Generated*'),key=lambda f:int(re.search(r'__(\d+)_',f).group(1)) if '__' in f else 0)
for i,f in enumerate(fs):
    a=np.asarray(Image.open(f).convert('RGB')).astype(int)
    nonw=(a.min(axis=2)<235)
    lab,n=nd.label(nonw)
    sizes=nd.sum(nonw,lab,range(1,n+1)); big=np.argmax(sizes)+1
    main=lab==big
    m2=main.copy()
    if i==10:
        ys=np.where(main[:,970])[0]; m2[ys.min():ys.max()+1,970:974]=True
    sil=nd.binary_fill_holes(nd.binary_closing(m2,iterations=3))
    sil=nd.binary_dilation(nd.binary_opening(sil,iterations=(9 if i in (1,8) else 5)),iterations=1)&nd.binary_fill_holes(nd.binary_closing(m2,iterations=3))
    keep=sil
    out=np.full_like(a,255); out[keep]=a[keep]
    alpha=(keep*255).astype(np.uint8)
    im=Image.fromarray(np.dstack([out,alpha]).astype(np.uint8),'RGBA')
    bb=im.getbbox(); im=im.crop(bb)
    im.save(f'poses/p{i:02d}.png'); print(i,bb,n)
