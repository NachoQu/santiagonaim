#!/bin/sh
# Regenera sitio/img. Necesita clang, ffmpeg y cwebp. Tarda unos minutos.
set -e
cd "$(dirname "$0")/.."
T=$(mktemp -d)
clang -O3 -ffast-math -w -o "$T/render" herramientas/render.c
hacer(){ nice "$T/render" "$2" "$3" "$4" "$5" "$T/$1.ppm"
  ffmpeg -v error -y -i "$T/$1.ppm" -vf "nlmeans=s=5:p=5:r=9,noise=alls=4:allf=u" "$T/$1.png"
  cwebp -quiet -q 80 "$T/$1.png" -o "sitio/img/$1.webp"; echo "$1"; }
hacer portada 0 1600 900 220
hacer detenido 2 900 640 140
hacer indagatoria 3 900 640 140
hacer notificacion 4 900 640 140
hacer victima 5 900 640 140
hacer cambio 6 900 640 140
hacer empresa 7 1600 900 180
hacer despacho 1 1600 700 180
