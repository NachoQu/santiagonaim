// Arma sitio/*.html a partir de contenido.mjs. Sin dependencias: node armar.mjs
import { writeFileSync } from 'node:fs'
import { estudio as e, situaciones, pasos, preguntas, recorrido, guia } from './contenido.mjs'

const trazo = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const ico = {
  tel: trazo('<path d="M5 4h4l1.5 5-2.2 1.6a12 12 0 0 0 5.1 5.1L15 13.5l5 1.5v4a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"/>'),
  wa: trazo('<path d="M4 20l1.2-4A8 8 0 1 1 8.3 19L4 20Z"/><path d="M9 10.5h6M9 13.5h4"/>'),
}
const wa = t => `https://wa.me/${e.whatsapp}?text=${encodeURIComponent(t)}`
const fuera = h => h.startsWith('https') ? ' target="_blank" rel="noopener"' : ''
const boton = (href, txt, clase = '') => `<a class="boton ${clase}" href="${href}"${fuera(href)}>${txt}</a>`
const enlace = (href, txt) => `<a class="enlace" href="${href}"${fuera(href)}>${txt}</a>`
const hola = 'Hola, quiero hacer una consulta con el Dr. Naím.'
const foto = (n, alt, w = 1200, h = 853, extra = 'loading="lazy"') => `<picture><source media="(max-width:640px)" srcset="img/${n}-m.webp" width="800" height="600"><img src="img/${n}.webp" alt="${alt}" width="${w}" height="${h}" ${extra}></picture>`
const retrato = `<figure class="retrato">${foto('retrato', 'Un hombre de traje azul trabaja en su escritorio', 1000, 1250)}<figcaption>Foto de muestra. Acá va la de Santiago.</figcaption></figure>`

const formulario = `<form class="formulario" novalidate>
  <label for="f-nombre">Nombre</label><input id="f-nombre" name="nombre" autocomplete="name" enterkeyhint="next" required>
  <label for="f-tel">Teléfono</label><input id="f-tel" name="telefono" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="next" required>
  <label for="f-que">Qué pasó</label><textarea id="f-que" name="que" rows="4" required aria-describedby="f-nota"></textarea>
  <p class="nota" id="f-nota">La consulta es confidencial. Alcanza con una descripción breve, sin nombres ni datos sensibles. <a href="privacidad.html">Cómo se tratan sus datos</a>.</p>
  <p class="error" role="alert" hidden></p>
  <button class="boton" type="submit">Enviar consulta</button>
</form>`
const datos = `<dl class="datos">
  <div><dt>Guardia, 24 horas</dt><dd><a href="tel:${e.tel}">${e.telefono}</a></dd></div>
  <div><dt>WhatsApp</dt><dd><a href="${wa(hola)}" target="_blank" rel="noopener">Escribir un mensaje</a></dd></div>
  <div><dt>Email</dt><dd><a href="mailto:${e.mail}">${e.mail}</a></dd></div>
  <div><dt>Dirección</dt><dd>${e.direccion}</dd></div>
</dl>`

const pagina = ({ archivo, titulo, desc, cuerpo }) => writeFileSync(`sitio/${archivo}`, `<!doctype html>
<html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffffff">
<title>${titulo}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,400..700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="estilos.css"></head>
<body>
<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cabeza"><a class="marca" href="index.html">${e.nombre}<span>${e.bajada}</span></a>
<nav id="menu" aria-label="Principal"><a href="index.html#situacion">Su situación</a><a href="empresas.html">Empresas</a><a href="trayectoria.html">Trayectoria</a><a href="index.html#como-trabajo">Cómo trabajo</a><a href="index.html#preguntas">Preguntas</a><a href="contacto.html">Contacto</a></nav>
<a class="guardia" href="tel:${e.tel}"><span>Guardia penal, 24 horas</span>${e.telefono}</a>
<button class="abre-menu" aria-expanded="false" aria-controls="menu">Menú</button></header>
<main id="contenido">${cuerpo}</main>
<footer class="pie"><div class="pie-cols"><div><p class="marca">${e.nombre}<span>${e.bajada}</span></p><p>Abogado, ${e.matricula}<br>CABA y Provincia de Buenos Aires</p></div>
<nav class="pie-situaciones" aria-label="Situaciones">${situaciones.map(s => `<a href="${s.slug}.html">${s.corto}</a>`).join('')}</nav>
<nav aria-label="Estudio"><a href="empresas.html">Empresas</a><a href="trayectoria.html">Trayectoria</a><a href="contacto.html">Contacto</a><a href="privacidad.html">Política de privacidad</a></nav></div>
<p class="legal">La información de este sitio es general y no reemplaza el asesoramiento sobre un caso concreto. Prototipo de 2026: el teléfono, el email y la dirección son de muestra.</p></footer>
<div class="fija"><a href="tel:${e.tel}">${ico.tel}Llamar</a><a href="${wa(hola)}" target="_blank" rel="noopener">${ico.wa}WhatsApp</a></div>
<script src="sitio.js"></script></body></html>
`)

