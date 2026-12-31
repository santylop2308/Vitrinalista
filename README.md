# Vitrinalista
Vitrinalista Web Development

- `precios/index.html`: propuesta de precios con cotizador.
- `reels/videos/`: reels listos para Instagram (1080 × 1920) y sus portadas.
- `reels/publicaciones.md`: fecha, texto y hashtags de cada reel.

## Cambiar un reel
Los textos y tiempos están en `reels/guiones.js`; las pantallas de los negocios de ejemplo, en `reels/pantallas.js`.

    cd reels
    node render.js --hoja 01-mas-que-un-link   # hoja de cuadros para revisar, en .tmp/
    node render.js 01-mas-que-un-link          # genera el video

Requiere Node con Playwright, ffmpeg y Python con NumPy y `opencv-python-headless` (`PYTHON=ruta` elige otro Python). `componer.py` une las escenas con los efectos de [Cinetic](https://github.com/Leonxlnx/cinetic) (licencia MIT, copia en `reels/cinetic/`); el tipo de corte se cambia con `tr` y la acción de la palabra resaltada con `act`, en `guiones.js`. La música se genera con `musica.py`. Fuentes con licencia OFL.
