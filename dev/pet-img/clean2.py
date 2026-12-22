import numpy as np, glob, re, sys, os
from PIL import Image
from scipy import ndimage as nd
pat, outdir = sys.argv[1], sys.argv[2]; strong = set(int(x) for x in sys.argv[3].split(',')) if len(sys.argv) > 3 and sys.argv[3] else set()
os.makedirs(outdir, exist_ok=True)
fs=sorted(glob.glob(pat),key=lambda f:int(re.search(r'__(\d+)_',f).group(1)) if '__' in f else 0)
for i,f in enumerate(fs):
    a=np.asarray(Image.open(f).convert('RGB')).astype(int)
    nonw=(a.min(axis=2)<238)
    lab,n=nd.label(nonw)
    sizes=nd.sum(nonw,lab,range(1,n+1)); big=np.argmax(sizes)+1
    main=lab==big
    full=nd.binary_fill_holes(nd.binary_closing(main,iterations=4))
    sil=nd.binary_dilation(nd.binary_opening(full,iterations=(9 if i in strong else 4)),iterations=1)&full
    lb,nn=nd.label(sil); sz=nd.sum(sil,lb,range(1,nn+1)); sil=lb==(np.argmax(sz)+1); sil=nd.binary_erosion(sil,iterations=1)
    out=np.full_like(a,255); out[sil]=a[sil]
    im=Image.fromarray(np.dstack([out,(sil*255)]).astype(np.uint8),'RGBA'); bb=im.getbbox(); im=im.crop(bb)
    im.save(f'{outdir}/p{i:02d}.png'); print(i,bb,im.size)