const listaPasos = `<ol class="pasos">${pasos.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>`
const listaRecorrido = `<dl class="recorrido">${recorrido.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}<small>${c}</small></dd></div>`).join('')}</dl>`
const lados = `<div class="lados"><div><h3>Antes, desde la fiscalía</h3><p>El fiscal decide qué investigar, qué prueba pedir y cuándo acusar. Trabajar de ese lado enseña a leer una causa sabiendo qué se busca en cada paso.</p></div><div><h3>Hoy, junto a la persona</h3><p>Esa lectura sirve a quien enfrenta una acusación y también a quien sufrió un delito y necesita que se investigue.</p></div></div>`

pagina({
  archivo: 'index.html', titulo: 'Santiago J. Naím | Abogado penalista en CABA y PBA',
  desc: 'Defensa y querella en causas penales. Fueros nacional, federal y de la Provincia de Buenos Aires. Guardia las 24 horas.',
  cuerpo: `
<section class="portada"><div class="portada-texto"><h1>Defensa y querella en causas penales.</h1>
<p class="bajada">Santiago J. Naím trabajó en el Ministerio Público Fiscal. Hoy ejerce de manera independiente en los fueros nacional, federal y de la Provincia de Buenos Aires.</p>
<div class="puertas"><div><h2>Es urgente</h2><p>Una detención, un allanamiento o una citación para estos días.</p><a class="numero" href="tel:${e.tel}"><span class="solo-cel">${ico.tel}Llamar al </span>${e.telefono}</a>${enlace(wa(hola), 'Escribir por WhatsApp')}</div>
<div><h2>Quiero evaluar un caso</h2><p>Una causa en curso, una segunda opinión o un tema de su empresa.</p>${boton('contacto.html#reunion', 'Solicitar una reunión')}</div></div></div>
${foto('portada', 'Edificios históricos del centro de Buenos Aires', 1500, 1700, 'fetchpriority="high"')}</section>

<section id="situacion" class="situaciones marco"><div class="mira"><h2>¿Qué le está pasando?</h2><div class="mira-fotos" aria-hidden="true">${situaciones.map((s, i) => `<img src="img/${s.img}.webp" alt="" width="1200" height="853" loading="lazy"${i ? '' : ' class="activa"'}>`).join('')}</div></div>
<ul>${situaciones.map(s => `<li><a href="${s.slug}.html"><strong>${s.corto}</strong><span>${s.resumen}</span></a></li>`).join('')}</ul></section>

<section class="oficio"><div class="marco"><h2>Conoce los dos lados del proceso penal.</h2>${lados}<div class="oficio-abajo">${retrato}<div>${listaRecorrido}${enlace('trayectoria.html', 'Leer la trayectoria completa')}</div></div></div></section>

<section id="como-trabajo" class="metodo marco"><h2>Cómo trabajo</h2>${listaPasos}</section>

<section class="empresas">${foto('empresa', 'Una sala de reuniones con una mesa larga y ventanales', 1800, 1200)}<div><h2>Empresas y casos complejos</h2><p>Asistencia a compañías, directivos y personas que necesitan evaluar una situación penal con tiempo y reserva. Cada caso se estudia antes de proponer un camino.</p><div class="fila">${boton('contacto.html#reunion', 'Solicitar una reunión')}${enlace('empresas.html', 'Cómo asisto a empresas')}</div></div></section>

