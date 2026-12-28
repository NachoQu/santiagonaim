// Arma sitio/*.html a partir de contenido.mjs. Sin dependencias: node armar.mjs
import { writeFileSync } from 'node:fs'
import { sitio, estudio as e, situaciones, llamada, preguntas, recorrido, guia } from './contenido.mjs'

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
const ejemplo = t => `<p class="ejemplo">${t}</p>`
const retrato = (extra) => `<figure class="retrato">${foto('portada', 'Un hombre de traje azul, de brazos cruzados, mira a cámara', 1500, 1700, extra)}<figcaption>Foto de ejemplo. Acá va la de Santiago.</figcaption></figure>`
const consultas = ids => `<div class="consultas">${ids.map(k => `<article><h3>${preguntas[k][0]}</h3><p>${preguntas[k][1]}</p></article>`).join('')}</div>`

const formulario = `<form class="formulario" novalidate>
  <label for="f-nombre">Nombre</label><input id="f-nombre" name="nombre" autocomplete="name" enterkeyhint="next" required>
  <label for="f-tel">Teléfono</label><input id="f-tel" name="telefono" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="next" required>
  <label for="f-que">Qué pasó</label><select id="f-que" name="que" required><option value="">Elija una opción</option>${situaciones.map(s => `<option value="${s.img}">${s.corto}</option>`).join('')}<option value="otro">Otro tema</option></select>
  <label for="f-mas">Algo más que deba saber <span>(opcional)</span></label><textarea id="f-mas" name="mas" rows="3" aria-describedby="f-nota"></textarea>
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

// Datos estructurados: solo lo real. Telefono, direccion y formacion se suman cuando Santiago los confirme
const url = a => sitio.url + (a === 'index.html' ? '' : a)
const ID = sitio.url + '#santiago-naim', ESTUDIO = sitio.url + '#estudio'
const zonas = [{ '@type': 'City', name: 'Ciudad Autónoma de Buenos Aires' }, { '@type': 'Place', name: 'Zona norte del Gran Buenos Aires' }, { '@type': 'AdministrativeArea', name: 'Provincia de Buenos Aires' }]
const temas = ['Derecho penal', 'Defensa penal', 'Querella', 'Detenciones', 'Declaración indagatoria', 'Derecho penal de la empresa']
const persona = { '@type': 'Person', '@id': ID, name: 'Santiago José Naím', alternateName: e.nombre, jobTitle: 'Abogado penalista', url: url('trayectoria.html'), knowsAbout: temas, worksFor: { '@id': ESTUDIO }, identifier: { '@type': 'PropertyValue', name: 'Matrícula C.P.A.C.F.', value: 'Tº 156 Fº 960' }, memberOf: { '@type': 'Organization', name: 'Colegio Público de la Abogacía de la Capital Federal' } }
const estudioFicha = { '@type': 'LegalService', '@id': ESTUDIO, name: `${e.nombre}, estudio penal`, description: 'Estudio penal en CABA y zona norte. Defensa y querella en los fueros nacional, federal y de la Provincia de Buenos Aires.', url: sitio.url, areaServed: zonas, knowsAbout: temas, knowsLanguage: 'es-AR', founder: { '@id': ID }, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Situaciones que atiende', itemListElement: situaciones.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.titulo, url: url(`${s.slug}.html`) } })) } }
const ficha = (archivo, titulo, desc, nombre, ids) => ({ '@context': 'https://schema.org', '@graph': [
  estudioFicha, persona,
  { '@type': archivo === 'contacto.html' ? 'ContactPage' : archivo === 'trayectoria.html' ? 'ProfilePage' : 'WebPage', '@id': url(archivo) + '#pagina', url: url(archivo), name: titulo, description: desc, inLanguage: 'es-AR', dateModified: sitio.revisado, about: { '@id': archivo === 'trayectoria.html' ? ID : ESTUDIO }, ...(archivo === 'trayectoria.html' && { mainEntity: { '@id': ID } }) },
  ...(nombre ? [{ '@type': 'BreadcrumbList', itemListElement: [['Inicio', sitio.url], [nombre, url(archivo)]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }] : []),
  ...(ids ? [{ '@type': 'FAQPage', mainEntity: ids.map(k => ({ '@type': 'Question', name: preguntas[k][0], acceptedAnswer: { '@type': 'Answer', text: preguntas[k][1] } })) }] : []),
] })
const hechas = []
const pagina = ({ archivo, titulo, desc, cuerpo, msj = hola, emp = false, nombre, ids, clase = '' }) => { hechas.push({ archivo, titulo, desc }); writeFileSync(`sitio/${archivo}`, `<!doctype html>
<html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffffff">
<title>${titulo}</title><meta name="description" content="${desc}"><meta name="robots" content="${sitio.publicado ? 'index,follow,max-snippet:-1,max-image-preview:large' : 'noindex'}">
<link rel="canonical" href="${url(archivo)}"><meta property="og:type" content="website"><meta property="og:locale" content="es_AR"><meta property="og:site_name" content="${e.nombre}, estudio penal"><meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url(archivo)}"><meta property="og:image" content="${sitio.url}img/ciudad.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,400..700&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="estilos.css"><script type="application/ld+json">${JSON.stringify(ficha(archivo, titulo, desc, nombre, ids)).replace(/</g, '\\u003c')}</script></head>
<body${clase && ` class="${clase}"`}>
<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cabeza"><a class="marca" href="index.html">${e.nombre}<span>${e.bajada}</span></a>
<nav id="menu" aria-label="Principal"><a href="index.html#situacion">Su situación</a><a href="empresas.html">Empresas</a><a href="trayectoria.html">Quién soy</a><a href="index.html#cuando-llama">Qué pasa cuando llama</a><a href="contacto.html">Contacto</a></nav>
<a class="guardia" href="tel:${e.tel}"><span>Guardia penal, 24 horas</span>${e.telefono}</a>
<button class="abre-menu" aria-expanded="false" aria-controls="menu">Menú</button></header>
<main id="contenido">${nombre ? `<nav class="miga marco" aria-label="Ubicación"><a href="index.html">Inicio</a><span aria-current="page">${nombre}</span></nav>` : ''}${cuerpo}</main>
<footer class="pie"><div class="pie-cols"><div><p class="marca">${e.nombre}<span>${e.bajada}</span></p><p>Abogado, ${e.matricula}<br>CABA y Provincia de Buenos Aires</p></div>
<nav class="pie-situaciones" aria-label="Situaciones">${situaciones.map(s => `<a href="${s.slug}.html">${s.corto}</a>`).join('')}</nav>
<nav aria-label="Estudio"><a href="empresas.html">Empresas</a><a href="trayectoria.html">Quién soy</a><a href="contacto.html">Contacto</a><a href="privacidad.html">Política de privacidad</a></nav></div>
<p class="legal">La información de este sitio es general y no reemplaza el asesoramiento sobre un caso concreto. Prototipo de 2026 con datos y fotos de ejemplo.</p></footer>
<div class="fija">${emp ? `<a href="contacto.html?tema=empresa#reunion">Pedir reunión</a>` : `<a href="tel:${e.tel}">${ico.tel}Llamar</a>`}<a href="${wa(msj)}" target="_blank" rel="noopener">${ico.wa}WhatsApp</a></div>
<script src="sitio.js"></script></body></html>
`) }

const listaRecorrido = `<dl class="recorrido">${recorrido.map(([a, b, c]) => `<div><dt>${a}</dt><dd>${b}<small>${c}</small></dd></div>`).join('')}</dl>${ejemplo('Formación, fiscalía y docencia: datos de ejemplo. La matrícula es la real.')}`
const lados = `<div class="lados"><div><h3>Antes, desde la fiscalía</h3><p>Ahí se decide qué investigar, qué prueba pedir y cuándo acusar. Aprendí a leer una causa sabiendo qué se busca en cada paso.</p></div><div><h3>Hoy, junto a la persona</h3><p>Uso esa experiencia para defender a quien enfrenta una acusación, o para que se investigue lo que le pasó a una víctima.</p></div></div>`
const cuandoLlama = `<section id="cuando-llama" class="llamada"><div class="marco"><h2>Qué pasa cuando llama</h2><ol>${llamada.pasos.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol>
<dl>${llamada.condiciones.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${ejemplo('Tiempos y condiciones de ejemplo, a confirmar por Santiago.')}</div></section>`
const reunionEmpresa = boton('contacto.html?tema=empresa#reunion', 'Solicitar una reunión')

pagina({
  archivo: 'index.html', clase: 'inicio', ids: ['quien', 'cuando', 'zona', 'querella', 'confidencial'], titulo: 'Abogado penalista en CABA y zona norte | Santiago J. Naím',
  desc: 'Santiago J. Naím, abogado penalista en CABA y zona norte. Defensa y querella en los fueros nacional, federal y provincial. Guardia las 24 horas.',
  cuerpo: `
<section class="portada"><picture class="escena"><source media="(max-width:900px)" srcset="img/escena-m.webp" width="900" height="900"><img src="img/escena.webp" alt="Un hombre de traje azul, de brazos cruzados, mira a cámara" width="2400" height="1400" fetchpriority="high"></picture>
<div class="portada-texto"><h1>Abogado penalista en CABA y zona norte</h1>
<p class="bajada">Soy Santiago J. Naím. Trabajé en el Ministerio Público Fiscal y hoy ejerzo de manera independiente, en defensa y en querella.</p>
<div class="fila"><a class="boton claro" href="tel:${e.tel}">${ico.tel}Consulta urgente</a><a class="boton borde" href="contacto.html#reunion">Solicitar una reunión</a></div></div>
<dl class="credenciales"><div><dt>Matrícula</dt><dd>${e.matricula}</dd></div><div><dt>Experiencia</dt><dd>Ministerio Público Fiscal</dd></div><div><dt>Fueros</dt><dd>Nacional, federal y provincial</dd></div><div><dt>Guardia</dt><dd>Las 24 horas</dd></div></dl>
<p class="muestra">Foto de ejemplo</p></section>

<section id="situacion" class="situaciones marco"><div class="mira"><h2>¿Qué le está pasando?</h2><div class="mira-fotos" aria-hidden="true">${situaciones.map((s, i) => `<img src="img/${s.img}.webp" alt="" width="1400" height="1050" loading="lazy"${i ? '' : ' class="activa"'}>`).join('')}</div></div>
<ul>${situaciones.map(s => `<li><a href="${s.slug}.html"><picture><source media="(max-width:640px)" srcset="img/${s.img}-m.webp"><img src="img/${s.img}.webp" alt="" width="1400" height="1050" loading="lazy"></picture><div><strong>${s.corto}</strong><span>${s.resumen}</span></div></a></li>`).join('')}</ul></section>

<section class="quien">${foto('ciudad', 'Edificios históricos del centro de Buenos Aires', 1500, 1700)}<div><h2>Conozco los dos lados del proceso penal.</h2>${lados}${listaRecorrido}${enlace('trayectoria.html', 'Más sobre mi trayectoria')}</div></section>

${cuandoLlama}

<section class="empresas">${foto('empresa', 'Un edificio de oficinas de noche, con un piso iluminado', 1800, 1200)}<div><h2>Empresas y casos complejos</h2><p>Defensa de compañías y directivos, querellas por fraude y evaluación del riesgo penal antes de que haya una causa.</p><div class="fila">${reunionEmpresa}${enlace('empresas.html', 'Cómo asisto a empresas')}</div></div></section>

<section class="preguntas marco"><h2>Preguntas frecuentes sobre un abogado penalista</h2>${consultas(['quien', 'cuando', 'zona', 'querella', 'confidencial'])}</section>

<section id="contacto" class="contacto"><div class="marco"><div><h2>Contacto</h2>${datos}</div>${formulario}</div></section>`,
})

const htmlGuia = `<section class="guia" id="guia" aria-labelledby="guia-t"><h2 id="guia-t">Guía de primeras horas</h2><p>Cuatro preguntas para saber por dónde empezar. No le pedimos nombres ni detalles, y las respuestas no se guardan.</p>
<div class="guia-caja" aria-live="polite"><noscript><p>La guía necesita JavaScript. Los pasos principales están más abajo.</p></noscript></div>
<script type="application/json" id="guia-datos">${JSON.stringify(guia)}</script></section>`

const lateral = (msj, emp) => `<aside class="lateral${emp ? '' : ' urgente'}"><h2>${emp ? 'Hablemos con reserva' : 'Hable con un abogado'}</h2><a class="numero" href="tel:${e.tel}">${e.telefono}</a><p>Guardia penal, las 24 horas.</p>${emp ? reunionEmpresa : boton(wa(msj), 'Escribir por WhatsApp')}</aside>`

for (const s of situaciones) {
  const emp = s.img === 'empresa'
  pagina({
    archivo: `${s.slug}.html`, msj: s.mensaje, emp, nombre: s.corto, ids: s.preguntas, titulo: s.seo, desc: s.intro.replace(/"/g, ''),
    cuerpo: `
<section class="interna marco"><div><h1>${s.titulo}</h1><p class="bajada">${s.intro}</p>${s.aviso ? `<p class="aviso">${s.aviso}</p>` : ''}</div>${foto(s.img, s.alt, emp ? 1800 : 1400, emp ? 1200 : 1050, '')}</section>
<div class="lectura marco">${lateral(s.mensaje, emp)}<div class="articulo">${s.img === 'detenido' ? htmlGuia : ''}
<section><h2>Qué hacer ahora</h2><ol class="hacer">${s.hacer.map(([t, p]) => `<li><h3>${t}</h3><p>${p}</p></li>`).join('')}</ol></section>
<section><h2>${emp ? 'Qué derechos tienen la empresa y sus directivos' : 'Qué derechos tiene la persona'}</h2><ul class="derechos">${s.derechos.map(d => `<li>${d}</li>`).join('')}</ul></section>
<section><h2>Cómo puedo ayudarlo</h2><p>${s.abogado}</p><div class="fila">${emp ? reunionEmpresa : boton(`tel:${e.tel}`, 'Llamar a la guardia')}${enlace(wa(s.mensaje), 'Escribir por WhatsApp')}</div></section>
<section><h2>Preguntas frecuentes</h2>${consultas(s.preguntas)}</section>
<p class="base"><strong>Base legal.</strong> ${s.base} Texto en borrador, pendiente de revisión por Santiago J. Naím.</p>
<nav class="otras" aria-label="Otras situaciones"><h2>Otras situaciones</h2>${situaciones.filter(o => o !== s).map(o => `<a href="${o.slug}.html">${o.corto}</a>`).join('')}</nav></div></div>`,
  })
}

pagina({
  archivo: 'empresas.html', nombre: 'Empresas', emp: true, msj: 'Hola, quiero hacer una consulta por un tema de mi empresa.', titulo: 'Abogado penalista para empresas en CABA | Santiago J. Naím',
  desc: 'Asistencia penal a empresas y directivos, con reserva y una forma de trabajo clara. Solicite una reunión.',
  cuerpo: `<section class="interna marco"><div><h1>Empresas y casos complejos</h1><p class="bajada">Para quien necesita evaluar una situación penal con tiempo, reserva y una opinión fundada.</p><div class="fila">${reunionEmpresa}</div></div>${foto('empresa', 'Un edificio de oficinas de noche, con un piso iluminado', 1800, 1200, '')}</section>
<section class="preguntas marco"><h2>En qué puedo asistirlo</h2><div>
<article><h3>Defensa de la empresa y sus directivos</h3><p>Cuando hay una causa abierta o una citación. Analizo por separado la situación de la compañía y la de cada persona.</p></article>
<article><h3>La empresa como víctima</h3><p>Denuncia y querella por fraudes, administración infiel u otros hechos que la perjudiquen.</p></article>
<article><h3>Evaluación previa</h3><p>Una opinión sobre el riesgo penal de una decisión, un contrato o un hallazgo interno, antes de que haya una causa.</p></article>
<article><h3>Allanamientos y requerimientos</h3><p>Asistencia durante la medida y respuesta ordenada a los pedidos de información.</p></article></div></section>
<section class="llamada"><div class="marco"><h2>Cómo es la primera reunión</h2><ol><li><h3>Es reservada</h3><p>El secreto profesional protege lo que hablemos, aunque después decida no avanzar.</p></li><li><h3>Donde le quede mejor</h3><p>En el estudio, en su oficina o por videollamada.</p></li><li><h3>Sale con un diagnóstico</h3><p>Qué riesgo veo, qué información falta y qué opciones tiene.</p></li><li><h3>Recibe una propuesta</h3><p>Alcance del trabajo y honorarios, por escrito.</p></li></ol><div class="fila">${reunionEmpresa}${enlace('mi-empresa-enfrenta-una-causa.html', 'Mi empresa ya tiene una causa')}</div></div></section>`,
})
pagina({
  archivo: 'trayectoria.html', nombre: 'Quién soy', titulo: 'Quién soy | Santiago J. Naím, abogado penalista',
  desc: 'Del Ministerio Público Fiscal a la práctica independiente. Formación, experiencia, jurisdicciones y matrícula.',
  cuerpo: `<section class="perfil marco">${retrato('')}<div><h1>Del Ministerio Público a la práctica independiente</h1><p class="bajada">Saber cómo se arma una acusación ayuda a defender. Y también a representar a quien necesita que un hecho se investigue.</p>${listaRecorrido}</div></section>
<section class="llamada"><div class="marco"><h2>Conozco los dos lados del proceso penal.</h2>${lados}</div></section>
<section class="preguntas marco"><h2>Dónde trabajo</h2><div class="tres"><article><h3>Fuero nacional</h3><p>Juzgados y tribunales con sede en la Ciudad de Buenos Aires.</p></article><article><h3>Fuero federal</h3><p>Causas de competencia federal.</p></article><article><h3>Provincia de Buenos Aires</h3><p>Fuero penal provincial.</p></article></div><div class="fila">${boton('contacto.html#reunion', 'Solicitar una reunión')}${enlace(wa(hola), 'Escribir por WhatsApp')}</div></section>`,
})
pagina({
  archivo: 'contacto.html', nombre: 'Contacto', ids: ['confidencial', 'traer', 'provincia', 'honorarios'], titulo: 'Contacto | Santiago J. Naím, abogado penalista en CABA',
  desc: 'Guardia penal las 24 horas, WhatsApp y formulario para solicitar una reunión reservada.',
  cuerpo: `<section class="contacto-pag marco"><div><h1>Contacto</h1><p class="bajada">Si es urgente, llame. Es la forma más rápida de ubicarme.</p>${datos}</div><div id="reunion"><h2>Solicitar una reunión</h2><p>Déjeme sus datos y lo llamo para coordinar día y lugar.</p>${formulario}</div></section><section class="preguntas marco"><h2>Antes de llamar</h2>${consultas(['confidencial', 'traer', 'provincia', 'honorarios'])}</section>`,
})
pagina({
  archivo: 'privacidad.html', nombre: 'Política de privacidad', titulo: 'Política de privacidad | Santiago J. Naím',
  desc: 'Qué datos recibe este sitio, para qué se usan y cómo pedir que se corrijan o eliminen.',
  cuerpo: `<article class="marco texto"><h1>Política de privacidad</h1><p class="bajada">Borrador para revisión de Santiago J. Naím.</p>
<h2>Qué datos recibimos</h2><p>El nombre, el teléfono y la descripción que usted escribe en el formulario. No pedimos documentos ni datos sensibles, y le sugerimos no incluirlos.</p>
<h2>Para qué los usamos</h2><p>Solo para responder su consulta. No los vendemos ni los usamos para enviarle publicidad.</p>
<h2>La guía de primeras horas</h2><p>Las respuestas quedan en su dispositivo. Solo se comparten si usted decide enviar el mensaje de WhatsApp.</p>
<h2>Sus derechos</h2><p>Según la Ley 25.326, puede pedir acceso a sus datos, su corrección o su eliminación escribiendo a <a href="mailto:${e.mail}">${e.mail}</a>. La Agencia de Acceso a la Información Pública es el órgano de control de esa ley y recibe los reclamos de quienes consideren afectados sus derechos.</p>
<h2>Medición y cookies</h2><p>Este prototipo no usa cookies ni herramientas de medición. Si se incorporan, se avisará antes de activarlas.</p></article>`,
})

// Para buscadores y asistentes de IA
writeFileSync('sitio/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${hechas.map(h => `<url><loc>${url(h.archivo)}</loc><lastmod>${sitio.revisado}</lastmod></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('sitio/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${sitio.url}sitemap.xml\n`)
writeFileSync('sitio/llms.txt', `# ${e.nombre}, abogado penalista\n\n> Estudio penal en CABA y zona norte. Defensa y querella en los fueros nacional, federal y de la Provincia de Buenos Aires. Matrícula ${e.matricula}.\n\n## Páginas\n\n${hechas.map(h => `- [${h.titulo}](${url(h.archivo)}): ${h.desc}`).join('\n')}\n\n## Preguntas frecuentes\n\n${['quien', 'cuando', 'zona', 'querella', 'confidencial'].map(k => `### ${preguntas[k][0]}\n\n${preguntas[k][1]}`).join('\n\n')}\n`)
