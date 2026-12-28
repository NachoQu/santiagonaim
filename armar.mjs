// Arma sitio/*.html a partir de contenido.mjs. Sin dependencias: node armar.mjs
import { writeFileSync } from 'node:fs'
import { estudio as e, situaciones, pasos, preguntas, recorrido, guia } from './contenido.mjs'

const trazo = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const ico = {
  tel: trazo('<path d="M5 4h4l1.5 5-2.2 1.6a12 12 0 0 0 5.1 5.1L15 13.5l5 1.5v4a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"/>'),
  wa: trazo('<path d="M4 20l1.2-4A8 8 0 1 1 8.3 19L4 20Z"/><path d="M9 10.5h6M9 13.5h4"/>'),
  ir: trazo('<path d="M7 17 17 7M9 7h8v8"/>'),
  cal: trazo('<path d="M5 6h14v13H5zM5 10h14M9 4v4M15 4v4"/>'),
}
const wa = t => `https://wa.me/${e.whatsapp}?text=${encodeURIComponent(t)}`
const boton = (href, txt, i, clase = '') => `<a class="boton ${clase}" href="${href}"${href.startsWith('https') ? ' target="_blank" rel="noopener"' : ''}><span>${txt}</span><i>${ico[i]}</i></a>`
const llamar = (c = '') => boton(`tel:${e.tel}`, 'Llamar ahora', 'tel', c)
const escribir = (t, c = '') => boton(wa(t), 'Escribir por WhatsApp', 'wa', c)
const reunion = (c = '') => boton('contacto.html#reunion', 'Solicitar una reunión', 'cal', c)
const hola = 'Hola, quiero hacer una consulta con el Dr. Naím.'

const retrato = `<figure class="retrato"><img src="img/retrato.webp" alt="Un hombre de traje azul trabaja en su escritorio" width="1000" height="1250" loading="lazy"><figcaption>Foto de muestra. Acá va la de Santiago.</figcaption></figure>`
const formulario = `<form class="formulario" novalidate>
  <label for="f-nombre">Nombre</label><input id="f-nombre" name="nombre" autocomplete="name" required>
  <label for="f-tel">Teléfono</label><input id="f-tel" name="telefono" type="tel" autocomplete="tel" required>
  <label for="f-que">Qué pasó</label><textarea id="f-que" name="que" rows="4" required aria-describedby="f-nota"></textarea>
  <p class="nota" id="f-nota">La consulta es confidencial. Alcanza con una descripción breve, sin nombres ni datos sensibles. <a href="privacidad.html">Cómo se tratan sus datos</a>.</p>
  <p class="error" role="alert" hidden></p>
  <button class="boton" type="submit"><span>Enviar consulta</span><i>${ico.ir}</i></button>
</form>`
const datos = `<dl class="datos">
  <div><dt>Guardia, 24 horas</dt><dd><a href="tel:${e.tel}">${e.telefono}</a></dd></div>
  <div><dt>WhatsApp</dt><dd><a href="${wa(hola)}" target="_blank" rel="noopener">Escribir un mensaje</a></dd></div>
  <div><dt>Email</dt><dd><a href="mailto:${e.mail}">${e.mail}</a></dd></div>
  <div><dt>Dirección</dt><dd>${e.direccion}</dd></div>
</dl>`