<section id="preguntas" class="preguntas marco"><h2>Preguntas frecuentes</h2><div>${preguntas.map(([p, r]) => `<article><h3>${p}</h3><p>${r}</p></article>`).join('')}</div></section>

<section id="contacto" class="contacto"><div class="marco"><div><h2>Contacto</h2>${datos}</div>${formulario}</div></section>`,
})

const htmlGuia = `<section class="guia" id="guia" aria-labelledby="guia-t"><h2 id="guia-t">Guía de primeras horas</h2><p>Cuatro preguntas para saber por dónde empezar. No le pedimos nombres ni detalles, y las respuestas no se guardan.</p>
<div class="guia-caja" aria-live="polite"><noscript><p>La guía necesita JavaScript. Los pasos principales están más abajo.</p></noscript></div>
<script type="application/json" id="guia-datos">${JSON.stringify(guia)}</script></section>`

const lateral = (msj, emp) => `<aside class="lateral${emp ? '' : ' urgente'}"><h2>${emp ? 'Hablemos con reserva' : 'Hable con un abogado'}</h2><a class="numero" href="tel:${e.tel}">${e.telefono}</a><p>Guardia penal, las 24 horas.</p>${emp ? boton('contacto.html#reunion', 'Solicitar una reunión') : boton(wa(msj), 'Escribir por WhatsApp')}</aside>`

for (const s of situaciones) {
  const emp = s.img === 'empresa'
  pagina({
    archivo: `${s.slug}.html`, titulo: s.seo, desc: s.intro.replace(/"/g, ''),
    cuerpo: `
