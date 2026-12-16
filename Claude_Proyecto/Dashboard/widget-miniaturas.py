"""Las miniaturas de los ejercicios para el widget Entrenas hoy del iPhone.

Adán, 16-dic-2026: "usa las [imágenes] de los ejercicios". Un widget del iPhone carga hasta 8 imágenes por vista y
cada una cuenta contra su memoria: las fotos de fotos-ejercicios/ (WebP de hasta 2000 px) son demasiado para él. Este
script deja una miniatura JPG de 360x240 por ejercicio en CuidadoPersonal/fotos-ejercicios/mini/<id>.jpg:

- de la foto del ejercicio (EJ_FOTOS, fotos-ejercicios/<id>.webp) si la tiene, recortada al centro;
- si no, de su diagrama de EJ_DB (`img`, Wikimedia Commons), sobre fondo blanco.

widget-exportar.js pone en widget-datos.json la dirección de la miniatura que exista. Se corre a mano cuando entra un
ejercicio o una foto nueva (necesita Pillow: pip install pillow):

    python Dashboard/widget-miniaturas.py           # solo las que faltan
    python Dashboard/widget-miniaturas.py --todas   # rehace todas
"""
import io
import os
import re
import sys
import time
import urllib.request

from PIL import Image

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOTOS = os.path.join(RAIZ, 'CuidadoPersonal', 'fotos-ejercicios')
MINI = os.path.join(FOTOS, 'mini')
ANCHO, ALTO = 360, 240


def recorta(im):
    im = im.convert('RGBA')
    fondo = Image.new('RGBA', im.size, (255, 255, 255, 255))
    im = Image.alpha_composite(fondo, im).convert('RGB')
    w, h = im.size
    escala = max(ANCHO / w, ALTO / h)
    im = im.resize((max(ANCHO, round(w * escala)), max(ALTO, round(h * escala))), Image.LANCZOS)
    w, h = im.size
    x, y = (w - ANCHO) // 2, (h - ALTO) // 2
    return im.crop((x, y, x + ANCHO, y + ALTO))


def miniatura(url):
    """La misma imagen de Commons en 500 px, uno de los tamaños que Wikimedia ya tiene hechos."""
    m = re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons)/(thumb/)?([0-9a-f]/[0-9a-f]{2})/([^/]+)', url)
    if not m:
        return url
    nombre = m.group(4)
    sufijo = '.png' if nombre.lower().endswith('.svg') else ''
    return '%s/thumb/%s/%s/500px-%s%s' % (m.group(1), m.group(3), nombre, nombre, sufijo)


def main():
    todas = '--todas' in sys.argv
    os.makedirs(MINI, exist_ok=True)
    datos = open(os.path.join(RAIZ, 'CuidadoPersonal', 'ejercicios-datos.js'), encoding='utf-8').read()
    db = datos[datos.index('const EJ_DB = ['):datos.index('\n];', datos.index('const EJ_DB = ['))]
    hechas = faltan = 0
    for trozo in db.split("{id:'")[1:]:
        eid, resto = trozo[:trozo.index("'")], trozo
        destino = os.path.join(MINI, eid + '.jpg')
        if os.path.exists(destino) and not todas:
            continue
        foto = os.path.join(FOTOS, eid + '.webp')
        img = re.search(r"img:'([^']+)'", resto)
        try:
            if os.path.exists(foto):
                im = Image.open(foto)
            elif img:
                time.sleep(3)   # Wikimedia corta a quien pide de seguido (429): una por una, y en tamaño de miniatura
                pide = urllib.request.Request(miniatura(img.group(1)), headers={'User-Agent': 'widget-miniaturas/1.0 (script personal)'})
                im = Image.open(io.BytesIO(urllib.request.urlopen(pide, timeout=30).read()))
            else:
                faltan += 1
                continue
            recorta(im).save(destino, 'JPEG', quality=78, optimize=True, progressive=True)
            hechas += 1
        except Exception as e:  # una que falle no detiene las demás
            print('miniaturas · ' + eid + ': ' + str(e))
    print('miniaturas · %d nuevas, %d ejercicios sin imagen' % (hechas, faltan))


if __name__ == '__main__':
    main()
