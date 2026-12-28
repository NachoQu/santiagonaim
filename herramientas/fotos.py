"""Baja las fotos de Unsplash (licencia gratuita) y les da el mismo tono. Uso: python3 herramientas/fotos.py"""
import io, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

# nombre: (foto, ancho, alto, brillo, autor)
FOTOS = {
    'portada': ('1714804984108-9895cc59ac6c', 2000, 1250, .5, 'Jose Fuentes'),
    'detenido': ('1720273238180-de7228be404c', 1200, 853, .85, 'Genny Dimitrakopoulou'),
    'indagatoria': ('1791661815798-efed99d8333f', 1200, 853, 1.1, 'John Legrand'),
    'notificacion': ('1510192111633-a6807b90a8f1', 1200, 853, .95, 'Megan Watson'),
    'victima': ('1791661815800-3d4c4240649e', 1200, 853, 1.1, 'John Legrand'),
    'cambio': ('1775163024488-e88e4a71179f', 1200, 853, .95, 'Olena Kholina'),
    'empresa': ('1517502884422-41eaead166d4', 2000, 1250, .5, 'Dane Deaner'),
    'despacho': ('1605256585681-455837661b18', 1800, 900, .9, 'Luke Southern'),
    'retrato': ('1642522029686-5485ea7e6042', 1000, 1250, .95, 'Carrie Allen'),
}
SALIDA = os.path.join(os.path.dirname(__file__), '..', 'sitio', 'img')

def hacer(item):
    nombre, (foto, w, h, brillo, _) = item
    url = f'https://images.unsplash.com/photo-{foto}?w=2400&q=85&fm=jpg'
    img = Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=40).read())).convert('RGB')
    centro = (.7, .5) if nombre == 'retrato' else (.5, .5)
    img = ImageOps.fit(img, (w, h), Image.LANCZOS, centering=centro)
    tono = ImageOps.colorize(ImageOps.grayscale(img), '#0d131c', '#f3f5f7', mid='#737c88')
    img = Image.blend(img, tono, .72).point(lambda v: min(255, int(v * brillo)))
    img.save(os.path.join(SALIDA, nombre + '.webp'), quality=76, method=6)
    return nombre

if __name__ == '__main__':
    with ThreadPoolExecutor(5) as p:
        print(*p.map(hacer, FOTOS.items()))
