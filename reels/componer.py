# Recibe cuadros JPEG de render.js, une las escenas con los efectos de Cinetic y codifica el video.
# Entrada: por cada cuadro, una línea JSON {"n":[bytes A, bytes B], "tr":tipo, "u":avance, "i":corte} y luego los JPEG.
import sys, json, subprocess, functools
from pathlib import Path
import numpy as np, cv2 as cv
sys.path.insert(0, str(Path(__file__).parent / 'cinetic'))
import fx
W, H = 1080, 1920

@functools.lru_cache(2)
def filo(i):  # borde inclinado que cruza la pantalla; cambia de lado en cada corte
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    return fx.Front((x if i % 2 else W - x) + y * .32)

def unir(a, b, tr, u, i):
    if tr == 'filo': return filo(i).cut(a, b, u * u * (3 - 2 * u), softness=.004)
    if tr == 'bandas': # persiana de local: franjas que corren en sentidos contrarios
        n = 8; return fx.bands(a, b, u, cuts=[H * k // n for k in range(1, n)], lag=.4, direction=[1 if k % 2 else -1 for k in range(n)], blur=46)
    if tr == 'abre': return fx.split(a, b, u, axis='y', pivot=.36, bend=.3, roll=.5)
    if tr == 'pixel': return fx.coarse_cut(a, b, u, cell=120, peak=.45)
    raise ValueError(tr)

def leer(n):
    d = sys.stdin.buffer.read(n)
    if len(d) != n: raise SystemExit('cuadro incompleto')
    return cv.imdecode(np.frombuffer(d, np.uint8), cv.IMREAD_COLOR)

wav, fps, salida = sys.argv[1:4]
ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-framerate', fps, '-i', '-', '-i', wav,
    '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-profile:v', 'high', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-af', 'volume=-1.4dB', '-c:a', 'aac', '-b:a', '256k', '-aac_pns', '0', '-aac_is', '0', '-ar', '48000', '-movflags', '+faststart', '-shortest', salida], stdin=subprocess.PIPE)
while l := sys.stdin.buffer.readline():
    q = json.loads(l); im = [leer(n) for n in q['n']]
    r = im[0] if len(im) == 1 else unir(im[0], im[1], q['tr'], q['u'], q['i'])
    ff.stdin.write(np.ascontiguousarray(r).tobytes())
ff.stdin.close(); sys.exit(ff.wait())