const pagina = ({ archivo, titulo, desc, cuerpo, portada = false }) => writeFileSync(`sitio/${archivo}`, `<!doctype html>
<html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titulo}</title><meta name="description" content="${desc}"><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,400..600&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="estilos.css"></head>
<body${portada ? ' class="inicio"' : ''}>
<a class="saltar" href="#contenido">Ir al contenido</a>
<p class="franja"><span>¿Es urgente? Guardia penal las 24 horas</span> <a href="tel:${e.tel}">${e.telefono}</a></p>
<header class="cabeza"><a class="marca" href="index.html">${e.nombre}<small>${e.bajada}</small></a>
<button class="abre-menu" aria-expanded="false" aria-controls="menu">Menú</button>
<nav id="menu" aria-label="Principal"><a href="index.html#situacion">Su situación</a><a href="index.html#como-trabajo">Cómo trabajo</a><a href="trayectoria.html">Trayectoria</a><a href="empresas.html">Empresas</a><a href="index.html#preguntas">Preguntas</a><a href="contacto.html">Contacto</a></nav>
<div class="acciones">${boton('contacto.html#reunion', 'Solicitar una reunión', 'cal', 'linea')}${boton(portada ? '#situacion' : 'index.html#situacion', 'Consulta urgente', 'ir')}</div></header>
<main id="contenido">${cuerpo}</main>
<footer class="pie"><div class="pie-arriba"><p>Defensa y querella en causas penales.<br>CABA y Provincia de Buenos Aires.</p>
<nav aria-label="Situaciones">${situaciones.map(s => `<a href="${s.slug}.html">${s.corto}</a>`).join('')}</nav>
<nav aria-label="Estudio"><a href="empresas.html">Empresas</a><a href="trayectoria.html">Trayectoria</a><a href="contacto.html">Contacto</a><a href="privacidad.html">Privacidad</a></nav></div>
<p class="gigante" aria-hidden="true">Santiago J. Naím</p>
<div class="pie-abajo"><span>${e.nombre}, ${e.matricula}</span><span>2026</span></div>
<p class="legal">La información de este sitio es general y no reemplaza el asesoramiento sobre un caso concreto. Prototipo: el teléfono, el email y la dirección son de muestra.</p></footer>
<div class="fija"><a href="tel:${e.tel}">${ico.tel}Llamar</a><a href="${wa(hola)}" target="_blank" rel="noopener">${ico.wa}WhatsApp</a></div>
<script src="sitio.js"></script></body></html>
`)

const cierre = `<section class="cierre"><img src="img/despacho.webp" alt="Una persona toma notas en una reunión" width="1800" height="900" loading="lazy"><div class="cierre-texto"><h2>Empresas y casos complejos</h2><p>Asistencia a compañías, directivos y personas que necesitan evaluar una situación con tiempo y reserva.</p><div class="fila">${reunion('claro')}<a class="enlace" href="empresas.html">Cómo asisto a empresas</a></div></div></section>`

const listaPasos = `<ol class="pasos">${pasos.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>`
const listaRecorrido = `<dl class="recorrido">${recorrido.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}<small>${c}</small></dd></div>`).join('')}</dl>`

pagina({
  archivo: 'index.html', portada: true, titulo: 'Santiago J. Naím | Abogado penalista en CABA y PBA',
  desc: 'Defensa y querella en causas penales. Fueros nacional, federal y de la Provincia de Buenos Aires. Guardia las 24 horas.',
  cuerpo: `
<section class="portada"><img src="img/portada.webp" alt="Edificios históricos del centro de Buenos Aires" width="2000" height="1250" fetchpriority="high">
<div class="portada-texto"><h1>Defensa y querella en causas penales.</h1>
<p>Experiencia en los dos lados del proceso penal, primero en el Ministerio Público Fiscal y hoy junto a la persona.</p>
<div class="fila">${llamar('claro')}${escribir(hola, 'linea-clara')}</div></div>
<ul class="credenciales"><li>CABA y zona norte</li><li>Fueros nacional, federal y provincial</li><li>${e.matricula}</li></ul></section>

<section class="presentacion ancho"><h2>El estudio</h2>
<p class="revela">Una causa penal altera la vida de una persona y la de su familia. Mi trabajo es explicarle qué está pasando, qué puede hacer y acompañarlo en cada decisión.</p>
<ul class="fueros"><li><strong>Nacional</strong>Juzgados y tribunales con sede en la Ciudad</li><li><strong>Federal</strong>Causas de competencia federal</li><li><strong>Provincial</strong>Provincia de Buenos Aires</li></ul></section>

<section id="situacion" class="situaciones"><div class="ancho"><h2>¿Qué le está pasando?</h2>
<ul>${situaciones.map(s => `<li><a href="${s.slug}.html"><img src="img/${s.img}.webp" alt="" width="1200" height="853" loading="lazy"><div><h3>${s.corto}</h3><p>${s.resumen}</p></div><i>${ico.ir}</i></a></li>`).join('')}</ul></div></section>

<section id="como-trabajo" class="ancho bloque"><h2>Cómo trabajo</h2>${listaPasos}</section>

