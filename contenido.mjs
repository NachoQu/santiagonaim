// Todo lo que se edita del sitio esta aca. Despues: node armar.mjs
// Direccion final del sitio y si Google puede mostrarlo. Con datos de muestra queda en false
export const sitio = { url: 'https://nachoqu.github.io/santiagonaim/', publicado: false, revisado: '2026-12-28' }

export const estudio = {
  nombre: 'Santiago J. Naím',
  bajada: 'Estudio penal',
  matricula: 'C.P.A.C.F. Tº 156 Fº 960',
  // Datos de muestra
  telefono: '11 0000-0000',
  tel: '+5491100000000',
  whatsapp: '', // sin numero, WhatsApp pide elegir a quien mandarlo
  mail: 'consultas@ejemplo.com.ar',
  direccion: 'Tribunales, Ciudad de Buenos Aires',
}

export const situaciones = [
  {
    slug: 'detuvieron-a-un-familiar', img: 'detenido', corto: 'Detuvieron a un familiar',
    alt: 'Una persona mira su teléfono de noche, a oscuras',
    resumen: 'Qué averiguar, qué no decir y cómo hacer que tenga un abogado cuanto antes.',
    titulo: 'Detuvieron a un familiar', seo: 'Familiar detenido: qué hacer | Abogado penalista CABA',
    intro: 'Lo primero es saber dónde está y que no declare sin haber hablado antes con un abogado. Lo demás se ordena después.',
    hacer: [
      ['Averigüe dónde está', 'Pregunte en qué comisaría, alcaidía o dependencia se encuentra y qué fuerza hizo la detención.'],
      ['Pregunte quién interviene', 'Pida el juzgado o la fiscalía a cargo y, si se lo dan, el número de causa.'],
      ['Avise que tiene abogado', 'Dígalo en la dependencia y, si puede hablar con su familiar, repítaselo.'],
      ['Guarde lo que tenga', 'Papeles, mensajes, horarios y nombres de quienes estaban presentes. No los publique ni los reenvíe.'],
    ],
    derechos: ['Saber por qué está detenida.', 'No declarar. Su silencio no puede usarse en su contra.', 'Hablar en privado con un abogado antes de cualquier declaración.', 'Que se avise a un familiar o a una persona de confianza.', 'Recibir atención médica si la necesita.'],
    abogado: 'Ubico a la persona, me presento en la causa y la entrevisto en privado. Después le explico a la familia qué va a pasar y, según el caso, planteo ante el juez su situación de libertad.',
    base: 'Artículo 18 de la Constitución Nacional y artículos 7 y 8 de la Convención Americana sobre Derechos Humanos.',
    preguntas: ['declarar', 'provincia'],
    mensaje: 'Hola, detuvieron a un familiar y necesito hablar con el Dr. Naím.',
  },
  {
    slug: 'me-citaron-a-indagatoria', img: 'indagatoria', corto: 'Me citaron a indagatoria',
    alt: 'Un pasillo amplio con puertas de madera y una ventana al fondo',
    resumen: 'Qué significa la citación y qué conviene preparar antes de presentarse.',
    titulo: 'Me citaron a indagatoria', seo: 'Citación a indagatoria: qué hacer | Abogado penalista CABA',
    intro: 'La indagatoria es el acto en el que se le informa de qué se lo acusa y puede dar su versión. Conviene llegar con la causa leída y una decisión tomada.',
    hacer: [
      ['Lea la citación completa', 'Fije la fecha, la hora, el lugar, el juzgado o la fiscalía y el número de causa.'],
      ['No falte', 'Si tiene un impedimento, su abogado puede plantearlo antes de la fecha.'],
      ['Designe un abogado', 'Con tiempo, puede ver la causa antes del acto.'],
      ['No se comunique con la otra parte', 'Tampoco con testigos. Puede interpretarse mal.'],
    ],
    derechos: ['Conocer el hecho que se le atribuye y las pruebas.', 'Declarar o negarse a hacerlo, sin que eso implique admitir nada.', 'Tener a su abogado presente.', 'Hablar en privado con él antes de empezar.'],
    abogado: 'Leo la causa, le explico de qué lo acusan y definimos juntos si conviene declarar, presentar un escrito o no declarar. Lo acompaño durante todo el acto.',
    base: 'Artículo 18 de la Constitución Nacional. En la Provincia de Buenos Aires el acto equivalente es la declaración del artículo 308 del Código Procesal Penal.',
    preguntas: ['declarar', 'traer'],
    mensaje: 'Hola, me citaron a indagatoria y quiero hacer una consulta.',
  },
  {
    slug: 'recibi-una-notificacion', img: 'notificacion', corto: 'Me llegó una notificación o denuncia',
    alt: 'Dos manos sostienen una hoja sobre una mesa de madera',
    resumen: 'Cómo leerla, qué plazo puede estar corriendo y qué evitar.',
    titulo: 'Me llegó una notificación o denuncia', seo: 'Notificación penal o denuncia: qué hacer | Abogado penalista',
    intro: 'Una notificación no quiere decir que haya una condena ni que vaya a haberla. Sí puede tener un plazo, y por eso conviene revisarla el mismo día.',
    hacer: [
      ['Anote cuándo la recibió', 'Guarde también el sobre: la fecha de entrega puede importar.'],
      ['Identifique quién la envía', 'Puede ser una fiscalía, un juzgado o una comisaría. Verifique que sea auténtica.'],
      ['Fotografíe todas las hojas', 'De los dos lados, con el número de causa legible.'],
      ['No responda por su cuenta', 'Ni por escrito, ni por teléfono, ni a quien lo denunció.'],
    ],
    derechos: ['Saber si hay una causa y en qué carácter lo nombran.', 'Designar un abogado desde el primer momento.', 'Pedir acceso a la causa a través de su defensa.', 'No declarar contra usted mismo.'],
    abogado: 'Verifico en qué estado está la causa, le explico qué le piden y qué plazos corren, y presento lo que corresponda en su nombre.',
    base: 'Artículo 18 de la Constitución Nacional.',
    preguntas: ['traer', 'confidencial'],
    mensaje: 'Hola, recibí una notificación o denuncia y quiero saber qué hacer.',
  },
  {
    slug: 'fui-victima-de-un-delito', img: 'victima', corto: 'Fui víctima de un delito',
    alt: 'Una mano sostiene a otra',
    resumen: 'Cómo denunciar, qué conservar y cómo participar de la causa.',
    titulo: 'Fui víctima de un delito', seo: 'Víctima de un delito: denuncia y querella | Abogado CABA',
    intro: 'La víctima puede ser parte de la causa: proponer pruebas, ser escuchada y pedir que se investigue. No tiene que limitarse a esperar.',
    aviso: 'Si está en peligro en este momento, llame al 911.',
    hacer: [
      ['Póngase a salvo', 'Si hay lesiones, vaya a una guardia médica y pida constancia de la atención.'],
      ['Conserve las pruebas', 'Mensajes, fotos, ropa, comprobantes. No borre conversaciones, aunque le resulten dolorosas.'],
      ['Haga la denuncia', 'Puede hacerla en una fiscalía o una comisaría. Pida una copia.'],
      ['Anote lo que recuerda', 'Fechas, lugares y personas, mientras lo tiene presente.'],
    ],
    derechos: ['Recibir un trato digno y que se respete su intimidad.', 'Ser informada sobre la marcha de la causa.', 'Ser escuchada antes de decisiones importantes.', 'Pedir medidas de protección.', 'Participar como querellante o particular damnificado.'],
    abogado: 'Preparo la denuncia o la querella, propongo medidas de prueba y sigo la causa para que no quede quieta. Le aviso qué viene en cada etapa.',
    base: 'Ley 27.372 de Derechos y Garantías de las Personas Víctimas de Delitos.',
    preguntas: ['querella', 'confidencial'],
    mensaje: 'Hola, fui víctima de un delito y quiero hacer una consulta.',
  },
  {
    slug: 'quiero-cambiar-de-abogado', img: 'cambio', corto: 'Quiero cambiar de abogado',
    alt: 'Dos personas conversan frente a frente en una mesa',
    resumen: 'Cómo se hace el cambio y qué pasa con lo que ya está en curso.',
    titulo: 'Quiero cambiar de abogado', seo: 'Cambiar de abogado en una causa penal | CABA y PBA',
    intro: 'Puede cambiar de defensor durante la causa. Lo importante es hacerlo de manera ordenada, sin dejar plazos sin cubrir.',
    hacer: [
      ['Reúna lo que tenga', 'Número de causa, juzgado o fiscalía y copias de lo presentado.'],
      ['Mire las fechas próximas', 'Si hay una audiencia o un plazo cercano, dígalo en el primer contacto.'],
      ['Revise lo acordado', 'Qué pactó con su abogado actual sobre honorarios y qué queda pendiente.'],
      ['No quede sin defensa', 'Conviene que el nuevo abogado esté designado antes de cerrar la relación anterior.'],
    ],
    derechos: ['Elegir un abogado de su confianza.', 'Pedir la documentación de su causa.', 'Recibir una explicación clara de cómo está hoy.'],
    abogado: 'Reviso la causa y le doy mi opinión sobre su estado. Si decide avanzar, presento la designación y retomo los plazos en curso.',
    base: 'Artículo 8.2 de la Convención Americana sobre Derechos Humanos: derecho a elegir defensor.',
    preguntas: ['honorarios', 'traer'],
    mensaje: 'Hola, tengo una causa en curso y quiero evaluar un cambio de abogado.',
  },
  {
    slug: 'mi-empresa-enfrenta-una-causa', img: 'empresa', corto: 'Mi empresa enfrenta una causa penal',
    alt: 'Un edificio de oficinas de noche, con un piso iluminado',
    resumen: 'Qué ordenar puertas adentro y quién debería hablar en nombre de la empresa.',
    titulo: 'Mi empresa enfrenta una causa penal', seo: 'Causa penal contra una empresa | Abogado penalista CABA',
    intro: 'Una causa puede alcanzar a la empresa, a sus directivos o a ambos, y sus intereses no siempre coinciden. Lo primero es ordenar la información y quién habla.',
    hacer: [
      ['Defina un único interlocutor', 'Una sola persona recibe las novedades y habla con el abogado.'],
      ['Conserve la documentación', 'Suspenda cualquier eliminación de archivos, correos o registros relacionados.'],
      ['Si hay un allanamiento', 'Pida ver la orden, no obstaculice y anote qué se llevan.'],
      ['Cuide la comunicación interna', 'Evite explicar el tema por mail o en grupos de mensajes.'],
    ],
    derechos: ['Que cada directivo tenga su propia defensa si hace falta.', 'Conocer el alcance de una orden de allanamiento.', 'Recibir copia del acta de lo secuestrado.', 'Que lo conversado con el abogado sea confidencial.'],
    abogado: 'Evalúo el riesgo para la empresa y para cada persona, coordino con sus asesores habituales y propongo una estrategia al directorio.',
    base: 'Ley 27.401 de Responsabilidad Penal de las Personas Jurídicas, para los delitos que esa ley alcanza.',
    preguntas: ['honorarios', 'confidencial'],
    mensaje: 'Hola, quiero solicitar una reunión por un tema de mi empresa.',
  },
]