<section class="interna marco"><div><h1>${s.titulo}</h1><p class="bajada">${s.intro}</p>${s.aviso ? `<p class="aviso">${s.aviso}</p>` : ''}</div>${foto(s.img, s.alt, emp ? 1800 : 1200, emp ? 1200 : 853, '')}</section>
<div class="lectura marco">${lateral(s.mensaje, emp)}<div class="articulo">${s.img === 'detenido' ? htmlGuia : ''}
<section><h2>Qué hacer ahora</h2><ol class="hacer">${s.hacer.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol></section>
<section><h2>${emp ? 'Qué derechos tienen la empresa y sus directivos' : 'Qué derechos tiene la persona'}</h2><ul class="derechos">${s.derechos.map(d => `<li>${d}</li>`).join('')}</ul></section>
<section><h2>Cómo interviene el abogado</h2><p>${s.abogado}</p><div class="fila">${emp ? boton('contacto.html#reunion', 'Solicitar una reunión') : boton(`tel:${e.tel}`, 'Llamar a la guardia')}${enlace(wa(s.mensaje), 'Escribir por WhatsApp')}</div></section>
<nav class="otras" aria-label="Otras situaciones"><h2>Otras situaciones</h2>${situaciones.filter(o => o !== s).map(o => `<a href="${o.slug}.html">${o.corto}</a>`).join('')}</nav></div></div>`,
  })
}

pagina({
  archivo: 'empresas.html', titulo: 'Empresas y casos complejos | Santiago J. Naím, abogado penalista',
  desc: 'Asistencia penal a empresas y directivos, con reserva y una forma de trabajo clara. Solicite una reunión.',
  cuerpo: `<section class="interna marco"><div><h1>Empresas y casos complejos</h1><p class="bajada">Para quien necesita evaluar una situación penal con tiempo, reserva y una opinión fundada.</p><div class="fila">${boton('contacto.html#reunion', 'Solicitar una reunión')}</div></div>${foto('empresa', 'Una sala de reuniones con una mesa larga y ventanales', 1800, 1200, '')}</section>
<section class="preguntas marco"><h2>En qué puedo asistirlo</h2><div>
<article><h3>Defensa de la empresa y sus directivos</h3><p>Cuando hay una causa abierta o una citación. Se analiza por separado la situación de la compañía y la de cada persona.</p></article>
<article><h3>La empresa como víctima</h3><p>Denuncia y querella por fraudes, administración infiel u otros hechos que la perjudiquen.</p></article>
<article><h3>Evaluación previa</h3><p>Una opinión sobre el riesgo penal de una decisión, un contrato o un hallazgo interno, antes de que haya una causa.</p></article>
<article><h3>Allanamientos y requerimientos</h3><p>Asistencia durante la medida y respuesta ordenada a los pedidos de información.</p></article></div></section>
<section class="oficio"><div class="marco"><h2>La reserva empieza en la primera reunión.</h2><div class="lados"><div><h3>Secreto profesional</h3><p>Lo que se conversa está protegido desde el primer contacto, aunque después decida no avanzar.</p></div><div><h3>Un solo interlocutor</h3><p>El abogado que lo recibe es el que lleva el caso. El estudio no publica casos, clientes ni resultados.</p></div></div></div></section>
<section class="metodo marco"><h2>Cómo trabajo</h2>${listaPasos}<div class="fila">${boton('contacto.html#reunion', 'Solicitar una reunión')}${enlace('mi-empresa-enfrenta-una-causa.html', 'Mi empresa ya tiene una causa')}</div></section>`,
})
pagina({
  archivo: 'trayectoria.html', titulo: 'Trayectoria | Santiago J. Naím, abogado penalista',
  desc: 'Del Ministerio Público Fiscal a la práctica independiente. Formación, experiencia, jurisdicciones y matrícula.',
  cuerpo: `<section class="perfil marco">${retrato}<div><h1>Del Ministerio Público a la práctica independiente</h1><p class="bajada">Conocer cómo se arma una acusación ayuda a defender. Y también a representar a quien necesita que un hecho se investigue.</p>${listaRecorrido}</div></section>
<section class="oficio"><div class="marco"><h2>Conoce los dos lados del proceso penal.</h2>${lados}</div></section>
<section class="preguntas marco"><h2>Dónde trabajo</h2><div class="tres"><article><h3>Fuero nacional</h3><p>Juzgados y tribunales con sede en la Ciudad de Buenos Aires.</p></article><article><h3>Fuero federal</h3><p>Causas de competencia federal.</p></article><article><h3>Provincia de Buenos Aires</h3><p>Fuero penal provincial.</p></article></div><div class="fila">${boton('contacto.html#reunion', 'Solicitar una reunión')}${enlace(wa(hola), 'Escribir por WhatsApp')}</div></section>`,
})
pagina({
  archivo: 'contacto.html', titulo: 'Contacto | Santiago J. Naím, abogado penalista en CABA',
  desc: 'Guardia penal las 24 horas, WhatsApp y formulario para solicitar una reunión reservada.',
  cuerpo: `<section class="contacto-pag marco"><div><h1>Contacto</h1><p class="bajada">Si es urgente, llame. Es la forma más rápida de ubicarme.</p>${datos}</div><div id="reunion"><h2>Solicitar una reunión</h2><p>Déjeme sus datos y lo llamo para coordinar día y lugar.</p>${formulario}</div></section>`,
})
pagina({
  archivo: 'privacidad.html', titulo: 'Política de privacidad | Santiago J. Naím',
  desc: 'Qué datos recibe este sitio, para qué se usan y cómo pedir que se corrijan o eliminen.',
  cuerpo: `<article class="marco texto"><h1>Política de privacidad</h1><p class="bajada">Borrador para revisión de Santiago J. Naím.</p>
<h2>Qué datos recibimos</h2><p>El nombre, el teléfono y la descripción que usted escribe en el formulario. No pedimos documentos ni datos sensibles, y le sugerimos no incluirlos.</p>
<h2>Para qué los usamos</h2><p>Solo para responder su consulta. No los vendemos ni los usamos para enviarle publicidad.</p>
<h2>La guía de primeras horas</h2><p>Las respuestas quedan en su dispositivo. Solo se comparten si usted decide enviar el mensaje de WhatsApp.</p>
<h2>Sus derechos</h2><p>Según la Ley 25.326, puede pedir acceso a sus datos, su corrección o su eliminación escribiendo a <a href="mailto:${e.mail}">${e.mail}</a>. La Agencia de Acceso a la Información Pública es el órgano de control de esa ley y recibe los reclamos de quienes consideren afectados sus derechos.</p>
<h2>Medición y cookies</h2><p>Este prototipo no usa cookies ni herramientas de medición. Si se incorporan, se avisará antes de activarlas.</p></article>`,
})
