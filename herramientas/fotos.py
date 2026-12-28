"""Baja las fotos de Unsplash (licencia gratuita) y les da el mismo tono. Uso: python3 herramientas/fotos.py"""
import io, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

# nombre: (foto, ancho, alto, cuanto se enfria el color, brillo, autor)
FOTOS = {
    'portada': ('1714804984108-9895cc59ac6c', 1500, 1700, .12, 1, 'Jose Fuentes'),
    'detenido': ('1720273238180-de7228be404c', 1200, 853, .6, 1.05, 'Genny Dimitrakopoulou'),
    'indagatoria': ('1791661815798-efed99d8333f', 1200, 853, .3, 1.15, 'John Legrand'),
    'notificacion': ('1510192111633-a6807b90a8f1', 1200, 853, .35, 1, 'Megan Watson'),
    'victima': ('1791661815800-3d4c4240649e', 1200, 853, .3, 1.15, 'John Legrand'),
    'cambio': ('1775163024488-e88e4a71179f', 1200, 853, .45, 1.05, 'Olena Kholina'),
    'empresa': ('1582653291997-079a1c04e5a1', 1800, 1200, .3, 1, 'Danielle Cerullo'),
    'retrato': ('1642522029686-5485ea7e6042', 1000, 1250, .3, 1, 'Carrie Allen'),
}
SALIDA = os.path.join(os.path.dirname(__file__), '..', 'sitio', 'img')

def hacer(item):
    nombre, (foto, w, h, frio, brillo, _) = item
    url = f'https://images.unsplash.com/photo-{foto}?w=2400&q=85&fm=jpg'
    img = Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=40).read())).convert('RGB')
    centro = {'retrato': (.7, .5), 'portada': (.62, .5)}.get(nombre, (.5, .5))
    img = ImageOps.fit(img, (w, h), Image.LANCZOS, centering=centro)
    tono = ImageOps.colorize(ImageOps.grayscale(img), '#0d131c', '#f3f5f7', mid='#737c88')
    img = Image.blend(img, tono, frio).point(lambda v: min(255, int(v * brillo)))
    img.save(os.path.join(SALIDA, nombre + '.webp'), quality=76, method=6)
    # Version para celular
    chica = ImageOps.fit(img, (800, 600), Image.LANCZOS, centering=(.5, {'portada': .45, 'retrato': .2}.get(nombre, .5)))
    chica.save(os.path.join(SALIDA, nombre + '-m.webp'), quality=70, method=6)
    return nombre

if __name__ == '__main__':
    with ThreadPoolExecutor(5) as p:
        print(*p.map(hacer, FOTOS.items()))