// Tiempos y condiciones de ejemplo: los confirma Santiago
export const llamada = {
  pasos: [
    ['Atiendo yo', 'La guardia no pasa por una central. Habla directamente con el abogado que va a llevar el caso.'],
    ['Le hago tres preguntas', 'Qué pasó, dónde está la persona y si ya declaró. No hace falta que cuente todo por teléfono.'],
    ['Le digo qué hacer hoy', 'Qué es urgente, qué puede esperar y qué conviene no hacer hasta que nos veamos.'],
    ['Usted decide', 'Si quiere que tome el caso, acordamos los honorarios por escrito antes de empezar.'],
  ],
  condiciones: [
    ['Guardia', 'Las 24 horas, todos los días'],
    ['WhatsApp', 'Respuesta en menos de 30 minutos'],
    ['Primera llamada', 'Sin cargo'],
    ['Reunión', 'Dentro de las 48 horas'],
  ],
}

export const preguntas = {
  quien: ['¿Qué hace un abogado penalista?', 'Defiende a quien está acusado de un delito o representa a la víctima como querellante. Interviene desde la denuncia o la detención hasta el juicio y los recursos.'],
  cuando: ['¿Cuándo conviene llamar a un abogado penalista?', 'Antes de declarar o de responder una citación. También ante una detención, un allanamiento o una denuncia, para saber qué plazos corren.'],
  zona: ['¿En qué zonas trabaja Santiago J. Naím?', 'En la Ciudad de Buenos Aires y en zona norte. Interviene en los fueros nacional y federal, y en el fuero penal de la Provincia de Buenos Aires.'],
  traer: ['¿Qué necesito para la primera consulta?', 'Nada en especial. Si tiene una citación, una notificación o un número de causa, téngalo a mano.'],
  confidencial: ['¿La consulta es confidencial?', 'Sí. Lo que le cuenta a un abogado está protegido por el secreto profesional, aunque después decida no contratarlo.'],
  declarar: ['¿Puedo negarme a declarar?', 'Sí. Nadie está obligado a declarar contra sí mismo y negarse no implica admitir nada. Conviene decidirlo con su abogado.'],
  querella: ['¿Qué diferencia hay entre defensa y querella?', 'La defensa asiste a quien está acusado. La querella representa a la víctima dentro de la causa. Trabajo en los dos lados, nunca en la misma causa.'],
  provincia: ['¿Atiende en la Provincia de Buenos Aires?', 'Sí, además de los fueros nacional y federal en la Ciudad. En el primer contacto confirmamos la jurisdicción.'],
  honorarios: ['¿Cómo se acuerdan los honorarios?', 'Después de entender el caso y antes de empezar, por escrito y con el alcance del trabajo detallado.'],
}