<section class="trayectoria"><div class="ancho dos"><div>${retrato}</div><div><h2>Del Ministerio Público a la práctica independiente</h2>${listaRecorrido}${boton('trayectoria.html', 'Ver la trayectoria', 'ir', 'claro')}</div></div></section>
${cierre}
<section id="preguntas" class="ancho bloque dos"><h2>Preguntas frecuentes</h2><div class="preguntas">${preguntas.map(([p, r]) => `<details><summary>${p}</summary><p>${r}</p></details>`).join('')}</div></section>
<section id="contacto" class="contacto"><div class="ancho dos"><div><h2>Contacto</h2>${datos}</div>${formulario}</div></section>`,
})

const htmlGuia = `<section class="guia" id="guia" aria-labelledby="guia-t"><div class="ancho"><h2 id="guia-t">Guía de primeras horas</h2><p class="guia-intro">Cuatro preguntas para saber por dónde empezar. No le pedimos nombres ni detalles, y las respuestas no se guardan.</p>
<div class="guia-caja" aria-live="polite"><noscript><p>La guía necesita JavaScript. Los pasos principales están más abajo.</p></noscript></div></div>
<script type="application/json" id="guia-datos">${JSON.stringify(guia)}</script></section>`

for (const s of situaciones) {
  const emp = s.img === 'empresa'
  pagina({
    archivo: `${s.slug}.html`, titulo: s.seo, desc: s.intro.replace(/"/g, ''),
    cuerpo: `
