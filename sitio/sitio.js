const $ = (s, r = document) => r.querySelector(s)

// Menu del celular
const abre = $('.abre-menu')
const menu = v => { document.body.classList.toggle('menu-abierto', v); abre.setAttribute('aria-expanded', v); abre.textContent = v ? 'Cerrar' : 'Menú' }
abre.addEventListener('click', () => menu(abre.getAttribute('aria-expanded') !== 'true'))
$('#menu').addEventListener('click', ev => ev.target.closest('a') && menu(false))
addEventListener('keydown', ev => { if (ev.key === 'Escape' && document.body.classList.contains('menu-abierto')) { menu(false); abre.focus() } })

// En el celular las preguntas se abren de a una
if (matchMedia('(max-width:640px)').matches) for (const a of document.querySelectorAll('.consultas article')) {
  const d = document.createElement('details'), s = document.createElement('summary')
  s.append(a.querySelector('h3')); d.append(s, ...a.childNodes); a.replaceWith(d)
}

// Medicion: deja los eventos en dataLayer, listos para la herramienta que se elija. Nunca datos personales
const medir = (evento, tema) => (window.dataLayer = window.dataLayer || []).push({ event: evento, pagina: location.pathname.split('/').pop() || 'index.html', tema })
document.addEventListener('click', ev => {
  const h = ev.target.closest('a')?.href || ''
  if (h.startsWith('tel:')) medir('llamar'); else if (h.startsWith('https://wa.me')) medir('whatsapp'); else if (h.includes('#reunion')) medir('pedir_reunion')
})

// El enlace desde Empresas ya trae el tema elegido
const tema = new URLSearchParams(location.search).get('tema'), que = $('#f-que')
if (que && tema && [...que.options].some(o => o.value === tema)) que.value = tema

// La foto acompana a la situacion que se esta mirando
const fotos = document.querySelectorAll('.mira-fotos img')
document.querySelectorAll('.situaciones li a').forEach((a, i) => {
  const ver = () => fotos.forEach((f, n) => f.classList.toggle('activa', n === i))
  a.addEventListener('mouseenter', ver); a.addEventListener('focus', ver)
})

// Formulario de muestra: valida y confirma, pero no envia nada
for (const f of document.querySelectorAll('.formulario')) f.addEventListener('submit', ev => {
  ev.preventDefault()
  const falta = [...f.elements].filter(c => c.required && !c.value.trim())
  for (const c of f.elements) if (c.required) c.setAttribute('aria-invalid', falta.includes(c))
  const error = $('.error', f)
  error.hidden = !falta.length
  if (falta.length) { error.textContent = 'Falta completar: ' + falta.map(c => f.querySelector(`label[for="${c.id}"]`).firstChild.textContent.trim().toLowerCase()).join(', ') + '.'; falta[0].focus(); return }
  medir('formulario', $('#f-que', f).value)
  const ok = document.createElement('div')
  ok.className = 'enviado'; ok.tabIndex = -1
  ok.innerHTML = '<h3>Consulta recibida</h3><p>Lo llamo al teléfono que dejó. Si es urgente, use la guardia.</p><p class="nota">Es un prototipo: el mensaje no se envió.</p>'
  f.replaceWith(ok); ok.focus()
})

// Guia de primeras horas
const caja = $('.guia-caja')
if (caja) {
  const preguntas = JSON.parse($('#guia-datos').textContent)
  let r = []
  const aLaVista = () => { if (caja.getBoundingClientRect().top < 90) caja.scrollIntoView({ block: 'start' }) }
  const resultado = () => {
    const [donde, , declaro, abogado] = r
    const ahora = []
    ahora.push(donde === 0 ? 'Confirme con la dependencia que sigue ahí y si está previsto un traslado.' : donde === 1 ? 'Pregunte en qué juzgado o fiscalía está y a qué hora lo van a recibir.' : 'Llame a la comisaría de la zona donde lo vio por última vez y pregunte a dónde fue llevado. Si nadie le informa, dígaselo al abogado: puede reclamarlo ante un juez.')
    ahora.push(declaro === 1 ? 'Averigüe ante quién declaró y si firmó algo. No hace falta que declare de nuevo sin hablar con un abogado.' : 'Si puede hablar con su familiar, dígale que tiene derecho a no declarar hasta reunirse con su abogado.')
    ahora.push(abogado === 0 ? 'Pida un abogado cuanto antes. Si no tiene uno particular, le corresponde un defensor oficial.' : abogado === 1 ? 'El defensor oficial ya puede asistirlo. Si quiere designar a otro abogado, puede hacerlo.' : 'Hable primero con ese abogado. Si busca una segunda opinión, puede pedirla.')
    const texto = 'Hola, detuvieron a un familiar.\n' + preguntas.map((p, i) => `${p.p} ${p.o[r[i]]}.`).join('\n')
    medir('guia_completa')
    const base = $('.fija a:last-child').href.split('?')[0]
    caja.innerHTML = `<h3 tabindex="-1">Qué hacer ahora</h3><ol class="hacer">${ahora.map(a => `<li><p>${a}</p></li>`).join('')}</ol>
      <div class="guia-dos"><div><h4>Tenga a mano</h4><p>Nombre completo y documento de su familiar, lugar de detención y, si lo sabe, número de causa.</p></div><div><h4>Evite</h4><p>Hablar del hecho por teléfono o mensajes, publicar en redes y contactar a la otra parte.</p></div></div>
      <h4>Su mensaje para WhatsApp</h4><pre></pre>
      <div class="fila"><a class="boton" target="_blank" rel="noopener">Enviar por WhatsApp</a><button class="enlace" type="button">Empezar de nuevo</button></div>
      <p class="nota">Es una orientación general y no reemplaza el asesoramiento de un abogado.</p>`
    $('pre', caja).textContent = texto
    $('.boton', caja).href = base + '?text=' + encodeURIComponent(texto)
    $('button', caja).onclick = () => { r = []; mostrar(true) }
    $('h3', caja).focus({ preventScroll: true })
    aLaVista()
  }
  const mostrar = foco => {
    const i = r.length
    if (i === preguntas.length) return resultado()
    const p = preguntas[i]
    caja.innerHTML = `<p class="avance">Pregunta ${i + 1} de ${preguntas.length}</p><h3 tabindex="-1">${p.p}</h3><div class="opciones">${p.o.map((o, n) => `<button type="button" data-n="${n}">${o}</button>`).join('')}</div>${i ? '<button class="enlace" type="button" data-volver>Volver</button>' : ''}`
    if (foco) { $('h3', caja).focus({ preventScroll: true }); aLaVista() }
  }
  caja.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return
    if (b.dataset.n) { r.push(+b.dataset.n); mostrar(true) } else if ('volver' in b.dataset) { r.pop(); mostrar(true) }
  })
  mostrar(false)
}