// Datos de ejemplo, salvo la matricula: los reemplaza Santiago
export const recorrido = [
  ['Formación', 'Abogado, Universidad de Buenos Aires', 'Especialización en Derecho Penal'],
  ['Fiscalía', 'Ministerio Público Fiscal', 'Fiscalía en lo Criminal y Correccional'],
  ['Hoy', 'Práctica independiente en defensa y querella', 'CABA y Provincia de Buenos Aires'],
  ['Docencia', 'Derecho Procesal Penal', 'Artículos sobre prueba y garantías'],
  ['Matrícula', 'C.P.A.C.F.', 'Tº 156 Fº 960'],
]

// Guia de primeras horas: solo opciones cerradas, sin nombres ni detalles del hecho
export const guia = [
  { id: 'donde', p: '¿Sabe dónde está su familiar?', o: ['Sí, en una comisaría o alcaidía', 'Lo llevaron a tribunales', 'No sé dónde está'] },
  { id: 'cuando', p: '¿Cuándo fue la detención?', o: ['Hace unas horas', 'Ayer', 'Hace más de un día'] },
  { id: 'declaro', p: '¿Ya declaró?', o: ['No', 'Sí', 'No lo sé'] },
  { id: 'abogado', p: '¿Tiene abogado?', o: ['No', 'Defensor oficial', 'Sí, particular'] },
]
