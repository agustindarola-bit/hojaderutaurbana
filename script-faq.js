/**
 * Hoja de Ruta - FSOC UBA
 * script-faq.js - Guía de Supervivencia y Preguntas Frecuentes (FAQs)
 * Hecho por estudiantes para estudiantes · Urbana! Sociales
 */
(function () {
  'use strict';

  const BLOCKS = [
    { id: 'inscripciones', label: 'Inscripciones y SIU Guaraní', icon: '🗓️' },
    { id: 'cursada', label: 'Correlatividades, Teóricos y Finales', icon: '📚' },
    { id: 'orientado', label: 'Ciclo Orientado (CP)', icon: '🧭' },
    { id: 'cursada-finales', label: 'Cursada, Idiomas y Verano', icon: '🎯' },
    { id: 'tramites', label: 'Trámites, Paros y Vida Académica', icon: '🏛️' },
    { id: 'comu', label: 'Específicas Comunicación', icon: '📣' },
    { id: 'rt', label: 'Específicas Relaciones del Trabajo', icon: '💼' }
  ];

  const KIND_LABELS = {
    reglamento: { label: 'Reglamento / SIU', cls: 'faq-kind-reglamento' },
    experiencia: { label: 'Experiencia estudiantil', cls: 'faq-kind-experiencia' },
    tramite: { label: 'Trámite / Gestión', cls: 'faq-kind-tramite' }
  };

  const SCOPE_LABELS = {
    fsoc: { label: '🌐 Toda FSOC (CP · Comu · RT)', short: 'Toda FSOC' },
    cp: { label: '🏛️ Ciencia Política', short: 'Solo CP' },
    comu: { label: '📣 Comunicación', short: 'Solo Comu' },
    rt: { label: '💼 Relaciones del Trabajo', short: 'Solo RT' }
  };

  const FAQ_DATABASE = [
    // ── 1. INSCRIPCIONES, SIU GUARANÍ Y TOPE DE MATERIAS ──
    {
      id: 'preinscripcion-cbc',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: '¿Qué documentos necesito para la preinscripción desde el CBC y cómo pido el analítico del CBC?',
      answer: `<ul>
        <li><strong>Preinscripción a Sociales:</strong> Enviá por mail a <code>ingresantescbc@sociales.uba.ar</code>: (1) la <strong>declaración jurada online</strong> completada en <a href="http://preinscripcion.sociales.uba.ar/" target="_blank" rel="noopener">preinscripcion.sociales.uba.ar</a>, (2) <strong>foto del DNI</strong> (ambos lados) y (3) si ya la tenés, la certificación del título secundario legalizado (en esta instancia no es obligatoria).</li>
        <li><strong>Certificado analítico del CBC:</strong> Se gestiona por <strong>TAD-UBA</strong> (<a href="https://tramitesadistancia.uba.ar/tramitesadistancia/tad-publico" target="_blank" rel="noopener">tramitesadistancia.uba.ar</a>) ingresando con tu DNI → <em>Categoría: CBC</em> → <em>Solicitud de certificado académico al CBC</em>.</li>
      </ul>`
    },
    {
      id: 'usuario-siu-campus',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: '¿Cuál es mi usuario y contraseña inicial del SIU Guaraní y del Campus Virtual?',
      answer: `<ul>
        <li><strong>SIU Guaraní (<a href="http://guarani.sociales.uba.ar/" target="_blank" rel="noopener">guarani.sociales.uba.ar</a>):</strong> Tu usuario es tu <strong>DNI sin puntos</strong>. Si todavía no la modificaste, la contraseña inicial es la misma que tu usuario (tu DNI sin puntos).</li>
        <li><strong>Campus Virtual (<a href="https://campus.sociales.uba.ar" target="_blank" rel="noopener">campus.sociales.uba.ar</a>):</strong> Se ingresa con <strong>el mismo usuario y contraseña que el SIU Guaraní</strong>.</li>
      </ul>`
    },
    {
      id: 'como-encontrar-aula',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: '¿Cómo encuentro el aula donde curso, qué significan las letras/números y cómo identifico el teórico?',
      answer: `<p>En el SIU Guaraní → <strong>Oferta Académica</strong> buscás tu comisión y mirás el código del aula (2 letras + 3 números):</p>
      <ul>
        <li><strong>Las 2 letras indican el ala del edificio:</strong> <code>SG</code> = Santiago del Estero · <code>HU</code> = Humberto Primo · <code>SJ</code> = San José.</li>
        <li><strong>El 1.º número indica el piso</strong> (<code>1</code>, <code>2</code>, <code>3</code> o <code>4</code>) y los <strong>últimos 2 números</strong> el número de aula (ej. <code>SG114</code> = ala Santiago del Estero, piso 1, aula 14).</li>
        <li><strong>Teóricos vs. prácticos:</strong> En el SIU, los <strong>teóricos</strong> se identifican con el <strong>número 9</strong>.</li>
      </ul>`
    },
    {
      id: 'llamados-siu',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: true,
      question: '¿Cómo funcionan los llamados de inscripción y a qué hora abren?',
      answer: `<p>Hay <strong>3 instancias de inscripción</strong> (1.º llamado, 2.º llamado y 3.º llamado o <em>remanentes</em>), y todas abren a las <strong>10:00 hs</strong>.</p>
      <ul>
        <li><strong>1.º y 2.º llamado:</strong> No son por orden de llegada (todas las solicitudes quedan pendientes hasta el procesamiento; no hace falta entrar a las 10:00 en punto si colapsa el SIU).</li>
        <li><strong>3.º llamado (remanentes):</strong> Es de <strong>asignación automática por orden de llegada</strong> sobre los cupos que quedaron libres.</li>
        <li><strong>Reclamos:</strong> Si después del 3.º llamado no pudiste quedar inscripto/a, se habilita un período de reclamos vía SIU (donde podés alegar, por ejemplo, que te faltan pocas materias para recibirte o errores de sistema).</li>
      </ul>`,
      tip: 'Si quedás afuera de una troncal que te traba la cursada, usá el período de reclamos por SIU apenas termine remanentes y revisá las fechas del Calendario Académico.'
    },
    {
      id: 'asignacion-prioritaria',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: '¿Existe una asignación prioritaria?',
      answer: `<p>Sí. Se solicita antes del primer llamado por motivos específicos: <strong>distancia, trabajo, embarazo, crianza o discapacidad</strong>.</p>
      <p>Estar por recibirse <strong>no otorga asignación prioritaria formal previa</strong>, aunque sí se puede invocar en el período de reclamos y puede influir en el algoritmo de asignación.</p>`,
      tip: 'Presentá la documentación respaldatoria (certificado laboral, partida, etc.) en la ventana que fija Alumnos antes de cada inscripción.'
    },
    {
      id: 'tope-materias',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: true,
      question: '¿Cuántas materias se pueden cursar por cuatrimestre o por año? ¿Cuentan los idiomas?',
      answer: `<ul>
        <li><strong>Qué NO cuenta en el tope:</strong> Los <strong>idiomas</strong> (podés cursar 1 nivel por cuatrimestre aparte) y las materias rendidas o cursadas en condición de <strong>libre</strong>.</li>
        <li><strong>Qué cuenta:</strong> Obligatorias, electivas/optativas, seminarios y talleres.</li>
      </ul>`,
      careerExtra: {
        cp: '<p><strong>Tope en Ciencia Política:</strong> Hasta <strong>7 asignaturas por año calendario</strong> (máximo <strong>4 por cuatrimestre</strong>, suele distribuirse 4 y 3) + 1 nivel de idioma por cuatrimestre.</p>',
        comu: '<p><strong>Tope en Ciencias de la Comunicación:</strong> Hasta <strong>4 materias por cuatrimestre</strong> + 1 nivel de idioma por cuatrimestre.</p>',
        rt: '<p><strong>Tope en Relaciones del Trabajo:</strong> Hasta <strong>7 asignaturas por año calendario</strong> (máximo <strong>4 por cuatrimestre</strong>, suele distribuirse 4 y 3) + 1 nivel de idioma por cuatrimestre.</p>'
      }
    },
    {
      id: 'superposicion-siu',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: '¿Por qué el SIU no me deja anotarme a dos materias que se superponen?',
      answer: `<p>El SIU <strong>no permite superponer prácticos entre sí</strong>, ni materias <strong>teórico-prácticas (T/P)</strong> entre sí o con prácticos.</p>
      <p>Sí se permite superponer <strong>teóricos entre sí</strong> o <strong>teóricos con prácticos</strong>.</p>`,
      careerExtra: {
        cp: '<p>En <strong>Ciencia Política</strong>, las electivas, los talleres, los seminarios y <em>Teoría y Derecho Constitucional</em> suelen figurar como T/P.</p>'
      }
    },
    {
      id: 'superposicion-rechazo',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'experiencia',
      featured: false,
      question: '¿Qué hago si se me superponen horarios o me rechazaron la materia?',
      answer: `<ol>
        <li>Probar en el <strong>2.º llamado</strong>, en <strong>remanentes</strong> (3.º llamado) o hacer el <strong>reclamo vía SIU</strong>.</li>
        <li>Si no hay otro horario compatible, <strong>escribirle por mail a la cátedra</strong> para consultar si podés cursar <strong>de oyente</strong> y luego anotarte en mesa de final como <strong>libre</strong> para que te carguen la nota (según cada cátedra).</li>
        <li>Otra alternativa usada cuando hay varias comisiones es anotarse en un horario libre en el SIU y pedirle al docente cursar en otro horario.</li>
      </ol>`,
      careerExtra: {
        cp: '<p><em>En CP:</em> cátedras como <em>Thwaites Rey</em>, <em>Filo Naishtat</em>, <em>Pol. Latam Bavastro</em> o <em>Casal/Salcedo</em> suelen ser flexibles para cursar de oyente; en cambio <em>Toer-Montero</em> o <em>Estévez</em> suelen ser más cerradas.</p>'
      }
    },
    {
      id: 'campus-classroom',
      block: 'inscripciones',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: '¿Qué pasa si ya tengo una materia en el Campus pero me rechazaron en el SIU, o no me aparece el aula?',
      answer: `<ul>
        <li>A veces aparecen materias en el Campus Virtual por error o desfase de sincronización: la única inscripción válida es la que figura como <strong>"Activa"</strong> en <em>Mis Inscripciones</em> del SIU.</li>
        <li>Si estás inscripto/a en el SIU y no ves el aula en el Campus: verificá estar entrando al <strong>Campus nuevo</strong> (<code>campus.sociales.uba.ar</code>), fijate si la cátedra usa <strong>Google Classroom</strong> en su lugar, o generá un ticket en Soporte Técnico / Sistemas (<a href="https://solicitudesyconsultas.sociales.uba.ar" target="_blank" rel="noopener">solicitudesyconsultas.sociales.uba.ar</a>).</li>
      </ul>`,
      careerExtra: {
        cp: '<p>En CP, por ejemplo, la cátedra <em>Estévez</em> suele usar Google Classroom en lugar del Campus.</p>'
      }
    },

    // ── 2. CORRELATIVIDADES, TEÓRICOS Y CONDICIÓN DE CURSADA ──
    {
      id: 'correlativas-cursar',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: true,
      question: '¿Para cursar una materia necesito tener el final aprobado de la correlativa o alcanza con tenerla regularizada?',
      answer: `<ul>
        <li><strong>Materias obligatorias correlativas entre sí:</strong> Alcanza con tener la previa <strong>regularizada</strong> para poder cursar la siguiente.</li>
        <li><strong>Notas y finales:</strong> Si <strong>promocionás</strong> la materia posterior, te cargan la nota en el SIU aunque debas el final de la previa. Si vas a <strong>final</strong>, el SIU no te dejará anotarte al final de la materia posterior hasta que hayas aprobado el final de la correlativa previa.</li>
      </ul>`,
      careerExtra: {
        cp: `<ul>
          <li><strong>Ejemplos en CP:</strong> Podés cursar <em>Política Argentina</em> teniendo <em>SPC</em> regularizada, o <em>OP</em> teniendo <em>Sociología Política</em> regularizada.</li>
          <li><strong>Electivas y Talleres de orientación (CP):</strong> Exigen obligatoriamente tener <strong>12 materias aprobadas</strong> y la <strong>cabecera de la orientación aprobada</strong> (con final o promoción; regularizada <strong>no</strong> alcanza).</li>
        </ul>`,
        comu: '<p><strong>Ciclo Orientado (Comu):</strong> Para entrar necesitás 10 materias y 2 talleres aprobados + PPP I acreditada.</p>',
        rt: '<p><strong>Optativas (RT):</strong> Para cursar las 2 optativas necesitás no adeudar más de 5 materias del Ciclo Obligatorio.</p>'
      }
    },
    {
      id: 'notas-recuperatorios-redondeo',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: true,
      question: '¿Cómo se promociona, cuántos parciales se pueden recuperar y cómo se redondean las notas?',
      answer: `<ul>
        <li><strong>Modalidades de aprobación:</strong> (1) <em>Promoción sin final:</em> necesitás <strong>7 o más</strong> en cada evaluación (si sacás entre 4 y 6,49 en una instancia, pasás a final); (2) <em>Con final obligatorio:</em> <strong>4 o más</strong> en cada parcial; (3) <em>Con trabajo final obligatorio</em>. En materias promocionales (<strong>Art. 42</strong>), ambos parciales deben ser escritos y al menos uno individual.</li>
        <li><strong>Recuperatorios:</strong> Si sacás menos de 4 en un parcial podés recuperarlo. <strong>En todas las modalidades solo se puede recuperar un (1) parcial:</strong> si desaprobás más de una instancia parcial perdés la regularidad.</li>
        <li><strong>Redondeo de promedios (Art. 36):</strong> Entre <code>0,01</code> y <code>0,49</code> redondea <strong>para abajo</strong>; entre <code>0,50</code> y <code>0,99</code> redondea <strong>para arriba</strong>. <strong>Excepción clave:</strong> cualquier nota entre <code>3,01</code> y <code>3,99</code> redondea <strong>siempre para abajo</strong> (un 3,50 o 3,90 no sube a 4).</li>
      </ul>`
    },
    {
      id: 'teoricos-obligatorios',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: '¿Es obligatorio ir a los teóricos? ¿Me pueden quitar la promoción si falto?',
      answer: `<p>Por reglamento académico, <strong>los teóricos no son obligatorios</strong>: no pueden quitarte la regularidad ni la promoción por inasistencia a teóricos, incluso si alguna cátedra pasa una lista simbólica.</p>`
    },
    {
      id: 'parciales-mismo-dia',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: 'Si tengo dos parciales el mismo día, ¿pierdo la promoción?',
      answer: `<p>No. Tenés derecho a rendir uno de los dos en fecha de <strong>recuperatorio/complementario</strong> sin perder la promoción, avisando previamente a una de las cátedras y presentando el certificado de examen de la que rendiste ese día.</p>`
    },
    {
      id: 'ausente-final',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: true,
      question: '¿Qué pasa si me anoto a un final y no me presento? ¿Pierdo intentos?',
      answer: `<p>No. En el acta figura como <strong>ausente</strong> y <strong>no consume</strong> ninguno de los <strong>3 intentos</strong> que tenés mientras dura la regularidad (2 años académicos consecutivos / 11 turnos).</p>
      <p>Solo perdés la regularidad si desaprobás 3 veces o si vencen los 11 turnos sin rendir.</p>`,
      tip: 'Para mantener la regularidad en FSOC (Arts. 21 y 26), debés aprobar al menos 2 materias cada 2 años académicos consecutivos. Si la perdés, la reincorporación se tramita en cualquier momento del año.'
    },
    {
      id: 'finales-reglamento-fsoc',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: '¿En qué meses hay mesas de final, qué llevo para rendir y cómo es un final regular vs. libre?',
      answer: `<ul>
        <li><strong>Turnos de examen:</strong> Hay 5 turnos al año — <strong>Febrero, Mayo, Julio, Octubre y Diciembre</strong> (inscripción previa por SIU Guaraní).</li>
        <li><strong>Acreditar identidad (Art. 64):</strong> Debés presentarte con <strong>DNI, Libreta Universitaria o Pasaporte</strong>.</li>
        <li><strong>Final regular (Art. 56):</strong> Puede ser <strong>oral o escrito, pero no ambas</strong> instancias juntas.</li>
        <li><strong>Examen libre (Art. 55):</strong> Consta primero de una instancia <strong>escrita eliminatoria</strong> y luego una instancia <strong>oral</strong>.</li>
      </ul>`
    },
    {
      id: 'derechos-catedras-reglamento',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: '¿Qué derechos tengo frente a las cátedras (fechas de parciales, cambios de horario, certificados y reclamos)?',
      answer: `<ul>
        <li><strong>Reglas claras antes de anotarse (Art. 6):</strong> Las cátedras deben informar la modalidad de cursada y evaluación antes de cada inscripción.</li>
        <li><strong>Fechas prohibidas (Arts. 30, 46 y 58):</strong> No se pueden tomar exámenes en la <strong>semana de elecciones obligatorias</strong> ni parciales durante las <strong>fechas de llamado a final</strong>.</li>
        <li><strong>Cambio de horario de parcial (Art. 45):</strong> Si la cátedra acuerda otra fecha u horario con la mayoría, quienes no puedan asistir tienen derecho a rendir en el día y horario original del curso.</li>
        <li><strong>Certificado si se suspende el examen (Art. 46):</strong> Aunque el examen se suspenda, el docente debe expedir igual el certificado para el trabajo si lo pedís.</li>
        <li><strong>Plazo de reclamo de notas (Art. 34):</strong> Tenés hasta <strong>4 cuatrimestres</strong> para reclamar una nota errónea, no cargada o problemas de regularidad.</li>
      </ul>`
    },
    {
      id: 'libre-baja-regular',
      block: 'cursada',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: '¿Qué significa que una materia figure "Libre" en Regularidades o cómo hago para volver a cursarla si debo el final?',
      answer: `<ul>
        <li>Si figura <strong>Libre</strong>, significa que abandonaste la cursada, quedaste libre por faltas o faltó cargar una nota (si la regularizaste bien, reclamá a la cátedra para rectificar acta).</li>
        <li>Si tenés una materia <strong>regularizada</strong> y querés volver a cursarla o rendirla libre antes de que se venza, tenés que pedir la <strong>baja de materia regular</strong> enviando un mail a <code>estudiantesgrado@sociales.uba.ar</code> (asunto: <code>BAJA DE MATERIA REGULAR</code>, con nombre completo, foto de DNI ambos lados, nombre/código de materia y cuatrimestre de cursada; según un testimonio estudiantil, debe haber pasado al menos 1 año desde la regularización).</li>
      </ul>`
    },
    {
      id: 'simultaneidad-equivalencias',
      block: 'tramites',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: 'Quiero hacer otra carrera en Sociales (Simultaneidad), ¿cómo hago con las equivalencias?',
      answer: `<p>El trámite de <strong>Pase y Simultaneidad de Carrera</strong> se inicia de forma digital a través de <strong>Trámites a Distancia de la UBA (TAD-UBA)</strong> seleccionando la opción correspondiente a Sociales.</p>
      <p>Al hacer simultaneidad entre carreras de Sociales UBA, las 6 materias del CBC se acreditan automáticamente. Para materias propias de la facultad (por ejemplo, acreditar <em>Sociología</em> o <em>Economía</em>), debés solicitar el trámite de <strong>Equivalencias Internas</strong> vía TAD-UBA una vez aprobada la simultaneidad, adjuntando programas y certificado analítico parcial.</p>`,
      tip: 'No generes solicitudes duplicadas en TAD-UBA si ves demoras: eso crea expedientes paralelos y retrasa la resolución en Alumnos.'
    },

    // ── 3. CICLO ORIENTADO (CP) ──
    {
      id: 'cabeceras-orientacion',
      block: 'orientado',
      scope: 'cp',
      kind: 'reglamento',
      featured: false,
      question: '¿Cuáles son las cabeceras de cada orientación en Ciencia Política?',
      answer: `<ul>
        <li><strong>Administración y Políticas Públicas</strong> → <em>Estado, Administración y Políticas Públicas (EAyPP)</em></li>
        <li><strong>Teoría Política Contemporánea</strong> → <em>Teoría Política</em></li>
        <li><strong>Sistemas Políticos Comparados</strong> → <em>Política Comparada</em></li>
        <li><strong>Política Latinoamericana</strong> → <em>Política Latinoamericana</em></li>
        <li><strong>Opinión Pública</strong> → <em>Opinión Pública y Análisis Político</em></li>
        <li><strong>Teoría de las Relaciones Internacionales</strong> → <em>Relaciones Internacionales</em></li>
      </ul>`
    },
    {
      id: 'cantidad-electivas-talleres',
      block: 'orientado',
      scope: 'cp',
      kind: 'reglamento',
      featured: false,
      question: '¿Cuántas electivas, seminarios y talleres hay que hacer? ¿Se pueden reemplazar entre sí?',
      answer: `<p>El plan exige <strong>2 electivas</strong> (6 hs semanales), <strong>2 seminarios</strong> (4 hs semanales) y <strong>1 taller de orientación</strong>.</p>
      <ul>
        <li>Podés hacer <strong>3 electivas y 1 seminario</strong>, pero <strong>no podés hacer 3 seminarios y 1 electiva</strong> (porque los seminarios tienen menor carga horaria).</li>
        <li>Solo se puede cursar <strong>1 taller</strong> para la orientación.</li>
        <li>No hace falta haber cursado las electivas antes de hacer el taller (con tener aprobada la cabecera ya podés cursar el taller).</li>
      </ul>`
    },
    {
      id: 'regla-seminarios',
      block: 'orientado',
      scope: 'cp',
      kind: 'reglamento',
      featured: false,
      question: '¿Para los seminarios de CP también necesito tener aprobada la cabecera?',
      answer: `<p>Cada seminario pertenece a hasta 3 orientaciones. Reglamentariamente deberías tener aprobada la cabecera de al menos una de ellas, pero en la práctica el SIU suele dejar inscribirse únicamente con las <strong>12 materias aprobadas</strong> ("regla de oro: si el SIU te deja anotarte, cursala").</p>
      <p><strong>Excepciones:</strong> Los seminarios de <em>CIRFFEM</em>, <em>CIRTFAM</em>, <em>Cultura para la Paz (Pérez Esquivel)</em> y las materias cursadas en otras carreras por <strong>Resolución 841/85</strong> solo piden 12 aprobadas y <strong>no suman para orientación</strong>.</p>`
    },
    {
      id: 'titulo-orientacion',
      block: 'orientado',
      scope: 'cp',
      kind: 'tramite',
      featured: false,
      question: '¿El título de Ciencia Política dice la orientación que elegí?',
      answer: `<p>No. El diploma dice <strong>Licenciatura en Ciencia Política</strong>. Si cursaste las 2 electivas, los 2 seminarios y el taller dentro de la <strong>misma orientación</strong>, una vez que tengas el título podés solicitar en la dirección de la carrera un <strong>certificado adicional</strong> que acredite la orientación.</p>`
    },
    {
      id: 'cp-orientacion-opcional',
      block: 'orientado',
      scope: 'cp',
      kind: 'reglamento',
      featured: false,
      question: '¿Es obligatorio hacer todas las electivas, seminarios y el taller de la misma orientación para recibirse?',
      answer: `<p>No. Si cursás materias de distintas orientaciones ("popurrí") <strong>igual te recibís</strong> de Licenciado/a en Ciencia Política.</p>
      <p>Elegir y completar todo dentro de una misma orientación (2 electivas + 2 seminarios + 1 taller) solo es necesario si querés solicitar el <strong>certificado adicional</strong> que acredita esa especialidad.</p>`
    },
    {
      id: 'carga-horaria-real',
      block: 'orientado',
      scope: 'cp',
      kind: 'experiencia',
      featured: false,
      question: 'En las electivas o talleres de 6 hs semanales (ej. sábados o 2 días), ¿se cursa todo el horario?',
      answer: `<p>En muchos casos <strong>no</strong>:</p>
      <ul>
        <li><strong>Gobierno Local (Bouzada):</strong> Figura viernes + sábado, pero <strong>solo se cursa el viernes</strong> (el sábado figura para cumplir las 6 hs formales del plan).</li>
        <li><strong>Elecciones y Partidos Políticos (Mocca):</strong> Dura 2 a 3 horas reales (no hasta las 17 hs).</li>
        <li><strong>Taller de OP (Moscoso):</strong> Figura sábados 9 a 15 hs, pero cursa aprox. <strong>9:30 a 13 hs</strong>.</li>
        <li><strong>Taller de OP (Beaudoux, 2.ºC):</strong> Jueves todas las semanas y viernes semana por medio.</li>
        <li><strong>Taller de EAyPP (Campos Ríos):</strong> A veces se cursa presencial 1 sola vez por semana.</li>
        <li><strong>Teorías sobre el Poder (Nosetto):</strong> En 2025 tuvo lunes virtual (exposiciones cortas) + viernes presencial; en 2026 figuró viernes 16–22 hs (según el cuatrimestre usan casi todo el bloque con recreo o cortan antes).</li>
      </ul>`
    },

    // ── 4. COMBINACIONES, FINALES, IDIOMAS Y VERANO ──
    {
      id: 'cp-primer-cuatrimestre',
      block: 'cursada-finales',
      scope: 'cp',
      kind: 'experiencia',
      featured: false,
      question: '¿Con qué materias conviene arrancar el primer cuatrimestre después del CBC en Ciencia Política?',
      answer: `<p>Lo ideal es arrancar con <strong>Teoría Política y Social I (Teo I)</strong> y <strong>Fundamentos de Ciencia Política I</strong>, que son las que más correlativas abren y mejor introducen a la carrera.</p>
      <p>Si querés sumar una tercera materia más liviana, podés elegir <strong>Economía</strong> o <strong>Teoría y Derecho Constitucional</strong> (no tienen correlativas). Conviene evitar cursar <em>Filosofía y Métodos</em> en tu primer cuatrimestre junto con <em>Teo I</em>.</p>`
    },
    {
      id: 'combinaciones-materias',
      block: 'cursada-finales',
      scope: 'cp',
      kind: 'experiencia',
      featured: false,
      question: '¿Qué combinaciones de materias recomiendan (y cuáles evitar) en Ciencia Política?',
      answer: `<ul>
        <li><strong>Regla general recomendada:</strong> Combinar <strong>2 materias pesadas + 1 liviana</strong> (como <em>Economía</em> o <em>Teoría y Derecho Constitucional</em>, que sirven de comodín). <em>Metodología I</em> y <em>Metodología II</em> también se combinan bien porque tienen poca lectura y son más prácticas.</li>
        <li><strong>Combinaciones viables:</strong> <em>Teo Socio + SocioPol</em>; <em>Historia Argentina + Teo Socio (o Metodología II)</em>; <em>RRII + Historia Argentina</em>; <em>RRII + Admin y PP</em>; <em>SPC (Leiras) + Pol. Latam (Bavastro)</em> (comparten autores en la 1.ª parte).</li>
        <li><strong>Combinaciones muy pesadas (evitar si trabajás):</strong> <em>Filo y Métodos + Historia Contemporánea + Teoría Sociológica</em> juntas; <em>TPC + SPC + OP</em> juntas; <em>Pol. Arg (Tonelli) + OP (Amadeo) + TPC + Pol. Latam</em> las cuatro a la vez.</li>
        <li><strong>Orden estratégico sugerido:</strong> Priorizar las materias que más correlativas abren (<em>Filo y Métodos → Método I; Teo Socio → TPC; Historia Contemporánea → SocioPol; SPC → Política Argentina</em>). En historias, recomiendan seguir el orden cronológico: <em>Contemporánea → Latinoamericana → Argentina</em>.</li>
      </ul>`
    },
    {
      id: 'finales-modalidad',
      block: 'cursada-finales',
      scope: 'cp',
      kind: 'experiencia',
      featured: false,
      question: '¿Cómo son los exámenes finales en general? ¿Se puede preparar un tema?',
      answer: `<p>En la mayoría de las obligatorias los finales son <strong>orales</strong> y permiten (o recomiendan) <strong>preparar un tema</strong> que atraviese varias unidades/autores, tras lo cual los docentes hacen preguntas del resto del programa. Excepciones y particularidades clave:</p>
      <ul>
        <li><strong>Escritos siempre o según el caso:</strong> <em>Economía (Venancio)</em>, <em>Metodología I (Tesio)</em>, <em>Metodología II (Rotman y Cabrera)</em>, <em>Administración (Estévez</em> — choice, y oral solo si sacás menos de 6), <em>Teoría Sociológica (Dufour</em> — escrito si hay muchos inscriptos, oral si son pocos).</li>
        <li><strong>Con sorteo de tema/tópico o cita:</strong> <em>Historia Contemporánea (De Privitellio y Pedrosa</em> — te dan un eje/texto y ~20 minutos para prepararlo antes de pasar); <em>Filosofía (Naishtat</em> — suelen dar lista de tópicos para elegir uno y cruzar los 4 autores, o mostrar citas textuales; exigen saber exactamente en qué texto está cada idea).</li>
        <li><strong>No es por tema libre:</strong> <em>Historia Latinoamericana (Paz</em> — toman unidades 1 a 7, aunque podés intentar arrancar con un texto; evitar rendir con Paz si es posible).</li>
        <li><strong>Especialmente exigentes en final:</strong> <em>Historia Contemporánea (Pedrosa)</em>, <em>Administración (Thwaites Rey)</em>, <em>TPC (Tirenni)</em>, <em>Política Argentina (Tonelli)</em> y <em>OP (Amadeo)</em>.</li>
      </ul>`
    },
    {
      id: 'rendir-idiomas',
      block: 'cursada-finales',
      scope: 'fsoc',
      kind: 'experiencia',
      featured: false,
      question: '¿Cómo conviene rendir Inglés (regular, libre por niveles o examen global)?',
      answer: `<ul>
        <li><strong>Elección excluyente (Global vs. Niveles):</strong> Una vez que optás por una modalidad para el idioma (rendir el <strong>examen global</strong> o cursar/rendir <strong>por niveles I, II y III</strong>), <strong>ya no podés pasarte a la otra opción</strong>.</li>
        <li><strong>Cátedra más recomendada para rendir libre o global de Inglés:</strong> <em>Salceek (ex Narváez)</em>. El examen consiste en un texto en inglés (7 a 10 párrafos) con preguntas de comprensión en castellano y traducción de un párrafo. <strong>Se permite llevar diccionario inglés-español.</strong> Demoran 1 a 2 meses en subir la nota del global al SIU.</li>
        <li><strong>Pampillo:</strong> Más metodológica; en el <strong>examen global libre</strong> varios alumnos reportaron mucha severidad (incluso con certificado <em>First</em>), aunque el nivel III libre siguiendo modelos de <em>El Altillo</em> resultó accesible.</li>
        <li><strong>Alternativa:</strong> Muchos recomiendan <strong>Portugués</strong> como idioma fácil (5 textos, sin base previa).</li>
      </ul>`,
      careerExtra: {
        cp: '<p><strong>Requisito en CP:</strong> Se exigen 2 idiomas (Inglés 3 niveles + 1 segundo idioma a elección entre Francés, Portugués, Italiano o Alemán).</p>',
        comu: '<p><strong>Requisito en Comu:</strong> Se exigen 3 niveles de 1 idioma a elección (Inglés, Portugués o Francés).</p>',
        rt: '<p><strong>Requisito en RT:</strong> Se exigen 3 niveles de 1 idioma a elección (Inglés, Francés, Italiano o Portugués), con al menos 6 materias aprobadas para cursarlo en el SIU.</p>'
      },
      tip: 'No dejes los idiomas para último momento: que demoren 1 a 2 meses en cargar la nota del global puede trabar el inicio del trámite de título.'
    },
    {
      id: 'curso-verano',
      block: 'cursada-finales',
      scope: 'cp',
      kind: 'experiencia',
      featured: false,
      question: '¿Qué materias obligatorias se ofertan en el curso de verano (CP)?',
      answer: `<p>Según las ofertas comentadas entre 2025 y 2026/2027:</p>
      <ul>
        <li><strong>Habituales en verano:</strong> <em>Fundamentos I (De Luca)</em>, <em>Teoría de las RRII (Llenderrozas)</em>, <em>Economía (Venancio)</em>, <em>Teoría y Derecho Constitucional (Lázaro/Lazzaro)</em>, <em>Sistemas Políticos Comparados (Leiras)</em> y <em>Administración y PP (Estévez</em>, aunque en la oferta de verano 2027 no apareció). Para verano 2027 se sumó por primera vez <em>Política Argentina (De Piero)</em>.</li>
        <li><strong>Talleres de orientación:</strong> No se ofertan en verano.</li>
      </ul>`
    },

    // ── 5. TRÁMITES ADMINISTRATIVOS, PAROS Y VIDA ACADÉMICA ──
    {
      id: 'curso-genero',
      block: 'tramites',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: false,
      question: '¿Dónde y cuándo se hace el curso de género obligatorio?',
      answer: `<p>Es <strong>requisito obligatorio para recibirse</strong> en toda la UBA. Se realiza online de forma asincrónica (videos y cuestionarios cortos, lleva ~1 hora) en el campus <strong>Claves Académica UBA</strong> cuando abren inscripciones por tandas (se difunden por Instagram de <em>Académica UBA</em>, la carrera y el CECSo).</p>
      <p>Si ya hiciste un curso similar en tu trabajo o militancia, podés consultar por reconocimiento escribiendo a <code>cursogenero@uba.ar</code>.</p>`
    },
    {
      id: 'prorroga-regularidad',
      block: 'tramites',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: '¿Qué hago si se me está por vencer la regularidad de una materia?',
      answer: `<p>Tenés que solicitar una <strong>prórroga</strong> al menos ~1 mes antes del vencimiento completando el formulario correspondiente y enviándolo a <code>prorrogasgrado@sociales.uba.ar</code> (asunto: <code>Solicitud de prórroga</code>).</p>
      <p>Deberás justificar por qué no pudiste presentarte en las últimas 3 fechas de examen (motivos laborales, de salud, maternidad/paternidad o fuerza mayor).</p>`
    },
    {
      id: 'paros-facultad',
      block: 'tramites',
      scope: 'fsoc',
      kind: 'reglamento',
      featured: true,
      question: '¿Cómo sé si la facultad abre cuando hay paro?',
      answer: `<ul>
        <li><strong>Paro No Docente (APUBA):</strong> Por lo general, la <strong>facultad permanece cerrada</strong> y no hay clases presenciales (ni atención en Alumnos).</li>
        <li><strong>Paro Docente (AGD, FEDUBA, ADUBA, CONADU Histórica):</strong> La <strong>facultad abre normalmente</strong> y la cursada depende de si cada cátedra o docente adhiere, da clase pública o pasa a virtualidad.</li>
      </ul>`
    },
    {
      id: 'tramite-titulo',
      block: 'tramites',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: '¿Cómo se tramita el título y el analítico final, y cuánto tarda?',
      answer: `<p>Una vez cargadas todas las notas en el SIU (incluyendo idiomas y curso de género, y teniendo el <strong>título secundario legalizado</strong>), se inicia el trámite por <strong>TAD UBA</strong> siguiendo la guía de <a href="https://www.sociales.uba.ar/titulos" target="_blank" rel="noopener">sociales.uba.ar/titulos</a>.</p>
      <ul>
        <li>Al iniciarlo, descargás la <strong>carátula del expediente</strong> (comprobante instantáneo).</li>
        <li>Una vez aprobado en TAD pasa al sistema <strong>SIET</strong> (<a href="https://sietgraduados.rec.uba.ar" target="_blank" rel="noopener">sietgraduados.rec.uba.ar</a>), donde podés seguir las etapas; el proceso promedio ronda los <strong>3 meses</strong> (puede demorar más si hay subsanaciones).</li>
        <li><strong>Jura:</strong> Cuando el título llega a la facultad te anotan automáticamente en lista de espera para la jura (demora aprox. 8 meses; salvo que decidas retirarlo sin jura).</li>
      </ul>`
    },
    {
      id: 'gicp-promedio',
      block: 'tramites',
      scope: 'cp',
      kind: 'reglamento',
      featured: false,
      question: '¿Los Grupos de Investigación (GICP) suben el promedio?',
      answer: `<p>No. Solo las calificaciones de las materias modifican el promedio académico.</p>`
    },
    {
      id: 'contactos-utiles',
      block: 'tramites',
      scope: 'fsoc',
      kind: 'tramite',
      featured: false,
      question: '¿Dónde consigo apuntes, programas, reglamento y mails oficiales?',
      answer: `<ul>
        <li><strong>Departamento de Alumnos (toda FSOC):</strong> <code>estudiantesgrado@sociales.uba.ar</code> | Tel: <code>5287-1500</code> Int. <code>71802</code> | Lun–Vie 10–13 hs y 16–19 hs (2.º piso) · <a href="http://www.sociales.uba.ar/estudiantes/guia-de-tramites/" target="_blank" rel="noopener">Guía de trámites</a>.</li>
        <li><strong>Reglamento Académico completo:</strong> <a href="http://www.sociales.uba.ar/wp-content/uploads/cd3683_12-reglmento-academico.pdf" target="_blank" rel="noopener">Descargar PDF oficial</a>.</li>
        <li><strong>Profesorados:</strong> <code>profesoradosociales@sociales.uba.ar</code> (pre-inscripción al Tramo Pedagógico: <code>ingresantesprofesorado@sociales.uba.ar</code>, dura 18 a 24 meses).</li>
      </ul>`,
      careerExtra: {
        cp: `<ul>
          <li><strong>Programas oficiales (CP):</strong> <a href="https://cienciapolitica.sociales.uba.ar/home/estudiantes/info-academica" target="_blank" rel="noopener">cienciapolitica.sociales.uba.ar/home/estudiantes/info-academica</a></li>
          <li><strong>Dirección de CP:</strong> <code>cpolit@sociales.uba.ar</code></li>
        </ul>`,
        comu: `<ul>
          <li><strong>Dirección de Comunicación:</strong> <code>ccom@sociales.uba.ar</code> · <a href="https://comunicacion.sociales.uba.ar/" target="_blank" rel="noopener">comunicacion.sociales.uba.ar</a></li>
        </ul>`,
        rt: `<ul>
          <li><strong>Dirección de Relaciones del Trabajo:</strong> <code>rtrab@sociales.uba.ar</code> · <a href="http://relacionesdeltrabajo.sociales.uba.ar" target="_blank" rel="noopener">relacionesdeltrabajo.sociales.uba.ar</a></li>
        </ul>`
      }
    },

    // ── 6. ESPECÍFICAS COMUNICACIÓN ──
    {
      id: 'comu-ciclo-inicial-optatividad',
      block: 'comu',
      scope: 'comu',
      kind: 'reglamento',
      featured: true,
      question: '¿Tengo que cursar las 21 materias del Ciclo Inicial o algunas se eligen?',
      answer: `<p>No tenés que hacer todas: en el <strong>Plan 504/23</strong>, el Ciclo Inicial requiere aprobar <strong>18 de 21 materias</strong>:</p>
      <ul>
        <li><strong>Área Comunicacional (9 materias):</strong> Todas obligatorias.</li>
        <li><strong>Área Práctica (4 talleres):</strong> Todos obligatorios (Escritura, Redacción, Radial y Audiovisual).</li>
        <li><strong>Área Ciencias Sociales (5 materias):</strong> Elegís y aprobás <strong>3</strong> (entre Historia Social General, Historia Social Arg. y Latinoamericana, Metodología, Antropología y Economía Política).</li>
        <li><strong>Área Problemáticas (3 materias):</strong> Elegís y aprobás <strong>2</strong> (entre Cultura Popular, Cuerpo e Imagen, y Técnica, Cultura y Sociedad).</li>
      </ul>`
    },
    {
      id: 'comu-correlativas-orden',
      block: 'comu',
      scope: 'comu',
      kind: 'experiencia',
      featured: false,
      question: '¿Qué correlatividades tiene el Ciclo Inicial de Comu y en qué orden conviene cursarlo?',
      answer: `<p>Las 9 materias del Área Comunicacional y los 4 talleres <strong>no tienen correlativas entre sí</strong>, así que podés cursarlos en el orden que prefieras, con dos requisitos clave:</p>
      <ul>
        <li><strong>Área Problemáticas:</strong> Exige tener <strong>7 materias y 1 taller aprobados</strong>.</li>
        <li><strong>Ingreso al Ciclo Orientado:</strong> Exige <strong>10 materias y 2 talleres aprobados + PPP I acreditada</strong>.</li>
      </ul>`,
      tip: 'Conviene cursar Semiótica temprano (es base del Ciclo Orientado), hacer Teorías de la Comunicación y PCPC antes de Comu 3, e ir de a un taller práctico por cuatrimestre.'
    },
    {
      id: 'comu-ciclo-orientado',
      block: 'comu',
      scope: 'comu',
      kind: 'reglamento',
      featured: false,
      question: '¿Cómo funciona el Ciclo Orientado y cuándo elijo entre Intervención, Producción o Investigación?',
      answer: `<p>El Ciclo Orientado suma <strong>12 materias + PPP II + Taller de TIF</strong>. No hace falta cerrarse de entrada porque las <strong>materias introductorias</strong> son compartidas entre las tres orientaciones (Intervención, Producción e Investigación).</p>
      <p>Luego cursás <strong>4 materias del Recorrido Aplicado</strong>, <strong>2 materias específicas + 2 seminarios optativos</strong>, acreditás la <strong>PPP II</strong> (se habilita con 2 introductorias del CO aprobadas) y cerrás con el <strong>Taller de TIF</strong>.</p>`
    },
    {
      id: 'comu-ppp',
      block: 'comu',
      scope: 'comu',
      kind: 'reglamento',
      featured: true,
      question: '¿Qué son y cómo se acreditan las Prácticas Pre-Profesionales (PPP) en Comunicación?',
      answer: `<p>El <strong>Plan 504/23 (Plan 2023)</strong> establece las PPP como trayectos obligatorios divididos en dos instancias:</p>
      <ul>
        <li><strong>PPP I (Nivel Inicial):</strong> Se habilita una vez que aprobás al menos <strong>dos de los cuatro talleres de práctica obligatorios</strong> (Escritura, Redacción, Radial, Audiovisual).</li>
        <li><strong>PPP II (Nivel Orientado):</strong> Espacios de práctica <strong>fuera del aula</strong> en articulación con organizaciones sociales, sindicatos, medios o instituciones. Requisitos: tener acreditada la PPP I y aprobadas al menos <strong>dos materias introductorias de tu Ciclo Orientado</strong>.</li>
      </ul>
      <p><strong>Cómo acreditarlas en el SIU:</strong> Una vez cumplidos los requisitos (en PPP I) o finalizada la práctica (en PPP II), tenés que inscribirte en la próxima fecha de finales <strong>como libre</strong> para que queden asentadas en actas (es un trámite administrativo, sin examen).</p>`,
      tip: 'Las PPP II se realizan a través de convocatorias de la carrera (como la agencia ANCCOM, el Centro Articulado con Organizaciones Sociales o proyectos de cátedra). Ante consultas o casos particulares, escribí a ccom@sociales.uba.ar.'
    },
    {
      id: 'comu-tif',
      block: 'comu',
      scope: 'comu',
      kind: 'reglamento',
      featured: false,
      question: '¿Cómo funciona el Trabajo Integrador Final (TIF) en el Plan 2023 de Comunicación?',
      answer: `<p>Con la reforma del <strong>Plan 504/23</strong>, el TIF se desarrolla y aprueba íntegramente cursando la materia cuatrimestral obligatoria <strong>'Taller de TIF'</strong>.</p>
      <p><strong>Requisitos de inscripción al Taller:</strong> Tener aprobada la totalidad de las materias del plan y las PPP I y II (se permite adeudar únicamente una materia obligatoria al inscribirte; los idiomas no cuentan para este límite). La inscripción se realiza por SIU Guaraní.</p>
      <p><strong>Cursada:</strong> Se cursa en comisiones según tu orientación (Cátedra Gómez para Investigación, Cátedra Lois para Intervención, Cátedra Burgos para Producción). La calificación mínima para aprobar es 6 puntos.</p>`
    },

    // ── 7. ESPECÍFICAS RELACIONES DEL TRABAJO ──
    {
      id: 'rt-analista',
      block: 'rt',
      scope: 'rt',
      kind: 'tramite',
      featured: true,
      question: 'Cumplí los requisitos para el título de Analista en RT, ¿cómo tramito el Título Intermedio?',
      answer: `<p>El título intermedio de <strong>Analista en Relaciones del Trabajo</strong> requiere tener completo el CBC, las <strong>14 materias obligatorias de base</strong> de la carrera, y las <strong>3 materias específicas de una orientación</strong> a elección:</p>
      <ul>
        <li><strong>Capacitación:</strong> <em>Programación y Control de la Capacitación</em>, <em>Métodos de Capacitación</em> y <em>Psicología del Trabajo</em>.</li>
        <li><strong>Liquidación de Remuneraciones:</strong> <em>Liquidación de Remuneraciones y Beneficios</em>, <em>Derecho de la Seguridad Social</em> y <em>Organización del Archivo de Personal</em>.</li>
        <li><strong>Organización Sindical:</strong> <em>Organización y Administración Sindical</em>, <em>Estructura y Organización de las Obras Sociales</em> y una optativa especial (ej. <em>Historia del Movimiento Obrero</em>).</li>
      </ul>
      <p>Al cumplirlas, iniciás la solicitud digital por TAD-UBA.</p>`,
      tip: 'Podés seguir cursando normalmente las materias de Licenciatura (4.º y 5.º año) en el SIU mientras se tramita tu título de Analista.'
    },
    {
      id: 'rt-optativas',
      block: 'rt',
      scope: 'rt',
      kind: 'reglamento',
      featured: false,
      question: '¿Cuáles son las condiciones para cursar materias Optativas e Idioma en RT?',
      answer: `<p>Según la <strong>Resolución (DAR) 2679/04</strong>, para poder anotarte y cursar las <strong>dos (2) materias optativas</strong> requeridas en la Licenciatura, el requisito reglamentario es <strong>no adeudar más de cinco (5) materias del Ciclo Obligatorio</strong>.</p>
      <p>Para cursar los <strong>3 niveles de idioma obligatorios</strong> en RT (Inglés, Francés, Italiano o Portugués), el SIU requiere tener aprobadas al menos <strong>6 materias</strong> de la carrera.</p>`,
      tip: 'La oferta de optativas cambia cada cuatrimestre; consultá el SIU al inicio de la inscripción o escribí a rtrab@sociales.uba.ar.'
    },
    {
      id: 'rt-especialidad-licenciatura',
      block: 'rt',
      scope: 'rt',
      kind: 'reglamento',
      featured: false,
      question: '¿Las 3 materias de la especialidad de Analista son "extra" o cuentan para la Licenciatura?',
      answer: `<p>Forman parte de las <strong>24 materias obligatorias de la Licenciatura</strong> (no son materias extra ni te alargan la carrera).</p>
      <p>Elegir una especialidad (Capacitación, Liquidación de Remuneraciones u Organización Sindical) simplemente ordena cuáles materias del plan te conviene cursar antes si querés sacar primero el título intermedio de Analista.</p>`
    },
    {
      id: 'rt-correlativas-clave',
      block: 'rt',
      scope: 'rt',
      kind: 'experiencia',
      featured: false,
      question: '¿Qué materias conviene priorizar al arrancar en RT porque destraban más correlativas?',
      answer: `<p>Apenas terminás el CBC se habilitan 6 materias en simultáneo. Las troncales clave para no frenarte en el segundo tramo son:</p>
      <ul>
        <li><strong>Estadística Aplicada I y II:</strong> Son la "llave maestra" porque Estadística II destraba <em>Administración de Personal II</em>, <em>Computación y Sistemas de Información</em>, <em>Estructura Económica</em> y <em>Metodología</em>. No dejes pasar más de un cuatrimestre entre Estadística I y II porque retoma los mismos temas.</li>
        <li><strong>Línea Administración de Personal y línea Derecho:</strong> Tanto <em>Administración de Empresas → Personal I, II y III</em> como <em>Derecho I → II → Procesal → Seguridad Social</em> son cadenas largas; mantené al menos un nivel por año para no trabarte.</li>
        <li><strong>Economía Política I y Principios de Sociología del Trabajo:</strong> Son la base conceptual de varias materias de 2.º y 3.º año (incluidas varias de Analista).</li>
      </ul>`,
      tip: 'Un combo equilibrado para 2.º año suele combinar Estadística Aplicada II + Psicología del Trabajo + Derecho del Trabajo II (o alternar con Administración de Personal I).'
    },
    {
      id: 'rt-cuando-idioma',
      block: 'rt',
      scope: 'rt',
      kind: 'reglamento',
      featured: false,
      question: '¿Cuándo puedo empezar a cursar el Idioma obligatorio en Relaciones del Trabajo?',
      answer: `<p>En RT debés aprobar <strong>3 niveles de un idioma</strong> (a elección entre Inglés, Francés, Italiano o Portugués) o rendir el examen global.</p>
      <p>El SIU exige tener al menos <strong>6 materias de la carrera aprobadas</strong> para poder anotarte al Nivel I, por lo que recién se habilita después de tu primer tramo en la Facultad. Conviene ir cursándolo en paralelo desde 2.º año para que no te trabe el egreso.</p>`,
      tip: 'Si ya tenés buen manejo de inglés, conviene evaluar rendir libre / el examen global en lugar de cursar los 3 niveles.'
    },
    {
      id: 'rt-combinar-primer-anio',
      block: 'rt',
      scope: 'rt',
      kind: 'experiencia',
      featured: true,
      question: '¿Cómo conviene combinar las 6 materias iniciales de RT al salir del CBC?',
      answer: `<p>Al terminar el CBC se habilitan 6 materias juntas. Para no sobrecargarte de bibliografía, la estrategia más cómoda es armar cada cuatrimestre combinando <strong>1 de lectura intensa + 1 práctica/normativa + 1 numérica/económica</strong>:</p>
      <ul>
        <li><strong>Lectura intensa:</strong> Elegí entre <em>Historia Social Contemporánea (908)</em> o <em>Principios de Sociología del Trabajo (901)</em>. Suele convenir arrancar por Historia en el 1.º cuatrimestre (entrena el ritmo de lectura y da contexto para Derecho) y evitar cursar ambas juntas.</li>
        <li><strong>Práctica / normativa:</strong> <em>Derecho del Trabajo I (905)</em> o <em>Administración de Empresas (903)</em> (también pueden combinarse entre sí). Hacer <em>Administración de Empresas</em> antes o junto a <em>Principios de Sociología</em> facilita varios temas.</li>
        <li><strong>Económica / numérica:</strong> <em>Economía Política I (925)</em> o <em>Estadística Aplicada I (927)</em>.</li>
      </ul>`,
      tip: 'Evitá juntar tres materias de mucha lectura en el mismo cuatrimestre: balanceá siempre con al menos una práctica o numérica.'
    },
    {
      id: 'rt-materias-lectura',
      block: 'rt',
      scope: 'rt',
      kind: 'experiencia',
      featured: false,
      question: '¿Qué materias de RT tienen mayor carga de lectura y cómo conviene cursarlas?',
      answer: `<p>Las tres materias con mayor volumen bibliográfico de la carrera son:</p>
      <ul>
        <li><strong>Historia Social Contemporánea (908)</strong> (1.º año).</li>
        <li><strong>Estructura Económica y Social Argentina (915)</strong> (4.º año).</li>
        <li><strong>Historia del Movimiento Obrero Nacional e Internacional (922)</strong> (tramo final).</li>
      </ul>
      <p>También tienen lectura exigente materias teóricas como <em>Principios de Sociología del Trabajo (901)</em>. Además, como las comisiones de RT suelen ser concurridas pero no masivas, ir con los textos leídos y participar en clase marca una diferencia real.</p>`,
      tip: 'Para Historia del Movimiento Obrero (922) conviene armar un cuatrimestre más liviano (por ejemplo, 2 materias en lugar de 4) y llevar la lectura al día desde el inicio.'
    },
    {
      id: 'rt-verano',
      block: 'rt',
      scope: 'rt',
      kind: 'experiencia',
      featured: false,
      question: '¿Qué materias conviene cursar en verano en Relaciones del Trabajo?',
      answer: `<p>La oferta de verano en RT suele concentrar muchas <strong>materias optativas</strong> (a diferencia de las obligatorias, que abren en menor medida).</p>
      <ul>
        <li><strong>Recomendada para verano:</strong> <em>Psicología del Trabajo (913)</em> suele resultar más amable y llevadera en formato intensivo.</li>
        <li><strong>Para evitar en verano si podés:</strong> <em>Economía Política I (925)</em> puede ser demasiado densa para el ritmo acelerado de verano.</li>
      </ul>`
    },
    {
      id: 'rt-optativas-perfil',
      block: 'rt',
      scope: 'rt',
      kind: 'experiencia',
      featured: false,
      question: '¿Cómo elegir las 2 materias optativas de RT según el perfil profesional que busco?',
      answer: `<p>En la Licenciatura solo acreditás <strong>2 materias optativas</strong>, y la oferta cambia cada cuatrimestre, por lo que conviene elegirlas en función de hacia dónde quieras orientar tu perfil:</p>
      <ul>
        <li><strong>Perfil sindical / relaciones laborales y debate amplio:</strong> Suelen recomendarse opciones como <em>Derecho Internacional</em>, <em>Educación y Ocupación</em>, <em>Doctrinas Sociales</em>, <em>CyMAT II</em>, seminarios de <em>Género</em> o de orientación sociológica.</li>
        <li><strong>Perfil gestión de personas / organizaciones:</strong> Podés optar por seminarios de capacitación, desempeño, agilidad organizacional, negociación o análisis de datos.</li>
      </ul>`
    }
  ];

  // Expose database cleanly
  window.URBANA_FAQ_DATABASE = FAQ_DATABASE;
  window.URBANA_FAQ_BLOCKS = BLOCKS;

  let currentFaqCareer = 'cp';

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function stripHTML(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return tmp.textContent || tmp.innerText || '';
  }

  function detectActiveCareer() {
    const attr = document.documentElement.getAttribute('data-career');
    if (attr === 'cp' || attr === 'comu' || attr === 'rt') return attr;
    return 'cp';
  }

  function guideURL(career, faqId) {
    const c = career || detectActiveCareer();
    const base = '/guia/?carrera=' + encodeURIComponent(c);
    return faqId ? base + '#' + encodeURIComponent(faqId) : base;
  }

  function copyFaqLink(career, faqId, buttonEl) {
    const url = window.location.origin + guideURL(career, faqId);
    const done = () => {
      if (window.UrbanaEveryday && typeof window.UrbanaEveryday.notify === 'function') {
        window.UrbanaEveryday.notify('Link copiado para compartir en grupos.');
      } else if (buttonEl) {
        const prev = buttonEl.textContent;
        buttonEl.textContent = '✓ Copiado';
        setTimeout(() => { buttonEl.textContent = prev; }, 1800);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(() => fallbackCopy(url, done));
    } else {
      fallbackCopy(url, done);
    }
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      cb();
    } catch (_) {}
  }

  function isVisibleForCareer(faq, career, includeOtherCareers) {
    if (includeOtherCareers) return true;
    return faq.scope === 'fsoc' || faq.scope === career;
  }

  function renderBadgesHTML(faq) {
    const scopeInfo = SCOPE_LABELS[faq.scope] || SCOPE_LABELS.fsoc;
    const kindInfo = KIND_LABELS[faq.kind] || KIND_LABELS.reglamento;
    return `
      <div class="faq-item-badges">
        <span class="faq-badge faq-badge-scope faq-scope-${faq.scope}">${escapeHTML(scopeInfo.short)}</span>
        <span class="faq-badge ${kindInfo.cls}">${escapeHTML(kindInfo.label)}</span>
      </div>
    `;
  }

  function getAnswerHTML(faq, career) {
    const extra = faq.careerExtra && faq.careerExtra[career] ? faq.careerExtra[career] : '';
    return (faq.answer || '') + extra;
  }

  function renderFaqCardHTML(faq, career, prefix) {
    const itemId = `${prefix}-item-${faq.id}`;
    const panelId = `${prefix}-panel-${faq.id}`;
    const btnId = `${prefix}-btn-${faq.id}`;
    return `
      <article class="faq-item faq-card-item" id="${itemId}" data-faq-id="${faq.id}" data-scope="${faq.scope}" data-kind="${faq.kind}" data-block="${faq.block}">
        <button type="button" class="faq-question-btn" id="${btnId}" aria-expanded="false" aria-controls="${panelId}" data-faq-toggle="${faq.id}">
          <div class="faq-question-main">
            ${renderBadgesHTML(faq)}
            <span class="faq-question-text">${escapeHTML(faq.question)}</span>
          </div>
          <span class="faq-icon-arrow" aria-hidden="true">▼</span>
        </button>
        <div class="faq-answer-panel" id="${panelId}" role="region" aria-labelledby="${btnId}">
          <div class="faq-answer-content">
            ${getAnswerHTML(faq, career)}
            ${faq.tip ? `
              <div class="faq-tip-box">
                <div class="faq-tip-title">💡 Tip de Urbana!</div>
                <p>${escapeHTML(faq.tip)}</p>
              </div>
            ` : ''}
            <div class="faq-item-actions">
              <button type="button" class="faq-copy-link-btn" data-copy-faq="${faq.id}" data-copy-career="${career}">🔗 Copiar link a esta respuesta</button>
              ${prefix !== 'guia' ? `<a class="faq-open-full-link" href="${guideURL(career, faq.id)}">Abrir en la Guía completa →</a>` : ''}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function toggleAccordionItem(container, faqId, singlePerList) {
    const item = container.querySelector(`[data-faq-id="${faqId}"]`);
    if (!item) return null;
    const panel = item.querySelector('.faq-answer-panel');
    const btn = item.querySelector('.faq-question-btn');
    const isActive = item.classList.contains('active');

    if (singlePerList && !isActive) {
      const parent = item.parentElement;
      if (parent) {
        parent.querySelectorAll('.faq-item.active').forEach(other => {
          if (other !== item) {
            other.classList.remove('active');
            const op = other.querySelector('.faq-answer-panel');
            const ob = other.querySelector('.faq-question-btn');
            if (op) op.style.maxHeight = '0px';
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        });
      }
    }

    if (isActive) {
      item.classList.remove('active');
      if (panel) panel.style.maxHeight = '0px';
      if (btn) btn.setAttribute('aria-expanded', 'false');
    } else {
      item.classList.add('active');
      if (panel) panel.style.maxHeight = (panel.scrollHeight + 24) + 'px';
      if (btn) btn.setAttribute('aria-expanded', 'true');
    }
    return item;
  }

  function openAccordionItem(container, faqId) {
    const item = container.querySelector(`[data-faq-id="${faqId}"]`);
    if (!item) return null;
    const panel = item.querySelector('.faq-answer-panel');
    const btn = item.querySelector('.faq-question-btn');
    item.classList.add('active');
    if (panel) panel.style.maxHeight = (panel.scrollHeight + 24) + 'px';
    if (btn) btn.setAttribute('aria-expanded', 'true');
    return item;
  }

  // ═══════════════════════════════════════════════════
  // 1. MÓDULO "FAQ JUNTO A LOS CONSEJOS" EN LA HOME
  // ═══════════════════════════════════════════════════
  function mountConsejosFaqHubs() {
    const mounts = [
      { career: 'cp', selector: '#consejos .consejos-inner' },
      { career: 'comu', selector: '#comu-consejos .comu-sec' },
      { career: 'rt', selector: '#rt-consejos .rt-consejos-inner' }
    ];

    mounts.forEach(({ career, selector }) => {
      const host = document.querySelector(selector);
      if (!host || host.querySelector('.faq-consejos-hub')) return;

      const hub = document.createElement('section');
      hub.className = `faq-consejos-hub faq-hub-${career}`;
      hub.id = career === 'cp' ? 'faq-consejos-cp' : `faq-consejos-${career}`;
      hub.setAttribute('aria-label', 'Preguntas frecuentes y guía de supervivencia');

      const state = {
        career,
        query: '',
        blockFilter: 'featured' // 'featured' | block id | 'all'
      };

      const careerLabel =
        career === 'cp' ? 'Ciencia Política' :
        career === 'comu' ? 'Comunicación' : 'Relaciones del Trabajo';

      const totalForCareer = FAQ_DATABASE.filter(f => isVisibleForCareer(f, career, false)).length;

      hub.innerHTML = `
        <div class="faq-hub-header">
          <div class="faq-hub-kicker-row">
            <span class="faq-hub-pill">❓ Dudas y Preguntas Frecuentes</span>
          </div>
          <h3 class="faq-hub-title">Dudas y Preguntas Frecuentes de <span>${escapeHTML(careerLabel)}</span></h3>
        </div>

        <div class="faq-hub-controls">
          <div class="faq-hub-search">
            <span class="faq-search-icon" aria-hidden="true">🔍</span>
            <input type="search" class="faq-hub-search-input" aria-label="Buscar en preguntas frecuentes" placeholder="Buscá rápido (ej. remanentes, oyente, prórroga, TAD, paros, inglés)...">
            <button type="button" class="faq-hub-search-clear" hidden aria-label="Limpiar búsqueda">✕</button>
          </div>
        </div>

        <div class="faq-hub-topic-chips" role="tablist" aria-label="Filtrar preguntas por tema">
          <button type="button" class="faq-topic-chip active" data-topic="featured">⭐ Más consultadas</button>
          ${career === 'comu' ? '<button type="button" class="faq-topic-chip" data-topic="comu">📣 Específicas Comu</button>' : ''}
          ${career === 'rt' ? '<button type="button" class="faq-topic-chip" data-topic="rt">💼 Específicas RT</button>' : ''}
          <button type="button" class="faq-topic-chip" data-topic="inscripciones">🗓️ SIU y Llamados</button>
          <button type="button" class="faq-topic-chip" data-topic="cursada">📚 Correlativas y Finales</button>
          ${career === 'cp' ? '<button type="button" class="faq-topic-chip" data-topic="orientado">🧭 Ciclo Orientado</button>' : ''}
          <button type="button" class="faq-topic-chip" data-topic="cursada-finales">${career === 'cp' ? '🎯 Idiomas, Combos y Verano' : '🌐 Idiomas'}</button>
          <button type="button" class="faq-topic-chip" data-topic="tramites">🏛️ Trámites y Paros</button>
          <button type="button" class="faq-topic-chip" data-topic="all">Ver todas acá (${totalForCareer})</button>
        </div>

        <div class="faq-hub-list" aria-live="polite"></div>
        <div class="faq-hub-empty" hidden>
          <span>😕</span> No encontramos preguntas con ese término en este filtro. Probá borrando la búsqueda o <a class="faq-open-full-link" href="${guideURL(career, 'guia-contacto')}">mandanos tu consulta</a>.
        </div>

        <div class="faq-hub-footer-cta">
          <a class="faq-guia-cta-btn" href="${guideURL(career)}">
            <span>Ver todas las Dudas y Preguntas Frecuentes</span>
            <span aria-hidden="true">→</span>
          </a>
          <a class="faq-ask-secondary-btn" href="${guideURL(career, 'guia-contacto')}">
            <span>✉️ ¿No está tu duda? Preguntanos</span>
          </a>
        </div>
      `;

      host.appendChild(hub);

      const listEl = hub.querySelector('.faq-hub-list');
      const emptyEl = hub.querySelector('.faq-hub-empty');
      const searchInput = hub.querySelector('.faq-hub-search-input');
      const clearBtn = hub.querySelector('.faq-hub-search-clear');

      function getFilteredItems() {
        const q = normalizeText(state.query);
        return FAQ_DATABASE.filter(faq => {
          if (!isVisibleForCareer(faq, career, false)) return false;

          if (!q) {
            if (state.blockFilter === 'featured') {
              return faq.featured || (career !== 'cp' && faq.scope === career) || faq.id === 'curso-genero' || faq.id === 'tramite-titulo' || faq.id === 'superposicion-siu';
            }
            if (state.blockFilter !== 'all') {
              return faq.block === state.blockFilter;
            }
          } else {
            const haystack = normalizeText(faq.question + ' ' + stripHTML(getAnswerHTML(faq, career)) + ' ' + (faq.tip || ''));
            if (!haystack.includes(q)) return false;
          }
          return true;
        });
      }

      function renderList(expandFirstMatches) {
        const items = getFilteredItems();
        if (!items.length) {
          listEl.innerHTML = '';
          emptyEl.hidden = false;
          return;
        }
        emptyEl.hidden = true;
        listEl.innerHTML = items.map(faq => renderFaqCardHTML(faq, career, `hub-${career}`)).join('');
        if (expandFirstMatches && items.length <= 4) {
          items.forEach(faq => openAccordionItem(listEl, faq.id));
        }
      }

      // Topic chips
      hub.querySelectorAll('.faq-topic-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          state.blockFilter = chip.getAttribute('data-topic');
          hub.querySelectorAll('.faq-topic-chip').forEach(c => c.classList.toggle('active', c === chip));
          renderList(false);
        });
      });

      // Search
      searchInput.addEventListener('input', () => {
        state.query = searchInput.value;
        clearBtn.hidden = !state.query.trim();
        renderList(Boolean(state.query.trim()));
      });
      clearBtn.addEventListener('click', () => {
        state.query = '';
        searchInput.value = '';
        clearBtn.hidden = true;
        renderList(false);
        searchInput.focus();
      });

      // Event delegation for accordion toggle + copy link
      listEl.addEventListener('click', e => {
        const copyBtn = e.target.closest('[data-copy-faq]');
        if (copyBtn) {
          copyFaqLink(copyBtn.getAttribute('data-copy-career'), copyBtn.getAttribute('data-copy-faq'), copyBtn);
          return;
        }
        const toggleBtn = e.target.closest('[data-faq-toggle]');
        if (toggleBtn) {
          toggleAccordionItem(listEl, toggleBtn.getAttribute('data-faq-toggle'), true);
        }
      });

      renderList(false);
    });
  }

  // ═══════════════════════════════════════════════════
  // 2. PÁGINA DEDICADA /guia/ (OPCIÓN B)
  // ═══════════════════════════════════════════════════
  function mountFullGuidePage() {
    const root = document.getElementById('faq-guia-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const paramCareer = params.get('carrera');
    const savedCareer = (() => {
      try { return localStorage.getItem('hdr_last_career'); } catch (_) { return null; }
    })();
    let activeCareer = ['cp', 'comu', 'rt'].includes(paramCareer)
      ? paramCareer
      : (['cp', 'comu', 'rt'].includes(savedCareer) ? savedCareer : 'cp');

    const initialHashId = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
    const initialQuery = params.get('q') || '';

    const state = {
      career: activeCareer,
      query: initialQuery,
      kind: 'all' // 'all' | 'reglamento' | 'experiencia' | 'tramite'
    };

    // If deep-linking to a career-specific question, switch automatically to its career
    if (initialHashId) {
      const targetFaq = FAQ_DATABASE.find(f => f.id === initialHashId);
      if (targetFaq && targetFaq.scope !== 'fsoc' && state.career !== targetFaq.scope) {
        state.career = targetFaq.scope;
      }
    }

    function applyCareerTheme() {
      const homePaths = {
        cp: '/ciencia-politica/',
        comu: '/comunicacion/',
        rt: '/relaciones-del-trabajo/'
      };
      document.documentElement.setAttribute('data-career', state.career);
      root.setAttribute('data-career', state.career);
      root.querySelectorAll('[data-guia-career]').forEach(btn => {
        const isSel = btn.getAttribute('data-guia-career') === state.career;
        btn.classList.toggle('active', isSel);
        btn.setAttribute('aria-selected', String(isSel));
      });
      root.querySelectorAll('[data-guia-home-link]').forEach(a => {
        a.setAttribute('href', homePaths[state.career] || '/');
      });
      const careerSelect = root.querySelector('#guia-contact-career');
      if (careerSelect && ['cp', 'comu', 'rt'].includes(state.career)) {
        careerSelect.value = state.career;
      }
    }

    function getVisibleFaqs() {
      const q = normalizeText(state.query);
      return FAQ_DATABASE.filter(faq => {
        if (faq.scope !== 'fsoc' && faq.scope !== state.career) return false;
        if (state.kind !== 'all' && faq.kind !== state.kind) return false;
        if (q) {
          const hay = normalizeText(faq.question + ' ' + stripHTML(getAnswerHTML(faq, state.career)) + ' ' + (faq.tip || ''));
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function renderGuideContent(autoExpandTargetId) {
      const contentEl = root.querySelector('#guia-sections-container');
      const tocEl = root.querySelector('#guia-toc-nav');
      const countEl = root.querySelector('#guia-results-count');
      const emptyEl = root.querySelector('#guia-empty');
      if (!contentEl) return;

      const visible = getVisibleFaqs();
      if (countEl) {
        countEl.textContent = `${visible.length} ${visible.length === 1 ? 'pregunta' : 'preguntas'} disponibles`;
      }

      if (!visible.length) {
        contentEl.innerHTML = '';
        if (tocEl) tocEl.innerHTML = '';
        if (emptyEl) emptyEl.hidden = false;
        return;
      }
      if (emptyEl) emptyEl.hidden = true;

      const byBlock = new Map();
      BLOCKS.forEach(b => byBlock.set(b.id, []));
      visible.forEach(faq => {
        if (!byBlock.has(faq.block)) byBlock.set(faq.block, []);
        byBlock.get(faq.block).push(faq);
      });

      let tocHTML = '';
      let sectionsHTML = '';

      BLOCKS.forEach(b => {
        const items = byBlock.get(b.id) || [];
        if (!items.length) return;
        tocHTML += `<a class="guia-toc-link" href="#sec-${b.id}"><span>${b.icon}</span><span>${escapeHTML(b.label)}</span><span class="guia-toc-count">${items.length}</span></a>`;
        sectionsHTML += `
          <section class="guia-block-section" id="sec-${b.id}">
            <div class="guia-block-heading">
              <span class="guia-block-icon" aria-hidden="true">${b.icon}</span>
              <div>
                <h2>${escapeHTML(b.label)}</h2>
                <span class="guia-block-qty">${items.length} ${items.length === 1 ? 'respuesta' : 'respuestas'}</span>
              </div>
            </div>
            <div class="faq-items-list">
              ${items.map(faq => renderFaqCardHTML(faq, state.career, 'guia')).join('')}
            </div>
          </section>
        `;
      });

      if (tocEl) tocEl.innerHTML = tocHTML;
      contentEl.innerHTML = sectionsHTML;

      // Auto-open matches during active search
      if (state.query.trim()) {
        visible.forEach(faq => openAccordionItem(contentEl, faq.id));
      }

      if (autoExpandTargetId) {
        const opened = openAccordionItem(contentEl, autoExpandTargetId);
        if (opened) {
          setTimeout(() => {
            opened.scrollIntoView({ behavior: 'smooth', block: 'center' });
            opened.classList.add('faq-pulse');
            setTimeout(() => opened.classList.remove('faq-pulse'), 1600);
          }, 120);
        }
      }
    }

    // Bind controls on /guia/
    const searchInput = root.querySelector('#guia-search-input');
    const clearBtn = root.querySelector('#guia-search-clear');
    if (searchInput) {
      searchInput.value = state.query;
      if (clearBtn) clearBtn.hidden = !state.query.trim();
      searchInput.addEventListener('input', () => {
        state.query = searchInput.value;
        if (clearBtn) clearBtn.hidden = !state.query.trim();
        renderGuideContent();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.query = '';
        if (searchInput) { searchInput.value = ''; searchInput.focus(); }
        clearBtn.hidden = true;
        renderGuideContent();
      });
    }

    root.querySelectorAll('[data-guia-career]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.career = btn.getAttribute('data-guia-career');
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('carrera', state.career);
          history.replaceState(null, '', url.toString());
        } catch (_) {}
        applyCareerTheme();
        renderGuideContent();
      });
    });

    root.querySelectorAll('[data-guia-kind]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.kind = btn.getAttribute('data-guia-kind');
        root.querySelectorAll('[data-guia-kind]').forEach(b => b.classList.toggle('active', b === btn));
        renderGuideContent();
      });
    });

    const expandAllBtn = root.querySelector('#guia-expand-all');
    const collapseAllBtn = root.querySelector('#guia-collapse-all');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', () => {
        const container = root.querySelector('#guia-sections-container');
        container?.querySelectorAll('.faq-item').forEach(item => openAccordionItem(container, item.getAttribute('data-faq-id')));
      });
    }
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', () => {
        const container = root.querySelector('#guia-sections-container');
        container?.querySelectorAll('.faq-item.active').forEach(item => {
          item.classList.remove('active');
          const p = item.querySelector('.faq-answer-panel');
          const b = item.querySelector('.faq-question-btn');
          if (p) p.style.maxHeight = '0px';
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const resetEmptyBtn = root.querySelector('#guia-reset-filters');
    if (resetEmptyBtn) {
      resetEmptyBtn.addEventListener('click', () => {
        state.query = '';
        state.kind = 'all';
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.hidden = true;
        root.querySelectorAll('[data-guia-kind]').forEach(b => b.classList.toggle('active', b.getAttribute('data-guia-kind') === 'all'));
        renderGuideContent();
      });
    }

    const sectionsContainer = root.querySelector('#guia-sections-container');
    if (sectionsContainer) {
      sectionsContainer.addEventListener('click', e => {
        const copyBtn = e.target.closest('[data-copy-faq]');
        if (copyBtn) {
          copyFaqLink(copyBtn.getAttribute('data-copy-career'), copyBtn.getAttribute('data-copy-faq'), copyBtn);
          return;
        }
        const toggleBtn = e.target.closest('[data-faq-toggle]');
        if (toggleBtn) {
          toggleAccordionItem(sectionsContainer, toggleBtn.getAttribute('data-faq-toggle'), false);
        }
      });
    }

    applyCareerTheme();
    renderGuideContent(initialHashId && initialHashId !== 'guia-contacto' ? initialHashId : null);

    // En móvil, oculta la barra de título/volver/imprimir al deslizar hacia abajo y la muestra al subir
    const guiaNavEl = root.querySelector('.guia-nav');
    if (guiaNavEl) {
      let lastScrollY = window.scrollY || 0;
      const onScrollMobileNav = () => {
        const currentY = Math.max(0, window.scrollY || 0);
        if (window.innerWidth > 920) {
          guiaNavEl.classList.remove('guia-nav--hidden');
          lastScrollY = currentY;
          return;
        }
        if (currentY <= 40) {
          guiaNavEl.classList.remove('guia-nav--hidden');
        } else if (currentY > 90 && currentY - lastScrollY > 6) {
          guiaNavEl.classList.add('guia-nav--hidden');
        } else if (lastScrollY - currentY > 6) {
          guiaNavEl.classList.remove('guia-nav--hidden');
        }
        lastScrollY = currentY;
      };
      window.addEventListener('scroll', onScrollMobileNav, { passive: true });
      window.addEventListener('resize', onScrollMobileNav, { passive: true });
    }

    if (initialHashId === 'guia-contacto') {
      const contactSec = document.getElementById('guia-contacto');
      if (contactSec) {
        setTimeout(() => contactSec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 140);
      }
    }

    const contactForm = root.querySelector('#guia-contact-form');
    const contactFeedback = root.querySelector('#guia-contact-feedback');
    const contactSubmit = root.querySelector('#guia-contact-submit');
    if (contactForm && contactFeedback) {
      contactForm.addEventListener('submit', async e => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const pregunta = String(formData.get('pregunta') || '').trim();
        if (!pregunta) return;
        if (contactSubmit) contactSubmit.disabled = true;
        contactFeedback.hidden = true;

        const isLocal = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
        try {
          if (isLocal) throw new Error('local-preview');
          const res = await fetch('/guia/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(formData).toString()
          });
          if (!res.ok) throw new Error('http-' + res.status);
          contactForm.reset();
          applyCareerTheme();
          contactFeedback.className = 'guia-contact-feedback is-ok';
          contactFeedback.innerHTML = '✅ <strong>¡Consulta enviada!</strong> Gracias por escribirnos.';
          contactFeedback.hidden = false;
        } catch (_) {
          const careerTxt = contactForm.querySelector('#guia-contact-career')?.selectedOptions?.[0]?.textContent || 'FSOC';
          const igUrl = 'https://www.instagram.com/urbanasociales';
          contactFeedback.className = 'guia-contact-feedback is-info';
          contactFeedback.innerHTML = `En vista local el formulario web no está conectado al servidor de Netlify (en el sitio publicado llega directo al panel de Netlify Forms). Si querés enviarla ahora (${escapeHTML(careerTxt)}), escribinos por <a href="${igUrl}" target="_blank" rel="noopener">Instagram @urbanasociales</a>.`;
          contactFeedback.hidden = false;
        } finally {
          if (contactSubmit) contactSubmit.disabled = false;
        }
      });
    }
  }

  // ═══════════════════════════════════════════════════
  // 3. MODAL LEGACY (retrocompatibilidad con openFaqModal)
  // ═══════════════════════════════════════════════════
  function injectFaqModalHTML() {
    if (document.getElementById('faq-modal')) return;
    const modalHTML = `
      <div class="faq-modal-overlay" id="faq-modal" onclick="closeFaqModalIfOverlay(this, event)">
        <div class="faq-modal-box">
          <div class="faq-modal-header" id="faq-header">
            <div>
              <h2>Guía y <span id="faq-title-span">Preguntas Frecuentes</span></h2>
              <p class="faq-modal-sub" id="faq-sub">Guía de supervivencia académica · Urbana! Sociales</p>
            </div>
            <button type="button" class="faq-modal-close" onclick="closeFaqModal()" aria-label="Cerrar">✕</button>
          </div>
          <div class="faq-modal-body">
            <div class="faq-search-container">
              <span class="faq-search-icon">🔍</span>
              <input type="text" class="faq-search-input" id="faq-search-input" placeholder="Buscá por palabra clave (ej. remanentes, prórroga, TAD)..." oninput="filterFaqs(this.value)">
              <button type="button" class="faq-search-clear" id="faq-search-clear" style="display:none;" onclick="clearFaqSearch()">✕</button>
            </div>
            <div class="faq-categories-wrapper" id="faq-categories-container"></div>
            <div class="faq-no-results" id="faq-no-results" style="display:none;">
              <span>😕</span> No encontramos preguntas que coincidan con tu búsqueda.
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }

  function renderModalFaqs() {
    const container = document.getElementById('faq-categories-container');
    if (!container) return;
    const items = FAQ_DATABASE.filter(faq => isVisibleForCareer(faq, currentFaqCareer, false));
    let html = '';
    BLOCKS.forEach(b => {
      const list = items.filter(f => f.block === b.id);
      if (!list.length) return;
      html += `
        <div class="faq-category-sec" data-category="${b.id}">
          <div class="faq-category-title">${b.icon} ${escapeHTML(b.label)}</div>
          <div class="faq-items-list">
            ${list.map(faq => renderFaqCardHTML(faq, currentFaqCareer, 'modal')).join('')}
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
    container.onclick = e => {
      const copyBtn = e.target.closest('[data-copy-faq]');
      if (copyBtn) {
        copyFaqLink(copyBtn.getAttribute('data-copy-career'), copyBtn.getAttribute('data-copy-faq'), copyBtn);
        return;
      }
      const toggleBtn = e.target.closest('[data-faq-toggle]');
      if (toggleBtn) {
        toggleAccordionItem(container, toggleBtn.getAttribute('data-faq-toggle'), true);
      }
    };
  }

  window.openFaqModal = function (career) {
    injectFaqModalHTML();
    currentFaqCareer = career || detectActiveCareer();
    const modal = document.getElementById('faq-modal');
    const searchInput = document.getElementById('faq-search-input');
    if (!modal) return;
    if (searchInput) {
      searchInput.value = '';
      const clr = document.getElementById('faq-search-clear');
      if (clr) clr.style.display = 'none';
    }
    modal.className = 'faq-modal-overlay active faq-theme-' + currentFaqCareer;
    const titleSpan = document.getElementById('faq-title-span');
    const subText = document.getElementById('faq-sub');
    if (currentFaqCareer === 'cp') {
      if (titleSpan) titleSpan.innerText = 'Ciencia Política';
      if (subText) subText.innerText = 'Guía de supervivencia · Ciencia Política FSOC UBA';
    } else if (currentFaqCareer === 'comu') {
      if (titleSpan) titleSpan.innerText = 'Comunicación';
      if (subText) subText.innerText = 'Guía de supervivencia · Comunicación Social FSOC UBA';
    } else {
      if (titleSpan) titleSpan.innerText = 'Relaciones del Trabajo';
      if (subText) subText.innerText = 'Guía de supervivencia · Relaciones del Trabajo FSOC UBA';
    }
    renderModalFaqs();
    const modalBody = modal.querySelector('.faq-modal-body');
    if (modalBody) modalBody.scrollTop = 0;
  };

  window.closeFaqModalIfOverlay = function (overlay, ev) {
    const e = ev || window.event;
    if (overlay === (e && e.target)) window.closeFaqModal();
  };

  window.closeFaqModal = function () {
    const modal = document.getElementById('faq-modal');
    if (modal) modal.classList.remove('active');
  };

  window.filterFaqs = function (query) {
    const q = normalizeText(query);
    const container = document.getElementById('faq-categories-container');
    const clearBtn = document.getElementById('faq-search-clear');
    const noResults = document.getElementById('faq-no-results');
    if (!container || !noResults) return;
    if (clearBtn) clearBtn.style.display = q.length > 0 ? 'block' : 'none';
    if (!q.length) {
      renderModalFaqs();
      noResults.style.display = 'none';
      container.style.display = 'block';
      return;
    }
    let matches = 0;
    container.querySelectorAll('.faq-item').forEach(item => {
      const text = normalizeText(item.textContent);
      const panel = item.querySelector('.faq-answer-panel');
      if (text.includes(q)) {
        item.style.display = 'block';
        openAccordionItem(container, item.getAttribute('data-faq-id'));
        matches++;
      } else {
        item.style.display = 'none';
        item.classList.remove('active');
        if (panel) panel.style.maxHeight = '0px';
      }
    });
    container.querySelectorAll('.faq-category-sec').forEach(cat => {
      const visible = [...cat.querySelectorAll('.faq-item')].some(i => i.style.display !== 'none');
      cat.style.display = visible ? 'block' : 'none';
    });
    noResults.style.display = matches === 0 ? 'block' : 'none';
    container.style.display = matches === 0 ? 'none' : 'block';
  };

  window.clearFaqSearch = function () {
    const searchInput = document.getElementById('faq-search-input');
    if (searchInput) {
      searchInput.value = '';
      window.filterFaqs('');
    }
  };

  window.scrollToFaqSection = function (career) {
    const c = career || detectActiveCareer();
    window.location.href = guideURL(c);
  };

  function ensureHeroFaqPills() {
    ['cp', 'comu', 'rt'].forEach(c => {
      const row = document.querySelector(`#career-${c} .hero-tools-row`);
      if (!row || row.querySelector('[data-faq-scroll]')) return;
      const link = document.createElement('a');
      link.className = 'hero-tool-pill';
      link.style.textDecoration = 'none';
      link.setAttribute('data-faq-scroll', c);
      link.setAttribute('href', guideURL(c));
      link.textContent = '❓ Preguntas frecuentes';
      row.appendChild(link);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    mountConsejosFaqHubs();
    ensureHeroFaqPills();
    mountFullGuidePage();
  });
})();
