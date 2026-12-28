"""Baja las fotos de Unsplash (licencia gratuita) y les da el mismo tono. Uso: python3 herramientas/fotos.py"""
import io, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps

# nombre: (foto, ancho, alto, cuanto se enfria el color, brillo, autor)
FOTOS = {
    'portada': ('1733348137468-90b917d2ebf1', 1500, 1700, .1, 1, 'Gruescu Ovidiu'),
    'ciudad': ('1714804984108-9895cc59ac6c', 1500, 1700, .1, 1, 'Jose Fuentes'),
    'detenido': ('1571953146900-fe98e3d47c93', 1400, 1050, .5, 1.35, 'Dipqi Ghozali'),
    'indagatoria': ('1789188356442-6e8670829491', 1400, 1050, .3, 1.05, 'Kouji Tsuru'),
    'notificacion': ('1510192111633-a6807b90a8f1', 1400, 1050, .2, 1, 'Megan Watson'),
    'victima': ('1791661815800-3d4c4240649e', 1400, 1050, .3, 1.15, 'John Legrand'),
    'cambio': ('1621836841293-ca71cf1d5400', 1400, 1050, .25, 1.15, 'Yura Timoshenko'),
    'empresa': ('1660496247667-3fb697c396af', 1800, 1200, .1, 1.1, 'Egor Komarov'),
}
SALIDA = os.path.join(os.path.dirname(__file__), '..', 'sitio', 'img')

def hacer(item):
    nombre, (foto, w, h, frio, brillo, _) = item
    url = f'https://images.unsplash.com/photo-{foto}?w=2400&q=85&fm=jpg'
    img = Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=40).read())).convert('RGB')
    centro = {'ciudad': (.62, .5), 'portada': (.5, .12)}.get(nombre, (.5, .5))
    img = ImageOps.fit(img, (w, h), Image.LANCZOS, centering=centro)
    tono = ImageOps.colorize(ImageOps.grayscale(img), '#0d131c', '#f3f5f7', mid='#737c88')
    img = Image.blend(img, tono, frio).point(lambda v: min(255, int(v * brillo)))
    img.save(os.path.join(SALIDA, nombre + '.webp'), quality=76, method=6)
    # Version para celular
    chica = ImageOps.fit(img, (800, 600), Image.LANCZOS, centering=(.5, {'portada': .2, 'ciudad': .45}.get(nombre, .5)))
    chica.save(os.path.join(SALIDA, nombre + '-m.webp'), quality=70, method=6)
    return nombre

def escena(foto=FOTOS['portada'][0]):
    """Portada: el retrato a la derecha y el fondo oscuro continuado hacia la izquierda, donde va el texto."""
    url = f'https://images.unsplash.com/photo-{foto}?w=2400&q=90&fm=jpg'
    img = Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=40).read())).convert('RGB')
    tono = ImageOps.colorize(ImageOps.grayscale(img), '#0a1019', '#eef2f6', mid='#5f6b7a')
    img = Image.blend(img, tono, .22).point(lambda v: int(v * .9))
    fondo = (17, 23, 32)
    def armar(ancho, alto, y0, y1, fundido, nombre, calidad, x):
        r = img.crop((0, y0, 2400, y1)); r = r.resize((round(2400 * alto / (y1 - y0)), alto), Image.LANCZOS)
        mascara = Image.new('L', r.size, 255)
        f = Image.linear_gradient('L').rotate(90).resize((fundido, alto))
        mascara.paste(f, (0, 0))
        lienzo = Image.new('RGB', (ancho, alto), fondo)
        lienzo.paste(r, (ancho - r.width + x, 0), mascara)
        if ancho > alto:  # base mas oscura, para que se lean las credenciales
            base = Image.linear_gradient('L').resize((ancho, 420)).point(lambda v: int(v * .85))
            lienzo.paste(Image.new('RGB', (ancho, 420), fondo), (0, alto - 420), base)
        lienzo.save(os.path.join(SALIDA, nombre), quality=calidad, method=6)
    armar(2400, 1400, 60, 2700, 300, 'escena.webp', 80, 0)
    armar(900, 900, 250, 2650, 2, 'escena-m.webp', 74, 0)

if __name__ == '__main__':
    escena()
    with ThreadPoolExecutor(5) as p:
        print(*p.map(hacer, FOTOS.items()))