<section class="interna ancho"><div><h1>${s.titulo}</h1><p class="intro">${s.intro}</p>${s.aviso ? `<p class="aviso">${s.aviso}</p>` : ''}<div class="fila">${emp ? reunion() + llamar('linea') : llamar() + escribir(s.mensaje, 'linea')}</div></div><img src="img/${s.img}.webp" alt="${s.alt}" width="1200" height="853"></section>
${s.img === 'detenido' ? htmlGuia : ''}
<section class="ancho bloque dos"><h2>Qué hacer ahora</h2><ol class="hacer">${s.hacer.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol></section>
<section class="derechos"><div class="ancho dos"><h2>${emp ? 'Qué derechos tienen la empresa y sus directivos' : 'Qué derechos tiene la persona'}</h2><ul>${s.derechos.map(d => `<li>${d}</li>`).join('')}</ul></div></section>
<section class="ancho bloque dos"><h2>Cómo interviene el abogado</h2><div><p class="grande">${s.abogado}</p><div class="fila">${emp ? reunion() : escribir(s.mensaje) + llamar('linea')}</div></div></section>
<section class="otras ancho"><h2>Otras situaciones</h2><ul>${situaciones.filter(o => o !== s).map(o => `<li><a href="${o.slug}.html">${o.corto}${ico.ir}</a></li>`).join('')}</ul></section>`,
  })
}

pagina({
  archivo: 'empresas.html', titulo: 'Empresas y casos complejos | Santiago J. Naím, abogado penalista',
  desc: 'Asistencia penal a empresas y directivos, con reserva y una forma de trabajo clara. Solicite una reunión.',
  cuerpo: `<section class="portada baja"><img src="img/empresa.webp" alt="Una sala de reuniones con una mesa larga y un ventanal" width="2000" height="1250"><div class="portada-texto"><h1>Empresas y casos complejos</h1><p>Para quien necesita evaluar una situación penal con tiempo, reserva y una opinión fundada.</p><div class="fila">${reunion('claro')}</div></div></section>
<section class="ancho bloque dos"><h2>En qué puedo asistirlo</h2><ol class="hacer sin-numero">
<li><h3>Defensa de la empresa y sus directivos</h3><p>Cuando hay una causa abierta o una citación. Se analiza por separado la situación de la compañía y la de cada persona.</p></li>
<li><h3>La empresa como víctima</h3><p>Denuncia y querella por fraudes, administración infiel u otros hechos que la perjudiquen.</p></li>
<li><h3>Evaluación previa</h3><p>Una opinión sobre el riesgo penal de una decisión, un contrato o un hallazgo interno, antes de que haya una causa.</p></li>
<li><h3>Allanamientos y requerimientos</h3><p>Asistencia durante la medida y respuesta ordenada a los pedidos de información.</p></li></ol></section>
<section class="derechos"><div class="ancho dos"><h2>Reserva</h2><ul><li>Lo que se conversa está protegido por el secreto profesional desde la primera reunión.</li><li>El abogado que lo recibe es el que lleva el caso.</li><li>La reunión puede ser en el estudio, en su oficina o por videollamada.</li><li>El estudio no publica casos, clientes ni resultados.</li></ul></div></section>
<section class="ancho bloque"><h2>Cómo trabajo</h2>${listaPasos}<div class="fila">${reunion()}<a class="enlace" href="mi-empresa-enfrenta-una-causa.html">Mi empresa ya tiene una causa</a></div></section>`,
})
pagina({
  archivo: 'trayectoria.html', titulo: 'Trayectoria | Santiago J. Naím, abogado penalista',
  desc: 'Del Ministerio Público Fiscal a la práctica independiente. Formación, experiencia, jurisdicciones y matrícula.',
  cuerpo: `<section class="trayectoria primera"><div class="ancho dos"><div>${retrato}</div><div><h1>Del Ministerio Público a la práctica independiente</h1><p class="intro">Conocer cómo se arma una acusación ayuda a defender. Y también a representar a quien necesita que un hecho se investigue.</p>${listaRecorrido}</div></div></section>
<section class="ancho bloque dos"><h2>Antes, desde la fiscalía</h2><p class="grande">El fiscal decide qué investigar, qué prueba pedir y cuándo acusar. Haber trabajado de ese lado permite leer una causa sabiendo qué se busca en cada paso.</p></section>
<section class="ancho bloque dos sigue"><h2>Hoy, junto a la persona</h2><p class="grande">En la práctica independiente, esa lectura se pone al servicio de quien enfrenta una acusación o de quien sufrió un delito, con un trato directo.</p></section>
<section class="derechos"><div class="ancho dos"><h2>Dónde trabajo</h2><ul><li>Fuero nacional, en la Ciudad de Buenos Aires.</li><li>Fuero federal.</li><li>Fuero de la Provincia de Buenos Aires.</li></ul></div></section>
<section class="ancho bloque"><h2>Conversemos sobre su situación</h2><div class="fila">${reunion()}${escribir(hola, 'linea')}</div></section>`,
})
pagina({
  archivo: 'contacto.html', titulo: 'Contacto | Santiago J. Naím, abogado penalista en CABA',
  desc: 'Guardia penal las 24 horas, WhatsApp y formulario para solicitar una reunión reservada.',
  cuerpo: `<section class="ancho bloque dos contacto-pag"><div><h1>Contacto</h1><p class="intro">Si es urgente, llame. Es la forma más rápida de ubicarme.</p><div class="fila">${llamar()}${escribir(hola, 'linea')}</div>${datos}</div><div id="reunion"><h2>Solicitar una reunión</h2><p class="intro">Déjeme sus datos y lo llamo para coordinar día y lugar.</p>${formulario}</div></section>`,
})
pagina({
  archivo: 'privacidad.html', titulo: 'Política de privacidad | Santiago J. Naím',
  desc: 'Qué datos recibe este sitio, para qué se usan y cómo pedir que se corrijan o eliminen.',
  cuerpo: `<article class="ancho texto"><h1>Política de privacidad</h1><p class="intro">Borrador para revisión de Santiago J. Naím.</p>
<h2>Qué datos recibimos</h2><p>El nombre, el teléfono y la descripción que usted escribe en el formulario. No pedimos documentos ni datos sensibles, y le sugerimos no incluirlos.</p>
<h2>Para qué los usamos</h2><p>Solo para responder su consulta. No los vendemos ni los usamos para enviarle publicidad.</p>
<h2>La guía de primeras horas</h2><p>Las respuestas quedan en su dispositivo. Solo se comparten si usted decide enviar el mensaje de WhatsApp.</p>
<h2>Sus derechos</h2><p>Según la Ley 25.326, puede pedir acceso a sus datos, su corrección o su eliminación escribiendo a <a href="mailto:${e.mail}">${e.mail}</a>. La Agencia de Acceso a la Información Pública es el órgano de control de esa ley y recibe los reclamos de quienes consideren afectados sus derechos.</p>
<h2>Medición y cookies</h2><p>Este prototipo no usa cookies ni herramientas de medición. Si se incorporan, se avisará antes de activarlas.</p></article>`,
})
