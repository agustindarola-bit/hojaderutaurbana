/* ════════════════════════════════════════════════════════════
   HOJA DE RUTA · RELACIONES DEL TRABAJO
   script-rt.js – Datos, mapa SVG, grid, modal, timeline
   ════════════════════════════════════════════════════════════ */

const RT_MATERIAS = [
  // Año 1 — entrada (post-CBC)
  {
    id: '903', nombre: 'Administración de Empresas', nivel: 1, año: 1, req: [], desbloquea: ['904','913'], tipo: 'normal', color: 'naranja', catedras: 'SANDRO', carpetaDrive: 'https://drive.google.com/drive/folders/1V6E0--CmAnAFxQcza9buvhsJPeAO-Uk_?usp=drive_link',
    descripcion_corta: 'Brinda los conocimientos básicos de administración organizacional y ubica la función y responsabilidad gerencial del responsable de relaciones del trabajo.',
    descripcion: 'La materia brinda los conocimientos básicos de administración organizacional en el marco de la evolución histórica y nacional. Se ubica la función del responsable de las relaciones de trabajo en el contexto de su organización y con el resto de las funciones, y se define su responsabilidad gerencial y los medios idóneos para aumentar su eficacia.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Es la materia introductoria de la rama de administración y la puerta de entrada al tramo troncal de Administración de Personal. Brinda los conocimientos básicos de administración organizacional en el marco de la evolución histórica y nacional, ubicando la función y responsabilidad gerencial del área de relaciones del trabajo dentro de la organización.

Tiene una carga de lectura moderada y menor carga ideológica o política que otras materias de primer año, por lo que suele combinarse muy bien con una materia de lectura intensa como Historia Social Contemporánea o Principios de Sociología del Trabajo.`
      },
      {
        titulo: 'Cátedra Sandro y cursada',
        texto: `Es cátedra única (Sandro). Cuenta con comisiones prácticas casi todos los días de la semana y también opción de cursar los sábados. Hay un teórico en la semana y otro los sábados (son indistintos y los docentes van rotando con nivel parejo).`
      },
      {
        titulo: 'Evaluación',
        texto: `La modalidad cambia entre los prácticos de la semana y la comisión de los sábados:

<strong class="mp-practical-recommendation">En los prácticos de lunes a viernes: se toman 2 parciales escritos (alrededor de 5 preguntas cada uno) y se promociona con 7 o más en ambos. El final es oral.</strong>

En la comisión de los sábados la cursada es más intensa en entregas: además de los 2 parciales escritos, hay que presentar una monografía (con nota conceptual) y rendir una defensa oral grupal (con nota numérica).`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Es correlativa directa de Administración de Personal I (904), así que conviene no patearla al arrancar.',
          'Cursarla antes o en paralelo a Principios de Sociología del Trabajo (901) ayuda a llegar con conceptos y autores base ya vistos.',
          'Si elegís la comisión de los sábados, tené en cuenta desde el inicio el tiempo que demanda la monografía además de los parciales.'
        ]
      }
    ]
  },
  {
    id: '901', nombre: 'Principios de Sociología del Trabajo', nivel: 1, año: 1, req: [], desbloquea: ['918','920'], tipo: 'normal', color: 'rojo', catedras: 'NOGUEIRA', carpetaDrive: 'https://drive.google.com/drive/folders/1Pc6UHmmnxguwITrBWheW_6tGuDQC_Tps?usp=drive_link',
    descripcion_corta: 'Presenta las principales corrientes del pensamiento sociológico y los conceptos básicos de la disciplina en su vínculo con el trabajo y las relaciones laborales.',
    descripcion: 'Se presentan las principales corrientes del pensamiento sociológico, y se tratan los conceptos básicos de la disciplina, desde la perspectiva de la interacción de la actividad laboral con otras dimensiones sociales significativas y del estudio de las relaciones del trabajo.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Presenta las principales corrientes del pensamiento sociológico y los conceptos básicos de la disciplina desde la interacción de la actividad laboral con otras dimensiones sociales significativas y el estudio de las relaciones del trabajo.

Es una materia de mucha lectura, por lo que conviene organizar bien el combo del cuatrimestre para no juntarla con otras materias igual de densas en bibliografía.`
      },
      {
        titulo: 'Cátedra Nogueira: teóricos y prácticos',
        texto: `Es cátedra única (Mariana Nogueira). Los teóricos son indistintos entre turno mañana y noche, y los dictan principalmente Mariana Nogueira y el docente Kalaidjian, ambos muy bien valorados por estudiantes.

<strong class="mp-practical-recommendation">Para los prácticos del turno mañana suelen recomendar las comisiones de Joana Maldován y de Alcira.</strong>`
      },
      {
        titulo: 'Evaluación',
        texto: `Se evalúa con 2 exámenes parciales escritos. Según la experiencia de cursada reportada, la promoción directa no es promediable: necesitás sacar 7 o más en cada uno de los dos parciales (confirmar siempre los criterios vigentes con tu comisión al empezar).`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'No juntarla con Historia Social Contemporánea (908) ni armar un cuatrimestre con tres materias de lectura intensa.',
          'Combinación recomendada: acompañarla con una materia más práctica/normativa (como Derecho del Trabajo I o Administración de Empresas) y/o una numérica (Estadística o Economía).',
          'Si podés cursar Administración de Empresas (903) antes o en paralelo, te da una base útil para varios temas.'
        ]
      }
    ]
  },
  {
    id: '927', nombre: 'Estadística Aplicada I', nivel: 1, año: 1, req: [], desbloquea: ['928'], tipo: 'normal', color: 'azul', catedras: 'GUIDOLIN, SPINOSA', carpetaDrive: 'https://drive.google.com/drive/folders/1DVzZVk6eTteWu4RfvG2RYSTmhErsxCbJ?usp=drive_link',
    descripcion_corta: 'Introduce los principios de la metodología de investigación y la estadística aplicada a las ciencias del trabajo para el abordaje lógico de la realidad laboral.',
    descripcion: 'Proporciona una visión amplia de los principios fundamentales de la metodología de investigación y de la estadística aplicada al área integral de las ciencias del trabajo. Estos conocimientos posibilitan acceder, con un basamento conceptual más adecuado, al cursado de otras materias correlativas a ésta. Permite al estudiante organizar lógicamente determinada forma de abordaje a su realidad laboral, como así también saber de qué diferentes formas se puede llegar a generar conocimiento.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Introduce los principios fundamentales de la metodología de investigación y la estadística aplicada a las ciencias del trabajo. Es clave porque habilita Estadística Aplicada II (928), que a su vez destraba cuatro materias centrales del tramo medio.`
      },
      {
        titulo: 'Diferencias entre cátedras',
        texto: `<strong class="mp-practical-recommendation">Cátedra Guidolin (ex Corte Rabuso): es la opción más recomendada si no venís fuerte en matemáticas o estás arrancando la carrera. La cursada es de 2 horas semanales prácticas (sin teórico presencial; el material teórico se lee por tu cuenta).</strong>

En Guidolin destacan las explicaciones de la profesora titular y de Antonella (muy clara y pausada).

Cátedra Spinosa: tiene fama de ser bastante más exigente y compleja en el plano matemático, lo que puede resultar pesado si te cuesta el área.`
      },
      {
        titulo: 'Evaluación (en Guidolin)',
        texto: `Se rinden 2 parciales prácticos (el segundo suele percibirse más accesible que el primero). La promoción es promediable (por ejemplo, 9 y 5) y permiten recuperar para promocionar, pero atención: la nota del recuperatorio reemplaza ("pisa") la nota del parcial original, incluso si es menor.

Si vas a final, en el primer llamado suele ser oral (una pregunta puntual); a partir del segundo y tercer llamado pasa a ser práctico/escrito.`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Es una excelente aliada para equilibrar un cuatrimestre junto a una materia de mucha lectura.',
          'Tené en cuenta el puente hacia Estadística Aplicada II (928): si cursás en Guidolin, reforzá bien los temas antes de pasar a la II (Fridman) para no sentir el salto.',
          'No dejes pasar muchos cuatrimestres entre Estadística I y Estadística II (como máximo uno), porque la II retoma directamente los temas de la I.'
        ]
      }
    ]
  },
  {
    id: '925', nombre: 'Economía Política I', nivel: 1, año: 1, req: [], desbloquea: ['926'], tipo: 'normal', color: 'azul', catedras: 'LEONE, STRADA', carpetaDrive: 'https://drive.google.com/drive/folders/1yWdD521j6urYgvHZBo4vjQ61aQ6d1t8o?usp=drive_link',
    descripcion_corta: 'Aborda los ejes centrales de la ciencia económica: historia económica, teorías, planificación, ingreso, consumo, ahorro, inversión y distribución.',
    descripcion: 'Se imparten los conocimientos de los aspectos decisivos de la ciencia económica, profundizando el análisis de la historia económica, teorías, planificación, ingreso, consumo, ahorro, inversión, distribución, sector externo, crecimiento y desarrollo, junto con las diversas escuelas económicas y sus implicaciones prácticas y políticas.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Aborda los ejes decisivos de la ciencia económica: historia económica, escuelas de pensamiento, ingreso, consumo, ahorro, inversión, distribución, sector externo, crecimiento y desarrollo, junto con sus implicancias prácticas y políticas.

Según el equipo docente asignado en cada cuatrimestre, el enfoque puede inclinarse más hacia el análisis político-histórico o hacia herramientas matemáticas.`
      },
      {
        titulo: 'Cátedra Leone',
        texto: `<strong class="mp-practical-recommendation">Se recomienda cursar en la cátedra Leone, especialmente si encontrás comisión con el docente Joaquín López: explica muy claro para quienes no se llevan bien con matemática y trabaja con PowerPoints completos que reducen mucho la carga de lectura extra.</strong>

En general no suele ser difícil de promocionar y la rotación de docentes hace que convivan distintos enfoques teóricos en la oferta.`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Aunque a veces se abre en verano, no es la más recomendable para cursada intensiva porque sus contenidos resultan densos para un mes y medio; mejor cursarla en cuatrimestre regular.',
          'Funciona muy bien para balancear un cuatrimestre entre una materia de lectura intensa y una práctica/normativa.'
        ]
      }
    ]
  },
  {
    id: '905', nombre: 'Derecho del Trabajo I', nivel: 1, año: 1, req: [], desbloquea: ['909'], tipo: 'normal', color: 'verde', catedras: 'DOBARRO, POMPA', carpetaDrive: 'https://drive.google.com/drive/folders/180Ry2_GypQir6mF5itmBZ_k-hPa-IFSk?usp=drive_link',
    descripcion_corta: 'Aborda el derecho individual del trabajo: concepto, fuentes, contrato de trabajo en todos sus aspectos y garantías constitucionales y de derechos humanos.',
    descripcion: 'Los estudiantes acceden a los distintos aspectos que conforman el derecho individual del Trabajo. Se estudian fundamentalmente el concepto, los fines y las fuentes del derecho del trabajo, pasándose luego a abordar el estudio del contrato de trabajo en todos sus aspectos. Especial atención se asigna al estudio de los derechos humanos y a las garantías individuales que prescribe la Constitución y la Convención Interamericana de Derechos Humanos.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Es la primera materia de la rama jurídica y aborda el derecho individual del trabajo: concepto, fines, fuentes, contrato de trabajo y garantías constitucionales y de derechos humanos.

No exige una carga pesada de lectura de manuales si seguís las clases y trabajás directamente con la ley, por lo que es muy manejable desde el primer cuatrimestre y altamente recomendable si te interesa el perfil sindical o laboral.`
      },
      {
        titulo: 'Cátedra Dobarro y recomendación de cursada',
        texto: `Las cátedras vigentes son Dobarro y Pompa.

<strong class="mp-practical-recommendation">En cátedra Dobarro se recomienda fuertemente cursar con Luis Palmeiro (teórico-práctico los jueves de 9 a 13 hs, junto a otra docente del equipo). Destaca por la claridad para explicar y el buen trato con estudiantes.</strong>`
      },
      {
        titulo: 'Evaluación',
        texto: `En la cursada con Palmeiro se toman 2 exámenes escritos (el segundo parcial suele rendirse a libro abierto con la Ley de Contrato de Trabajo). La promoción ha sido promediable (por ejemplo, 8 y 6), aunque siempre conviene confirmar la pauta de cada cuatrimestre al inicio.`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Es el inicio de una cadena troncal de 4 niveles (Derecho I → II → Derecho Adm. y Procesal → Seguridad Social): mantené continuidad anual para no atrasarte.',
          'Combina muy bien con una materia de lectura intensa (Historia Social Contemporánea o Principios de Sociología) y otra numérica (Estadística o Economía), o junto a Administración de Empresas.'
        ]
      }
    ]
  },
  {
    id: '908', nombre: 'Historia Social Contemporánea', nivel: 1, año: 1, req: [], desbloquea: ['915'], tipo: 'normal', color: 'rojo', catedras: 'DE CRISTOFORIS, ROFE/TODARO', carpetaDrive: 'https://drive.google.com/drive/folders/1BsqlDgJFzYjt37Dr766b7x6Q5uVN6R3n?usp=drive_link',
    descripcion_corta: 'Recorre los ejes de la historia contemporánea desde la revolución industrial hasta hoy, enfocándose en la evolución económico-social del mundo del trabajo en los siglos XIX y XX.',
    descripcion: 'Brinda un panorama general de los principales ejes temáticos de la historia contemporánea desde la revolución industrial hasta nuestros días. Se da especial relevancia al enfoque económico-social, tendiendo así a que el alumno logre una mejor comprensión de todo lo concerniente a la estructuración y evolución del mundo del trabajo en los siglos XIX y XX.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Recorre la historia contemporánea desde la Revolución Industrial hasta la actualidad con foco económico-social en la evolución del mundo del trabajo durante los siglos XIX y XX.

Es una de las tres materias con mayor volumen de bibliografía de toda la carrera. Aunque no destrabe muchas materias enseguida, hacerla temprano te entrena en el ritmo de lectura universitaria y te da bases históricas muy útiles para entender Derecho y las materias de años superiores.`
      },
      {
        titulo: 'Cátedra Rofe / Todaro',
        texto: `<strong class="mp-practical-recommendation">Se recomienda enfáticamente la cátedra Rofe / Todaro: resulta mucho más amable y accesible que la otra opción, con docentes muy bien dispuestos tanto en teóricos como en prácticos.</strong>

En prácticos por la mañana se destaca Federico "Fede" Funes; en teóricos, Juan Pablo Todaro (titular, por la noche) y Javier (turno mañana).`
      },
      {
        titulo: 'Evaluación',
        texto: `En el práctico de Federico Funes se rinde un primer parcial escrito tradicional (con 4 o 5 consignas donde elegís 4 para responder) y un segundo parcial en formato trabajo práctico analizando una película.`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Ideal para cursar en el primer cuatrimestre de 1.º año para tomar ritmo de lectura desde el arranque.',
          'Evitá cursarla en el mismo cuatrimestre que Principios de Sociología del Trabajo (901): entre las dos se acumula demasiada lectura.',
          'Llevá las lecturas al día y participá en clase: en comisiones que no son masivas, ir leído marca una diferencia real.'
        ]
      }
    ]
  },
  // Año 2
  {
    id: '904', nombre: 'Administración de Personal I', nivel: 2, req: ['903'], desbloquea: ['910'], tipo: 'normal', color: 'naranja', catedras: 'FLOREZ STUTZ, PRIETO / SMETANKA', carpetaDrive: 'https://drive.google.com/drive/folders/1BsTXBr7Ek-_5iQ9PsDl3wUVeppMFKIeY?usp=drive_link',
    descripcion_corta: 'Presenta la función de personal en las organizaciones, su evolución histórica y el proceso de empleos desde la creación del puesto hasta la incorporación.',
    descripcion: 'En su introducción brinda una visión global de la función de personal en las organizaciones, haciendo referencia a su evolución histórica, a la conformación del área y a las relaciones que se establecen en ella y con demás sectores de la organización. En su segunda parte, desarrolla el proceso de empleos a través de su secuencia lógica, que se inicia con la creación de un puesto y culmina con la incorporación del hombre a la organización.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Es materia de 2.º año (correlativa directa de Administración de Empresas, 903) y presenta la función de personal en las organizaciones, su evolución histórica y el proceso de empleos desde la creación del puesto hasta la incorporación.`
      },
      {
        titulo: 'Cátedras y dinámica de cursada',
        texto: `<strong class="mp-practical-recommendation">En la cátedra Prieto / Smetanka se recomienda cursar con Claudio (uno de los titulares): son 2 clases semanales de 2 horas con enfoque muy práctico y dinámico (una de ellas suele dictarse de forma virtual).</strong>

También hay buenas referencias generales sobre la cátedra Florez Stutz.`
      },
      {
        titulo: 'Evaluación y participación',
        texto: `En la cursada con Claudio se valora muchísimo la participación en clase: suele hacer preguntas directas para mantener el intercambio activo. Se rinden 2 exámenes: el primero a libro cerrado y el segundo a libro abierto (podés llevar resúmenes y material).`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Es una de las materias troncales de la carrera: no saltees cuatrimestres en la línea de Administración de Personal (al menos un nivel por año).',
          'Conviene cursarla en el mismo año que Estadística Aplicada II (928) para destrabar juntos los requisitos de Administración de Personal II (910).'
        ]
      }
    ]
  },
  {
    id: '928', nombre: 'Estadística Aplicada II', nivel: 2, req: ['927'], desbloquea: ['910','912','915','920'], tipo: 'normal', color: 'azul', catedras: 'FRIDMAN', carpetaDrive: 'https://drive.google.com/drive/folders/1DVzZVk6eTteWu4RfvG2RYSTmhErsxCbJ?usp=drive_link',
    descripcion_corta: 'Profundiza la estadística aplicada y los métodos cuantitativos para el análisis empírico en ciencias del trabajo y las relaciones laborales.',
    descripcion: 'Profundiza los principios de la metodología de investigación y la estadística aplicada al área integral de las ciencias del trabajo, brindando herramientas de análisis cuantitativo para el cursado de materias correlativas y el abordaje de la realidad laboral.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Profundiza los métodos cuantitativos y la estadística aplicada al análisis empírico de la realidad laboral. Es cátedra única (Fridman).`
      },
      {
        titulo: 'Por qué es una materia bisagra',
        texto: `<strong class="mp-practical-recommendation">No la patees: aprobar Estadística Aplicada II destraba cuatro materias clave de 3.º y 4.º año — Administración de Personal II (910), Computación y Sistemas de Información (912), Estructura Económica y Social Argentina (915) y Metodología (920).</strong>`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'No dejes pasar muchos cuatrimestres después de aprobar Estadística I (como máximo uno), porque retoma directamente los temas de la primera.',
          'Si hiciste Estadística I en Guidolin, llegá con un buen repaso hecho para encarar Fridman sin quedar atrás.',
          'Un combo equilibrado para 2.º año es cursarla junto con Psicología del Trabajo (913) y Derecho del Trabajo II (909), o junto a Adm. de Personal I (904).'
        ]
      }
    ]
  },
  { id: '926', nombre: 'Economía Política II',                    nivel: 2, req: ['925'],              desbloquea: ['907','915'],        tipo: 'normal', color: 'azul',   catedras: 'LETCHER, PERILLI (EX HERRERA)', carpetaDrive: 'https://drive.google.com/drive/folders/1yWdD521j6urYgvHZBo4vjQ61aQ6d1t8o?usp=drive_link', descripcion_corta: 'Profundiza el análisis macroeconómico del sector externo, el crecimiento, el desarrollo y las distintas escuelas económicas con sus implicancias políticas.', descripcion: 'Profundiza el estudio de la ciencia económica y sus ejes fundamentales: planificación, ingreso, consumo, ahorro, inversión, distribución, sector externo, crecimiento y desarrollo, exponiendo las diversas escuelas económicas sobre la materia así como sus implicaciones prácticas y políticas.' },
  {
    id: '909', nombre: 'Derecho del Trabajo II', nivel: 2, req: ['905'], desbloquea: ['917','914'], tipo: 'normal', color: 'verde', catedras: 'CIAMPA, RUIZ/GAMBACORTA', carpetaDrive: 'https://drive.google.com/drive/folders/1mMrGb_fqyFNbQlgaOgJk_qWw3x5f37Ii?usp=drive_link',
    descripcion_corta: 'Estudia el derecho colectivo del trabajo: relaciones colectivas, asociaciones gremiales, convenios colectivos, conflictos laborales y sus formas de solución.',
    descripcion: 'Introduce a los alumnos en los principales temas que conforman el derecho colectivo del trabajo. Se estudian tanto las relaciones colectivas de trabajo y sus sujetos, como los diversos tipos de asociaciones gremiales, su régimen legal y las condiciones y características de su funcionamiento. Se trata además sobre la negociación de convenios colectivos, los diversos tipos de conflictos colectivos y distintas formas de solución.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `A diferencia de Derecho I (derecho individual), Derecho del Trabajo II aborda el derecho colectivo / sindical: asociaciones gremiales, convenios colectivos de trabajo, conflictos colectivos y mecanismos de solución.

Por la naturaleza de sus temas, el enfoque teórico-político de cada cátedra tiene peso en la cursada, así que conviene elegir comisión sabiendo qué línea preferís.`
      },
      {
        titulo: 'Cátedras y docentes recomendados',
        texto: `<strong class="mp-practical-recommendation">Se recomienda mantener continuidad de línea respecto a Derecho I: el docente Roa (teórico-práctico) es muy destacado por estudiantes. En cátedra Ruiz / Gambacorta también se valora positivamente la comisión de los martes a la mañana dictada por uno de los titulares.</strong>

En Ruiz/Gambacorta hubo experiencias con proyectos de investigación integrados a la cursada (conviene consultar al inicio del cuatrimestre si continúan vigentes).`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Mantené la continuidad de Derecho (al menos un nivel por año) porque todavía habilita Derecho Adm. y Procesal (914) y Seguridad Social (921).',
          'Funciona muy bien combinada en 2.º año con Estadística Aplicada II (928) y Psicología del Trabajo (913), o con Administración de Personal I (904).'
        ]
      }
    ]
  },
  // Año 3
  { id: '910', nombre: 'Administración de Personal II',           nivel: 3, req: ['904','928'],        desbloquea: ['911'],              tipo: 'normal', color: 'naranja', catedras: 'MAGRINI, ZULLI', carpetaDrive: 'https://drive.google.com/drive/folders/1WeV4XVgOaR17pADUPrIDhiRb9t2JABUF?usp=drive_link', descripcion_corta: 'Desarrolla la teoría y práctica de los criterios profesionales para la asignación de remuneraciones y el diseño de una justa política salarial.', descripcion: 'Provee la teoría y la práctica de los diversos criterios profesionales relativos a la correcta asignación de remuneraciones del personal. El desarrollo de una justa política salarial es uno de los temas más salientes en la sociedad laboral, coadyuvando a un amplio entendimiento de todas las partes intervinientes, alentando a un mejor desempeño y estimulando el afán de progreso. Por el contrario, el uso de criterios o mecanismos equívocos provoca reiterados reclamos, sentimientos de injusticia y propensión al desgano, todo lo cual atenta contra los objetivos que todos aspiran a lograr en la relación laboral.' },
  { id: '912', nombre: 'Computación y Sistemas de Información',   nivel: 3, req: ['928'],              desbloquea: ['919'],              tipo: 'normal', color: 'naranja', catedras: 'GUEVARA, LASANTA / CALABRESSE', carpetaDrive: 'https://drive.google.com/drive/folders/1N48GZIw85OZiSIXZ2W6MFzfRZTADbncE?usp=drive_link', descripcion_corta: 'Brinda conocimientos sobre nuevas tecnologías informáticas aplicadas a la gestión gerencial de las relaciones del trabajo y la administración de personal.', descripcion: 'Proporciona los conocimientos básicos de las nuevas tecnologías en el campo de la informática, ya que las computadoras representan en la actualidad una herramienta de uso indispensable en los niveles gerenciales de las relaciones del trabajo y de la administración de personal en las empresas, tanto del sector público como privado.' },
  { id: '907', nombre: 'Economía del Trabajo',                    nivel: 3, req: ['926'],              desbloquea: ['916','917'],        tipo: 'normal', color: 'azul',   catedras: 'CALVO - MILIA, MIRANDA, ANA', carpetaDrive: 'https://drive.google.com/drive/folders/1FCCpGecssAYICovEQ5BaqjJzJK7oSbSu?usp=drive_link', descripcion_corta: 'Analiza desde la micro y macroeconomía la fuerza de trabajo, el mercado laboral, el desempleo, el salario, la distribución del ingreso y la economía argentina.', descripcion: 'Brinda una concepción teórica desde una perspectiva macro y microeconómica acerca de la fuerza de trabajo, la estructura y el funcionamiento del mercado de trabajo, así como los determinantes estructurales y coyunturales del nivel de desempleo y subempleo, del salario, de la distribución del ingreso y de las relaciones de la seguridad social en el mundo del trabajo, deteniéndose en la economía argentina reciente.' },
  { id: '917', nombre: 'Condiciones y MA del Trabajo I',          nivel: 3, req: ['909','907'],        desbloquea: [],                  tipo: 'normal', color: 'verde',  catedras: 'GOREN, PELAEZ / BLANKLEJDER', carpetaDrive: 'https://drive.google.com/drive/folders/1wXx1VCyvU6DXfMtKEl0O4pPs6yTnpvu6?usp=drive_link', descripcion_corta: 'Aborda la salud de los trabajadores e integra higiene, seguridad y medicina laboral examinando los factores del ambiente de trabajo y la gestión empresaria.', descripcion: 'Las distintas técnicas aplicadas a la prevención de la integridad psicofísica en el trabajo, tales como la higiene, seguridad y medicina del trabajo, son encuadradas en el campo de la salud de los trabajadores. La materia examina los distintos factores del ambiente laboral que pueden influir en ella, privilegiando la visión del hombre en situación de trabajo por encima de un mero inventario de riesgos, y contempla la incidencia de la gestión empresaria en el medio ambiente social.' },
  { id: '914', nombre: 'Derecho Adm. y Procesal del Trabajo',     nivel: 3, req: ['909'],              desbloquea: ['916','921'],        tipo: 'normal', color: 'verde',  catedras: 'RECALDE / CHINICZ, SEGAL', carpetaDrive: 'https://drive.google.com/drive/folders/140FUw0wzoE9YWSUVJbjewsIdUM4i0Dlz?usp=drive_link', descripcion_corta: 'Presenta los órganos administrativos y judiciales de solución de conflictos laborales, el acceso a ellos y el contralor jurisdiccional (art. 18 CN).', descripcion: 'Suministra a los estudiantes el conocimiento de cuáles son los órganos para solucionar los conflictos que se susciten en las relaciones del trabajo y cómo acceder a dichos órganos, como así también el indispensable contralor jurisdiccional (art. 18 de la Constitución Nacional). Proporciona la capacitación instrumental necesaria para aplicar el conocimiento sustancial.' },
  { id: '918', nombre: 'Sociología del Trabajo',                  nivel: 3, req: ['901'],              desbloquea: ['919'],             tipo: 'normal', color: 'rojo',   catedras: 'PANAIA - BOCCHICCHIO, SLADOGNA (EX CATALANO)', carpetaDrive: 'https://drive.google.com/drive/folders/17G7d-Be4HbdXBxvW7CjK7HDkHNFo5OhE?usp=drive_link', descripcion_corta: 'Analiza los cambios en el mundo del trabajo a partir de la relación entre empresa, tecnología, organización productiva y sociedad industrial.', descripcion: 'Desarrolla los principales cambios operados en el mundo del trabajo, especialmente a través de la relación entre la empresa, la tecnología y la organización del trabajo, primero enfocando el desarrollo histórico de las organizaciones productivas y de servicios, su mayor complejidad y su evolución tecnológica, y luego abordando los distintos problemas teórico-prácticos que afronta hoy la sociedad industrial.' },
  { id: '920', nombre: 'Metodología de la Investigación y la Evaluación', nivel: 3, req: ['901','913','928'], desbloquea: [],           tipo: 'normal', color: 'rojo',   catedras: 'CANGIANO, G., VEGA, VIVIANA', carpetaDrive: 'https://drive.google.com/drive/folders/1mAC8CkcNt-y33EJPNAEMqBntHkRQonVL?usp=drive_link', descripcion_corta: 'Introduce las estrategias, instrumentos y técnicas de investigación social para el análisis organizacional y de las relaciones laborales.', descripcion: 'Permite a los estudiantes conocer las principales estrategias de investigación en las ciencias sociales, reconocer en investigaciones concretas distintos instrumentos y técnicas de abordaje para el análisis organizacional y de las relaciones industriales y laborales, y desarrollar la capacidad de elección entre distintas aproximaciones alternativas, de acuerdo con los temas de investigación y las posibilidades y limitaciones conceptuales y empíricas de cada una de ellas.' },
  // Año 4
  {
    id: '911', nombre: 'Administración de Personal III', nivel: 4, req: ['910'], desbloquea: ['919'], tipo: 'normal', color: 'naranja', catedras: 'MOSQUEIRA/RATTI, PUNTE / FUENTES', carpetaDrive: 'https://drive.google.com/drive/folders/1XlMcq3m0gucppmZfGkHRd8Gic2KLFH37?usp=drive_link',
    descripcion_corta: 'Aplica técnicas de gestión de personal vinculadas a evaluación de desempeño, planificación de carrera, capacitación y modelos de calidad total.',
    descripcion: 'Proporciona los conocimientos para aplicar las técnicas de administración de personal en todo tipo de organizaciones. Incluye contenidos sobre evaluación de desempeño, planificación de carrera, capacitación, modelos de mejoramiento y de calidad total.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Cierra la línea troncal de Administración de Personal aplicando técnicas de gestión vinculadas a evaluación de desempeño, planificación de carrera, capacitación y modelos de mejoramiento y calidad total. A su vez habilita Teoría y Comportamiento Organizacional (919) en el tramo final.`
      },
      {
        titulo: 'Cátedras y recomendación',
        texto: `Las cátedras disponibles son Mosqueira / Ratti y Punte / Fuentes.

<strong class="mp-practical-recommendation">Recomendamos enfáticamente anotarte en la cátedra Mosqueira / Ratti para cursar esta materia en la recta final de la carrera.</strong>`
      }
    ]
  },
  {
    id: '915', nombre: 'Estructura Económica y Social Argentina', nivel: 4, req: ['908','926','928'], desbloquea: ['922'], tipo: 'normal', color: 'azul', catedras: 'DELGOBBO, ESCOBAR', carpetaDrive: 'https://drive.google.com/drive/folders/1a4f6rMM3lzBmTbUSS55I6ZBw6s6MUxWw?usp=drive_link',
    descripcion_corta: 'Examina la estructura social y económica argentina y el mercado de trabajo nacional y regional, su heterogeneidad, grupos ocupacionales e ingresos.',
    descripcion: 'Se describe la situación actual de la estructura social y económica de la Argentina haciendo referencia a la evolución sufrida durante el último decenio. Se analiza el desarrollo argentino, enfatizando el mercado de trabajo nacional y regional como evidencia empírica de las estructuras socioeconómicas imperantes, detectando la heterogeneidad estructural, los grupos ocupacionales, la concentración del ingreso y la estructura de la fuerza de trabajo.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Examina la estructura social y económica argentina reciente, poniendo el foco en el mercado de trabajo nacional y regional, la heterogeneidad estructural, los grupos ocupacionales y la distribución del ingreso. Habilita Historia del Movimiento Obrero (922).`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Es una de las tres materias con mayor carga de lectura de toda la carrera (junto con Historia Social Contemporánea e Historia del Movimiento Obrero).',
          'Conviene llevar la bibliografía al día y combinarla con materias más prácticas o de menor volumen de textos para no saturarte.'
        ]
      }
    ]
  },
  { id: '916', nombre: 'Relaciones del Trabajo',                  nivel: 4, req: ['907','914'],        desbloquea: ['921'],             tipo: 'final', color: 'rojo',   catedras: 'GARRO, TOMADA / SENEN GONZALEZ', carpetaDrive: 'https://drive.google.com/drive/folders/1YPrdNV0JFMA7PufQfvLxhZ_ZLiaIWDhN?usp=drive_link', descripcion_corta: 'Vincula la estructura social con los modelos de relaciones laborales, la configuración de los tres actores sociales, la negociación colectiva y el conflicto.', descripcion: 'Establece los vínculos existentes entre la estructura social y los distintos modelos de relaciones laborales a través de la historia, analizando el cambio en la configuración de los tres actores sociales intervinientes en las relaciones del trabajo y la modificación de sus conductas concretas. Expone la teoría de la negociación colectiva, desde una perspectiva sociológica, explica la teoría del conflicto y sus mecanismos de regulación, y revisa experiencias actuales locales e internacionales.' },
  {
    id: '913', nombre: 'Psicología del Trabajo', nivel: 4, req: ['903'], desbloquea: ['919','920'], tipo: 'normal', color: 'rojo', catedras: 'KALAIDJIAN, MUÑIZ', carpetaDrive: 'https://drive.google.com/drive/folders/1ikJCpkUEh3SiX9b-jYNkwtVv__JKvs_p?usp=drive_link',
    descripcion_corta: 'Analiza el trabajo como conducta humana: motivación, satisfacción, salud mental laboral, psicopatología e inserción de individuos y grupos en organizaciones.',
    descripcion: 'Explora y analiza el trabajo como conducta humana. Desde las teorías psicológicas se abordan los procesos mentales del trabajo, aptitudes, satisfacción, ansiedad y motivación, identificando la Salud Mental y el Trabajo, como también los distintos desajustes vinculados a la psicopatología del trabajo. Se analizan los aspectos psicológicos de la inserción de individuos y grupos en las organizaciones.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Analiza el trabajo como conducta humana: procesos mentales, motivación, satisfacción, salud mental laboral, psicopatología e inserción de individuos y grupos en organizaciones.

Aunque figura en el tramo de 4.º año, su única correlativa es Administración de Empresas (903), y además forma parte de la orientación de Capacitación del título intermedio de Analista.`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Es una de las materias más recomendadas para cursar en verano: resulta mucho más amable y llevadera en modalidad intensiva que materias más densas como Economía Política I.',
          'Si la cursás en cuatrimestre regular, combina muy bien en 2.º año junto a Estadística Aplicada II (928) y Derecho del Trabajo II (909).'
        ]
      }
    ]
  },
  // Tramo final
  { id: '919', nombre: 'Teoría y Comportamiento Organizacional',  nivel: 5, req: ['911','912','913','918'], desbloquea: [],             tipo: 'final', color: 'naranja', catedras: 'ARAGON (EX PIÑEYRO PRINS), VERBEKE/YEPES', carpetaDrive: 'https://drive.google.com/drive/folders/1pwzjKfobJ9Ua5n1caFFyGbzbNTUOHmSm?usp=drive_link', descripcion_corta: 'Estudia las corrientes de pensamiento organizacional para comprender los fenómenos y procesos de las organizaciones y conducir procesos de cambio.', descripcion: 'Se estudian las diferentes concepciones y corrientes de pensamiento que explican las organizaciones, sus fenómenos y procesos, para que los alumnos puedan comprender y explicar los fenómenos y procesos organizacionales como así también conducir procesos de cambio organizacional.' },
  {
    id: '922', nombre: 'Historia del Mov. Obrero Nac. e Intl.', nivel: 5, req: ['915'], desbloquea: [], tipo: 'final', color: 'rojo', catedras: 'GIORGETTI', carpetaDrive: 'https://drive.google.com/drive/folders/1nPXzS6zci2N0aAYPidTuiq26QROL9sct?usp=drive_link',
    descripcion_corta: 'Recorre la historia y el presente del sindicalismo, sus etapas, organizaciones internacionales y el movimiento obrero latinoamericano y argentino.',
    descripcion: 'Se proporciona una visión adecuada, tanto histórica como contemporánea, del ámbito sindical. Se analizan las diversas etapas que el sindicalismo ha recorrido desde su surgimiento hasta nuestros días, su evolución y las diversas organizaciones internacionales de trabajadores, junto con las principales orientaciones y formas organizativas del movimiento sindical latinoamericano y, en especial, argentino.',
    secciones: [
      {
        titulo: '¿De qué trata?',
        texto: `Recorre la historia y el presente del sindicalismo, sus etapas, organizaciones internacionales y la evolución del movimiento obrero latinoamericano y argentino. Es cátedra única (Giorgetti) y puede elegirse también dentro de la especialidad de Organización Sindical del título intermedio.`
      },
      {
        titulo: '⚠️ Consejos clave',
        tipo: 'consejos',
        lista: [
          'Es una materia pesada y de muchísima lectura: está dentro de las tres con mayor volumen bibliográfico de toda la carrera.',
          'Recomendación clave: no la curses en un cuatrimestre de 4 materias; si podés, llevala en un cuatrimestre con carga reducida (por ejemplo, 2 materias) y empezá a leer desde el primer día.'
        ]
      }
    ]
  },
  { id: '921', nombre: 'Derecho de la Seguridad Social',          nivel: 5, req: ['914','916'],        desbloquea: [],                  tipo: 'final', color: 'verde',   catedras: 'MICALE, STAMATIS', carpetaDrive: 'https://drive.google.com/drive/folders/1MUIW2LtlSDjkbWGZVXvr2Mg1dVhelpOr?usp=drive_link', descripcion_corta: 'Estudia la teoría general y las fuentes de la seguridad social junto con sus subsistemas en Argentina: previsional, salud, riesgos del trabajo y desempleo.', descripcion: 'Aborda los principios, fuentes y marco constitucional de la seguridad social, las contingencias sociales protegidas y el régimen de sus subsistemas en la Argentina: sistema previsional, obras sociales, riesgos del trabajo, asignaciones familiares y prestaciones por desempleo.' },
  // Idioma
  { id: '991', nombre: 'Inglés I',   nivel: 2, req: ['6 materias aprobadas'], desbloquea: ['992'], tipo: 'idioma', color: 'celeste', catedras: 'PAMPILLO, SALCEEK', descripcion_corta: 'Primer nivel obligatorio de idioma extranjero orientado a la lectura y comprensión de textos académicos y del ámbito laboral en inglés.', descripcion: 'Primer nivel obligatorio del requisito de idioma inglés de la carrera, orientado a incorporar estrategias de lectocomprensión de textos generales y vinculados a las relaciones del trabajo.' },
  { id: '992', nombre: 'Inglés II',  nivel: 3, req: ['991'],                  desbloquea: ['993'], tipo: 'idioma', color: 'celeste', catedras: 'PAMPILLO, SALCEEK', descripcion_corta: 'Segundo nivel obligatorio de idioma inglés enfocado en el análisis y comprensión de bibliografía especializada en relaciones laborales.', descripcion: 'Segundo nivel obligatorio del requisito de idioma inglés de la carrera, enfocado en profundizar la lectocomprensión de textos y documentos técnicos del área de las relaciones laborales.' },
  { id: '993', nombre: 'Inglés III', nivel: 4, req: ['992'],                  desbloquea: [],      tipo: 'idioma', color: 'celeste', catedras: 'PAMPILLO, SALCEEK', descripcion_corta: 'Tercer y último nivel obligatorio de idioma inglés centrado en la lectura fluida e interpretación de textos académicos y profesionales complejos.', descripcion: 'Tercer y último nivel obligatorio del requisito de idioma inglés de la carrera, centrado en la interpretación autónoma de bibliografía académica y documentos profesionales.' },
  // Optativas
  { id: 'OPT', nombre: 'Optativas (2 a elegir)', nivel: 5, req: ['Consultá el requisito vigente de optativas'], desbloquea: [], tipo: 'optativa' },
];

const RT_TABLA = [
  { cod:'901', nombre:'Principios de Sociología del Trabajo', req:'CBC Completo', desbloquea:'Sociología del Trabajo, Metodología' },
  { cod:'903', nombre:'Administración de Empresas', req:'CBC Completo', desbloquea:'Adm. de Personal I, Psicología del Trabajo' },
  { cod:'905', nombre:'Derecho del Trabajo I', req:'CBC Completo', desbloquea:'Derecho del Trabajo II' },
  { cod:'925', nombre:'Economía Política I', req:'CBC Completo', desbloquea:'Economía Política II' },
  { cod:'927', nombre:'Estadística Aplicada I', req:'CBC Completo', desbloquea:'Estadística Aplicada II' },
  { cod:'908', nombre:'Historia Social Contemporánea', req:'CBC Completo', desbloquea:'Estructura Económica y Social Argentina' },
  { cod:'904', nombre:'Administración de Personal I', req:'903', desbloquea:'Administración de Personal II' },
  { cod:'913', nombre:'Psicología del Trabajo', req:'903', desbloquea:'Teoría y Comp. Organizacional, Metodología' },
  { cod:'926', nombre:'Economía Política II', req:'925', desbloquea:'Economía del Trabajo, Estructura Económica' },
  { cod:'928', nombre:'Estadística Aplicada II', req:'927', desbloquea:'Adm. Personal II, Computación, Estructura Ec., Metodología' },
  { cod:'909', nombre:'Derecho del Trabajo II', req:'905', desbloquea:'Derecho Adm. y Procesal, Condiciones y MA' },
  { cod:'910', nombre:'Administración de Personal II', req:'904 + 928', desbloquea:'Administración de Personal III' },
  { cod:'912', nombre:'Computación y Sistemas de Información', req:'928', desbloquea:'Teoría y Comp. Organizacional' },
  { cod:'907', nombre:'Economía del Trabajo', req:'926', desbloquea:'Relaciones del Trabajo, Condiciones y MA' },
  { cod:'918', nombre:'Sociología del Trabajo', req:'901', desbloquea:'Teoría y Comp. Organizacional' },
  { cod:'914', nombre:'Derecho Adm. y Procesal del Trabajo', req:'909', desbloquea:'Relaciones del Trabajo, Derecho Seg. Social' },
  { cod:'920', nombre:'Metodología de la Investigación y la Evaluación', req:'901 + 913 + 928', desbloquea:'—' },
  { cod:'917', nombre:'Condiciones y MA del Trabajo I', req:'907 + 909', desbloquea:'—' },
  { cod:'911', nombre:'Administración de Personal III', req:'910', desbloquea:'Teoría y Comp. Organizacional' },
  { cod:'915', nombre:'Estructura Económica y Social Argentina', req:'908 + 926 + 928', desbloquea:'Historia del Mov. Obrero' },
  { cod:'916', nombre:'Relaciones del Trabajo', req:'907 + 914', desbloquea:'Derecho de la Seguridad Social' },
  { cod:'919', nombre:'Teoría y Comportamiento Organizacional', req:'911 + 912 + 913 + 918', desbloquea:'—' },
  { cod:'921', nombre:'Derecho de la Seguridad Social', req:'914 + 916', desbloquea:'—' },
  { cod:'922', nombre:'Historia del Mov. Obrero Nac. e Intl.', req:'915', desbloquea:'—' },
  { cod:'—', nombre:'Optativa I y II', req:'Consultá el requisito vigente de optativas', desbloquea:'—' },
  { cod:'991', nombre:'Inglés I', req:'6 materias aprobadas', desbloquea:'Inglés II' },
  { cod:'992', nombre:'Inglés II', req:'Inglés I', desbloquea:'Inglés III' },
  { cod:'993', nombre:'Inglés III', req:'Inglés II', desbloquea:'—' },
];

/* ──────────────── GRID DE MATERIAS ──────────────── */

const RT_COLOR_MAP = {
  verde:   '#1a7a2e',
  naranja: '#e65100',
  rojo:    '#c62828',
  azul:    '#1565c0',
  celeste: '#0097a7',
};

/* IDs de las materias obligatorias para el título intermedio (Analista en RT) */
const RT_IDS_ANALISTA = new Set([
  '901', // Principios de Sociología del Trabajo
  '903', // Administración de Empresas
  '904', // Adm. de Personal I
  '905', // Derecho del Trabajo I
  '907', // Economía del Trabajo
  '908', // Historia Social Contemporánea
  '909', // Derecho del Trabajo II
  '910', // Adm. de Personal II
  '911', // Adm. de Personal III
  '912', // Computación y Sistemas de Información
  '925', // Economía Política I
  '926', // Economía Política II
  '927', // Estadística Aplicada I
  '928', // Estadística Aplicada II
]);

/* Especialidades del título intermedio de Analista en RT */
const RT_ANALISTA_ORIENTATIONS = {
  capacitacion: {
    label: '📚 Capacitación',
    items: [
      { id: '913', label: 'Psicología del Trabajo (Licenciatura)', mainId: '913' },
      { id: 'rt-cap-pcc', label: 'Programación y Control de la Capacitación' },
      { id: 'rt-cap-mc', label: 'Métodos de Capacitación' }
    ]
  },
  liquidacion: {
    label: '💰 Liquidación de Remuneraciones',
    items: [
      { id: 'rt-liq-lrb', label: 'Liquidación de Remuneraciones y Beneficios' },
      { id: '921', label: 'Derecho de la Seguridad Social (Licenciatura)', mainId: '921' },
      { id: 'rt-liq-oap', label: 'Organización del Archivo de Personal' }
    ]
  },
  sindical: {
    label: '🤝 Organización Sindical',
    items: [
      { id: 'rt-sin-oas', label: 'Organización y Administración Sindical' },
      { id: 'rt-sin-eos', label: 'Estructura y Org. de las Obras Sociales' },
      { id: 'rt-sin-elec', label: '1 a elegir: Hist. Mov. Obrero / RT / CyMA' }
    ]
  }
};

let rtOnlyAnalistaActive = false;

function renderRtGrid(filter) {
  const grid = document.getElementById('rt-materias-grid');
  if (!grid) return;
  const q = (filter || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  const visible = RT_MATERIAS.filter(m => {
    if (m.tipo === 'optativa') return false;
    if (rtOnlyAnalistaActive && !RT_IDS_ANALISTA.has(m.id)) return false;
    if (!q) return true;
    return m.nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(q) || m.id.includes(q);
  });

  document.getElementById('rt-no-results').style.display = visible.length ? 'none' : 'flex';
  document.getElementById('rt-search-clear').style.display = q ? 'block' : 'none';

  const añoLabel = [
    '', 'Primer año', 'Segundo año', 'Tercer año', 'La recta final', 'La recta final', 'Idioma'
  ];

  grid.innerHTML = visible.map(m => {
    const reqNames = m.req.map(r => {
      const found = RT_MATERIAS.find(mat => mat.id === r);
      return found ? found.nombre : r;
    });
    
    const chips = reqNames.map(r => `<span class="rt-chip-req">${r}</span>`).join('');
    // Preserve chairs with two surnames and names containing commas.
    const chairNames = m.id === '907' ? ['CALVO - MILIA', 'MIRANDA, ANA']
      : m.id === '920' ? ['CANGIANO, G.', 'VEGA, VIVIANA']
      : (m.catedras || '').split(',').map(name => name.trim()).filter(Boolean);
    const catedrasHTML = chairNames.length ? `<div class="rt-card-catedras"><span class="rt-card-section-label">Cátedras</span><div class="rt-card-chair-list">${chairNames.map((name, index) => `<span class="rt-chair-chip rt-chair-chip-${index % 4}">${name}</span>`).join('')}</div></div>` : '';

    const colorHex = RT_COLOR_MAP[m.color] || '#1a7a2e';
    const nivelStr = m.año === 1 ? 'Primer año' : (añoLabel[m.nivel] || '');
    const analistaTag = RT_IDS_ANALISTA.has(m.id)
      ? `<span class="rt-chip-analista">Título intermedio</span>`
      : '';
    const reqHTML = `<div class="rt-card-requisitos"><div class="rt-card-req-heading"><span class="rt-card-section-label">Para cursarla</span>${analistaTag}</div><div class="rt-card-chips">${chips || '<span class="rt-chip-req">CBC completo</span>'}</div></div>`;

    const nameEsc = m.nombre.replace(/'/g, "\\'");
    const descHTML = m.descripcion_corta ? `<p class="rt-card-desc">${m.descripcion_corta}</p>` : '';
    const hasFullCard = Array.isArray(m.secciones) && m.secciones.length > 0;
    const clickAction = hasFullCard
      ? `window.goRTMateria('${m.id}')`
      : `window.openRtMateriaModal('${m.id}', '${nameEsc}')`;
    const footerCta = hasFullCard
      ? `Ver ficha completa <span aria-hidden="true">→</span>`
      : `Ver materia y comisiones <span aria-hidden="true">→</span>`;
    const footerClass = hasFullCard ? 'rt-card-click-schedules rt-card-click-schedules--full' : 'rt-card-click-schedules';

    return `
      <div id="rt-card-${m.id}" class="rt-materia-card ${m.tipo}" onclick="${clickAction}" style="--rt-card-branch:${colorHex};border-top: 4px solid ${colorHex}; cursor: pointer;">
        <div class="rt-card-meta"><div class="rt-card-codigo" style="color:${colorHex};">${m.id}</div><div class="rt-card-nivel">${nivelStr}</div></div>
        <div class="rt-card-nombre">${m.nombre}</div>
        ${descHTML}
        ${catedrasHTML}
        ${reqHTML}
        <div class="${footerClass}">
          ${footerCta}
        </div>
      </div>`;
  }).join('');
}

window.openRtMateriaModal = function (id, nombre) {
  const modal = document.getElementById('rt-materia-modal');
  if (!modal) return;

  const mat = RT_MATERIAS.find(m => m.id === id);
  if (!mat) return;

  const desbloquea = mat.desbloquea.length
    ? mat.desbloquea.map(d => {
        const m2 = RT_MATERIAS.find(x => x.id === d);
        return m2 ? m2.nombre : d;
      }).join(', ')
    : '—';

  const reqNames = mat.req.map(r => {
    const found = RT_MATERIAS.find(x => x.id === r);
    return found ? found.nombre : r;
  });
  const reqText = reqNames.length ? reqNames.join(', ') : 'CBC Completo';

  document.getElementById('rt-m-modal-code').textContent = id;
  document.getElementById('rt-m-modal-title').textContent = nombre;
  const descEl = document.getElementById('rt-m-modal-desc');
  if (descEl) {
    const descText = mat.descripcion || mat.descripcion_corta || '';
    descEl.textContent = descText;
    descEl.hidden = !descText;
  }
  document.getElementById('rt-m-modal-req').textContent = reqText;
  document.getElementById('rt-m-modal-desbloquea').textContent = desbloquea;
  
  // Asegurar que los textos esten visibles para materias normales
  const reqSpan = document.getElementById('rt-m-modal-req');
  const desSpan = document.getElementById('rt-m-modal-desbloquea');
  if (reqSpan && reqSpan.parentElement) reqSpan.parentElement.style.display = 'block';
  if (desSpan && desSpan.parentElement) desSpan.parentElement.style.display = 'block';

  const catWrap = document.getElementById('rt-m-modal-catedras-wrap');
  const catVal = document.getElementById('rt-m-modal-catedras');
  if (mat.catedras) {
    catWrap.style.display = 'block';
    catVal.textContent = mat.catedras;
  } else {
    catWrap.style.display = 'none';
  }

  let driveWrap = document.getElementById('rt-m-modal-drive-wrap');
  const infoBox = modal.querySelector('.rt-materia-modal-info');
  if (!driveWrap && infoBox) {
    driveWrap = document.createElement('div');
    driveWrap.id = 'rt-m-modal-drive-wrap';
    driveWrap.className = 'rt-m-modal-drive-wrap';
    infoBox.appendChild(driveWrap);
  }
  if (driveWrap) {
    if (mat.carpetaDrive) {
      const safeName = (mat.nombre || '').replace(/'/g, "\\'");
      driveWrap.style.display = 'block';
      driveWrap.innerHTML = `<a class="rt-m-modal-drive-btn" href="${mat.carpetaDrive}" target="_blank" rel="noopener" onclick="return window.openRtDriveWithNotice(event, '${mat.carpetaDrive}', '${safeName}')">📂 Bibliografía</a>`;
    } else {
      driveWrap.style.display = 'none';
      driveWrap.innerHTML = '';
    }
  }

  // Set loading state for comisiones
  const comContainer = document.getElementById('rt-m-modal-comisiones');
  comContainer.innerHTML = `<div class="comisiones-loading" style="font-size:0.85rem;color:#888;">Cargando comisiones...</div>`;

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  if (window.renderMateriaComisiones) {
    window.renderMateriaComisiones(nombre, 'rt-m-modal-comisiones', 'rt');
  }
};

window.closeRtMateriaModal = function () {
  const modal = document.getElementById('rt-materia-modal');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';
};

window.closeRtBiblioNotice = function () {
  const overlay = document.getElementById('rt-biblio-notice-modal');
  if (overlay) overlay.style.display = 'none';
};

window.openRtDriveWithNotice = function (event, url, materiaNombre) {
  if (event) event.preventDefault();
  if (!url) return false;

  let overlay = document.getElementById('rt-biblio-notice-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'rt-biblio-notice-modal';
    overlay.className = 'rt-biblio-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'rt-biblio-notice-title');
    overlay.innerHTML = `
      <div class="rt-biblio-box">
        <div class="rt-biblio-header">
          <h3 id="rt-biblio-notice-title">📂 Bibliografía · Relaciones del Trabajo</h3>
          <button type="button" class="rt-biblio-close" aria-label="Cerrar aviso" onclick="window.closeRtBiblioNotice()">✕</button>
        </div>
        <div class="rt-biblio-body">
          <div class="rt-biblio-alert">
            😔 Los programas de cada materia no están cargados porque la dirección de la carrera no los sube.
          </div>
          <div class="rt-biblio-actions">
            <button type="button" class="rt-biblio-cancel-btn" onclick="window.closeRtBiblioNotice()">Cerrar</button>
          </div>
        </div>
      </div>`;
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) window.closeRtBiblioNotice();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.style.display !== 'none') {
        window.closeRtBiblioNotice();
      }
    });
    document.body.appendChild(overlay);
  }

  const titleEl = document.getElementById('rt-biblio-notice-title');
  if (titleEl) {
    titleEl.textContent = materiaNombre ? `📂 Bibliografía · ${materiaNombre}` : '📂 Bibliografía · Relaciones del Trabajo';
  }
  overlay.style.display = 'flex';
  return false;
};

function renderRtMateria(m) {
  const view = document.getElementById('rt-materia-view');
  if (!view || !m) return;

  const añoLabel = ['', 'Primer año', 'Segundo año', 'Tercer año', 'La recta final', 'La recta final', 'Idioma'];
  const nivelStr = m.año === 1 ? 'Primer año' : (añoLabel[m.nivel] || '');
  const reqNames = (m.req || []).map(r => {
    const found = RT_MATERIAS.find(x => x.id === r);
    return found ? found.nombre : r;
  });
  const reqText = reqNames.length ? reqNames.join(', ') : 'CBC Completo';
  const desbloquea = (m.desbloquea || []).length
    ? m.desbloquea.map(d => {
        const m2 = RT_MATERIAS.find(x => x.id === d);
        return m2 ? m2.nombre : d;
      }).join(', ')
    : '—';

  const secsHtml = (m.secciones || []).map(sec => {
    const bodyHtml = sec.lista
      ? `<ul>${sec.lista.map(item => `<li>${item}</li>`).join('')}</ul>`
      : sec.texto.split('\n\n').filter(Boolean).map(p => `<p>${p.replace(/\n/g, ' ')}</p>`).join('');
    return `
      <div class="rt-mp-sec${sec.tipo === 'consejos' ? ' consejos' : ''}">
        <div class="rt-mp-sec-title">${sec.titulo}</div>
        <div class="rt-mp-sec-body">${bodyHtml}</div>
      </div>`;
  }).join('');

  const fullSubjects = RT_MATERIAS.filter(x => Array.isArray(x.secciones) && x.secciones.length);
  const idx = fullSubjects.findIndex(x => x.id === m.id);
  const prev = idx > 0 ? fullSubjects[idx - 1] : null;
  const next = idx >= 0 && idx < fullSubjects.length - 1 ? fullSubjects[idx + 1] : null;

  const svgFolder = '<svg class="mh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>';
  const rtTagParts = [`Cód. ${m.id}`];
  if (nivelStr) rtTagParts.push(nivelStr);
  const rtHasDrive = !!m.carpetaDrive;

  view.innerHTML = `
    <div class="rt-mp-hero ${m.color || 'rojo'}" data-area-color="${m.color || 'rojo'}">
      <div class="rt-mp-inner">
        <div class="mh-top">
          <button class="rt-mp-back mh-back" type="button" onclick="window.goRTHome()">← Todas las materias</button>
          <span class="mh-tag mh-tag-${m.color || 'rojo'}">${rtTagParts.join(' · ')}</span>
        </div>
        <h1 class="rt-mp-title mh-title">${m.nombre}</h1>
        <div class="rt-mp-meta mh-meta-grid">
          ${m.catedras ? `<div class="mh-meta-item"><span class="mh-meta-label">Cátedras</span><span class="mh-meta-value">${m.catedras}</span></div>` : ''}
          ${RT_IDS_ANALISTA.has(m.id) ? `<div class="mh-meta-item"><span class="mh-meta-label">Alcance</span><span class="mh-meta-value">Incluye título intermedio</span></div>` : ''}
        </div>
        ${rtHasDrive ? `
        <div class="mh-actions mh-actions-1">
          <a class="mh-btn mh-btn-primary" href="${m.carpetaDrive}" target="_blank" rel="noopener" onclick="return window.openRtDriveWithNotice(event, '${m.carpetaDrive}', '${m.nombre.replace(/'/g, "\\'")}')">${svgFolder}<span>Ver bibliografía</span></a>
        </div>` : ''}
      </div>
    </div>
    <div class="rt-mp-body">
      <div class="rt-mp-ficha">
        <h3>📋 Ficha rápida</h3>
        <div class="rt-mp-ficha-grid">
          <div class="rt-mp-ficha-item"><label>Para cursarla</label><span>${reqText}</span></div>
          <div class="rt-mp-ficha-item"><label>Al aprobarla, abrís</label><span>${desbloquea}</span></div>
          <div class="rt-mp-ficha-item"><label>Cátedras</label><span>${m.catedras || '—'}</span></div>
        </div>
      </div>
      ${secsHtml}
      <div id="rt-view-comisiones-section" class="rt-mp-sec mp-comisiones theme-rt">
        <div class="rt-mp-sec-title">🕒 Horarios y Comisiones <small style="font-size:0.8em;font-weight:500;color:#888">(2C 2026)</small></div>
        <div class="skeleton-comisiones"><div class="skeleton-row"></div><div class="skeleton-row"></div><div class="skeleton-row"></div></div>
      </div>
      <div class="rt-mp-nav">
        ${prev ? `<button class="rt-mp-nav-btn" type="button" onclick="window.goRTMateria('${prev.id}')"><small>← Anterior</small>${prev.nombre}</button>` : '<div></div>'}
        ${next ? `<button class="rt-mp-nav-btn next" type="button" onclick="window.goRTMateria('${next.id}')"><small>Siguiente →</small>${next.nombre}</button>` : '<div></div>'}
      </div>
    </div>`;

  if (window.renderMateriaComisiones) {
    window.renderMateriaComisiones(m.nombre, 'rt-view-comisiones-section', 'rt');
  } else {
    document.addEventListener('urbanaSchedulerReady', function () {
      window.renderMateriaComisiones(m.nombre, 'rt-view-comisiones-section', 'rt');
    }, { once: true });
  }
}

function filterRtMaterias(val) {
  renderRtGrid(val);
}

function clearRtSearch() {
  const inp = document.getElementById('rt-search-input');
  if (inp) inp.value = '';
  renderRtGrid('');
}

function toggleRtAnalistaFilter() {
  rtOnlyAnalistaActive = !rtOnlyAnalistaActive;
  const btn = document.getElementById('rt-btn-analista-filter');
  if (btn) {
    btn.setAttribute('aria-pressed', String(rtOnlyAnalistaActive));
    if (rtOnlyAnalistaActive) {
      btn.style.background = 'var(--rt-bordo)';
      btn.style.color = '#fff';
      btn.style.border = '2px solid var(--rt-bordo)';
      btn.textContent = 'Solo título intermedio ✓';
    } else {
      btn.style.background = '#fff';
      btn.style.color = 'var(--rt-bordo)';
      btn.style.border = '2px solid var(--rt-bordo)';
      btn.textContent = 'Solo título intermedio';
    }
  }
  const inp = document.getElementById('rt-search-input');
  renderRtGrid(inp ? inp.value : '');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => renderRtGrid(''));
} else {
  renderRtGrid('');
}

/* ──────────────── MODAL RT ──────────────── */

function openRtModal() {
  const overlay = document.getElementById('rt-modal-corr');
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderRtMapa();
  renderRtTabla();
}

function closeRtModal() {
  const overlay = document.getElementById('rt-modal-corr');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function switchRtTab(tab) {
  document.querySelectorAll('.rt-tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.rt-modal-tab').forEach(b => b.classList.remove('active'));
  document.getElementById('rt-tab-' + tab).classList.add('active');
  document.getElementById('rt-tab-btn-' + tab).classList.add('active');
}

/* ──────────────── TABLA CORRELATIVIDADES ──────────────── */

function renderRtTabla() {
  const tbody = document.getElementById('rt-corr-tbody');
  if (!tbody || tbody.innerHTML) return;
  tbody.innerHTML = RT_TABLA.map(r => `
    <tr>
      <td class="rt-cod">${r.cod}</td>
      <td><strong>${r.nombre}</strong></td>
      <td>${r.req}</td>
      <td>${r.desbloquea}</td>
    </tr>`).join('');
}

/* ──────────────── MAPA SVG ──────────────── */

const RT_NODOS = {
  '903': [0, 0.7, 'Administración★\nde Empresas', '#1a7a2e', 'CBC Completo'],
  '927': [0, 2.5, 'Estadística★\nAplicada I', '#1a7a2e', 'CBC Completo'],
  '925': [0, 3.5, 'Economía★\nPolítica I', '#1a7a2e', 'CBC Completo'],
  'idiomas': [0, 4.4, '3 niveles\nde idioma', '#555', '6 materias'],
  '905': [0, 5.3, 'Derecho del★\nTrabajo I', '#1a7a2e', 'CBC Completo'],

  '904': [1, 0, 'Administración★\nde Personal I', '#1a7a2e', '903'],
  '913': [1, 1, 'Psicología del\nTrabajo', '#1a7a2e', '903'],
  '928': [1, 2.5, 'Estadística★\nAplicada II', '#1a7a2e', '927'],
  '926': [1, 3.5, 'Economía★\nPolítica II', '#1a7a2e', '925'],
  '917': [1.5, 4.4, 'Condiciones y\nMedio Ambiente\ndel Trabajo I', '#1a7a2e', '907 + 909'],
  '909': [1, 5.3, 'Derecho del★\nTrabajo II', '#1a7a2e', '905'],

  '910': [2, 0, 'Administración★\nde Personal II', '#1a7a2e', '904 + 928'],
  '920': [2, 1.5, 'Metodología de\nla Investigación\ny de Evaluación', '#1a7a2e', '901+913+928'],
  '908': [2, 3, 'Historia Social★\nContemporánea', '#1a7a2e', 'CBC Completo'],
  '907': [2.5, 4.4, 'Economía★\ndel Trabajo', '#1a7a2e', '926'],
  '914': [2, 5.3, 'Derecho Adm.\ny Procesal del\nTrabajo', '#1a7a2e', '909'],

  '911': [3, 0, 'Administración★\nde Personal III', '#1a7a2e', '910'],
  '901': [3, 1.5, 'Principios de★\nSociología\ndel Trabajo', '#1a7a2e', 'CBC Completo'],
  '912': [3, 2.5, 'Computación y★\nSistemas de\nInformación', '#1a7a2e', '928'],
  '915': [3, 3.5, 'Estructura\nEconómica y\nSocial Argentina', '#1a7a2e', '908+926+928'],
  '916': [3, 5.3, 'Relaciones\ndel Trabajo', '#1a7a2e', '907 + 914'],

  '919': [4, 0.7, 'Teoría y\nComportamiento\nOrganizacional', '#1a7a2e', '911+912+913+918'],
  '918': [4, 1.8, 'Sociología del\nTrabajo', '#1a7a2e', '901'],
  '922': [4, 3.5, 'Historia del Mov.\nObrero Nacional\ne Internacional', '#1a7a2e', '915'],
  '921': [4, 5.3, 'Derecho a la\nSeguridad Social', '#1a7a2e', '914 + 916'],
  
  'optativas': [4.5, -0.2, '2 materias optativas\nConsultar requisito\nvigente', '#555', 'Consultá el requisito vigente de optativas']
};

const RT_ARISTAS = [
  ['903','904'],['903','913'],
  ['927','928'],
  ['925','926'],
  ['905','909'],
  ['908','915'],
  ['904','910'],['928','910'],
  ['928','912'],['928','920'],
  ['926','907'],['926','915'],
  ['909','914'],['909','917'],
  ['910','911'],
  ['912','919'],
  ['907','916'],['907','917'],
  ['914','916'],['914','921'],
  ['918','919'],
  ['901','918'],['901','920'],
  ['913','919'],['913','920'],
  ['911','919'],
  ['915','922'],
  ['916','921'],
];

function renderRtMapa() {
  const container = document.getElementById('rt-mapa-svg-container');
  if (!container || container.querySelector('svg')) return;

  const CW = 150, RH = 110, PAD = 25;
  const cols = 6, rows = 6.5;
  const W = cols * CW + PAD * 2;
  const H = rows * RH + PAD * 2;

  const pos = {};
  for (const [id, data] of Object.entries(RT_NODOS)) {
    pos[id] = {
      x: PAD + data[0] * CW + CW / 2,
      y: PAD + data[1] * RH + RH / 2,
    };
  }

  let svgArrows = '';
  for (const [src, dst] of RT_ARISTAS) {
    if (!pos[src] || !pos[dst]) continue;
    
    let x1, y1, x2, y2;
    const dx = pos[dst].x - pos[src].x;
    const dy = pos[dst].y - pos[src].y;

    if (Math.abs(dx) >= Math.abs(dy)) {
      if (dx > 0) {
        x1 = pos[src].x + 55; y1 = pos[src].y;
        x2 = pos[dst].x - 55; y2 = pos[dst].y;
      } else {
        x1 = pos[src].x - 55; y1 = pos[src].y;
        x2 = pos[dst].x + 55; y2 = pos[dst].y;
      }
      const mdx = Math.abs(x2 - x1) * 0.45;
      svgArrows += `<path d="M${x1},${y1} C${x1 + (dx>0?mdx:-mdx)},${y1} ${x2 - (dx>0?mdx:-mdx)},${y2} ${x2},${y2}" fill="none" stroke="#666" stroke-width="2.5" marker-end="url(#arrowhead-rt)" opacity="1"/>`;
    } else {
      if (dy > 0) {
        x1 = pos[src].x; y1 = pos[src].y + 22;
        x2 = pos[dst].x; y2 = pos[dst].y - 22;
      } else {
        x1 = pos[src].x; y1 = pos[src].y - 22;
        x2 = pos[dst].x; y2 = pos[dst].y + 22;
      }
      const mdy = Math.abs(y2 - y1) * 0.45;
      svgArrows += `<path d="M${x1},${y1} C${x1},${y1 + (dy>0?mdy:-mdy)} ${x2},${y2 - (dy>0?mdy:-mdy)} ${x2},${y2}" fill="none" stroke="#666" stroke-width="2.5" marker-end="url(#arrowhead-rt)" opacity="1"/>`;
    }
  }

  let svgNodes = '';
  for (const [id, data] of Object.entries(RT_NODOS)) {
    const [col, row, label, color, req] = data;
    const { x, y } = pos[id];
    const lines = label.split('\n');
    const escaped = label.replace(/'/g, '&apos;');
    const reqEsc  = req.replace(/'/g, '&apos;');
    
    let nameEsc = escaped;
    let nodeColor = color;
    if (id !== 'idiomas' && id !== 'optativas') {
      const mat = RT_MATERIAS.find(m => m.id === id);
      if (mat) {
        nameEsc = mat.nombre.replace(/'/g, '&apos;');
        if (mat.color && RT_COLOR_MAP[mat.color]) {
          nodeColor = RT_COLOR_MAP[mat.color];
        }
      }
    }

    const isAnalista = label.includes('★');
    const strokeColor = isAnalista ? '#111' : nodeColor;
    const strokeWidth = isAnalista ? '2.5' : '1.5';

    svgNodes += `<g class="rt-node" onclick="${id !== 'idiomas' && id !== 'optativas' ? `rtShowDetail('${id}','${nameEsc}','${reqEsc}')` : ''}" style="${id !== 'idiomas' && id !== 'optativas' ? 'cursor:pointer' : ''}">
      <rect x="${x - 58}" y="${y - 23}" width="116" height="46" rx="${id === 'idiomas' || id === 'optativas' ? '0' : '6'}"
        fill="${nodeColor}" stroke="${strokeColor}" stroke-width="${strokeWidth}" opacity="1"/>
      ${lines.map((ln, i) => `
        <text x="${x}" y="${y + (lines.length === 1 ? 4 : lines.length === 2 ? i * 14 - 3 : i * 12 - 8)}"
          text-anchor="middle" fill="#fff" font-size="${id==='optativas' ? '9' : '10.5'}" font-weight="${ln.includes('★') ? '700' : '500'}"
          font-family="Barlow, sans-serif">${ln.replace('★', '<tspan fill="#111" font-size="13">★</tspan>')}</text>`).join('')}
    </g>`;
  }

  svgNodes += `
    <g transform="translate(${W/2}, ${H - 25})">
      <text x="0" y="0" text-anchor="middle" fill="#555" font-size="13.5" font-family="Barlow, sans-serif" font-weight="600">
        ★ Aprobadas estas materias, se puede comenzar con una de las tres especializaciones para el título intermedio (Analista en Relaciones del Trabajo).
      </text>
    </g>
  `;

  container.innerHTML = `
  <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"
    style="width:100%;min-width:${W}px;height:auto;background:#fff;border-radius:12px;padding:20px;">
    <defs>
      <marker id="arrowhead-rt" markerWidth="6" markerHeight="6"
        refX="5" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#666"/>
      </marker>
    </defs>
    ${svgArrows}
    ${svgNodes}
  </svg>`;
}

function rtShowDetail(id, nombre, req) {
  const panel = document.getElementById('rt-node-detail');
  if (!panel) return;
  const mat = RT_MATERIAS.find(m => m.id === id);
  if (!mat) return;

  const desbloquea = mat.desbloquea.length
    ? mat.desbloquea.map(d => {
        const m2 = RT_MATERIAS.find(x => x.id === d);
        return m2 ? m2.nombre : d;
      }).join(', ')
    : '—';

  const catedrasHTML = mat.catedras ? `<p><strong>Cátedra(s):</strong> ${mat.catedras}</p>` : '';
  const nombreEsc = nombre.replace(/'/g, '&apos;');

  panel.style.display = 'block';
  panel.innerHTML = `
    <h3>${id} · ${nombre}</h3>
    <p><strong>Para cursarla:</strong> ${req || 'CBC Completo'}</p>
    <p><strong>Al aprobarla, abrís:</strong> ${desbloquea}</p>
    ${catedrasHTML}
    <button onclick="if(typeof closeRtModal==='function')closeRtModal();window.goRTMateria('${id}')" style="margin-top:8px;padding:6px 14px;background:var(--rt-bordo);color:#fff;border:none;border-radius:6px;cursor:pointer;font-family:'Barlow',sans-serif;font-size:0.85rem;">Ver ficha completa →</button>`;
}

/* ──────────────── TIMELINE ──────────────── */

const RT_TIMELINE = [
  {
    num: '0',
    etapa: 'Año 0 · El punto de partida',
    titulo: 'Las 6 materias del CBC',
    texto: 'Las 6 materias del Ciclo Básico Común, comunes a toda la UBA. Ninguna tiene correlativa entre sí. Una vez aprobado el CBC, se abren simultáneamente 6 materias de la carrera.',
    chips: ['IPC','ICSE','Economía','Psicología','Sociología','Ciencia Política'],
    extra: null,
  },
  {
    num: '1',
    etapa: 'Primer año · La base de todo el árbol',
    titulo: 'El momento más abierto',
    texto: 'Con el CBC completo se habilitan 6 materias en simultáneo. Es la fase más abierta de la carrera y la que define cuánto rápido avanzás después. Idealmente arrancás con todas o la mayoría.',
    chips: ['Adm. de Empresas','Principios de Soc. del Trabajo','Estadística I','Economía Política I','Derecho del Trabajo I','Historia Social Contemporánea'],
    extra: null,
  },
  {
    num: '2',
    etapa: 'Segundo año · El nudo de correlativas',
    titulo: 'Estadística II: la llave maestra',
    texto: 'Se desbloquean las materias de segundo nivel. La clave es tener Estadística II cuanto antes: es correlativa de varias materias importantes. ',
    chips: ['Adm. de Personal I','Estadística II','Economía Política II','Derecho del Trabajo II','Sociología del Trabajo'],
    extra: null,
  },
  {
    num: '3',
    etapa: 'Tercer año · Síntesis y especialización',
    titulo: 'Las materias integradoras',
    texto: 'Las materias más integradoras de la carrera: cruzan derecho, economía, administración y sociología del trabajo. Es el momento de llegar a <strong>Relaciones del Trabajo</strong>, la materia central.',
    chips: ['Adm. de Personal II','Adm. de Personal III','Computación','Economía del Trabajo','Estructura Económica','Dcho. Adm. y Procesal','CyMA del Trabajo','Metodología'],
    extra: null,
  },
  {
    num: '4–5',
    etapa: 'La recta final · Años 4 y 5',
    titulo: 'Las materias finales',
    texto: 'Las materias de mayor síntesis teórica, más las 2 optativas a elección (consultá el requisito vigente para cursarlas). También hay que tener los 3 niveles de Inglés aprobados.',
    chips: ['Psicología del Trabajo','Relaciones del Trabajo','Teoría y Comp. Organizacional','Historia del Mov. Obrero','Dcho. de la Seguridad Social','Optativa I','Optativa II'],
    extra: null,
  },
  {
    num: '🎓',
    etapa: '¡Llegaste!',
    titulo: 'Licenciadx en Relaciones del Trabajo – UBA',
    texto: 'Una vez aprobadas todas las materias obligatorias, las 2 optativas y los 3 niveles de Inglés, sos oficialmente Licenciadx en Relaciones del Trabajo de la Universidad de Buenos Aires. 🎉',
    chips: [],
    extra: null,
    last: true,
  },
];

const RT_TIMELINE_ANALISTA = [
  {
    num: '0',
    etapa: 'El punto de partida',
    titulo: 'CBC completo',
    texto: 'Para acceder al título de <strong>Analista en Relaciones del Trabajo</strong> el primer requisito es tener el CBC aprobado. La duración total del recorrido es de <strong>3 años y medio</strong> (incluyendo el CBC).',
    chips: ['IPC','ICSE','Economía','Psicología','Sociología','Ciencia Política'],
    extra: null,
  },
  {
    num: '1',
    etapa: '1° Año · Las 7 materias del primer año',
    titulo: 'La base específica del Analista',
    texto: 'Con el CBC completo se habilitan estas 7 materias. Son el núcleo del recorrido hacia el título intermedio, que incluye la base de Economía Política y las dos de Estadística.',
    chips: [
      'Principios de Sociología del Trabajo',
      'Economía Política I',
      'Administración de Empresas',
      'Adm. de Personal I',
      'Derecho del Trabajo I',
      'Estadística Aplicada I',
      'Estadística Aplicada II',
    ],
    extra: null,
  },
  {
    num: '2',
    etapa: '2° Año · Las 7 materias del segundo año',
    titulo: 'El tramo integrador del Analista',
    texto: 'Con Economía Política I aprobada se habilita Economía Política II, que a su vez desbloquea Economía del Trabajo. El resto del bloque completa los requisitos para tramitar el título.',
    chips: [
      'Economía Política II',
      'Economía del Trabajo',
      'Historia Social Contemporánea',
      'Derecho del Trabajo II',
      'Adm. de Personal II',
      'Adm. de Personal III',
      'Computación y Sistemas de Información',
    ],
    extra: null,
  },
  {
    num: '🏅',
    etapa: '+ Especialidad · Elegís 1 de las 3 orientaciones',
    titulo: 'Las 3 materias de tu especialidad',
    texto: 'Una vez aprobadas las 14 materias anteriores, cursás <strong>3 materias de una especialidad</strong> (Res. C.S. Nº 74/85) y tramitás el título. Podés hacer el título intermedio <strong>mientras seguís la Licenciatura</strong>.',
    chips: [],
    extra: `<div class="rt-intermedio-banner">
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:4px">
    <div style="background:rgba(255,255,255,.12);border-radius:8px;padding:10px">
      <div style="font-weight:700;margin-bottom:6px;font-size:.9em">📚 Capacitación</div>
      <ul style="margin:0;padding-left:16px;font-size:.85em;line-height:1.6">
        <li>Psicología del Trabajo</li>
        <li>Programación y Control de la Capacitación</li>
        <li>Métodos de Capacitación</li>
      </ul>
    </div>
    <div style="background:rgba(255,255,255,.12);border-radius:8px;padding:10px">
      <div style="font-weight:700;margin-bottom:6px;font-size:.9em">💰 Liquidación de Remuneraciones</div>
      <ul style="margin:0;padding-left:16px;font-size:.85em;line-height:1.6">
        <li>Liquidación de Remuneraciones y Beneficios</li>
        <li>Derecho de la Seguridad Social</li>
        <li>Organización del Archivo de Personal</li>
      </ul>
    </div>
    <div style="background:rgba(255,255,255,.12);border-radius:8px;padding:10px">
      <div style="font-weight:700;margin-bottom:6px;font-size:.9em">🤝 Organización Sindical</div>
      <ul style="margin:0;padding-left:16px;font-size:.85em;line-height:1.6">
        <li>Organización y Administración Sindical</li>
        <li>Estructura y Org. de las Obras Sociales</li>
        <li style="opacity:.8"><em>+ 1 a elegir: Historia del Mov. Obrero · Relaciones del Trabajo · CyMA del Trabajo</em></li>
      </ul>
    </div>
  </div>
</div>`,
    last: true,
  },
];

function _renderTimelineItems(data) {
  return data.map(item => `
    <div class="rt-tl-item${item.last ? ' rt-tl-last' : ''}">
      <div class="rt-tl-dot-wrap">
        <div class="rt-tl-dot">${item.num}</div>
        <div class="rt-tl-line"></div>
      </div>
      <div class="rt-tl-body">
        <div class="rt-tl-etapa">${item.etapa}</div>
        <div class="rt-tl-titulo">${item.titulo}</div>
        <p>${item.texto}</p>
        ${item.chips.length ? `<div class="rt-tl-chips">${item.chips.map(c => `<span class="rt-tl-chip">${c}</span>`).join('')}</div>` : ''}
        ${item.extra || ''}
      </div>
    </div>`).join('');
}

function switchRtCareerTab(tab) {
  const isLicen = tab === 'licen';
  document.getElementById('rt-tab-licen').classList.toggle('active', isLicen);
  document.getElementById('rt-tab-analista').classList.toggle('active', !isLicen);
  document.getElementById('rt-career-tab-licen-title').style.display = isLicen ? '' : 'none';
  document.getElementById('rt-career-tab-analista-title').style.display = isLicen ? 'none' : '';
  document.getElementById('rt-timeline-licen').style.display = isLicen ? '' : 'none';
  document.getElementById('rt-timeline-analista').style.display = isLicen ? 'none' : '';
}

function renderRtTimeline() {
  const licenContainer = document.getElementById('rt-timeline-licen');
  const analistaContainer = document.getElementById('rt-timeline-analista');
  if (licenContainer) licenContainer.innerHTML = _renderTimelineItems(RT_TIMELINE);
  if (analistaContainer) analistaContainer.innerHTML = _renderTimelineItems(RT_TIMELINE_ANALISTA);
}

/* ──────────────── CONSEJOS ──────────────── */

const RT_CONSEJOS = [
  { icon:'📅', titulo:'Primer año ideal', clase:'', texto:'Arrancá con <strong>Economía Política I, Principios de Sociología del Trabajo y Derecho del Trabajo I</strong>. Para el segundo cuatri podes hacer <strong>Historia Social Contemporánea, Estadística I y Administración de Empresas</strong>. Son la base que te va abrir muchas correlativas para el segundo año.' },
  { icon:'📊', titulo:'Estadística: no la patées', clase:'bordo', texto:'Estadística I y II son correlativas de Administración de Personal II, Estructura Económica y Metodología. Cuanto antes las aprobés, <strong>más puertas se abren</strong>.' },
  { icon:'🏛️', titulo:'El título intermedio', clase:'', texto:'Al completar las 14 materias necesarias podés tramitar el título de <strong>Analista en RT</strong> con solo <strong>3 materias extras</strong> de una especialidad. No es obligatorio, pero suma mucho en el mercado laboral mientras terminás la licenciatura.' },
  { icon:'🌎', titulo:'El inglés, no lo dejés', clase:'azul', texto:'Se habilita con solo <strong>6 materias aprobadas</strong> de la carrera. Necesitás aprobar 3 niveles de un idioma a elección (inglés, portugués o francés) o rendir el examen global. No lo dejes para el final.' },
  { icon:'📝', titulo:'Las optativas', clase:'', texto:'Consultá el <a href="https://relacionesdeltrabajo.sociales.uba.ar/" target="_blank" rel="noopener">requisito vigente de inscripción con la carrera</a>. Elegí las que más se alineen con el perfil que querés: <strong>RRHH, sindicalismo, derecho laboral o investigación</strong>.' },
];

const RT_TIPS = [
  'No faltés a clase. Los teóricos y prácticos ayudan muchísimo y no es lo mismo leer los textos en casa que haberlos <strong>debatido con tus compañerxs y profesorxs</strong>.',
  'Lo que pensamos sobre cada comisión es una <strong>mirada parcial y subjetiva</strong>. Puede malir sal.',
  'Para las materias con mucha bibliografía, aprendé a <strong>jerarquizar lecturas</strong> por unidad y hacete esquemas. Es la técnica que te va a quedar para toda la carrera.',
  'Tenemos recopilada gran parte de la bibliografía de las materias de la Hoja de Ruta. Podés acceder a ella a través de los links en nuestras redes <strong>@urbanasociales</strong>.',
  'Esta Hoja de Ruta es una <strong>construcción colectiva</strong>. Si tenés alguna idea, crítica, aporte o anécdota que mejore el tránsito por la carrera, escribinos.',
];

function renderRtConsejos() {
  const grid = document.getElementById('rt-consejos-grid');
  if (grid) {
    grid.innerHTML = RT_CONSEJOS.map(c => `
      <div class="rt-consejo-card ${c.clase}">
        <div class="rt-consejo-icon">${c.icon}</div>
        <div class="rt-consejo-titulo">${c.titulo}</div>
        <p>${c.texto}</p>
      </div>`).join('');
  }

  const tips = document.getElementById('rt-tips-lista');
  if (tips) {
    tips.innerHTML = `
      <h3>Tips de cursada de Urbana!</h3>
      ${RT_TIPS.map((t, i) => `
        <div class="rt-tip-item">
          <div class="rt-tip-num">${i + 1}</div>
          <p>${t}</p>
        </div>`).join('')}`;
  }
}

/* ──────────────── LINKS ÚTILES ──────────────── */

const RT_LINKS = [
  {
    cat: '🏫 La facultad',
    items: [
      { icon:'🏛️', titulo:'Facultad de Ciencias Sociales',   desc:'Sitio oficial de la Facultad.',                                                                      url:'https://www.sociales.uba.ar',  label:'sociales.uba.ar →' },
      { icon:'📖', titulo:'Carrera de Relaciones del Trabajo', desc:'Plan de estudios, correlatividades y toda la info académica oficial.',                               url:'https://relacionesdeltrabajo.sociales.uba.ar', label:'relacionesdeltrabajo.sociales.uba.ar →' },
      { icon:'🎓', titulo:'SIU Guaraní',                       desc:'Inscripción a materias, consulta de notas y tramitación de certificados.',                            url:'http://guarani.sociales.uba.ar/', label:'guarani.sociales.uba.ar →' },
      { icon:'📋', titulo:'CBC – UBA',                         desc:'Info oficial del Ciclo Básico Común para quienes aún están transitándolo.',                           url:'https://www.uba.ar/contenido/241', label:'uba.ar →' },
    ]
  },
  {
    cat: '📱 Urbana! Sociales',
    items: [
      { icon:'📸', titulo:'Instagram',  desc:'Novedades, fechas clave y bibliografía de la HDR.',             url:'https://www.instagram.com/urbanasociales',   label:'@urbanasociales →' },
      { icon:'💬', titulo:'Facebook',   desc:'Eventos, comunicados y comunidad estudiantil.',                  url:'https://www.facebook.com/urbanasociales',    label:'facebook.com/urbanasociales →' },
      { icon:'🐦', titulo:'Twitter / X',desc:'Novedades de la agrupación en tiempo real.',                    url:'https://twitter.com/urbanasociales',         label:'@urbanasociales →' },
    ]
  },
  {
    cat: '📚 Bibliografía y estudio',
    items: [
      { icon:'📂', titulo:'Drive de bibliografía',   desc:'Drive de Urbana! con bibliografía de las materias. Encontrás el link en las redes.',  url:'https://linktr.ee/urbanafsoc',            label:'Ver en redes →' },
      { icon:'📗', titulo:'Biblioteca de Sociales',  desc:'Catálogo online. Reservá libros y consultá el acervo digital.',                        url:'https://catalogo.sociales.uba.ar/',       label:'catalogo.sociales.uba.ar →' },
      { icon:'🔍', titulo:'Google Scholar',           desc:'Buscador académico para papers y tesis.',                                               url:'https://scholar.google.com',              label:'scholar.google.com →' },
    ]
  },
  {
    cat: '🗺️ Vida universitaria',
    items: [
      { icon:'💼', titulo:'Bolsa de empleo Urbana!', desc:'Grupo donde se comparten ofertas laborales para estudiantes y graduados de FSOC.',  url:'https://chat.whatsapp.com/Fj4bZYcnHd6DpImiXIrcFk', label:'Unirse al grupo →' },
      { icon:'❤️', titulo:'Bienestar Estudiantil',   desc:'Becas, salud, asistencia psicológica gratuita y otros beneficios UBA.',              url:'https://www.uba.ar/bienestar',              label:'uba.ar/bienestar →' },
      { icon:'💰', titulo:'Becas Nacionales',         desc:'Información sobre becas del Ministerio de Educación de la Nación.',                  url:'https://www.argentina.gob.ar/becas',        label:'argentina.gob.ar →' },
    ]
  },
];

function renderRtLinks() {
  const container = document.getElementById('rt-links-content');
  if (!container) return;
  container.innerHTML = RT_LINKS.map(section => `
    <div class="rt-links-categoria">${section.cat}</div>
    <div class="rt-links-grid">
      ${section.items.map(item => `
        <a class="rt-link-card" href="${item.url}" target="_blank" rel="noopener">
          <div class="rt-link-icon">${item.icon}</div>
          <div class="rt-link-titulo">${item.titulo}</div>
          <p>${item.desc}</p>
          <span class="rt-link-url">${item.label}</span>
        </a>`).join('')}
    </div>`).join('');
}

/* ──────────────── OPTATIVAS ──────────────── */

// disponible2C26: true si la cátedra tiene comisiones abiertas en el 2° cuatrimestre 2026
// (según el listado oficial de comisiones). tecnicatura: true si es una materia de la
// Tecnicatura en Relaciones Laborales que también sirve como optativa de la Licenciatura.
const RT_OPTATIVAS_LISTA = [
  { nombre: 'Agilidad organizacional', catedra: 'Castro', disponible2C26: true },
  { nombre: 'Análisis de datos en la gestión de las RT en el sector privado y público e IA', catedra: 'Cao', disponible2C26: false },
  { nombre: 'Análisis de las políticas laborales y de la seguridad social', catedra: 'Roudil', disponible2C26: true },
  { nombre: 'Análisis económico de políticas laborales de Argentina', catedra: 'Petracca', disponible2C26: false },
  { nombre: 'Calidad de vida laboral', catedra: 'Miranda', disponible2C26: true },
  { nombre: 'Comunicación organizacional', catedra: 'Elbaum', disponible2C26: true },
  { nombre: 'Conflictos sociolaborales y mediación', catedra: 'Boytisen', disponible2C26: false },
  { nombre: 'Debates actuales de las RT en sus distintos ámbitos, actores y actoras', catedra: 'Rodríguez', disponible2C26: true },
  { nombre: 'Debates actuales del trabajo en la economía social y solidaria', catedra: 'Olivari', disponible2C26: false },
  { nombre: 'Desarrollo de equipos de alto desempeño', catedra: 'Pelzmajer', disponible2C26: false },
  { nombre: 'Desarrollo y cultura del cambio en las organizaciones', catedra: 'Barillaro', disponible2C26: false },
  { nombre: 'Discriminación y violencia de género en los lugares de trabajo', catedra: 'Baldiviezo', disponible2C26: false },
  { nombre: 'Diseño, implementación y evaluación de políticas públicas laborales', catedra: 'Galizia', disponible2C26: false },
  { nombre: 'Economía digital y relaciones del trabajo', catedra: 'Montes Cató', disponible2C26: false },
  { nombre: 'El modelo sindical argentino', catedra: 'Roa', disponible2C26: false },
  { nombre: 'Formas alternativas de resolución de conflictos', catedra: 'Reggiardo', disponible2C26: true },
  { nombre: 'Género, trabajo y desarrollo', catedra: 'Albarracín', disponible2C26: false },
  { nombre: 'Gestión de proyectos', catedra: 'Campilongo', disponible2C26: false },
  { nombre: 'Gestión del desempeño laboral en las organizaciones públicas', catedra: 'Suriani', disponible2C26: true },
  { nombre: 'Las relaciones laborales en el sector público', catedra: 'Troya', disponible2C26: false },
  { nombre: 'Las Relaciones de trabajo en las formas asociativas', catedra: 'Dzembrowski', disponible2C26: true },
  { nombre: 'Maltrato y violencia laboral', catedra: 'Dergham', disponible2C26: true },
  { nombre: 'Negociación colectiva: contexto y perspectivas', catedra: 'Ayala', disponible2C26: false },
  { nombre: 'Negociación, comunicación y organización', catedra: 'Dodaro', disponible2C26: false },
  { nombre: 'Nuevos escenarios laborales en las Relaciones del Trabajo', catedra: 'Cárdenas', disponible2C26: false },
  { nombre: 'Organizaciones sindicales, empresariales y sociales en coyunturas críticas', catedra: 'Mas', disponible2C26: true },
  { nombre: 'Políticas públicas del trabajo en Argentina', catedra: 'Curra', disponible2C26: true },
  { nombre: 'Políticas y gestión de las ONG', catedra: 'Marsal', disponible2C26: false },
  { nombre: 'Procesos de trabajo en la gestión de capital humano', catedra: 'Gargiulo', disponible2C26: false },
  { nombre: 'Relaciones de Trabajo y Derechos Humanos en la Argentina', catedra: 'Cieza', disponible2C26: true },
  { nombre: 'Relaciones de trabajo en la agroindustria', catedra: 'Neiman', disponible2C26: true },
  { nombre: 'Relaciones de Trabajo, disciplinamiento laboral y nuevas subjetividades', catedra: 'Figari', disponible2C26: true },
  { nombre: 'Relaciones del trabajo comparadas: Argentina, Brasil y Uruguay', catedra: 'Garro', disponible2C26: true },
  { nombre: 'Relaciones del trabajo internacionales y latinoamericana', catedra: 'Arocco', disponible2C26: false },
  { nombre: 'Relaciones del trabajo y docencia', catedra: 'Hip', disponible2C26: false },
  { nombre: 'Relaciones del trabajo y sistemas de protección social', catedra: 'Melluso', disponible2C26: true },
  { nombre: 'Sindicalismo argentino contemporáneo', catedra: 'Díaz', disponible2C26: false },
  { nombre: 'Sistema de riesgos de trabajo. Prevención y obligaciones', catedra: 'Méndez', disponible2C26: true },
  { nombre: 'Sistemas educativos y trabajo', catedra: 'Vega', disponible2C26: true },
  { nombre: 'Tecnología aplicada a la gestión de las personas', catedra: 'Caputi', disponible2C26: true },
  { nombre: 'Trabajo, género y economía del cuidado', catedra: 'Fredes', disponible2C26: true }
];

// Orientaciones de la Tecnicatura en Relaciones Laborales
const RT_TECNICATURA_ORIENTACIONES = [
  {
    id: 'capacitacion',
    emoji: '🎓',
    nombre: 'Capacitación',
    materias: [
      { nombre: 'Psicología del Trabajo', catedra: 'Kalaidjian · Muñiz', disponible2C26: true, materiaId: '913' },
      { nombre: 'Programación y Control de la Capacitación', catedra: 'Angélico', disponible2C26: true },
      { nombre: 'Métodos de la Capacitación', catedra: 'Monzani', disponible2C26: true }
    ]
  },
  {
    id: 'liquidacion',
    emoji: '💰',
    nombre: 'Liquidación de Remuneraciones',
    materias: [
      { nombre: 'Liquidación de Remuneraciones y Beneficios', catedra: 'Battistotti', disponible2C26: true },
      { nombre: 'Derecho de la Seguridad Social', catedra: 'Micale · Stamatis', disponible2C26: true, materiaId: '921' },
      { nombre: 'Organización de Archivo de Personal', catedra: 'Canade', disponible2C26: true }
    ]
  },
  {
    id: 'sindical',
    emoji: '🤝',
    nombre: 'Organización Sindical',
    materias: [
      { nombre: 'Organización y Administración Sindical', catedra: 'Robles', disponible2C26: true },
      { nombre: 'Estructura y Organización de las Obras Sociales', catedra: 'Beyreuther', disponible2C26: true },
      { nombre: '+ 1 a elegir', catedra: 'Historia del Mov. Obrero · Relaciones del Trabajo · CyMA del Trabajo', disponible2C26: false, esOptativa: true }
    ]
  }
];

// Lista plana para compatibilidad con el filtro de disponibles
const RT_TECNICATURA_LISTA = RT_TECNICATURA_ORIENTACIONES.flatMap(o => o.materias);

let rtOnlyDisponiblesActive = false;

function appendRtOptativas() {
  const grid = document.getElementById('rt-materias-grid');
  if (!grid) return;


  // Cabecera accesible con los estilos compartidos del apartado RT.
  function makeAccordion({ id, className, extraStyle, title, description, icon, badge, bodyContent, startOpen }) {
    const sec = document.createElement('div');
    sec.id = id;
    sec.className = className;
    if (extraStyle) sec.style.cssText = extraStyle;

    const header = document.createElement('button');
    header.type = 'button';
    header.className = 'rt-accordion-header';
    header.setAttribute('aria-expanded', String(Boolean(startOpen)));
    header.setAttribute('aria-controls', id + '-content');
    header.innerHTML = `
      <span class="rt-accordion-icon" aria-hidden="true">${icon}</span>
      <span class="rt-accordion-copy">
        <span class="rt-accordion-title">${title}</span>
        <span class="rt-accordion-description">${description}</span>
      </span>
      ${badge ? '<span class="rt-accordion-badge">' + badge + '</span>' : ''}
      <span class="rt-accordion-chevron${startOpen ? ' open' : ''}" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 10 5 5 5-5"/></svg>
      </span>`;

    const bodyWrap = document.createElement('div');
    bodyWrap.id = id + '-content';
    bodyWrap.className = 'rt-accordion-body' + (startOpen ? ' open' : '');
    bodyWrap.inert = !startOpen;
    bodyWrap.innerHTML = '<div class="rt-accordion-inner">' + bodyContent + '</div>';

    header.addEventListener('click', function() {
      const isOpen = bodyWrap.classList.toggle('open');
      header.setAttribute('aria-expanded', String(isOpen));
      bodyWrap.inert = !isOpen;
      header.querySelector('.rt-accordion-chevron').classList.toggle('open', isOpen);
    });

    sec.appendChild(header);
    sec.appendChild(bodyWrap);
    return sec;
  }

  // ── Sección Optativas ──────────────────────────────────────────────────────
  const optSection = makeAccordion({
    id: 'rt-optativas',
    className: 'rt-optativas-sec',
    extraStyle: 'grid-column: 1 / -1;',
    title: 'Optativas y seminarios',
    description: 'Elegís 2. Consultá el requisito vigente para cursarlas.',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    bodyContent: `
      <div style="display:flex;justify-content:flex-end;margin-top:12px;margin-bottom:4px;">
        <button type="button" id="rt-btn-disponibles-filter" style="background:#fff;color:var(--rt-bordo);border:2px solid var(--rt-bordo);border-radius:999px;padding:6px 14px;font-size:0.82rem;font-weight:700;cursor:pointer;white-space:nowrap;">🗓️ Ofertadas 2C 2026</button>
      </div>
      <div class="rt-optativas-grid" id="rt-optativas-grid" style="margin-top:10px;"></div>`,
    startOpen: false
  });
  grid.after(optSection);

  // ── Sección Tecnicatura ────────────────────────────────────────────────────
  const tecSection = makeAccordion({
    id: 'rt-tecnicatura',
    className: 'rt-optativas-sec rt-tecnicatura-sec',
    extraStyle: 'grid-column: 1 / -1;',
    title: 'Tecnicatura en Relaciones Laborales',
    description: 'Explorá las orientaciones y sus materias.',
    badge: 'Título intermedio',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6M22 9v7"/></svg>',
    bodyContent: `
      <p class="rt-tec-intro">Para obtener el título de <strong>Técnico/a en Relaciones Laborales</strong> necesitás aprobar las materias de <strong>una orientación</strong> más las materias generales de la carrera.</p>
      <div class="rt-tec-orientaciones" id="rt-tecnicatura-grid"></div>`,
    startOpen: false
  });
  optSection.after(tecSection);

  // Botón de filtro (dentro del body del acordeón de Optativas)
  const filterBtn = document.getElementById('rt-btn-disponibles-filter');
  if (filterBtn) {
    filterBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      rtOnlyDisponiblesActive = !rtOnlyDisponiblesActive;
      renderRtOptativasGrid();
      renderRtTecnicaturaGrid();
      if (rtOnlyDisponiblesActive) {
        filterBtn.style.background = 'var(--rt-bordo)';
        filterBtn.style.color = '#fff';
        filterBtn.textContent = '🗓️ Ofertadas 2C 2026 ✓';
      } else {
        filterBtn.style.background = '#fff';
        filterBtn.style.color = 'var(--rt-bordo)';
        filterBtn.textContent = '🗓️ Ofertadas 2C 2026';
      }
    });
  }

  renderRtOptativasGrid();
  renderRtTecnicaturaGrid();
}

function renderRtOptChip(o) {
  const nombre = (o.nombre||'').replace(/'/g, '&apos;');
  const catedra = (o.catedra||'').replace(/'/g, '&apos;');
  return `
    <div class="rt-opt-chip ripple-effect" onclick="window.openRtOptativaModal('${nombre}', '${catedra}')">
      <strong>${o.nombre}</strong>
      <span>👥 ${o.catedra}</span>
      <div class="rt-card-click-schedules">⌚ Ver horarios</div>
    </div>`;
}

function renderRtOptativasGrid() {
  const gridEl = document.getElementById('rt-optativas-grid');
  if (!gridEl) return;
  // grid layout handled by CSS (.rt-optativas-grid)

  const visibles = rtOnlyDisponiblesActive
    ? RT_OPTATIVAS_LISTA.filter(o => o.disponible2C26)
    : RT_OPTATIVAS_LISTA;

  if (visibles.length === 0) {
    gridEl.innerHTML = '<p style="grid-column:1/-1;color:#888;font-size:0.85rem;">No hay optativas disponibles con comisiones este cuatrimestre.</p>';
    return;
  }

  gridEl.innerHTML = visibles.map(renderRtOptChip).join('');
}

function renderRtTecnicaturaGrid() {
  const gridEl = document.getElementById('rt-tecnicatura-grid');
  if (!gridEl) return;

  gridEl.innerHTML = RT_TECNICATURA_ORIENTACIONES.map(ori => {
    const materiasHTML = ori.materias.map(m => {
      const disponible = m.disponible2C26;
      const nombre = (m.nombre || '').replace(/'/g, '&apos;');
      const catedra = (m.catedra || '').replace(/'/g, '&apos;');

      if (m.esOptativa) {
        // Materia a elegir: chip especial sin click
        return `
          <div class="rt-tec-materia rt-tec-materia--optativa">
            <span class="rt-tec-materia-nombre">${m.nombre}</span>
            <span class="rt-tec-materia-catedra">${m.catedra}</span>
          </div>`;
      }

      const dimmed = rtOnlyDisponiblesActive && !disponible ? ' rt-tec-materia--dim' : '';
      const badge = disponible && !rtOnlyDisponiblesActive
        ? `<span class="rt-tec-badge-disponible">2C 2026</span>`
        : '';

      // Materias que ya existen en la carrera: abren el modal de materia obligatoria
      if (m.materiaId) {
        return `
          <div class="rt-tec-materia rt-tec-materia--obligatoria${dimmed}" onclick="window.openRtMateriaModal('${m.materiaId}', '${nombre}')" style="cursor:pointer">
            <span class="rt-tec-materia-nombre">${m.nombre} <span class="rt-tec-badge-obligatoria">en la carrera</span>${badge}</span>
            <span class="rt-tec-materia-catedra">👥 ${m.catedra}</span>
            <div class="rt-card-click-schedules">⌚ Ver horarios</div>
          </div>`;
      }

      const clickAttr = catedra
        ? `onclick="window.openRtOptativaModal('${nombre}', '${catedra}')" style="cursor:pointer"`
        : '';

      return `
        <div class="rt-tec-materia${dimmed}" ${clickAttr}>
          <span class="rt-tec-materia-nombre">${m.nombre}${badge}</span>
          ${m.catedra ? `<span class="rt-tec-materia-catedra">👥 ${m.catedra}</span>` : ''}
          ${catedra ? `<div class="rt-card-click-schedules">⌚ Ver horarios</div>` : ''}
        </div>`;
    }).join('');

    return `
      <div class="rt-tec-ori-card">
        <div class="rt-tec-ori-header">
          <span class="rt-tec-ori-emoji">${ori.emoji}</span>
          <span class="rt-tec-ori-nombre">${ori.nombre}</span>
        </div>
        <div class="rt-tec-ori-materias">${materiasHTML}</div>
      </div>`;
  }).join('');
}

window.openRtOptativaModal = function (nombreConEmoji, catedra) {
  const modal = document.getElementById('rt-materia-modal');
  if (!modal) return;

  const realName = nombreConEmoji.replace(' 🆕', '').replace(' 🎯', '').replace(' 👥', '').trim();

  document.getElementById('rt-m-modal-code').textContent = 'Optativa';
  document.getElementById('rt-m-modal-title').textContent = nombreConEmoji;
  
  // Ocultar textos innecesarios para optativas
  const reqSpan = document.getElementById('rt-m-modal-req');
  const desSpan = document.getElementById('rt-m-modal-desbloquea');
  if (reqSpan && reqSpan.parentElement) reqSpan.parentElement.style.display = 'none';
  if (desSpan && desSpan.parentElement) desSpan.parentElement.style.display = 'none';

  const catWrap = document.getElementById('rt-m-modal-catedras-wrap');
  if (catedra) {
    document.getElementById('rt-m-modal-catedras').textContent = catedra;
    catWrap.style.display = 'block';
  } else {
    catWrap.style.display = 'none';
  }

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  if (typeof window.renderMateriaComisiones === 'function') {
    window.renderMateriaComisiones(realName, 'rt-m-modal-comisiones', 'rt');
  }
};

let rtInitialized = false;

function initRtSection() {
  if (rtInitialized) return;
  rtInitialized = true;
  try { renderRtGrid(); } catch(e) { console.error('Error en renderRtGrid', e); }
  try { appendRtOptativas(); } catch(e) { console.error('Error en appendRtOptativas', e); }
  try { renderRtTimeline(); } catch(e) { console.error('Error en renderRtTimeline', e); }
  try { renderRtConsejos(); } catch(e) { console.error('Error en renderRtConsejos', e); }
  try { renderRtLinks(); } catch(e) { console.error('Error en renderRtLinks', e); }
}

/* Hookear al switcher de carrera existente.
   Esperamos a que el DOM esté listo y parcheamos la función global. */
document.addEventListener('DOMContentLoaded', () => {
  const navUl = document.getElementById('nav-links-cp');
  let liMaterias = null, liOri = null, liComo = null, liConsejos = null, liLinks = null, liSchedule = null;
  let oriLink = null;

  // ── Dropdown "Optativas" para RT ──────────────────────────────────────────
  // Inyectamos los estilos de dropdown una sola vez
  if (!document.getElementById('rt-nav-dropdown-styles')) {
    const s = document.createElement('style');
    s.id = 'rt-nav-dropdown-styles';
    s.textContent = `
      .rt-nav-dropdown { position: relative; }
      .rt-nav-dropdown > a { display: flex; align-items: center; gap: 4px; }
      .rt-nav-dropdown > a::after { content: '▾'; font-size: 0.75em; opacity: 0.7; }
      .rt-nav-submenu {
        display: none;
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        background: #fff;
        border: 1px solid rgba(192,80,77,.18);
        border-radius: 10px;
        box-shadow: 0 6px 24px rgba(0,0,0,.13);
        min-width: 220px;
        padding: 14px 0 6px;
        z-index: 9999;
      }
      /* Puente invisible que cubre el gap entre el link y el submenú */
      .rt-nav-submenu::before {
        content: '';
        position: absolute;
        top: -10px;
        left: 0;
        right: 0;
        height: 10px;
      }
      .rt-nav-dropdown:hover .rt-nav-submenu,
      .rt-nav-dropdown:focus-within .rt-nav-submenu { display: block; }
      .rt-nav-submenu a {
        display: block;
        padding: 9px 18px;
        color: #c0504d !important;
        font-size: 0.9rem;
        white-space: nowrap;
        border-bottom: none !important;
        font-weight: 600;
        letter-spacing: 0;
      }
      .rt-nav-submenu a:hover { background: rgba(192,80,77,.08); }
      /* Mobile: dropdown inline */
      @media (max-width: 768px) {
        .rt-nav-submenu {
          position: static;
          transform: none;
          box-shadow: none;
          border: none;
          border-left: 3px solid rgba(192,80,77,.3);
          border-radius: 0;
          padding: 0 0 0 12px;
          margin-top: 4px;
        }
        .rt-nav-dropdown:hover .rt-nav-submenu,
        .rt-nav-dropdown.open .rt-nav-submenu { display: block; }
        .rt-nav-dropdown > a { cursor: pointer; }
      }
    `;
    document.head.appendChild(s);
  }

  // Crea el <li> dropdown de Optativas (reutilizable)
  function createOptativasDropdown() {
    const li = document.createElement('li');
    li.className = 'rt-nav-dropdown';
    li.innerHTML = `
      <a href="#" id="rt-nav-opt-link">Optativas</a>
      <ul class="rt-nav-submenu">
        <li><a href="#" id="rt-nav-go-optativas">🎯 Optativas y Seminarios</a></li>
        <li><a href="#" id="rt-nav-go-tecnicatura">🎓 Tecnicatura</a></li>
      </ul>`;

    // Toggle en móvil al hacer click en el link padre
    li.querySelector('#rt-nav-opt-link').addEventListener('click', function(e) {
      e.preventDefault();
      if (window.innerWidth <= 768) {
        li.classList.toggle('open');
      }
    });

    function scrollToSection(selector) {
      const sec = document.querySelector(selector);
      if (sec) {
        const navHeight = document.getElementById('main-nav').offsetHeight || 70;
        window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - navHeight - 20, behavior: 'smooth' });
        if (window.innerWidth <= 768 && typeof closeMobileMenu === 'function') closeMobileMenu();
      }
    }

    li.querySelector('#rt-nav-go-optativas').addEventListener('click', function(e) {
      e.preventDefault();
      scrollToSection('#rt-optativas');
    });
    li.querySelector('#rt-nav-go-tecnicatura').addEventListener('click', function(e) {
      e.preventDefault();
      scrollToSection('#rt-tecnicatura');
    });
    return li;
  }

  // Crea el <li> "Tecnicatura" como ítem directo
  function createTecnicaturaNavItem() {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#';
    a.textContent = 'Tecnicatura';
    a.addEventListener('click', function(e) {
      e.preventDefault();
      const sec = document.querySelector('#rt-tecnicatura');
      if (sec) {
        const navHeight = document.getElementById('main-nav').offsetHeight || 70;
        window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - navHeight - 20, behavior: 'smooth' });
        if (window.innerWidth <= 768 && typeof closeMobileMenu === 'function') closeMobileMenu();
      }
    });
    li.appendChild(a);
    return li;
  }

  // Guardar referencias a ítems originales del nav
  if (navUl) {
    Array.from(navUl.children).forEach(li => {
      const text = li.textContent;
      if (text.includes('Materias')) liMaterias = li;
      else if (text.includes('Orientaciones') || text.includes('Optativas')) {
        liOri = li;
        oriLink = li.querySelector('a');
      }
      else if (text.includes('Cómo funciona')) liComo = li;
      else if (text.includes('Consejos')) liConsejos = li;
      else if (text.includes('Links')) liLinks = li;
      else if (text.includes('Horario') || li.querySelector('.nav-schedule-link')) liSchedule = li;
    });
  }

  if (typeof window.switchCareer === 'function') {
    const _orig = window.switchCareer;
    window.switchCareer = function() {
      const career = arguments[0];
      _orig.apply(this, arguments);

      if (navUl && liMaterias && liOri && liComo && liConsejos && liLinks) {
        navUl.innerHTML = '';

        if (career === 'rt') {
          // Materias → Optativas (dropdown con Tecnicatura subsumida) → Cómo funciona → Consejos → Links → Horario
          navUl.appendChild(liMaterias);
          navUl.appendChild(createOptativasDropdown());
          navUl.appendChild(liComo);
        } else if (career === 'comu') {
          navUl.appendChild(liComo);
          navUl.appendChild(liMaterias);
          navUl.appendChild(liOri);
        } else {
          navUl.appendChild(liMaterias);
          navUl.appendChild(liOri);
          navUl.appendChild(liComo);
        }

        navUl.appendChild(liConsejos);
        navUl.appendChild(liLinks);
        if (liSchedule) navUl.appendChild(liSchedule);
      }

      if (career === 'rt') {
        document.querySelectorAll('.career-option').forEach(el => el.classList.remove('active-rt'));
        const btn = document.getElementById('btn-rt');
        if (btn) btn.classList.add('active-rt');
        initRtSection();

        // Restaurar el link de Orientaciones al estado original (por si venimos de CP/COMU)
        if (oriLink) {
          oriLink.textContent = 'Orientaciones';
          oriLink.onclick = function(e) {
            e.preventDefault();
            if (typeof navClick === 'function') navClick('orientaciones');
          };
        }
      } else {
        if (oriLink) {
          oriLink.textContent = 'Orientaciones';
          oriLink.onclick = function(e) {
            e.preventDefault();
            if (typeof navClick === 'function') navClick('orientaciones');
          };
        }
      }
      
      if (typeof window.refreshUrbanaScheduler === 'function') {
        window.refreshUrbanaScheduler();
      }
    };
  }


});

/* ──────────────── CALCULADORA RT ──────────────── */

const RT_CALC_GROUPS = [
  {
    label: 'Primer año',
    color: 'bordo',
    items: [
      { id: '903', label: 'Administración de Empresas' },
      { id: '901', label: 'Principios de Sociología del Trabajo' },
      { id: '927', label: 'Estadística Aplicada I' },
      { id: '925', label: 'Economía Política I' },
      { id: '905', label: 'Derecho del Trabajo I' },
      { id: '908', label: 'Historia Social Contemporánea' }
    ]
  },
  {
    label: 'Segundo año',
    color: 'verde',
    items: [
      { id: '904', label: 'Administración de Personal I' },
      { id: '928', label: 'Estadística Aplicada II' },
      { id: '926', label: 'Economía Política II' },
      { id: '909', label: 'Derecho del Trabajo II' },
      { id: '910', label: 'Administración de Personal II' },
      { id: '912', label: 'Computación y Sistemas de Información' }
    ]
  },
  {
    label: 'Tercer año',
    color: 'cyan',
    items: [
      { id: '907', label: 'Economía del Trabajo' },
      { id: '917', label: 'Condiciones y MA del Trabajo I' },
      { id: '914', label: 'Derecho Adm. y Procesal del Trabajo' },
      { id: '918', label: 'Sociología del Trabajo' },
      { id: '920', label: 'Metodología de la Inv. y Evaluación' }
    ]
  },
  {
    label: 'La recta final (Años 4 y 5)',
    color: 'naranja',
    items: [
      { id: '911', label: 'Administración de Personal III' },
      { id: '915', label: 'Estructura Económica y Social Arg.' },
      { id: '916', label: 'Relaciones del Trabajo' },
      { id: '913', label: 'Psicología del Trabajo' },
      { id: '919', label: 'Teoría y Comp. Organizacional' },
      { id: '922', label: 'Historia del Mov. Obrero' },
      { id: '921', label: 'Derecho de la Seguridad Social' },
      { id: 'rt-opt1', label: 'Optativa I' },
      { id: 'rt-opt2', label: 'Optativa II' }
    ]
  }
];

const RT_CALC_TOTAL = UrbanaAcademic.summary('rt', []).total;
let rtCalcGroupsBuilt = false;

function openRtCalc() {
  const modal = document.getElementById('modal-calc-rt');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (!rtCalcGroupsBuilt) { buildRtCalcGroups(); rtCalcGroupsBuilt = true; }
  rtCalcLoadState();
  rtCalcUpdate();
}

// ══ Descargar mapa PDF ══
function descargarMapaRT() {
  if (typeof PDF_RT === 'undefined') {
    const script = document.createElement('script');
    script.src = '/pdfs.js';
    script.onload = function() {
      const a = document.createElement('a');
      a.href = PDF_RT;
      a.download = 'Mapa_Correlatividades_RT.pdf';
      a.click();
    };
    document.body.appendChild(script);
  } else {
    const a = document.createElement('a');
    a.href = PDF_RT;
    a.download = 'Mapa_Correlatividades_RT.pdf';
    a.click();
  }
}

function closeRtCalc() {
  const modal = document.getElementById('modal-calc-rt');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

window.openRtMateriaFromCalc = function(id) {
  closeRtCalc();
  const card = document.getElementById('rt-card-' + id);
  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const mat = RT_MATERIAS.find(m => m.id === id);
  if (mat && typeof window.openRtMateriaModal === 'function') {
    window.openRtMateriaModal(id, mat.nombre);
  }
};

function buildRtCalcGroups() {
  const container = document.getElementById('rt-calc-groups-container');
  if (!container) return;
  let html = '';
  RT_CALC_GROUPS.forEach(group => {
    html += '<div class="calc-group">';
    html += '<div class="calc-group-title calc-' + group.color + '">' + group.label + '</div>';
    if (group.note) html += '<p class="calc-group-note">' + group.note + '</p>';
    html += '<div class="calc-group-items">';
    group.items.forEach(item => {
      html += '<label class="calc-check-item">' +
        '<input type="checkbox" id="rt-calc-cb-' + item.id + '" onchange="rtCalcUpdate()">' +
        '<span class="calc-check-custom" style="border-color:var(--rt-bordo)"></span>' +
        '<span class="calc-check-label">' + item.label + 
        (RT_IDS_ANALISTA.has(item.id) ? ' <span title="Requisito para Analista" style="font-size:0.85em; opacity:0.9;">🏅</span>' : '') + 
        '</span>' +
        '</label>';
    });
    html += '</div></div>';
  });
  container.innerHTML = html;
}

function rtCalcGetApprovedSet() {
  const approved = new Set();
  RT_CALC_GROUPS.forEach(g => {
    g.items.forEach(i => {
      const cb = document.getElementById('rt-calc-cb-' + i.id);
      if (cb && cb.checked) approved.add(i.id);
    });
  });

  const select = document.getElementById('rt-calc-analista-select');
  if (select && select.value) {
    const ori = RT_ANALISTA_ORIENTATIONS[select.value];
    if (ori) {
      ori.items.forEach(i => {
        const cb = document.getElementById('rt-calc-cb-ori-' + i.id);
        if (cb && cb.checked) approved.add(i.id);
      });
    }
  }
  return approved;
}

function rtCalcOnOrientationChange() {
  const select = document.getElementById('rt-calc-analista-select');
  const container = document.getElementById('rt-calc-analista-orientacion-container');
  if (!select || !container) return;

  const val = select.value;
  if (!val) {
    container.style.display = 'none';
    container.innerHTML = '';
    rtCalcUpdate();
    return;
  }

  const ori = RT_ANALISTA_ORIENTATIONS[val];
  if (!ori) return;

  let html = '<div style="font-size:0.8rem; font-weight:700; color:var(--rt-bordo); margin-bottom:8px;">Materias de la Especialidad (' + ori.label + '):</div>';
  html += '<div style="display:flex; flex-direction:column; gap:6px;">';
  ori.items.forEach(item => {
    const mainIdAttr = item.mainId ? ", '" + item.mainId + "'" : '';
    const disabledAttr = item.id === 'rt-sin-elec' ? ' disabled' : '';
    const helpTooltip = item.id === 'rt-sin-elec' ? ' title="Se activa automáticamente al marcar Mov. Obrero, RT o CyMA en el checklist superior"' : '';
    
    html += '<label class="calc-check-item" style="margin-bottom:0;"' + helpTooltip + '>' +
      '<input type="checkbox" id="rt-calc-cb-ori-' + item.id + '" onchange="rtCalcOnOriCbChange(\'' + item.id + '\'' + mainIdAttr + ')"' + disabledAttr + '>' +
      '<span class="calc-check-custom" style="border-color:var(--rt-bordo)"></span>' +
      '<span class="calc-check-label" style="font-size:0.85em;">' + item.label + '</span>' +
      '</label>';
  });
  html += '</div>';

  container.innerHTML = html;
  container.style.display = 'block';

  rtCalcSyncOrientationCheckBoxes();
  rtCalcUpdate();
}

function rtCalcSyncOrientationCheckBoxes() {
  const select = document.getElementById('rt-calc-analista-select');
  if (!select || !select.value) return;

  const val = select.value;
  if (val === 'capacitacion') {
    const mainCb = document.getElementById('rt-calc-cb-913');
    const oriCb = document.getElementById('rt-calc-cb-ori-913');
    if (mainCb && oriCb) {
      oriCb.checked = mainCb.checked;
    }
  } else if (val === 'liquidacion') {
    const mainCb = document.getElementById('rt-calc-cb-921');
    const oriCb = document.getElementById('rt-calc-cb-ori-921');
    if (mainCb && oriCb) {
      oriCb.checked = mainCb.checked;
    }
  } else if (val === 'sindical') {
    const cb922 = document.getElementById('rt-calc-cb-922');
    const cb916 = document.getElementById('rt-calc-cb-916');
    const cb917 = document.getElementById('rt-calc-cb-917');
    const oriCb = document.getElementById('rt-calc-cb-ori-rt-sin-elec');
    if (oriCb) {
      const anyChecked = (cb922 && cb922.checked) || (cb916 && cb916.checked) || (cb917 && cb917.checked);
      oriCb.checked = anyChecked;
    }
  }
}

function rtCalcOnOriCbChange(oriId, mainId) {
  const oriCb = document.getElementById('rt-calc-cb-ori-' + oriId);
  if (mainId) {
    const mainCb = document.getElementById('rt-calc-cb-' + mainId);
    if (mainCb && oriCb) {
      mainCb.checked = oriCb.checked;
    }
  }
  rtCalcUpdate();
}

function rtCalcUpdate() {
  const approvedSet = rtCalcGetApprovedSet();
  const approvedCount = UrbanaAcademic.summary('rt', Array.from(approvedSet)).aprobadasCount;
  const cbcChecked = document.getElementById('rt-calc-cbc') ? document.getElementById('rt-calc-cbc').checked : false;

  rtCalcSyncOrientationCheckBoxes();

  const totalApproved = approvedCount;
  const pct = Math.round((totalApproved / RT_CALC_TOTAL) * 100);
  const percentEl = document.getElementById('rt-calc-percent');
  const barEl = document.getElementById('rt-calc-progress-bar');
  if (percentEl) {
    if (typeof animatePercent === 'function') animatePercent(percentEl, pct, 500);
    else percentEl.textContent = pct + '%';
  }
  if (barEl) barEl.style.width = pct + '%';

  const appEl = document.getElementById('rt-calc-approved-num');
  const remEl = document.getElementById('rt-calc-remaining-num');
  const cEl = document.getElementById('rt-calc-cuatri-num');
  if (appEl) appEl.textContent = totalApproved;
  if (remEl) {
    const rem = Math.max(0, RT_CALC_TOTAL - totalApproved);
    remEl.textContent = rem;
  }
  if (cEl) {
    const rem = Math.max(0, RT_CALC_TOTAL - totalApproved);
    let cuatris = Math.ceil(rem / 3);
    if (!cbcChecked) cuatris += 2;
    cEl.textContent = '~' + cuatris;
  }

  const canTake = RT_MATERIAS.filter(m => {
    if (m.tipo === 'optativa') return false;
    if (approvedSet.has(m.id)) return false;
    const reqs = m.req || [];
    if (!cbcChecked && reqs.length === 0) return false;
    return reqs.every(r => {
      if (!r) return true;
      const rr = ('' + r).trim();
      if (rr.toLowerCase().includes('cbc')) return cbcChecked;
      return approvedSet.has(rr);
    });
  });

  const pillsEl = document.getElementById('rt-calc-cantake');
  if (pillsEl) {
    if (!cbcChecked && approvedCount === 0) {
      pillsEl.innerHTML = '<span class="calc-empty-hint">Marcá el CBC para ver las disponibles</span>';
    } else if (canTake.length === 0 && (RT_CALC_TOTAL - totalApproved) === 0) {
      pillsEl.innerHTML = '<span class="calc-empty-hint">🎉 ¡Ya terminaste todas las obligatorias!</span>';
    } else if (canTake.length === 0) {
      pillsEl.innerHTML = '<span class="calc-empty-hint">Aprobá materias previas para desbloquear más opciones</span>';
    } else {
      pillsEl.innerHTML = canTake.map(m => {
        const label = String(m.nombre || m.id).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
        const safeId = String(m.id).replace(/'/g, "\\'");
        return '<button type="button" class="calc-pill calc-pill--link clickable" onclick="window.openRtMateriaFromCalc(\'' + safeId + '\')" aria-label="Ir a ' + label + '">' + label + ' <span aria-hidden="true">→</span></button>';
      }).join('');
    }
  }

  const mot = document.getElementById('rt-calc-motivational');
  if (mot) {
    if (totalApproved === 0) mot.textContent = "Marcá tus materias aprobadas para ver tu camino hacia la licenciatura.";
    else if (totalApproved < 10) mot.textContent = "¡Buen arranque! A meterle ritmo.";
    else if (totalApproved < 18) mot.textContent = "¡Estás en la mitad del recorrido, vamos!";
    else if (totalApproved < 25) mot.textContent = "¡Ya no falta nada! El tramo final está cerca.";
    else if (totalApproved < RT_CALC_TOTAL) mot.textContent = "¡Estás cerca de completar las materias del cálculo!";
    else mot.textContent = "¡Completaste las 26 materias del cálculo! Revisá también CBC e idioma.";
  }

  let analistaApproved = 0;
  approvedSet.forEach(id => {
    if (RT_IDS_ANALISTA.has(id)) analistaApproved++;
  });
  
  const select = document.getElementById('rt-calc-analista-select');
  const hasOri = select && select.value;
  let analistaTotal = 14;
  let extraApproved = 0;

  if (hasOri) {
    analistaTotal = 17;
    const ori = RT_ANALISTA_ORIENTATIONS[select.value];
    if (ori) {
      ori.items.forEach(i => {
        const cb = document.getElementById('rt-calc-cb-ori-' + i.id);
        if (cb && cb.checked) {
          extraApproved++;
        }
      });
    }
  }

  const totalAnalistaApproved = analistaApproved + extraApproved;
  let analistaPct = Math.round((totalAnalistaApproved / analistaTotal) * 100);
  if (analistaPct > 100) analistaPct = 100;

  const aPctEl = document.getElementById('rt-calc-analista-pct');
  const aBarEl = document.getElementById('rt-calc-analista-bar');
  const aTextEl = document.getElementById('rt-calc-analista-text');

  if (aPctEl) aPctEl.textContent = analistaPct + '%';
  if (aBarEl) aBarEl.style.width = analistaPct + '%';
  if (aTextEl) {
    if (hasOri) {
      if (totalAnalistaApproved < analistaTotal) {
        aTextEl.innerHTML = `Tenés <strong>${totalAnalistaApproved}/${analistaTotal}</strong> materias aprobadas de tu plan de Analista (${RT_ANALISTA_ORIENTATIONS[select.value].label}).`;
      } else {
        aTextEl.innerHTML = `<strong>¡Felicitaciones! 🎉 Completaste tu plan de Analista (${RT_ANALISTA_ORIENTATIONS[select.value].label}).</strong> Ya podés tramitar tu título intermedio.`;
      }
    } else {
      if (analistaApproved < analistaTotal) {
        aTextEl.innerHTML = `Tenés <strong>${analistaApproved}/${analistaTotal}</strong> materias base. Seleccioná una especialidad abajo para ver tu progreso completo.`;
      } else {
        aTextEl.innerHTML = `<strong>¡Completaste la base! 🎉</strong> Seleccioná una especialidad abajo para completar las 3 materias restantes.`;
      }
    }
  }

  rtCalcSaveState();
}

function rtCalcSaveState() {
  const state = {};
  const cbc = document.getElementById('rt-calc-cbc');
  if (cbc) state['cbc'] = cbc.checked;
  RT_CALC_GROUPS.forEach(g => {
    g.items.forEach(i => {
      const cb = document.getElementById('rt-calc-cb-' + i.id);
      if (cb) state[i.id] = cb.checked;
    });
  });

  const select = document.getElementById('rt-calc-analista-select');
  if (select) {
    state['analista_ori'] = select.value;
    if (select.value) {
      const ori = RT_ANALISTA_ORIENTATIONS[select.value];
      if (ori) {
        ori.items.forEach(i => {
          const cb = document.getElementById('rt-calc-cb-ori-' + i.id);
          if (cb) state['ori_' + i.id] = cb.checked;
        });
      }
    }
  }

  try {
    UrbanaState.setItem('rtCalcState', JSON.stringify(state));
  } catch (e) {}
}

function rtCalcLoadState() {
  try {
    const state = JSON.parse(UrbanaState.getItem('rtCalcState'));
    if (!state) return;
    const cbc = document.getElementById('rt-calc-cbc');
    if (cbc && typeof state['cbc'] !== 'undefined') cbc.checked = state['cbc'];
    RT_CALC_GROUPS.forEach(g => {
      g.items.forEach(i => {
        const cb = document.getElementById('rt-calc-cb-' + i.id);
        if (cb && typeof state[i.id] !== 'undefined') cb.checked = state[i.id];
      });
    });

    const select = document.getElementById('rt-calc-analista-select');
    if (select && typeof state['analista_ori'] !== 'undefined') {
      select.value = state['analista_ori'];
      rtCalcOnOrientationChange();
      const ori = RT_ANALISTA_ORIENTATIONS[select.value];
      if (ori) {
        ori.items.forEach(i => {
          const cb = document.getElementById('rt-calc-cb-ori-' + i.id);
          if (cb && typeof state['ori_' + i.id] !== 'undefined') {
            cb.checked = state['ori_' + i.id];
            if (i.mainId) {
              const mainCb = document.getElementById('rt-calc-cb-' + i.mainId);
              if (mainCb) mainCb.checked = cb.checked;
            }
          }
        });
      }
    }
  } catch (e) {}
}

function rtCalcReset() {
  if (window.UrbanaUX && !UrbanaUX.resetConfirmed) { UrbanaUX.requestReset('rt', rtCalcReset); return; }
  const cbc = document.getElementById('rt-calc-cbc');
  if (cbc) cbc.checked = true;
  RT_CALC_GROUPS.forEach(g => {
    g.items.forEach(i => {
      const cb = document.getElementById('rt-calc-cb-' + i.id);
      if (cb) cb.checked = false;
    });
  });

  const select = document.getElementById('rt-calc-analista-select');
  if (select) {
    select.value = '';
    rtCalcOnOrientationChange();
  }

  rtCalcUpdate();
}

window.goRTHome = function(noPush) {
  const modal = document.getElementById('rt-materia-modal');
  if (modal) modal.style.display = 'none';
  const calcModal = document.getElementById('modal-calc-rt');
  if (calcModal) calcModal.classList.remove('open');
  document.body.style.overflow = '';

  const rtHome = document.getElementById('rt-home');
  const rtView = document.getElementById('rt-materia-view');
  if (rtHome) rtHome.style.display = '';
  if (rtView) rtView.style.display = 'none';

  if (typeof switchCareer === 'function') switchCareer('rt', true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (typeof resetPageSEO === 'function') resetPageSEO();
  if (!noPush && typeof updateURL === 'function') updateURL('/relaciones-del-trabajo');
};

window.goRTMateria = function(id, noPush) {
  if (typeof switchCareer === 'function') switchCareer('rt', true);
  var mat = RT_MATERIAS.find(function(m){ return m.id === id; });
  var rtHome = document.getElementById('rt-home');
  var rtView = document.getElementById('rt-materia-view');
  const modal = document.getElementById('rt-materia-modal');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';

  if (mat && Array.isArray(mat.secciones) && mat.secciones.length && rtView) {
    if (rtHome) rtHome.style.display = 'none';
    rtView.style.display = '';
    renderRtMateria(mat);
    if (typeof updatePageSEO === 'function') updatePageSEO(mat, 'rt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    if (rtHome) rtHome.style.display = '';
    if (rtView) rtView.style.display = 'none';
    if (mat && typeof window.openRtMateriaModal === 'function') {
      window.openRtMateriaModal(id, mat.nombre);
    }
    var card = document.getElementById('rt-card-' + id);
    if (card) {
      setTimeout(function() {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.transition = 'box-shadow 0.3s ease, transform 0.3s ease';
        card.style.boxShadow = '0 0 0 4px var(--rt-bordo)';
        card.style.transform = 'scale(1.02)';
        setTimeout(function() {
          card.style.boxShadow = '';
          card.style.transform = '';
        }, 2000);
      }, 100);
    }
  }
  if (!noPush && typeof updateURL === 'function') {
    updateURL('/relaciones-del-trabajo/' + id);
  }
};

// Direct routes can select RT before the career switcher hook is installed.
// Render the static sections on page load as well as on career changes.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRtSection, { once: true });
} else {
  initRtSection();
}
