
// ══════════════════════════════════
//  DATA: todas las materias del PDF
// ══════════════════════════════════
const MATERIAS = [
  {
    id: "teo1",
    nombre: "Teoría Política y Social I",
    alias: "Teo I",
    color: "verde",
    catedras: "Rossi · Várnagy/Demirdjian",
    horas: "6 hs semanales (2 teórico, 4 práctico)",
    abre: "Teoría Política y Social II, Teoría Sociológica",
    programas: [
      { catedra: "Várnagy / Demirdjian", url: "https://drive.google.com/file/d/18XvT51GQeZ-_oLfUuKmGIKxLDkQV-dDs/view?usp=drivesdk" },
      { catedra: "Rossi", url: "https://drive.google.com/file/d/1NrYvdhRSR-3A0ESMI3CwBa6Qpaxn0xVw/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Teo I (parcial)", youtubeId: "XqXtH0ahcXU", descripcion: "Repaso para el parcial" },
      { titulo: "Clase de apoyo – Teo I (final)", youtubeId: "rOgRGJFpMd8", descripcion: "Repaso para el final" }
    ],

    descripcion_corta: "El puntapié inicial del tronco teórico. De Platón a Maquiavelo.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Más conocida como “Teo I”, Teoría Política y Social I es una materia clave y el puntapié inicial del tronco teórico de la carrera, el cual abarca también Teoría Política y Social II, Teoría Sociológica y Teoría Política Contemporánea. Más allá de la mucha bibliografía, es una materia que, hagas la cátedra que hagas, es para disfrutar a pleno. La principal diferencia entre Várnagy/Demirdjian y Rossi suele darse en la oferta horaria.`
      },
      {
        titulo: "Diferencias entre cátedras",
        texto: `Es una materia que te recomendamos para el primer cuatrimestre de la carrera, ya que sus contenidos se refieren al inicio de la teoría política. Además, esta materia es clave para abrir el cuadro de correlatividades.

Comenzando con Platón y Aristóteles, nos permite ver cómo fue mutando a través del tiempo la concepción de la política y lo político, la sociedad, la ciudadanía, la libertad, el rol de la religión, etc., llegando hasta el Renacimiento con il capi di tutti: Nicolás Maquiavelo. El GOAT.`
      },
      {
        titulo: "Evaluación",
        texto: `La forma de evaluar varía en relación al práctico que elijas. Existen prácticos que utilizan las dos instancias de parcial escrito, así como también la combinación de parcial domiciliario con uno presencial o trabajos prácticos con un integrador hacia el final de la cursada. Cualquiera sea la combinación, al final de la cursada hay dos posibilidades: si tu promedio es de 7 o más, dependerá de cada práctico que la promoción sea directa o que haya una tercera instancia de coloquio (examen oral integrador).

<strong class="mp-practical-recommendation">En la cátedra Várnagy/Demirdjian, donde abundan los buenos docentes, te recomendamos el práctico de Silvia y Sabrina los Jueves a las 17 hrs.</strong>`
      }
    ]
  },
  {
    id: "fundamentos1",
    nombre: "Fundamentos de Ciencia Política I",
    alias: "Fundamentos I",
    color: "naranja",
    catedras: "Rodríguez Rial · De Luca",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    abre: "Fundamentos de Ciencia Política II",
    programas: [
      { catedra: "De Luca", url: "https://drive.google.com/file/d/1mlqmG6nRht1jdkRUX4flxbuP8fbA14LV/view?usp=drivesdk" },
      { catedra: "Rodríguez", url: "https://drive.google.com/file/d/1r74uLHpvMQsIW527g8VfHRvhRB5BuzJs/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Fundamentos I (parcial)", youtubeId: "gI50-w3bKS4", descripcion: "Repaso para el parcial" },
      { titulo: "Clase de apoyo – Fundamentos I (final)", youtubeId: "ppcR-1uNnF4", descripcion: "Repaso para el final" }
    ],

    descripcion_corta: "¿Qué hace un/a politólogx? Democracia, elecciones y sistemas electorales.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `“Fundamentos I” es otra de las materias de primer año, y tiene como fin que el estudiante incorpore una introducción sobre la Ciencia Política. Junto con Teo I son las dos materias que se deberían hacer en el primer cuatrimestre de la carrera, tanto por sus contenidos, como por las materias que podés hacer una vez que las aprobás. Las diferentes cátedras que hay son muy distintas entre sí. Por su enfoque integral que te prepara mejor para lo que viene y la extraordinaria calidad docente, recomendamos con énfasis la cátedra Rodriguez Rial.`
      },
      {
        titulo: "Cátedra De Luca",
        texto: `En De Luca, se realiza una introducción a la Ciencia Política sistemática: ¿qué es, qué hace y qué analiza un politólogo? Democracia, elecciones y sistemas electorales son los conceptos más relevantes a analizar y los "objetos de estudio" de esta materia introductoria. <strong class="mp-practical-recommendation">De esta cátedra, destaca el práctico de Sabrina Morán.</strong>`
      },
      {
        titulo: "Cátedra Rodríguez Rial",
        texto: `En Rodríguez Rial se estudian los conceptos de política y poder, gobernanza, democracia, república, representación, etc. para pasar luego a un enfoque de la política como ciencia. La segunda parte de la materia aborda las cuestiones relativas al Estado, las formas de gobierno y sistemas electorales. Aborda también las nociones de ciudadanías contemporáneas con especial énfasis de los aportes del feminismo y los estudios de migraciones. <strong class="mp-practical-recommendation">El práctico que te recomendamos cursar es el de los jueves con Octavio Majul y Rodrigo Holmberg.</strong> <strong class="mp-practical-recommendation">También los prácticos de Tomás Ferreyra y Eugenia Mattei están buenos.</strong>`
      },
      {
        titulo: "Evaluación",
        texto: `En cuanto a la evaluación, en Rodríguez Rial tenés un primer parcial presencial, mientras el segundo es domiciliario con una semana para entregar. En De Luca hay dos parciales presenciales. En ambas cátedras para promocionar tenés que tener un promedio de 7 o más en las dos instancias y rendir un coloquio oral integrador.`
      }
    ]
  },
  {
    id: "filosofia-metodos",
    nombre: "Filosofía y Métodos de las Ciencias Sociales",
    alias: "Filo y Métodos",
    color: "magenta",
    catedras: "Mauro (Ex-Schuster) · Lulo",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    abre: "Metodología I, Filosofía",
    programas: [
      { catedra: "Mauro (Ex-Schuster)", url: "https://drive.google.com/file/d/1bpr-9Q-ibHhetlOkTkoAO8Wfye42ofnM/view?usp=drivesdk" },
      { catedra: "Lulo", url: "https://drive.google.com/file/d/1yBORA2Oil2Q890tDlDYB5RvE09BuVCWi/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Filo y Métodos", youtubeId: "WWipwd1jAFU", descripcion: "Repaso general del programa" }
    ],

    descripcion_corta: "Amada por algunxs, odiada por muchxs, temida por todxs.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Es la primera gran materia filtro de la carrera. Amada por algunxs, odiada por muchxs. Pero tranqui, a no desesperar que es solamente una materia que discute cómo debe hacerse ciencia en las Ciencias Sociales. En relación a las Teorías o a las Historias tiene menos carga bibliográfica, pero muchos de los textos que se ven son bastantes más complejos.

A grandes rasgos, la materia da un pantallazo general sobre las diferentes corrientes y escuelas de pensamiento que han abordado (y discutido) la forma de hacer Ciencias Sociales. Comenzando por los positivistas como Popper o Hempel, y llegando hasta autores como Michel Foucault, el cual discute la potencialidad y el carácter de la ciencia en sí misma.`
      },
      {
        titulo: "Evaluación",
        texto: `En Lulo, los parciales son presenciales y se realizan preguntas tanto de los teóricos como de los prácticos. Con obtener 7 o más en los parciales, se promociona. En Mauro (Ex-Schuster) la evaluación es un parcial presencial, un TP domiciliario y un coloquio.`
      },
      {
        titulo: "⚠️ Consejos clave",
        texto: `Te dejamos algunos consejos útiles para que la cursada no te sea un parto:

1) ¡NO LA HAGAS EN EL PRIMER CUATRIMESTRE!

2) No dejes las lecturas para la noche anterior al parcial, es una materia diferente de lo que estamos acostumbradxs a cursar y muchas veces los textos requieren más que una leída.

3) No la hagas el mismo cuatrimestre que Teoría Política y Social I. Se te va a juntar mucha bibliografía compleja en un solo cuatrimestre.

4) No faltes a las clases teóricas. En esta materia son realmente tan importantes como las prácticas y en los parciales hay preguntas específicas de estas clases.`
      },
      {
        titulo: "Prácticos recomendados",
        texto: `Acá sí que es fundamental cursar un buen práctico porque si no, fuiste. Como te decíamos, los textos son algo complejos y es necesario que sean bien explicados. <strong class="mp-practical-recommendation">Las comisiones aconsejables de la cátedra Mauro (Ex-Schuster) son la de Paloma Dulbecco y Malena Espeche.</strong>

En la cátedra Lulo, algunxs de los grandes profesorxs que dictaban clase en Mauro (Ex-Schúster) pasaron de cátedra (sin rispideces igual, todo quedó en familia). <strong class="mp-practical-recommendation">Entre ellos te recomendamos a la gran Cecilia Padilla que sus clases van a hacerte el camino de esta materia un tantito más llevadero.</strong>`
      }
    ]
  },
  {
    id: "historia-contemp",
    nombre: "Historia Contemporánea",
    alias: "Historia Contemporánea",
    color: "cyan",
    catedras: "De Privitellio · Pedrosa",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "De Privitellio", url: "https://drive.google.com/file/d/1iLO42IWA-2uNU3y7hPx3B0I0pvTj54_W/view?usp=drivesdk" },
      { catedra: "Pedrosa", url: "https://drive.google.com/file/d/18Rcv6kqnCX8JcytZNBaVkxgzGJqOspHe/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Historia Contemporánea (parcial)", youtubeId: "kj6MRtwSEK4", descripcion: "Repaso para el parcial" },
      { titulo: "Clase de apoyo – Historia Contemporánea (final)", youtubeId: "90sLtY5Nz2E", descripcion: "Repaso para el final" }
    ],
    abre: "Teoría Política Contemporánea, Sociología Política",
    descripcion_corta: "De la doble revolución a la Guerra Fría. Prepárate para soñar con Hobsbawm.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Esta materia es la primera del tronco histórico de la carrera. La segunda gran materia filtro de la carrera, después de Filo y Métodos. Si bien las historias no son correlativas entre sí, nosotrxs te recomendamos que primero curses Contemporánea, luego Latinoamericana y finalmente Argentina. Es una buena forma de estructurar el abordaje de las materias y que te va a permitir una mejor articulación de lo estudiado.

Contemporánea tranquilamente puede cursarse en el primer cuatrimestre de la carrera, pero debido a su gran cantidad de bibliografía podría dejarse para el tercer cuatrimestre para que el ingreso a la facultad no sea una tragedia.`
      },
      {
        titulo: "Contenidos",
        texto: `En cuanto a los contenidos, las dos cátedras que dictan la materia se diferencian bastante en función de la bibliografía. Al inicio, son similares. Se comienza con la llamada “doble revolución” (francesa e industrial), pasando por las revoluciones burguesas, el imperialismo, la Primera Guerra Mundial, el fascismo y nazismo, la Segunda Guerra Mundial, los procesos de descolonización, llegando hasta la Guerra Fría. No obstante, la gran diferencia es que en De Privitellio el eje va a estar puesto en Europa y EEUU. Por su parte, en Pedrosa se incluye un paneo sobre la historia de China, la revolución industrial alemana y la Guerra Civil española. Para quienes les interesen estos temas es una de las pocas veces que podrán verlo en la carrera. Esperamos que les guste Eric Hobsbawm, porque ambas cátedras tienen tantos textos suyos que lo vas a terminar soñando.`
      },
      {
        titulo: "Evaluación y prácticos",
        texto: `La comisión recomendable en De Privitellio es la que tiene a cargo a Alejandro Rossi, miércoles a la tarde. En Pedrosa los distintos docentes de la cátedra se turnan para dar cada uno distintos temas en todas las comisiones, por lo que terminás teniendo clase con todo el plantel docente de la cátedra. En ambas cátedras, para aprobar, se rinden dos parciales escritos presenciales y hay una tercera instancia para promocionar: un oral integrador de estilo coloquio con De Privitellio y una monografía con Pedrosa. Eso sí, la monografía te la hacen entregar por fuera del plazo del cuatri: algo muy perjudicial para los estudiantes, que se ven obligados a esperar a la fecha de finales para saber si promocionan o no.`
      }
    ]
  },
  {
    id: "derecho-const",
    nombre: "Teoría y Derecho Constitucional",
    alias: "TyDC",
    color: "verde",
    catedras: "Cao · Sola",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "Sola", url: "https://drive.google.com/file/d/1YL0E9_gXwHmwyWP04ODn36BvfE2sd_sS/view?usp=drivesdk" },
      { catedra: "Cao", url: "https://drive.google.com/file/d/16XwYLHq_f2XnsFvg2eCUIw_5eoalDgUD/view?usp=drivesdk" }
    ],
    abre: "Sin correlatividades",
    descripcion_corta: "La Constitución Nacional bajo el brazo.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Esta materia se cursa con la Constitución Nacional bajo el brazo, como bien anticipa su nombre. Es uno de los pocos acercamientos a cuestiones legales y jurídicas en la carrera, así que a disfrutarla. Según el docente y el práctico, la cursada te puede resultar muy sencilla o muy compleja.`
      },
      {
        titulo: "Contenidos",
        texto: `Los temas que se ven en ambas cátedras son muy similares, aunque en Cao se ven con mayor profundidad. En la cursada suelen analizarse diferentes artículos de la Constitución Nacional, pasando por la conformación de los tres poderes, los derechos políticos y civiles, el control de constitucionalidad, consulta popular, reforma constitucional, entre otros. Además, es usual que se analicen fallos coyunturales o referidos a los temas que se analicen.

En la cátedra Sola el objetivo es poder tener la visión más enfocada en la estructura de las leyes, y a su vez poder incorporar la visión más ligada a la articulación de las mismas con las demandas y conflictos de la sociedad.`
      },
      {
        titulo: "Evaluación",
        texto: `Las formas de evaluación varían según la cátedra y las distintas comisiones dependiendo de los profes a cargo de las mismas; en algunos casos los parciales son orales; en otros, son escritos. Puede pasar que el primero sea escrito y el segundo sea oral. Ninguna se caracteriza por un gran orden interno.`
      }
    ]
  },
  {
    id: "economia",
    nombre: "Economía",
    alias: "Economía",
    color: "naranja",
    catedras: "Venancio · Iglesias",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "Venancio", url: "https://drive.google.com/file/d/1yavChhYFLA14By9AtqbUi2w4fh3l3FMc/view?usp=drivesdk" },
      { catedra: "Iglesias", url: "https://drive.google.com/file/d/1p1TUoku4prH4tWAtPBIMolrUkigy7jhn/view?usp=drivesdk" }
    ],
    abre: "Administración y Políticas Públicas",
    descripcion_corta: "La única materia de economía pura en el plan obligatorio.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Es una de las primeras materias de la carrera y la única del tronco obligatorio en la cual se ve economía. Podríamos decir que es la continuación de Economía del CBC. Las dos cátedras que existen tienen bastantes diferencias entre sí.`
      },
      {
        titulo: "Cátedra Venancio",
        texto: `Venancio es muy tranquila. La primera parte de la materia se centra en las principales corrientes teóricas económicas que han surgido a lo largo de la historia: desde Adam Smith pasando por Ricardo, Marx y Keynes, llegando a los neoliberales. La segunda parte, en cambio, se focaliza en la economía de gobierno, en donde se explica cuáles son las herramientas que tiene el Estado para intervenir en la economía. La tercera parte gira en torno a la economía y el desarrollo, el rol de la dirigencia política y su responsabilidad social. La cuarta, se basa en la economía internacional. La última parte hace un breve desarrollo sobre la historia económica argentina, empezando por el modelo agroexportador y terminando con las políticas implementadas por los últimos gobiernos. Sus clases te van a ser de gran utilidad y vas a poder exprimir al máximo los contenidos.`
      },
      {
        titulo: "Cátedra Iglesias",
        texto: `Con Iglesias la cosa cambia. Entre los temas que se ven a lo largo del cuatrimestre hay elementos claves de la macroeconomía: valor agregado, renta nacional, variable de 45° (no te la vas a olvidar nunca más), consumo, inversión, política fiscal, gasto, etc. Si no la tenés clara con la economía, te recomendamos que no te pierdas ninguna clase. Y si sos de los que estudia una ciencia social por miedo a los números, cursá con la otra cátedra.

La forma de evaluación también es diferente entre ambas cátedras. Con Venancio los parciales son en los teóricos y con promedio 7 se promociona. Además, en los prácticos, según el/la profesorx podés tener parciales y/o TP ́ s. Es una cátedra más sencilla pero te vas a encontrar con ciertas incertidumbres y cosas indefinidas a medida que la curses. En Iglesias, en cambio, se toman 2 parciales escritos y se aprueba con promedio 7 o más.`
      }
    ]
  },
  {
    id: "fundamentos2",
    nombre: "Fundamentos de Ciencia Política II",
    alias: "Fundamentos II",
    color: "magenta",
    catedras: "Bertino · D'Alessandro",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Bertino", url: "https://drive.google.com/file/d/1uGYbrfVN0WyMKzAWwBq9stMXFJBkU6KN/view?usp=drivesdk" },
      { catedra: "D'Alessandro", url: "https://drive.google.com/file/d/1oQtpNHVmG0z_wgj4kxsNpSptZkrPXS7u/view?usp=drivesdk" }
    ],
    abre: "Sociología Política, Teoría Política Contemporánea",
    descripcion_corta: "Actores políticos, partidos, grupos de interés y toma de decisiones.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Fundamentos II retoma lo que se da en su predecesora: cuando en Fundamentos I se abordaban la profesión del politólogo, sistemas electorales, democracia, etc., acá pasamos al estudio de los actores políticos, los actores relevantes en la toma de decisiones y en la arena pública (o privada). Es una materia con mucha carga bibliográfica, pero los temas no son tan complejos como parecen y no te va a presentar demasiadas dificultades para aprobarla. No desesperar.`
      },
      {
        titulo: "Cátedra Bertino",
        texto: `En las dos cátedras las primeras unidades son más que nada un segmento introductorio para retomar algunos conceptos de Fundamentos I como el rol del politólogo y encuadrar el estudio de los actores: enfoques,metodología y un poco de historia. Después hay dos unidades que tratan del mismo tema en ambas cátedras: partidos políticos y grupos de interés.

Bertino tiene un programa más limitado a la política interna, agregando solo las unidades de movimientos sociales y actores políticos no institucionales. La evaluación es con dos parciales escritos y un trabajo práctico grupal con promedio 7 para promocionar.`
      },
      {
        titulo: "Cátedra D'Alessandro",
        texto: `D’Alessandro es más amplio, agregando clientelismo, partidos políticos y régimen democrático, burocracia, presidentes, actores subnacionales e internacionales. En las primeras unidades hay textos que son muy útiles para pensar la actualidad política y la apatía de los ciudadanos frente a la política y los problemas de la representación. Acá también, dos parciales domiciliarios en los cuales hay que tener 7 o más de promedio para promocionar. Hacen mucho énfasis en los teóricos.`
      }
    ]
  },
  {
    id: "metodologia1",
    nombre: "Metodología de la Investigación I",
    alias: "Metodo I",
    color: "cyan",
    catedras: "Tesio · Lago Martínez",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "Tesio", url: "https://drive.google.com/file/d/1moqFgeIMu9nYFnjphzYGawSNrdmdHCMT/view?usp=drivesdk" },
      { catedra: "Lago Martínez", url: "https://drive.google.com/file/d/1IknMx029t-6NEV858zQp5ieVnKT_tFLs/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Metodología I", youtubeId: "zFCVhK-49IA", descripcion: "Investigación cualitativa, hipótesis y diseño" }
    ],
    abre: "Metodología de la Investigación II",
    descripcion_corta: "Cómo investiga un/a politólogx. Énfasis en investigación cualitativa.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `La primera de las dos materias que vas a necesitar para entender cómo trabaja un cientista social y en particular los politólogos. La gran idea general que rodea a la materia es aprender cómo investigar.

La materia se enfoca principalmente en la investigación cualitativa, pero al principio se presentan las bases de la metodología: objetivos, hipótesis, unidades de análisis, muestras, etc. La diferencia entre cátedras está en pequeños detalles.`
      },
      {
        titulo: "Cátedra Lago Martínez",
        texto: `El detalle fundamental de Lago Martínez es que hay una unidad específicamente dedicada al análisis del discurso político, una herramienta que no se ve en otras materias de la carrera (salvo que te orientes en Opinión Pública). Las clases son por la tarde y la evaluación consiste en un parcial presencial sobre la bibliografía y las clases teóricas, la entrega de trabajos prácticos grupales, la presentación de un trabajo final grupal (de 2 a 4 personas) y un coloquio de defensa del mismo.

La diferencia entre prácticos es una cuestión de la intensidad de los docentes. <strong class="mp-practical-recommendation">Te recomendamos los prácticos de Leonardo Rodriguez Zoya y Pablo Lesser.</strong> Pero no te preocupes, todes son buenos docentes.`
      },
      {
        titulo: "Cátedra Tesio",
        texto: `En Tesio, en cambio, hay un sólo parcial escrito que abarca todas las unidades de la materia (menos las dos últimas que se evalúan en el final, el cual es escrito) que se promedia con un trabajo final grupal. También hay que entregar y aprobar TPs grupales.

Para promocionar ambas cátedras hay que sacarse 7 o más en los exámenes y aprobar los trabajos prácticos.`
      }
    ]
  },
  {
    id: "teoria-sociologica",
    nombre: "Teoría Sociológica",
    alias: "Teo Socio",
    color: "verde",
    catedras: "Gamallo · Dufour",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Dufour", url: "https://drive.google.com/file/d/10i18-8xtgV7jYSF8A3BunG2c9tovCNim/view?usp=drivesdk" },
      { catedra: "Gamallo", url: "https://drive.google.com/file/d/1s_Xhu76TRpmLOAbPc-kBPAt-HXU5nyUP/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Teoría Sociológica", youtubeId: "1JkwbKaw7Do", descripcion: "Repaso del programa: clásicos y contemporáneos" }
    ],
    abre: "Teoría Política Contemporánea, Opinión Pública",
    descripcion_corta: "Marx, Weber, Durkheim y Gramsci. Con una vuelta de tuerca en Dufour.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Teoría Sociológica busca analizar las teorías más relevantes sobre la sociedad que han surgido desde el siglo XIX. La primera parte de la materia tiene un tronco común entre ambas cátedras. El repaso de los clásicos Marx, Weber y Durkheim e
incluso llegando al italiano Antonio Gramsci. A partir de acá, la unión se rompe.`
      },
      {
        titulo: "Cátedra Gamallo",
        texto: `En Gamallo se ven autores contemporáneos y sus críticas y reformulaciones a los clásicos; el par estructura-acción y la sociología de la modernidad.`
      },
      {
        titulo: "Cátedra Dufour",
        texto: `En Dufour, por su parte, la vuelta de tuerca es todavía más interesante ya que en la segunda parte la materia se vuelca hacia el análisis psicológico (tanto de la psiquis individual como colectiva) de la ideología. Es la única materia del tronco obligatorio que se ve algo de psicoanálisis y al amigo Freud en la carrera. Hacia el final retoman el análisis empírico de la sociedad latinoamericana y argentina. Si querés entender en profundidad a los clásicos, es por acá. Cada práctico goza de una clara autonomía de las clases teóricas y hasta inclusive presentan diferencias conceptuales.`
      },
      {
        titulo: "Evaluación",
        texto: `La modalidad de evaluación era igual entre ambas cátedras: dos parciales escritos que, si ambos están arriba de 7, se promociona.`
      }
    ]
  },
  {
    id: "teo2",
    nombre: "Teoría Política y Social II",
    alias: "Teo II",
    color: "naranja",
    catedras: "Várnagy/Abdo Ferez · Sirczuk/Volco",
    horas: "6 hs semanales (4 práctico, 2 teórico)",
    programas: [
      { catedra: "Várnagy / Abdo Ferez", url: "https://drive.google.com/file/d/19N_CKrukhRW9DXlo1QMvNNgymnohC7XB/view?usp=drivesdk" },
      { catedra: "Sirczuk / Volco", url: "https://drive.google.com/file/d/1N6M3cuJSuF6wizGPfOnzM3O3vIayiE-b/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Teo II", youtubeId: "_XKWnsGWIPM", descripcion: "Repaso del programa: contractualistas y más" }
    ],
    abre: "Teoría Política Contemporánea, Opinión Pública",
    descripcion_corta: "Contractualistas: Hobbes, Locke, Rousseau, Spinoza. Dos líneas bien distintas.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `En esta materia comenzamos estudiando la disolución del feudalismo, el surgimiento de la burguesía y el impacto que esto tuvo en la teoría política, previo repaso de Maquiavelo en el caso de Sirczuk/Volco. Se adentra en los contractualistas más destacados: Hobbes, Locke, Rousseau y Spinoza y las asociaciones entre estos autores que son fundamental para entender y aprobar la materia.`
      },
      {
        titulo: "Cátedra Sirczuk/Volco",
        texto: `La segunda parte es donde se ven las diferencias. En Sirczuk/Volco siguen con una línea “a la francesa” con Montesquieu, Tocqueville y los federalistas con Hamilton a la cabeza. En Várnagy, en cambio, se ve que siguen la línea “a la alemana” con Kant, Hegel y Marx. Sí, dijimos “Hegel”. Sí, es difícil. Pero ahí viene lo genial de esta cátedra: no solo los autores de apoyo (imprescindible leer a Rubén Dri) sino las clases de genios como Diego Conno y Romina Smiraglia. Otra opción de prácticos es la de Javier Vázquez Prieto. Los teóricos de la tarde los da la gran Cecilia Abdo Ferez, premio Houssay 2023. Sí, algo así como el Nobel argentino. No te lo pierdas.`
      },
      {
        titulo: "Cátedra Várnagy/Abdo Ferez",
        texto: `Con respecto a la forma de evaluación, si bien puede variar un poco según cada práctico, en Sirczuk/Volco hay un primer parcial escrito y un segundo parcial oral. Se tiene en cuenta también la participación en prácticos y en los foros específicos de la cátedra. Si todo eso promedia 7, se promociona. En Várnagy son dos parciales (depende de la comisión si son presenciales o domiciliarios) y un coloquio final.`
      }
    ]
  },
  {
    id: "teo-pol-contemp",
    nombre: "Teoría Política Contemporánea",
    alias: "TPC",
    color: "magenta",
    catedras: "Tirenni · Novaro",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Tirenni", url: "https://drive.google.com/file/d/1bEM-TcPcMtcIXQUGw0iWaJ8d3zk1zfqR/view?usp=drivesdk" },
      { catedra: "Novaro", url: "https://drive.google.com/file/d/10NEwvFldkPwJGRfrMnJpV17HE6y-Rs0_/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – TPC", youtubeId: "X3J159mYK5w", descripcion: "Repaso del programa: Arendt, Schmitt, Laclau..." }
    ],
    abre: "<button class='ori-link' onclick='goToOri(\"tp\")'>Electivas de Teoría Política</button>",
    practicos: ["Tirenni: prácticos lunes 19 a 22hs"],
    descripcion_corta: "La materia síntesis de la teoría política. Arendt, Schmitt, Hayek, Laclau, Rancière.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Se trata de la materia síntesis de la teoría política, es una materia sumamente interesante donde se abordan problemáticas actuales con autores contemporáneos, vendría a ser una especie de Teo III.`
      },
      {
        titulo: "Cátedra Tirenni",
        texto: `En la cátedra Tirenni se abordarán los principales problemas de la política contemporánea, identificando las continuidades e innovaciones respecto del pensamiento y proyecto político de la modernidad. Asimismo, se analiza el debate sobre el rol del Estado, el mercado y la sociedad civil en el cambio social y en el desarrollo socio-económico. Además, se estudiará la configuración propia de las democracias contemporáneas, identificando las tradiciones de pensamiento democrático, las transformaciones en la representación y las nuevas lógicas de acción colectiva.

Se atravesarán autores como Arendt, Schmitt, Hayek, Laclau, Rancière y muchos más. Si realmente sos fan de la teoría política, tenés un gran plantel docente para elegir. <strong class="mp-practical-recommendation">Recomendamos los prácticos de los lunes de 19 a 22.</strong>. Cada comisión de prácticos tiene formas de evaluación distinta, pero no hay forma de salvarse de un coloquio integrador.

Tirenni se divide en 5 unidades con su propia bibliografía de teóricos y prácticos: liberalismo y neoliberalismo; Estado y globalización; desarrollo económico y justicia social; acción política y violencia; democracia y representación. Para muchas personas, una de las mejores materias de la carrera.`
      },
      {
        titulo: "Cátedra Novaro",
        texto: `Por otra parte, en la cátedra Novaro, se estudian los principales conceptos y corrientes de la teoría política contemporánea a través de sus debates medulares: la naturaleza del Estado, de la democracia de masas y, dentro de ellos, de la acción política en sus distintas formas que ella adopta. Se apunta asimismo a considerar estos problemas no solo como objetos de reflexión teórica, sino en relación a los concretos problemas del gobierno que enfrentan los Estados democráticos de nuestros días.

En cuanto a la instancia de evaluación, la nota final será el promedio de los tres parciales sumado a una nota de participación por entrega de trabajos prácticos para cada clase.`
      }
    ]
  },
  {
    id: "sociologia-politica",
    nombre: "Sociología Política",
    alias: "Socio Política",
    color: "cyan",
    catedras: "De Luca · Thwaites Rey",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "De Luca", url: "https://drive.google.com/file/d/1MBrn-mU5bRHu89fu0DfxLxvBm3GPd_Tz/view?usp=drivesdk" },
      { catedra: "Thwaites Rey", url: "https://drive.google.com/file/d/1sUzyW1UAuET4wSywV3dc96QezAldiPnQ/view?usp=drivesdk" }
    ],
    abre: "Adm. PP, Sistemas Políticos, Opinión Pública, Política Latinoamericana",
    descripcion_corta: "El Estado como protagonista. Institucionalismo vs. teoría marxista.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Acá la estrella es uno de los “objetos de estudio” (tenemos tantos) de la Ciencia Política: el Estado. Las cátedras que dan la materia no pueden ser más diferentes entre sí y el perfil de la misma depende mucho de con quién elijas cursar. Como no puede ser de otra manera, es una materia bastante pesadita con mucha bibliografía.`
      },
      {
        titulo: "Cátedra De Luca",
        texto: `En De Luca la idea es abordar un conjunto de textos de diferentes autores, acentuando el interés en dos temas: los partidos políticos y la democracia representativa, incorporando también cuestiones relacionadas a ambos como extensión del derecho de sufragio y construcción de la ciudadanía, comportamiento electoral, evolución de las organizaciones partidarias y sistemas de partidos, crisis democrática, inestabilidad política, decadencia política y autoritarismo en América Latina. Se presta especial importancia a la comparación de las diversas perspectivas de autores tales como Bobbio, Linz, O'Donnell, Germani. Si lo que querés es aprender de una vez por todas a comprender lo que significa “comparar” y ver un popurrí de autores y enfoques desde una perspectiva institucionalista, esta seguramente sea tu cátedra.`
      },
      {
        titulo: "Cátedra Thwaites Rey",
        texto: `Si lo que te interesa es ser un especialista en teoría marxista del Estado, Thwaites Rey es la cátedra para vos. El eje está puesto en el estudio de la génesis, el devenir y la eliminación del Estado capitalista. La materia es un paseo por Marx, Engels, Lenin, Gramsci, Althusser, Poulantzas, Miliband, etc. con diversas interpretaciones, críticas y reformulaciones propuestas por los autores. La primera parte se orienta a los “clásicos”: Marx, Engels, Lenin y Gramsci, mientras que la segunda parte se dedica al aporte realizado por los “revisionistas”.

En cuanto a métodos de evaluación, también hay diferencias. En De Luca son dos parciales escritos. Con 7 en ambos parciales, felicitaciones, promoción.

En Thwaites Rey suele cambiar la forma de evaluación muchas veces de cuatrimestre a cuatrimestre. Pueden ser dos parciales escritos, algún TP o todo lo anterior; que si promedian 7 se promociona.`
      }
    ]
  },
  {
    id: "historia-latinoam",
    nombre: "Historia Latinoamericana",
    alias: "Historia Latinoam.",
    color: "verde",
    catedras: "Cicerchia · Paz",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "Paz", url: "https://drive.google.com/file/d/1y3QxsxxQqzR_zU8ZJhl_OVpLoglFI6hg/view?usp=drivesdk" },
      { catedra: "Cicerchia", url: "https://drive.google.com/file/d/1okMXUbjP6qO6r5VYxPJHlPAPtu1vsRUN/view?usp=drivesdk" }
    ],
    abre: "Política Latinoamericana",
    descripcion_corta: "La historia del medio. Temas interesantes y muchos textos europeos sobre nuestra propia historia.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `La Historia del medio. ¿Viste que dicen que al hijo del medio lo quieren menos? Bueno, acá es así. Latinoamericana tiene temas interesantes y que tienen mucho que ver con la actualidad y el devenir de nuestros países, aunque no se abordan de la mejor manera. Mucha bibliografía de autores europeos contándonos nuestra propia historia y muchos temas centrales como la Guerra del Paraguay, olímpicamente ignorados, o vistos muy por arriba. Además, son cátedras que no se caracterizan por una graaaan organización. ¡Suerte!`
      },
      {
        titulo: "Contenidos",
        texto: `En las cátedras que dictan esta materia no hay enormes diferencias y se ven períodos históricos similares. Aproximadamente desde fines del siglo XVIII hasta mediados del siglo XX. La materia comienza con los procesos de Independencia y la forma en la que se fueron configurando los distintos Estados y sus respectivas economías nacionales, al mismo tiempo que su vinculación con los países centrales, enfocándose sobre todo Brasil, Chile y México. En cuanto a México el énfasis está puesto en la Revolución Mexicana y el devenir del proceso político hasta la llegada de Lázaro Cárdenas al poder. En relación a Brasil, se estudia el proceso de conformación del Estado Federal y las distintas disputas hasta la emergencia de Vargas. Por supuesto, se intentan comparar y vincular estos gobiernos nacionales y populares. Finalmente, se estudia el proceso revolucionario cubano y sus implicancias en Latinoamérica.`
      },
      {
        titulo: "Evaluación",
        texto: `En Paz, la evaluación se hace mediante dos parciales y un coloquio. Si te sacaste más de 7 en ambos y, además, un 7 en el coloquio: nos vimos. <strong class="mp-practical-recommendation">Para esta cátedra, se recomienda el práctico de María Marta Aversa, capaz de abordar en una sola clase los muchísimos textos que da la cátedra, sin que los estudiantes se aburran.</strong>

En Cicerchia hay que seguir una serie de pasos para aprobar la materia. Primero se debe entregar un trabajo integrador domiciliario sobre los contenidos de la materia. Si sacás 7 o más, accedés a un examen final oral y listo. Si sacás menos de 7 en el integrador, serás alcanzado por una flecha azteca o, mucho más probable, vas a un recuperatorio y de ahí al final. <strong class="mp-practical-recommendation">Los prácticos de Marcelo Garabedian son muy estimados por los estudiantes.</strong>`
      }
    ]
  },
  {
    id: "historia-argentina",
    nombre: "Historia Argentina",
    alias: "Historia Argentina",
    color: "naranja",
    descripcion_corta: "De 1880 al 2001: economía, política y los grandes actores de la historia argentina.",
    catedras: "Rodríguez/Simone · Miguez",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "Rodríguez / Simone", url: "https://drive.google.com/file/d/1QRcm0j_CiwMPDR-WWtK3pntoTNcjqPuw/view?usp=drivesdk" },
      { catedra: "Miguez", url: "https://drive.google.com/file/d/1ZeUAMEzGbsWOChTzdKPq8LYNmYJZKraE/view?usp=drivesdk" }
    ],
    abre: "Política Argentina",
    practicos: ["Míguez: comisión martes 17-19hs", "Rodríguez/Simone: César Caamaño", "Rodríguez/Simone: María Elena García Moral"],
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Y acá está la última Historia de la carrera. Como no podía ser de otra manera, Argentina tiene MUCHA bibliografía, pero como es una materia interesante y que aborda temas picantes que se prestan para el debate, es muy llevadera y ligera.`
      },
      {
        titulo: "Contenidos y recorte temporal",
        texto: `La primera y trascendental diferencia entre las dos cátedras que dictan esta materia radica en el enfoque que tienen a la hora de abordar el análisis de la historia argentina. Mientras que en Míguez se hace mucho hincapié en una visión económica de la historia y en la vinculación entre historia y procesos económicos, Rodríguez/Simone se refiere más a la parte político-social y a la configuración de los diferentes actores políticos de cada una de las etapas de la historia argentina.

En cuanto al recorte temporal, también hay diferencias, pero menores. Rodríguez/Simone aborda desde la configuración del Estado Nacional, allá por 1880 hasta la década de los 90. En los prácticos se ve desde 1880 hasta el golpe de Estado de 1966, mientras que en los teóricos se ve desde 1966 en adelante. Por su parte, Míguez comienza en 1880, llegando hasta el 2001.

La bibliografía y las formas de evaluación también cambian. Míguez se centra en el análisis del libro del ex titular de cátedra Mario Rapoport: “Historia Económica Política y Social de la Argentina” (el famoso HEPSA) y algunos textos complementarios. No subestimes estos últimos: HEPSA te da la línea de tiempo y los complementarios tienen más riqueza de análisis. Rodríguez/Simone tiene unidades con textos distintos que hablan sobre el período o el tema a estudiar. Por último, en Míguez usualmente se toman dos parciales escritos, y si llegás al promedio de 7, promocionás. Rodríguez/Simone tiene un coloquio obligatorio, generalmente hay dos parciales, uno presencial y otro domiciliario. Si te sacás 7 o más en ambas instancias, llegás al coloquio donde se evaluan exclusivamente los textos de teóricos y sí ahí también te sacas más de 7, promocionás.`
      },
      {
        titulo: "Evaluación y prácticos recomendados",
        texto: `<strong class="mp-practical-recommendation">En Míguez te aconsejamos sin duda la comisión de los martes de 17 a 19.</strong> Las clases resultan muy interesantes, ya que el profesor incentiva el debate y la participación. La bibliografía es dada de una forma muy ordenada, con lo cual su lectura se hace muy llevadera. <strong class="mp-practical-recommendation">En cuanto a Rodríguez/Simone, te recomendamos las comisiones de César Caamaño y María Elena García Moral.</strong>`
      }
    ]
  },
  {
    id: "metodologia2",
    nombre: "Metodología de la Investigación II",
    alias: "Metodo II",
    color: "magenta",
    catedras: "Cabrera · Rotman",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "Cabrera", url: "https://drive.google.com/file/d/1j4ic25Yx-ebHfr_c9AUVxZeTKXIk02Jn/view?usp=drivesdk" },
      { catedra: "Rotman", url: "https://drive.google.com/file/d/1tiX_EV45dN1eLi6qQXMQZJ4WhtJ3NvjP/view?usp=drivesdk" }
    ],
    videos: [
      { titulo: "Clase de apoyo – Metodo II (parcial)", youtubeId: "odauFb1Shy4", descripcion: "Repaso para el parcial" },
      { titulo: "Clase de apoyo – Metodo II (final)", youtubeId: "pP3fej0yh-4", descripcion: "Repaso para el final" }
    ],
    abre: "Política Latinoamericana, Teoría RRII, Sistemas Políticos, Opinión Pública, Adm. PP",
    descripcion_corta: "Investigación cuantitativa: diseño muestral, encuestas y análisis de datos.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Esta materia busca familiarizar a las y los estudiantes con los métodos y prácticas de investigación más corrientes en Ciencia Política. De nuevo.

La mayor diferencia entre ambas cátedras refiere a la oferta horaria. La cátedra Cabrera oferta sus horarios en el turno mañana, mientras que la cátedra Rotman oferta sus horarios en el turno tarde-noche.`
      },
      {
        titulo: "Contenidos",
        texto: `En cuanto a los contenidos no varían demasiado. Rotman retoma un poco más los contenidos presentados en Metodología I para centralizarse en la importancia de elegir los indicadores correctos para realizar la correcta operalización de las variables. No obstante, ambas cátedras en la primera parte de la materia estudian la investigación cuantitativa en ciencia política, el diseño de investigación y sus principales componentes, los diseños experimentales y el cuasi-experimento, junto al diseño muestral, tipo de muestras y la confección de encuestas.

La segunda parte de la materia está dirigida a la interpretación de los resultados. Comienza con la construcción de la matriz de datos, el análisis univariado, la distribución de frecuencias absolutas y relativas, el cálculo de porcentajes y de las medidas de dispersión. Luego, se pasa al análisis  bivariado, la construcción y lectura de los cuadros mediante la asociación entre las variables. Rotman agrega el estudio de la estandarización de las variables con los valores z expresados en desvíos estándar y los coeficientes de correlación y de determinación. Por último, se estudia la correlación y regresión bivariada. ¿Te mareé? No te preocupes, realmente es mucho menos complicado de lo que parece.`
      },
      {
        titulo: "Evaluación",
        texto: `Para promocionar, en Cabrera se toman dos parciales escritos que requieren nota mayor o igual a 7 en cada uno de ellos, se pide la entrega de los trabajos prácticos grupales entregados en tiempo y forma, y una asistencia no inferior al 75% de las clases. Por otro lado, en la cátedra Rotman se toman dos parciales de dos horas cada uno con nota mayor o igual a 7 en cada uno de ellos, y los trabajos prácticos semanales y se realizan grupalmente en el horario de prácticos.`
      }
    ]
  },
  {
    id: "filosofia",
    nombre: "Filosofía",
    alias: "Filosofía",
    color: "cyan",
    catedras: "Naishtat · García Valiña",
    horas: "4 hs semanales (2 teórico, 2 práctico)",
    programas: [
      { catedra: "Naishtat", url: "https://drive.google.com/file/d/1YrD8wscecB1oBIwPvXPyteb4xZ6qGoVd/view?usp=drivesdk" },
      { catedra: "García Valiña", url: "https://drive.google.com/file/d/1pg943ZfhXkfQo6elk5qwuaWuKahQJNuU/view?usp=drivesdk" }
    ],
    abre: "Sin correlatividades",
    descripcion_corta: "El cuco número 2. Kant, Hegel, Nietzsche y Benjamin.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Damas y caballeros, con ustedes el último gran filtro de la carrera. Tal vez, el más difícil. Aprobar se siente como casi recibirte, aunque aún te falten un par de años. Otra de las materias que a más de une le ha dado un dolor de cabeza. Pero tranqui, no conocemos a nadie que haya terminado en un instituto de rehabilitación mental por cursarla.

Desde 2026, tenemos 2 cátedras. Naishtat, la clásica de CP, y García Valiña, la nueva incorporación. Por eso, habrás escuchado que antes muchos buscaban cursar esta materia en cátedras de Sociología y Trabajo Social, algo que ya no se puede hacer.`
      },
      {
        titulo: "Cátedra Naishtat",
        texto: `La filosofía que nosotros estudiamos, aunque a veces algún profe no se dé cuenta, es una filosofía para politólogos, y no para estudiantes de una Licenciatura en Filosofía. Por eso, Naishtat intenta analizar e interrelacionar 3 conceptos claves en cada uno de los autores que se ven: Sujeto, Política e Historia. Kant, Hegel, Nietzsche y Benjamin son los amiguitos que nos acompañarán en esta travesía. Otra vez con los alemanes, sí.

Las formas de evaluación de la materia son 2 parciales y un parcial integrador escrito sobre teóricos al que llegas si tenés 7 o más en los parciales. Si aprobas las tres instancias, promocionás. <strong class="mp-practical-recommendation">Y si de prácticos hablamos, el que está a cargo de Betsbabé Pap, no tiene desperdicio. Dinámico, simple y muy interesante, no te vas a arrepentir de elegirlo. Otra opción es el práctico de Gonzalo Ricci que con las clases de Kant y Hegel se plantean preguntas claves y debates. También el de Ludmila Fuks.</strong>

Desde ya te vamos comunicando que los textos al principio te van a parecer tan ilegibles como si estuvieran escritos en chino mandarín, con lo cual es central ir a las clases para intentar entender qué corno nos quiere decir Kant cuando habla de “crítica”, de “razón pura” o de “razón práctica’, sólo para darte unos ejemplos. Un datito para tener en cuenta: en la bibliografía complementaria hay textos que nos ayudan a entender la visión de los autores y sus conceptos centrales. En nuestro Drive con la bibliografía de Ciencia Política los podés encontrar.`
      },
      {
        titulo: "Cátedra García Valiña",
        texto: `Por su parte, García Valiña tiene un enfoque distinto.`
      }
    ]
  },
  {
    id: "opinion-publica",
    nombre: "Opinión Pública",
    alias: "Opinión Pública",
    color: "verde",
    catedras: "Boschi · Amadeo",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Boschi", url: "https://drive.google.com/file/d/1oup5FWF6fyRrqt_hMjopigF-SyVg1kco/view?usp=drivesdk" },
      { catedra: "Amadeo", url: "https://drive.google.com/file/d/1rc3hLMjuofHH8yMuQnrCAFz8baXTRJ_J/view?usp=drivesdk" }
    ],
    abre: "<button class='ori-link' onclick='goToOri(\"op\")'>Electivas de Opinión Pública y Análisis Político</button>",
    practicos: ["Boschi: Belén Sotelo"],
    descripcion_corta: "Medios, campañas electorales, redes sociales y democracia de masas.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Esta materia te brinda un pantallazo general sobre el concepto de Opinión Pública, los medios de comunicación y las campañas electorales.

En cuanto a contenidos, en ambas cátedras se tocan los mismos temas, desde diferentes perspectivas. Pero la diferencia principal entre ambas cátedras radica en la oferta horaria. Amadeo sólo tiene teóricos y prácticos de 17 a 20 hs, mientras que Boschi ofrece horarios tanto en el turno mañana como en el turno noche.`
      },
      {
        titulo: "Cátedra Boschi",
        texto: `En la primera parte de la materia, ambas cátedras presentan el surgimiento de la opinión pública, explicando la formación del espacio público, el concepto de lo público y la publicidad, pero desde diferentes autores. Boschi toma las visiones de Maquiavelo, Rousseau, Tocqueville y Mill y luego pasa a autores más contemporáneos como Habermas, Luhmann y Noelle Neumann. En cambio, todo el programa de Amadeo es más contemporáneo y se toma a Badía, a D’Adamo, Beaudoux, Freidenberg, entre otrxs.

La segunda parte de la materia, Boschi se basa en el análisis de las relaciones entre política y comunicación, opinión pública y propaganda política; y luego se examinan las campañas electorales y las estrategias para su diseño y análisis. Amadeo, en cambio, analiza la política electoral y gubernamental, cómo leer encuestas, y se pasa a estudiar los medios de comunicación, las redes sociales, las campañas electorales, y se termina la materia con el análisis de discurso y comunicación política.`
      },
      {
        titulo: "Cátedra Amadeo",
        texto: `En cuanto a las evaluaciones, en la cátedra Boschi se toman dos parciales escritos más un trabajo práctico grupal. Es promocionable por promedio 7 o más. En cambio, en la cátedra Amadeo se necesita la aprobación de los parciales con nota mayor o igual a 7 en cada uno de ellos, la entrega y aprobación de los trabajos prácticos y una presentación grupal final donde los estudiantes deben simular una situación de campaña (entrevista televisiva a un candidato, debates entre ellos, etc.), en la última clase del cuatri.`
      }
    ]
  },
  {
    id: "adm-pp",
    nombre: "Administración y Políticas Públicas",
    alias: "Adm. y PP",
    color: "naranja",
    catedras: "Thwaites Rey · Estévez",
    horas: "6 hs semanales (clases teórico-prácticas)",
    programas: [
      { catedra: "Estévez", url: "https://drive.google.com/file/d/1g2deV8aEN_iDUiyDv9z5azblsISFFECz/view?usp=drivesdk" },
      { catedra: "Thwaites Rey", url: "https://drive.google.com/file/d/1LIubRHT0bL4GQa-0C-zVRUUVUkbVTTqF/view?usp=drivesdk" }
    ],
    abre: "<button class='ori-link' onclick='goToOri(\"eaypp\")'>Electivas de Estado, Administración y Políticas Públicas</button>",
    descripcion_corta: "Dos cátedras tan distintas que parecen materias diferentes.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Las dos cátedras que dictan la materia son tan diferentes entre sí, que tranquilamente pueden pasar como materias diferentes.`
      },
      {
        titulo: "Cátedra Thwaites Rey",
        texto: `Si cursaste Sociología Política con Thwaites Rey, entonces más o menos te podés dar una idea por dónde viene la mano. Esta materia arranca con una discusión y un análisis sobre el Estado capitalista, por supuesto en clave marxista, pero también con elementos que vienen de otras tradiciones teóricas. También se busca identificar las líneas centrales de discusión del objeto de estudio que abreva de disciplinas diversas que abarcan desde la ciencia política, la sociología y la historia hasta los estudios organizacionales y la gerencia pública. Suelen toquetear bastante el programa y cambiarlo todos los años, con lo cual se actualiza todo el tiempo y resulta muy interesante.`
      },
      {
        titulo: "Cátedra Estévez",
        texto: `Estévez tiene poco que ver con lo que te contamos anteriormente, no tanto en los temas que se ven, como sí en cuanto a la manera de estructurar la  materia y el énfasis teórico/epistemológico. Ni por asomo vas a tener un análisis marxista del Estado, o como forma de entender las políticas públicas, sino que se ven diferentes autores, en un intento de abarcar diferentes perspectivas. Se estudia a la administración pública como una disciplina propia, dentro del Estado moderno y con las teorías sobre este que la contienen; la administración pública argentina y sus cambios, los distintos modelos teóricos de organización de la burocracia estatal y el estudio de políticas públicas como subdisciplina de la administración pública. Esta cátedra se caracteriza por tener solo un teórico-práctico con un horario particular: lunes y miércoles de 8 a 10 am (el SIU dice a las 7, pero no te preocupes que arranca a las 8).

En cuanto a la forma de evaluar, en Estévez se toman 2 parciales multiple choice estandarizados, en el cual muchas veces las preguntas hacen referencia a frases textuales de las clases y comentarios de los docentes (no, no es joda). En Thwaites Rey, por su parte, se toman parciales escritos (a veces dos, a veces tres).`
      }
    ]
  },
  {
    id: "relaciones-int",
    nombre: "Teoría de las Relaciones Internacionales",
    alias: "RI",
    color: "magenta",
    catedras: "Battaleme · Llenderrozas",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Battaleme", url: "https://drive.google.com/file/d/1IxB8qVmtSN0gBj-5I77i5Jbcu906BRBT/view?usp=drivesdk" },
      { catedra: "Llenderrozas", url: "https://drive.google.com/file/d/1DCsPVxeaT2rMWf-QP8UlUFcqNNFNThvB/view?usp=drivesdk" }
    ],
    abre: "<button class='ori-link' onclick='goToOri(\"rrii\")'>Electivas de Relaciones Internacionales</button>",
    descripcion_corta: "Introducción a las teorías de las RRII. Realismo, Neo-realismo, Constructivismo y más.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Mejor conocida como RRII o simplemente “Relaciones Internacionales”, esta materia es la cabecera de la orientación que tiene su mismo nombre y con sólo ver su nombre le sacamos la ficha.

Básicamente es una introducción a las diferentes teorías, enfoques y perspectivas que se refieren al ámbito de las relaciones internacionales, fundamentalmente, entre los Estados. Hay bastantes similitudes entre los temas que abordan las dos cátedras.`
      },
      {
        titulo: "Contenidos",
        texto: `Tanto Battaleme como Llenderrozas comienzan con una introducción a las problemáticas y las distintas teorías de las Relaciones Internacionales pasando por el debate entre el Realismo y el Idealismo, el Neo-realismo, el enfoque de la interdependencia, el Constructivismo, etc. Llenderrozas profundiza en las críticas propuestas por las nuevas corrientes a los enfoques tradicionales y en la discusión teórica inspirada por el proceso de globalización. En tanto que Battaleme ahonda en conceptos y definiciones sobre Economía Política Internacional y Global; contemplando el enfoque feminista. Ambas cátedras terminan con un análisis de casos concretos de integración regional, tales como la Unión Europea y el Mercosur, y los cambios que esto trae en las relaciones internacionales entre los países. Battaleme es un personaje políticamente polémico, pero da buenos teóricos.`
      },
      {
        titulo: "Evaluación y datos prácticos",
        texto: `En cuanto a la evaluación, Battaleme toma dos parciales escritos, y para promocionar hay que sacarse más de 7. Llenderrozas tiene dos exámenes parciales con modalidad a definir durante el cuatrimestre. Hay chances de promoción sin examen final obligatorio.

Respecto de los prácticos, en Battaleme los prácticos son indistintos porque los docentes rotan y por lo general se fusionan las comisiones. <strong class="mp-practical-recommendation">Para Llenderrozas te recomendamos el de Emanuel Porcelli.</strong> Battaleme da clases por la tarde; Llenderrozas por la mañana.`
      }
    ]
  },
  {
    id: "sistemas-politicos",
    nombre: "Sistemas Políticos Comparados",
    alias: "Sistemas Políticos",
    color: "cyan",
    catedras: "Abal Medina · Leiras-Saguir",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Leiras / Saguir", url: "https://drive.google.com/file/d/1Y5RvRuPPCBssNi6HYsm4c2vZ1qsWosWx/view?usp=drivesdk" },
      { catedra: "Abal Medina", url: "https://drive.google.com/file/d/1N4wgZQBVqIomiwvByBDphymDNgYzEzsb/view?usp=drivesdk" }
    ],
    abre: "<button class='ori-link' onclick='goToOri(\"pc\")'>Electivas de Política Comparada</button>",
    practicos: ["Abal Medina: Gabriel Díaz Solórzano (martes)"],
    descripcion_corta: "La Ciencia Política mainstream. Tipologías, comparación, sistemas electorales y democracia.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Bueno, aquí está la materia de la Ciencia Política mainstream. Cuando la estés cursando, es probable que te detengas a pensar “esto yo ya lo vi”. Y no voy a mentirte Marge, muchos de los contenidos los viste en materias como Fundamentos 1 y 2 y Sociología Política (según con qué cátedra hayas cursado). Sistemas políticos, método comparado, partidos políticos, sistemas electorales y de gobierno, tipologías de democracia, tipologías de autoritarismos, tipología de transiciones. Tipologías por todas partes.`
      },
      {
        titulo: "Cátedra Abal Medina",
        texto: `Ambas cátedras son similares en sus contenidos, con la gran diferencia de que Abal Medina tiene una unidad dedicada al federalismo, un tema fundamental para la política argentina que no ves en otra obligatoria. Además, uno no cursa con un ex Jefe de Gabinete de la Nación todos los días. Posta, no podés perderte los primeros teóricos de la materia donde Abal Medina da clases magistrales. <strong class="mp-practical-recommendation">Recomendamos ambos prácticos.</strong>`
      },
      {
        titulo: "Cátedra Leiras-Saguir",
        texto: `Leiras-Saguir se aprueba con dos parciales donde sí o sí tenés que sacarte 7 o más para promocionar. Algunos estudiantes se han quejado recientemente de cierta discrecionalidad en la corrección, ojo. A eso se le suma un trabajo práctico/parcial que se entrega a mitad de la cursada, con menos de 24 horas para ser realizado (algo poco amigable para las personas que trabajan). Finalmente, les estudiantes deberán pasar por una evaluación oral integradora. Si después de atravesar todos estos desafíos, tu promedio es 6,49 o más, solo queda felicitarte y decirte que promocionaste la materia. Abal Medina se promociona promediando 7 en ambos parciales escritos, sin coloquio ni trabajos prácticos con nota.

WARNING: en ambas cátedras hay varios textos en inglés.`
      }
    ]
  },
  {
    id: "politica-argentina",
    nombre: "Política Argentina",
    alias: "Política Argentina",
    color: "verde",
    catedras: "De Piero · Tonelli",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Tonelli", url: "https://drive.google.com/file/d/1_cRtoGkGE6HtkscrNXqHGNHYApCwyIsn/view?usp=drivesdk" },
      { catedra: "De Piero", url: "https://drive.google.com/file/d/1zhFAJ_AtEY_kRISFvan2viPcDG5p7qTc/view?usp=drivesdk" }
    ],
    abre: "Sin correlatividades",
    descripcion_corta: "Procesos políticos nacionales desde el '83 hasta la actualidad. Fundamental para politólogxs argentinxs.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Esta materia, heredera del histórico seminario del gran profesor Miguel Talento, es un aporte clave de nuestra carrera para estudiar los procesos políticos nacionales. Algo básico si, al fin y al cabo, queremos ser politólogos argentinos que estudiamos en Argentina.`
      },
      {
        titulo: "Cátedra De Piero",
        texto: `De Piero busca introducirnos a una comprensión de los fenómenos políticos y sociales de la Argentina reciente a partir del análisis de la aparición de nuevas formas de acción política y de las condiciones histórico-económicas y culturales que las hicieron posibles.

En lo que a prácticos refiere, hay una sola comisión dictada por Facundo Bindi y Violeta Rosemberg. Y los teóricos los dicta el mismísimo Sergio De Piero. Se dice que las clases son de mucho debate y que se suele trabajar en grupo. No te vas a aburrir, y menos si la haces en grupo. Se encaran momentos políticos muy convulsivos como la vuelta a la democracia en el 83 y la crisis del 2001. Se ven autores como Basualdo, Torre, Levitsky, Portantiero, Botana o Casullo, entre varios nombres destacados más.

La evaluación es peculiar. La primera instancia es una evaluación en la mitad del cuatrimestre, presencial y de desarrollo. La segunda, consiste en un trabajo práctico tipo ensayo/reseña breve sobre un tema dado. Por último, al inicio de la cursada debes formar una dupla con un compañero y elegir un tema a presentar sobre política argentina, desde la transición democrática hasta la llegada de Milei al poder. Dependiendo la ubicación cronológica del tema elegido, en algún punto del cuatri van a tener que dar la clase sobre el mismo, en base a los textos de la cátedra e incluyendo un PPT y un juego colectivo. Es divertido.  Es promocionable si el promedio de notas es 7 o más.`
      },
      {
        titulo: "Cátedra Tonelli",
        texto: `En cambio, Tonelli busca incursionar en la “realidad política” a partir de las investigaciones que generó la ciencia política. Se analizan una gran amplitud de temas como la crisis del 2001, la génesis institucional del Estado y el presidencialismo argentino con autores nacionales, latinoamericanos y occidentales. Y se profundiza en la política desde 1983 en adelante hasta la actualidad. Que no asuste que tenga 13 unidades, a fin de cuentas, tiene una cantidad de textos similar a la otra cátedra.

Para cursarla es importante que tengas en cuenta que se realizan trabajos prácticos y test de lecturas, y dos parciales que con 7 o más se promociona. Clave: si te sacás menos de 7 en un parcial, pero 7 o más en el otro, en el final te evalúan la parte “no promocionada”.`
      }
    ]
  },
  {
    id: "politica-latinoam",
    nombre: "Política Latinoamericana",
    alias: "Política Latinoam.",
    color: "naranja",
    catedras: "Toer-Montero · Bavastro",
    horas: "6 hs semanales (3 teórico, 3 práctico)",
    programas: [
      { catedra: "Toer / Montero", url: "https://drive.google.com/file/d/13xrkocwbmcXyS7Dd2AvnsX5N5TQMXUYG/view?usp=drivesdk" },
      { catedra: "Bavastro", url: "https://drive.google.com/file/d/1dVBwCrCUDuynlfQoVq9fQ7cqZm-nr4E2/view?usp=drivesdk" }
    ],
    abre: "<button class='ori-link' onclick='goToOri(\"pl\")'>Electivas de Política Latinoamericana</button>",
    practicos: ["Toer-Montero: Florencia Tursi Colombo (jueves)"],
    descripcion_corta: "Nueva en el plan 2016. Por fin, una mirada propia sobre América Latina.",
    secciones: [
      {
        titulo: "¿De qué trata?",
        texto: `Introducida como materia obligatoria con el Plan de Estudios 2017, esta materia responde a un déficit grande de nuestra carrera: el predominio de perspectivas europeas sobre problemas políticos latinoamericanos. Precisamente por eso, se encarga de acercarnos elementos propios de la política en América Latina: su historia, sus gobiernos, sus dinámicas particulares, sus pensadores. Básicamente, dejar de leer autores que hablan sobre problemas de sistemas parlamentarios ajenos a nuestros países.`
      },
      {
        titulo: "Cátedra Bavastro",
        texto: `Esta cátedra mantiene una lógica más clásica. Está llena de autores europeos explicando lo que (nos) sucede en América Latina en perspectiva comparada. Seguramente te toquen textos que ya leíste, con un enfoque empirista, tratando de encontrar regularidades y sistematicidades. Se abordan los procesos de modernización, la tercera ola democratizadora y los presidencialismos latinoamericanos desde los 70 hasta la actualidad. Si te gusta la política comparada, esta cátedra es para vos.

La materia se aprueba con un parcial sobre las primeras unidades y un trabajo práctico/ensayo final.`
      },
      {
        titulo: "Cátedra Toer-Montero",
        texto: `Acá está la novedad. Toer-Montero propone una perspectiva bien distinta: se encara inicialmente el proceso de conquista de América para pasar por la discusión sobre la idea de lo americano y latinoamericano. Luego se ven los procesos de consolidación de los Estados nacionales, los populismos de mediados del siglo XX, la crisis del fordismo, las reformas estructurales, el giro a la izquierda o populista, y el auge y crisis del neoliberalismo del siglo XXI.

A esto se le suman clases específicas sobre Bolivia, Brasil, Chile, Colombia, Ecuador, México, Perú, Uruguay y Venezuela, con profesores e invitadxs especializadxs. A diferencia de Bavastro, conviven muchas perspectivas politológicas y hay una abrumadora mayoría de autores latinoamericanos. Es muy llevadera y tiene poca carga de lectura.

La evaluación es un parcial presencial con PC (a veces, a libro abierto) y un artículo sobre un tema a elección de un país de la región, junto a su presentación oral.`
      }
    ]
  }
];

// ══════════════════════════════════════
//  SEO DINÁMICO: meta tags + schema.org
// ══════════════════════════════════════
const _SEO_ORIG_TITLE = document.title;
const _SEO_ORIG_DESC  = (document.querySelector('meta[name="description"]') || {}).content || '';

function updatePageSEO(m, career) {
  // 1. <title> dinámico
  var careerLabel = (career === 'comu') ? 'Comunicación' : (career === 'rt') ? 'Relaciones del Trabajo' : 'Ciencia Política';
  document.title = m.nombre + ' · ' + careerLabel + ' FSOC UBA | Hoja de Ruta';

  // 2. <meta name="description"> dinámico
  var descTag = document.querySelector('meta[name="description"]');
  if (descTag) {
    descTag.setAttribute('content',
      m.descripcion_corta + ' – ' + (m.catedras || '') +
      '. Guía de materias FSOC UBA · Urbana! Sociales.');
  }

  // 3. Schema.org Course (inyectar en <head>, eliminar el anterior si existe)
  var prev = document.getElementById('dynamic-schema');
  if (prev) prev.remove();

  var baseUrl = 'https://hojaderutaurbana.netlify.app';
  var path    = (career === 'comu') ? '/comunicacion/' : '/ciencia-politica/';
  var schema  = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": m.nombre,
    "description": m.descripcion_corta,
    "url": baseUrl + path + m.id,
    "provider": {
      "@type": "Organization",
      "name": "Facultad de Ciencias Sociales – UBA",
      "url": "https://www.sociales.uba.ar/"
    },
    "educationalLevel": "Universidad",
    "inLanguage": "es-AR",
    "teaches": m.descripcion_corta
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.id   = 'dynamic-schema';
  tag.textContent = JSON.stringify(schema);
  document.head.appendChild(tag);
}

function resetPageSEO() {
  document.title = _SEO_ORIG_TITLE;
  var descTag = document.querySelector('meta[name="description"]');
  if (descTag) descTag.setAttribute('content', _SEO_ORIG_DESC);
  var dynSchema = document.getElementById('dynamic-schema');
  if (dynSchema) dynSchema.remove();
}

// ══════════════════
//  ROUTER (PATH / HASH BASED)
// ══════════════════
function updateURL(url) {
  try {
    var clean = url.startsWith('/') ? url : '/' + url;
    if (window.location.protocol === 'file:') {
      history.pushState(null, '', '#' + clean);
    } else {
      history.pushState(null, '', clean);
    }
  } catch(e) {}
}

function routeUrbanaPage() {
  const route = UrbanaNavigation.resolve(window.location,
    UrbanaState.getItem('hdr_last_career'), window.INITIAL_CAREER, window.INITIAL_MATERIA_ID,
    {cp: MATERIAS, comu: typeof COMU_MATERIAS === 'undefined' ? [] : COMU_MATERIAS,
     rt: typeof RT_MATERIAS === 'undefined' ? [] : RT_MATERIAS});
  if (window.urbanaRouteReady) window.removeEventListener('urbanaCareerReady', window.urbanaRouteReady);
  document.querySelectorAll('.modal-overlay.open,.rt-modal-overlay.open,.comu-modal-overlay.open').forEach(modal => modal.classList.remove('open'));
  const rtMateriaModal = document.getElementById('rt-materia-modal');
  if (rtMateriaModal) rtMateriaModal.style.display = 'none';
  document.getElementById('agenda-modal-overlay')?.classList.remove('active');
  document.body.style.overflow = '';
  const home = route.career === 'rt' ? goRTHome : route.career === 'comu' ? goComuHome : goHome;
  const materia = route.career === 'rt' ? goRTMateria : route.career === 'comu' ? goComuMateria : goMateria;
  home(true);
  if (route.id) materia(route.id, true);
  if (route.tool) {
    window.urbanaRouteReady = function(event) {
      if (event.detail.career !== route.career) return;
      window.removeEventListener('urbanaCareerReady', window.urbanaRouteReady);
      window.urbanaRouteReady = null;
      const actions = {
        progreso: {cp: 'openCalc', comu: 'openComuCalc', rt: 'openRtCalc'},
        roadmap: {cp: 'openRoadmap', comu: 'openRoadmapComu', rt: 'openRoadmapRt'},
        correlatividades: {cp: 'openModal', comu: 'openComuModal', rt: 'openRtModal'}
      };
      if (route.tool === 'planificador') window.openPlanificador();
      else if (route.tool === 'horario') window.toggleScheduleSidebar();
      else {
        const action = window[actions[route.tool]?.[route.career]];
        if (typeof action === 'function') action();
        else window.UrbanaEveryday?.notify('No pudimos cargar esta herramienta. Recargá la página para volver a intentarlo.');
      }
    };
    window.addEventListener('urbanaCareerReady', window.urbanaRouteReady);
  }
  switchCareer(route.career, true);
}
window.handleRouting = routeUrbanaPage;
if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', routeUrbanaPage);
else routeUrbanaPage();
window.addEventListener('popstate', routeUrbanaPage);
window.addEventListener('hashchange', routeUrbanaPage);

function goHome(noPush) {
  // Cerrar todos los modales abiertos
  document.querySelectorAll('.modal-overlay, .rt-modal-overlay, .comu-modal-overlay').forEach(m => {
    m.classList.remove('open');
    if (m.style && m.id !== 'materia-modal' && m.id !== 'comu-materia-modal' && m.id !== 'rt-materia-modal') {
      m.style.display = '';
    }
  });
  document.body.style.overflow = '';
  
  document.getElementById('view-home').classList.add('active');
  document.getElementById('view-materia').classList.remove('active');
  window.scrollTo(0,0);
  if (typeof resetPageSEO === 'function') resetPageSEO();
  if (!noPush) updateURL('/ciencia-politica');
}

function navClick(sectionType) {
  if (typeof closeMobileMenu === 'function') closeMobileMenu();
  
  var career = 'cp';
  var comuBtn = document.getElementById('btn-comu');
  var rtBtn = document.getElementById('btn-rt');
  
  if (comuBtn && comuBtn.classList.contains('active-comu')) {
    career = 'comu';
  } else if (rtBtn && rtBtn.classList.contains('active-rt')) {
    career = 'rt';
  }

  var targetId = '';
  if (career === 'cp') {
    targetId = sectionType; // 'materias', 'como', 'orientaciones', 'consejos', 'links'
    goHome(false);
  } else if (career === 'comu') {
    if (sectionType === 'materias') targetId = 'comu-materias-anchor';
    else if (sectionType === 'como') targetId = 'comu-plan';
    else if (sectionType === 'orientaciones') targetId = 'comu-orientaciones';
    else if (sectionType === 'consejos') targetId = 'comu-consejos';
    else if (sectionType === 'links') targetId = 'comu-links';
    if (typeof goComuHome === 'function') goComuHome(false);
  } else if (career === 'rt') {
    if (sectionType === 'materias') targetId = 'rt-materias';
    else if (sectionType === 'como') targetId = 'rt-como';
    else if (sectionType === 'orientaciones') targetId = 'rt-optativas';
    else if (sectionType === 'consejos') targetId = 'rt-consejos';
    else if (sectionType === 'links') targetId = 'rt-links';
  }

  setTimeout(function() { scrollToId(targetId); }, 250);
}

// Delegated handler: asegurar que el enlace "Orientaciones/Optativas" siempre dispare la navegación correcta
document.addEventListener('click', function(e) {
  try {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var txt = (a.textContent || '').trim();
    if (txt === 'Orientaciones') {
      e.preventDefault();
      navClick('orientaciones');
    }
  } catch (err) {}
});

function goMateria(id, noPush) {
  const CP_ID_ALIASES = { 'constitucional': 'derecho-const', 'teo-soc': 'teoria-sociologica' };
  const resolvedId = CP_ID_ALIASES[id] || id;
  const m = MATERIAS.find(x => x.id === resolvedId);
  if (!m) return;
  renderMateria(m);
  document.getElementById('view-home').classList.remove('active');
  document.getElementById('view-materia').classList.add('active');
  window.scrollTo(0,0);
  if (!noPush) updateURL('ciencia-politica/' + resolvedId);
}

function scrollToId(id) {
  setTimeout(()=>{
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({behavior:'smooth'});
  }, 50);
}

// ══════════════════
//  RENDER HOME GRID
// ══════════════════
const COLORS = ['verde','naranja','magenta','cyan'];
function buildGrid() {
  const grid = document.getElementById('materias-grid');
  grid.innerHTML = '';
  MATERIAS.forEach((m, i) => {
    const color = m.color || COLORS[i % COLORS.length];
    const card = document.createElement('div');
    card.className = 'materia-card ' + (color !== 'verde' ? color : '');
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'Ver detalles de ' + m.nombre);
    card.onclick = () => goMateria(m.id);
    card.onkeydown = function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goMateria(m.id);
      }
    };
    card.innerHTML = `
      <div class="materia-nombre">${m.nombre}</div>
      <div class="materia-meta"><strong>${m.horas.split('(')[0].trim()}</strong></div>
      <p style="font-size:.9rem;color:#444;line-height:1.6">${m.descripcion_corta}</p>
      <span class="tag-catedras">${m.catedras}</span>
      <div class="leer-mas">Ver más →</div>
    `;
    grid.appendChild(card);
  });
}

// ══════════════════
//  RENDER MATERIA
// ══════════════════
function renderMateria(m) {
  const heroEl = document.getElementById('mp-hero');
  heroEl.style.removeProperty('--hero-grad');
  heroEl.style.removeProperty('background');
  heroEl.setAttribute('data-area-color', m.color || 'verde');

  // SEO dinámico: meta tags + schema.org
  updatePageSEO(m, 'cp');

  const safeName = m.nombre.replace(/'/g, "\\'");
  const hasVideos = !!(m.videos && m.videos.length);
  const actionsCount = 1 + (hasVideos ? 1 : 0);

  const inner = heroEl.querySelector('.mp-hero-inner');
  if (inner) {
    inner.innerHTML = `
      <div class="mh-top">
        <button class="mp-back mh-back" type="button" onclick="goHome()">← Materias</button>
        ${m.alias ? `<span class="mh-tag">${m.alias}</span>` : ''}
      </div>
      <h1 class="mp-titulo mh-title" id="mp-titulo"></h1>
      <div class="mp-meta-bar mh-meta-grid" id="mp-meta-bar">
        ${m.catedras ? `<div class="mh-meta-item"><span class="mh-meta-label">Cátedras</span><span class="mh-meta-value">${m.catedras}</span></div>` : ''}
        ${m.horas ? `<div class="mh-meta-item"><span class="mh-meta-label">Cursada</span><span class="mh-meta-value">${m.horas}</span></div>` : ''}
      </div>
      <div class="mh-actions mh-actions-${actionsCount}">
        <button type="button" class="mh-btn mh-btn-primary" onclick="openModalResumen('${safeName}', 'Ciencia Política')">Pedir resumen →</button>
        ${hasVideos ? `<button type="button" class="mh-btn mh-btn-secondary" onclick="document.getElementById('mp-videos')?.scrollIntoView({behavior:'smooth'})">Ver clases →</button>` : ''}
      </div>
    `;
  }
  document.getElementById('mp-titulo').textContent = m.nombre;

  const ficha = document.getElementById('mp-ficha');
  ficha.innerHTML = `
    <h3>Correlatividades</h3>
    <div class="mp-ficha-grid">
      <div class="mp-ficha-item"><label>Al aprobarla, abrís</label><span>${m.abre}</span></div>
    </div>
  `;

  // Programas por cátedra (CP)
  const progBox = document.getElementById('mp-programas-box');
  if (m.programas && m.programas.length) {
    progBox.innerHTML = `<div class="mp-programas"><h3>Programas de cátedra</h3>${m.programas.map(p=>`<div class="mp-prog-item"><span class="mp-prog-catedra">${p.catedra}</span><a class="mp-prog-link" href="${p.url}" target="_blank" rel="noopener">Ver programa ↗</a></div>`).join('')}</div>`;
    progBox.style.display = 'block';
  } else {
    progBox.innerHTML = '';
    progBox.style.display = 'none';
  }

  const content = document.getElementById('mp-content');
  content.innerHTML = '';
  m.secciones.forEach(sec => {
    const div = document.createElement('div');
    div.className = 'mp-section' + (sec.tipo === 'consejos' ? ' consejos' : '');
    if (sec.lista) {
      div.innerHTML = `<h2>${sec.titulo}</h2><ul>${sec.lista.map(l=>`<li>${l}</li>`).join('')}</ul>`;
    } else {
      const paragraphs = sec.texto.split('\n\n').filter(Boolean)
        .map(p => `<p>${p.replace(/\n/g,' ')}</p>`).join('');
      div.innerHTML = `<h2>${sec.titulo}</h2>${paragraphs}`;
    }
    content.appendChild(div);
  });

  // ── Clases de apoyo (YouTube) ──────────────────────────────────────────
  const existingVideos = content.parentElement ? content.parentElement.querySelector('.mp-videos-section') : null;
  if (existingVideos) existingVideos.remove();
  if (m.videos && m.videos.length) {
    const videosSec = document.createElement('div');
    videosSec.className = 'mp-videos-section';
    videosSec.id = 'mp-videos';
    videosSec.innerHTML = `
      <div class="mp-videos-header">
        <span class="mp-videos-yt-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" fill="#FF0000"/>
            <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
          </svg>
        </span>
        <span class="mp-videos-title">Clases de apoyo</span>
        <a class="mp-videos-canal" href="https://www.youtube.com/@urbanasociales/videos" target="_blank" rel="noopener">Ver canal →</a>
      </div>
      <div class="mp-videos-grid">
        ${m.videos.map(v => `
          <a class="mp-video-card" href="https://www.youtube.com/watch?v=${v.youtubeId}" target="_blank" rel="noopener" aria-label="Ver video: ${v.titulo}">
            <div class="mp-video-thumb">
              <img src="https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg" alt="${v.titulo}" loading="lazy" onerror="this.closest('.mp-video-thumb').classList.add('thumb-error')">
              <div class="mp-video-play">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </div>
            </div>
            <div class="mp-video-info">
              <div class="mp-video-name">${v.titulo}</div>
              ${v.descripcion ? `<div class="mp-video-desc">${v.descripcion}</div>` : ''}
            </div>
          </a>
        `).join('')}
      </div>
      <p class="mp-videos-note">📌 Los videos son clases de apoyo de <strong>Urbana! Sociales</strong>. Hacé click para verlos en YouTube.</p>
    `;
    content.appendChild(videosSec);
  }

  // prev / next nav
  const idx = MATERIAS.findIndex(x => x.id === m.id);
  const prev = MATERIAS[idx - 1];
  const next = MATERIAS[idx + 1];
  const navEl = document.getElementById('mp-nav');
  navEl.innerHTML = '';
  if (prev) {
    const btn = document.createElement('button');
    btn.className = 'mp-nav-btn';
    btn.innerHTML = `<small>← Anterior</small>${prev.nombre}`;
    btn.onclick = () => goMateria(prev.id);
    navEl.appendChild(btn);
  } else {
    navEl.appendChild(document.createElement('div'));
  }
  if (next) {
    const btn = document.createElement('button');
    btn.className = 'mp-nav-btn next';
    btn.innerHTML = `<small>Siguiente →</small>${next.nombre}`;
    btn.onclick = () => goMateria(next.id);
    navEl.appendChild(btn);
  }

  // ── Horarios 2C 2026 ────────────────────────────────────
  const comSec = document.createElement('div');
  comSec.className = 'mp-section mp-comisiones';
  comSec.id = 'mp-comisiones-section';
  comSec.innerHTML = '<h2>Horarios y Comisiones <small style="font-size:0.7em;font-weight:500;color:#999;font-family:\'Barlow\',sans-serif">(2C 2026)</small></h2><div class="skeleton-comisiones"><div class="skeleton-row"></div><div class="skeleton-row"></div><div class="skeleton-row"></div></div>';
  content.appendChild(comSec);
  if (window.renderMateriaComisiones) {
    window.renderMateriaComisiones(m.nombre, 'mp-comisiones-section', 'cp');
  } else {
    document.addEventListener('urbanaSchedulerReady', function() {
      window.renderMateriaComisiones(m.nombre, 'mp-comisiones-section', 'cp');
    }, { once: true });
  }
}

// ══════════════════
//  SEARCH
// ══════════════════
function filterMaterias(query) {
  const q = query.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const grid = document.getElementById('materias-grid');
  const noResults = document.getElementById('no-results');
  const clearBtn = document.getElementById('search-clear');
  clearBtn.classList.toggle('visible', q.length > 0);

  let found = 0;
  grid.querySelectorAll('.materia-card').forEach(card => {
    const text = card.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const match = !q || text.includes(q);
    card.style.display = match ? '' : 'none';
    if (match) found++;
  });
  noResults.style.display = found === 0 && q.length > 0 ? 'block' : 'none';

  const countEl = document.getElementById('search-count');
  if (countEl) {
    const total = grid.querySelectorAll('.materia-card').length;
    if (!q) {
      countEl.textContent = `Mostrando ${total} materias`;
    } else if (found === 0) {
      countEl.textContent = 'No hay resultados';
    } else {
      countEl.textContent = `Mostrando ${found} de ${total} materias`;
    }
  }
}

function clearSearch() {
  const inp = document.getElementById('search-input');
  inp.value = '';
  filterMaterias('');
  inp.focus();
}

// ══════════════════
//  MODAL + TABS
// ══════════════════
// ── Foco: ref al elemento que abrió cada modal ──
var _lastFocusedModal = null;
var _lastFocusedCalc  = null;
var _lastFocusedComuCalc = null;

function openModal() {
  _lastFocusedModal = document.activeElement;
  document.getElementById('modal-corr').classList.add('open');
  document.body.style.overflow = 'hidden';
  buildMapa();
  buildTabla();
}
function closeModal() {
  document.getElementById('modal-corr').classList.remove('open');
  document.body.style.overflow = '';
  if (_lastFocusedModal) { _lastFocusedModal.focus(); _lastFocusedModal = null; }
}
function switchTab(id, evt) {
  var originalEvent = evt || (typeof event !== 'undefined' ? event : null);
  var target = (originalEvent && originalEvent.currentTarget) || document.querySelector('.modal-tab.active') || document.querySelector('.modal-tab');
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  if (target) target.classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
}
// ══ Escape global y Focus Trap ══
document.addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') {
    if (document.getElementById('modal-corr')      ?.classList.contains('open')) closeModal();
    if (document.getElementById('modal-calc')      ?.classList.contains('open')) closeCalc();
    if (document.getElementById('modal-calc-comu') ?.classList.contains('open')) closeComuCalc();
    if (document.getElementById('modal-planificador')?.classList.contains('open')) window.closePlanificador?.();
    if (document.getElementById('modal-calc-rt')   ?.classList.contains('open')) closeRtCalc?.();
    if (document.getElementById('agenda-modal-overlay')?.classList.contains('active')) window.toggleScheduleSidebar?.();
    return;
  }
  
  if (e.key === 'Tab' && !window.UrbanaUX) {
    const openModal = document.querySelector('.modal-overlay.open, .modal-overlay.active, .planif-modal-overlay.open, .rt-modal-overlay.open');
    if (!openModal) return;
    const focusable = openModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === first) {
        last.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  }
});

// ══════════════════
//  DATOS CORRELATIVIDADES
// ══════════════════
const CORR_DATA = [
  { id: 'teo1',           nombre: 'Teoría Política y Social I',         alias: 'Teo I',         requiere: ['CBC'],                                                     horas: '6hs', color: 'verde' },
  { id: 'fundamentos1',   nombre: 'Fundamentos de Ciencia Política I',  alias: 'Fund. I',       requiere: ['CBC'],                                                     horas: '6hs', color: 'verde' },
  { id: 'historia-contemp',nombre: 'Historia Contemporánea',            alias: 'Hist. Contemp.',requiere: ['CBC'],                                                     horas: '4hs', color: 'naranja' },
  { id: 'historia-latinoam',nombre: 'Historia Latinoamericana',         alias: 'Hist. Latinoam.',requiere: ['CBC'],                                                    horas: '4hs', color: 'naranja' },
  { id: 'historia-argentina',nombre: 'Historia Argentina',              alias: 'Hist. Arg.',    requiere: ['CBC'],                                                     horas: '4hs', color: 'naranja' },
  { id: 'filosofia-metodos',nombre: 'Filosofía y Métodos de las Ciencias Sociales',       alias: 'Filo y Métodos',requiere: ['CBC'],                                                     horas: '4hs', color: 'magenta' },
  { id: 'economia',        nombre: 'Economía',                          alias: 'Economía',      requiere: ['CBC'],                                                     horas: '4hs', color: 'gray' },
  { id: 'constitucional',  nombre: 'Teoría y Derecho Constitucional',   alias: 'T. y D. Const.',requiere: ['CBC'],                                                     horas: '4hs', color: 'gray' },
  { id: 'fundamentos2',    nombre: 'Fundamentos de Ciencia Política II',alias: 'Fund. II',      requiere: ['fundamentos1'],                                            horas: '6hs', color: 'verde' },
  { id: 'teo2',            nombre: 'Teoría Política y Social II',       alias: 'Teo II',        requiere: ['teo1'],                                                    horas: '6hs', color: 'verde' },
  { id: 'metodologia1',    nombre: 'Metodología de la Investigación I',                     alias: 'Metodo I',      requiere: ['filosofia-metodos'],                                       horas: '4hs', color: 'magenta' },
  { id: 'teo-soc',         nombre: 'Teoría Sociológica',                alias: 'Teo Soc.',      requiere: ['teo1'],                                                    horas: '6hs', color: 'verde' },
  { id: 'filosofia',       nombre: 'Filosofía',                         alias: 'Filosofía',     requiere: ['filosofia-metodos'],                                       horas: '4hs', color: 'gray' },
  { id: 'sociologia-politica',nombre: 'Sociología Política',            alias: 'Socio Pol.',    requiere: ['historia-contemp', 'fundamentos2'],                        horas: '6hs', color: 'verde' },
  { id: 'metodologia2',    nombre: 'Metodología de la Investigación II',                    alias: 'Metodo II',     requiere: ['metodologia1'],                                            horas: '4hs', color: 'magenta' },
  { id: 'teo-pol-contemp', nombre: 'Teoría Política Contemporánea',     alias: 'TPC',           requiere: ['historia-contemp', 'teo2', 'teo-soc'],                    horas: '6hs', color: 'verde' },
  { id: 'politica-latinoam',nombre: 'Política Latinoamericana',         alias: 'Pol. Latinoam.',requiere: ['sociologia-politica', 'historia-latinoam', 'metodologia2'],horas: '6hs', color: 'cyan' },
  { id: 'opinion-publica', nombre: 'Opinión Pública',                   alias: 'Op. Pública',   requiere: ['sociologia-politica', 'teo2', 'teo-soc', 'metodologia2'], horas: '6hs', color: 'cyan' },
  { id: 'sistemas-politicos',nombre: 'Sistemas Políticos Comparados',   alias: 'Sistemas Pol.', requiere: ['sociologia-politica', 'metodologia2'],                     horas: '6hs', color: 'cyan' },
  { id: 'relaciones-int',  nombre: 'Teoría de las Relaciones Internacionales',                alias: 'RRII',          requiere: ['teo-pol-contemp', 'metodologia2', 'fundamentos1'],         horas: '6hs', color: 'cyan' },
  { id: 'adm-pp',          nombre: 'Administración y Políticas Públicas',alias: 'Adm. y PP',    requiere: ['teo-pol-contemp', 'economia', 'sociologia-politica', 'metodologia2'], horas: '6hs', color: 'cyan' },
  { id: 'politica-argentina',nombre: 'Política Argentina',              alias: 'Pol. Arg.',     requiere: ['historia-argentina', 'sistemas-politicos'],                horas: '6hs', color: 'cyan' },
];

// ══════════════════
//  MAPA VISUAL (columnas por "nivel")
// ══════════════════
function getLevel(id, memo = {}) {
  if (id === 'CBC') return 0;
  if (memo[id] !== undefined) return memo[id];
  const item = CORR_DATA.find(x => x.id === id);
  if (!item) return 0;
  const lvl = 1 + Math.max(0, ...item.requiere.map(r => r === 'CBC' ? 0 : getLevel(r, memo)));
  memo[id] = lvl;
  return lvl;
}

let mapaBuilt = false;
function buildMapa() {
  if (mapaBuilt) return;
  mapaBuilt = true;

  const container = document.getElementById('mapa-flow');
  container.innerHTML = '';
  container.style.cssText = 'display:block !important; overflow-x:auto; overflow-y:visible;';

  if (!document.getElementById('mapa-header-styles')) {
    const style = document.createElement('style');
    style.id = 'mapa-header-styles';
    style.textContent = `
      .mapa-header-banner{
        display:flex !important;align-items:center;gap:14px;flex-wrap:wrap;
        background:linear-gradient(90deg,#111 0%,#1a7a2e 55%,#1a7a2e 100%);
        border-radius:10px;padding:14px 20px;margin-bottom:16px;min-width:750px;
        box-sizing:border-box;height:auto !important;flex-grow:0 !important;flex-shrink:0 !important;
      }
      .mapa-header-title{
        font-family:'Bebas Neue',sans-serif;color:#fff;font-size:2rem;
        letter-spacing:.03em;line-height:1;
      }
      .mapa-header-pill{
        background:#e85c1a;color:#fff;font-family:'Barlow Condensed',sans-serif;
        font-weight:800;font-size:.95rem;letter-spacing:.03em;
        padding:6px 16px;border-radius:999px;
      }
      .mapa-legend-cabeceras{
        display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:750px;
        box-sizing:border-box;margin-top:10px;padding:10px 4px 0;
        border-top:1px solid #e5e5e5;font-family:'Barlow',sans-serif;
        font-size:.85rem;color:#444;
      }
      .mapa-legend-star{display:inline-flex;flex-shrink:0;}
    `;
    document.head.appendChild(style);
  }

  // ── Header estilo mapa oficial ──
  const header = document.createElement('div');
  header.className = 'mapa-header-banner';
  header.style.cssText = 'flex:none !important; height:auto !important; align-self:flex-start;';
  header.innerHTML = `
    <span class="mapa-header-title">CIENCIA POLÍTICA</span>
    <span class="mapa-header-pill">CICLO INICIAL</span>
  `;
  container.appendChild(header);

  // ── Layout fijo inspirado en el mapa oficial ──
  // Cada nodo: { id, label, x, y, w, h, style }
  // style: 'verde' | 'negro' | 'naranja' | 'idioma'
  const W = 148, H = 52;
  const nodes = [
    // Col 0 — materias sin correlativas, arrancan directo (como el mapa oficial)
    { id:'economia',          label:'Economía',                               x:16,  y:20,  w:W, h:H, style:'verde' },
    { id:'historia-contemp',  label:'Historia Contemporánea',                 x:16,  y:90,  w:W, h:H, style:'verde' },
    { id:'teo1',              label:'Teoría Política y Social I',             x:16,  y:160, w:W, h:H, style:'verde' },
    { id:'fundamentos1',      label:'Fundamentos de Ciencia Política I',      x:16,  y:230, w:W, h:H, style:'verde' },
    { id:'filosofia-metodos', label:'Filosofía y Métodos de las CC.SS.',      x:16,  y:300, w:W, h:H, style:'verde' },
    { id:'constitucional',    label:'Teoría y Derecho Constitucional',        x:16,  y:370, w:W, h:H, style:'verde' },
    { id:'historia-argentina',label:'Historia Argentina',                     x:16,  y:440, w:W, h:H, style:'verde' },
    { id:'historia-latinoam', label:'Historia Latinoamericana',               x:16,  y:510, w:W, h:H, style:'verde' },
    { id:'idioma',            label:'3 Niveles de un Idioma',                 x:16,  y:588, w:W, h:66,  style:'idioma' },
    // Col 1
    { id:'teo2',              label:'Teoría Política y Social II',            x:200, y:55,  w:W, h:H, style:'naranja' },
    { id:'teo-soc',           label:'Teoría Sociológica',                     x:200, y:125, w:W, h:H, style:'naranja' },
    { id:'fundamentos2',      label:'Fundamentos de Ciencia Política II',     x:200, y:195, w:W, h:H, style:'naranja' },
    { id:'metodologia1',      label:'Metodología de la Inv. en CP I',         x:200, y:265, w:W, h:H, style:'naranja' },
    { id:'filosofia',         label:'Filosofía',                              x:200, y:335, w:120, h:H, style:'naranja' },
    // Col 2
    { id:'teo-pol-contemp',   label:'Teoría Política Contemporánea',          x:384, y:35,  w:W, h:H, style:'negro' },
    { id:'opinion-publica',   label:'Opinión Pública',                        x:384, y:105, w:W, h:H, style:'negro' },
    { id:'sociologia-politica',label:'Sociología Política',                   x:384, y:195, w:W, h:H, style:'naranja' },
    { id:'metodologia2',      label:'Metodología de la Inv. en CP II',        x:384, y:265, w:W, h:H, style:'naranja' },
    { id:'politica-argentina', label:'Política Argentina',                    x:384, y:440, w:W, h:H, style:'naranja' },
    { id:'politica-latinoam', label:'Política Latinoamericana',               x:384, y:510, w:W, h:H, style:'negro' },
    // Col 3
    { id:'adm-pp',            label:'Administración y Políticas Públicas',    x:568, y:45,  w:W, h:H, style:'negro' },
    { id:'sistemas-politicos',label:'Sistemas Políticos Comparados',          x:568, y:135, w:W, h:H, style:'negro' },
    { id:'relaciones-int',    label:'Teoría de las Relaciones Internac.',     x:568, y:230, w:W, h:H, style:'negro' },
  ];

  const edges = [
    // col0 → col1
    ['teo1','teo2'],['teo1','teo-soc'],
    ['fundamentos1','fundamentos2'],
    ['historia-contemp','fundamentos2'],
    ['filosofia-metodos','metodologia1'],['filosofia-metodos','filosofia'],
    // col1 → col2
    ['teo2','teo-pol-contemp'],['teo2','opinion-publica'],
    ['teo-soc','teo-pol-contemp'],['teo-soc','opinion-publica'],
    ['historia-contemp','teo-pol-contemp'],
    ['fundamentos2','sociologia-politica'],
    ['historia-contemp','sociologia-politica'],
    ['metodologia1','metodologia2'],
    ['metodologia2','opinion-publica'],['metodologia2','sociologia-politica'],
    ['historia-argentina','politica-argentina'],
    ['historia-latinoam','politica-latinoam'],
    // col2 → col3
    ['teo-pol-contemp','adm-pp'],['economia','adm-pp'],
    ['sociologia-politica','adm-pp'],['metodologia2','adm-pp'],
    ['sociologia-politica','sistemas-politicos'],['metodologia2','sistemas-politicos'],
    ['sistemas-politicos','politica-argentina'],
    ['sociologia-politica','politica-latinoam'],['metodologia2','politica-latinoam'],
    ['teo-pol-contemp','relaciones-int'],['metodologia2','relaciones-int'],['fundamentos1','relaciones-int']
  ];

  const totalW = 750, totalH = 680;

  // ── SVG ──
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.id = 'cp-mapa-svg';
  svg.setAttribute('width', totalW);
  svg.setAttribute('height', totalH);
  svg.style.cssText = 'display:block;min-width:'+totalW+'px;';

  // marker defs
  svg.innerHTML = `<defs>
    <marker id="arr-b" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#ccc"/></marker>
    <marker id="arr-o" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#e85c1a"/></marker>
    <marker id="arr-verde" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#1a7a2e"/></marker>
    <marker id="arr-naranja" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#e85c1a"/></marker>
    <marker id="arr-negro" markerWidth="5" markerHeight="5" refX="3.5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#111"/></marker>
  </defs>`;

  const nodeMap = {};
  nodes.forEach(n => nodeMap[n.id] = n);

  // Ciclo Orientado box (drawn BEFORE edges so it doesn't cover them)
  const coX = 568, coY = 330, coW = 148, coH = 150;
  const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
  rect.setAttribute('x',coX); rect.setAttribute('y',coY);
  rect.setAttribute('width',coW); rect.setAttribute('height',coH);
  rect.setAttribute('rx','8'); rect.setAttribute('fill','#1a7a2e');
  rect.setAttribute('stroke','#111'); rect.setAttribute('stroke-width','2');
  svg.appendChild(rect);

  const coText = document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
  coText.setAttribute('x',coX+2); coText.setAttribute('y',coY+2);
  coText.setAttribute('width',coW-4); coText.setAttribute('height',coH-4);
  const coDiv = document.createElement('div');
  coDiv.style.cssText = 'padding:10px 6px;font-size:.7rem;line-height:1.4;color:#fff;font-family:"Barlow Condensed",sans-serif;text-align:center;';
  coDiv.innerHTML = '<strong style="font-size:1.1rem;font-weight:900;display:block;margin-bottom:8px;background:#fff;color:#1a7a2e;border-radius:4px;padding:3px;">CICLO ORIENTADO</strong>' +
    '<div style="display:flex;justify-content:space-between;margin:6px 0;border-bottom:1px solid rgba(255,255,255,.3);"><span>2 Electivas</span><span>□ □</span></div>' +
    '<div style="display:flex;justify-content:space-between;margin:6px 0;border-bottom:1px solid rgba(255,255,255,.3);"><span>2 Seminarios</span><span>□ □</span></div>' +
    '<div style="display:flex;justify-content:space-between;margin:6px 0;"><span>Taller Orientación</span><span>□</span></div>';
  coText.appendChild(coDiv);
  svg.appendChild(coText);

  // Pre-calculate incoming edges to stagger y2
  const targetCounts = {};
  edges.forEach(([fid, tid]) => { targetCounts[tid] = (targetCounts[tid] || 0) + 1; });
  const currentTarget = {};

  // Draw edges
  edges.forEach(([fid, tid], i) => {
    const f = nodeMap[fid], t = nodeMap[tid];
    if (!f || !t) return;
    
    currentTarget[tid] = (currentTarget[tid] || 0) + 1;
    const totalIncoming = targetCounts[tid];
    
    const x1 = f.x + f.w, y1 = f.y + f.h/2;
    let y2 = t.y + t.h/2;
    
    // Stagger y2 to prevent bunching
    if (totalIncoming > 1) {
      const spread = 24; // total vertical spread
      const step = spread / (totalIncoming - 1);
      y2 = t.y + (t.h/2) - (spread/2) + (currentTarget[tid] - 1) * step;
    }
    
    const x2 = t.x - 4;
    
    // Orthogonal routing with staggering to prevent overlap
    const stagger = 15 + (i % 6) * 7; // Bus staggered spacing
    const midX = x1 + stagger;
    const dirY = y2 > y1 ? 1 : -1;
    const dirX = x2 > x1 ? 1 : -1;
    const r = 8;
    const actualR = Math.min(r, Math.abs(x2 - midX) / 2, Math.abs(y2 - y1) / 2);
    
    let pathD = '';
    if (Math.abs(y1 - y2) < 4) {
      pathD = `M ${x1},${y1} L ${x2},${y2}`;
    } else {
      pathD = `M ${x1},${y1} L ${midX - actualR * dirX},${y1} Q ${midX},${y1} ${midX},${y1 + actualR * dirY} L ${midX},${y2 - actualR * dirY} Q ${midX},${y2} ${midX + actualR * dirX},${y2} L ${x2},${y2}`;
    }

    // Determine native color based on source node style
    let nativeColor = '#ccc';
    let nativeMarker = 'arr-b';
    if (f.style === 'verde') { nativeColor = '#1a7a2e'; nativeMarker = 'arr-verde'; }
    if (f.style === 'naranja') { nativeColor = '#e85c1a'; nativeMarker = 'arr-naranja'; }
    if (f.style === 'negro') { nativeColor = '#111'; nativeMarker = 'arr-negro'; }

    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('class', 'mapa-edge');
    path.setAttribute('data-from', fid);
    path.setAttribute('data-to', tid);
    path.setAttribute('data-native-color', nativeColor);
    path.setAttribute('data-native-marker', nativeMarker);
    path.setAttribute('d', pathD);
    path.setAttribute('fill','none');
    path.setAttribute('stroke', nativeColor);
    path.setAttribute('stroke-width', '2');
    path.setAttribute('marker-end', `url(#${nativeMarker})`);
    svg.appendChild(path);
  });

  // Draw nodes as foreignObject
  nodes.forEach(n => {
    const fo = document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
    fo.setAttribute('class', 'mapa-node-wrapper');
    fo.setAttribute('data-id', n.id);
    fo.setAttribute('x', n.x); fo.setAttribute('y', n.y);
    fo.setAttribute('width', n.w); fo.setAttribute('height', n.h);

    const mat = typeof MATERIAS !== 'undefined' ? MATERIAS.find(x => x.id === n.id) : null;
    const matColor = mat ? mat.color : null;
    
    let bg = '#111';
    if (n.style === 'verde') bg = '#1a7a2e';
    if (n.style === 'naranja') bg = '#e85c1a';
    if (n.style === 'negro') bg = '#111';
    if (n.style === 'idioma') bg = '#fff';

    const isIdioma = n.style === 'idioma';
    let fontSize = '.78rem';
    let letterSpacing = 'normal';

    const div = document.createElement('div');
    div.style.cssText = `
      position:relative;
      width:${n.w}px; height:${n.h}px;
      display:flex; align-items:center; justify-content:center;
      gap:8px;
      text-align:center; border-radius:6px;
      font-family:'Barlow Condensed',sans-serif;
      font-weight:700; font-size:${fontSize}; line-height:1.15; letter-spacing:${letterSpacing};
      cursor:${isIdioma ? 'default' : 'pointer'}; user-select:none; padding:4px 8px;
      box-sizing:border-box; background:${bg}; color:${isIdioma ? '#111' : '#fff'};
      ${isIdioma ? 'border:2px solid #111;' : ''}
    `;

    if (isIdioma) {
      const icon = document.createElement('span');
      icon.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 9h20M8 3v18"/></svg>';
      icon.style.cssText = 'flex-shrink:0; display:flex;';
      div.appendChild(icon);
      const txt = document.createElement('span');
      txt.textContent = n.label;
      div.appendChild(txt);
      const check = document.createElement('span');
      check.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e85c1a" stroke-width="3"><path d="M4 12l5 5L20 6"/></svg>';
      check.style.cssText = 'position:absolute; top:-8px; right:-8px;';
      div.appendChild(check);
    } else {
      if (n.style === 'negro') {
        const star = document.createElement('span');
        star.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#1a7a2e"><circle cx="12" cy="12" r="12"/><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#fff"/></svg>';
        star.style.cssText = 'position:absolute; top:-6px; right:-6px; z-index:2;';
        div.appendChild(star);
      }
      div.append(document.createTextNode(n.label));
    }

    div.title = isIdioma ? 'Nivel de idioma exigido' : 'Click para ver la materia';
    div.onmouseenter = () => window.highlightMapNode && window.highlightMapNode(n.id);
    div.onmouseleave = () => window.resetMapHighlight && window.resetMapHighlight();
    if (!isIdioma) {
      div.onclick = () => { closeModal(); goMateria(n.id); };
    }
    fo.appendChild(div);
    svg.appendChild(fo);
  });

  container.style.overflowX = 'auto';
  container.style.paddingBottom = '8px';
  container.appendChild(svg);

  // ── Leyenda de materias cabeceras (estilo mapa oficial) ──
  const legend = document.createElement('div');
  legend.className = 'mapa-legend-cabeceras';
  legend.innerHTML = `
    <span class="mapa-legend-star">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#1a7a2e"><circle cx="12" cy="12" r="12"/><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#fff"/></svg>
    </span>
    <strong>Materias Cabeceras:</strong> Al ser aprobadas abren las electivas, los seminarios y el taller de la orientación.
  `;
  container.parentNode.insertBefore(legend, container.nextSibling);
}

// ══════════════════
//  TABLA CORRELATIVIDADES
// ══════════════════
let tablaBuilt = false;
function buildTabla() {
  if (tablaBuilt) return;
  tablaBuilt = true;
  const tbody = document.getElementById('corr-tbody');
  tbody.innerHTML = '';

  CORR_DATA.forEach(m => {
    // What this materia opens
    const abre = CORR_DATA.filter(x => x.requiere.includes(m.id)).map(x => x.nombre);
    const tr = document.createElement('tr');

    const reqHtml = m.requiere.map(r => {
      if (r === 'CBC') return '<span class="corr-badge">CBC</span>';
      const found = CORR_DATA.find(x => x.id === r);
      return found ? '<span class="corr-badge verde materia-link" onclick="closeModal();goMateria(\'' + r + '\')">' + (found.alias || found.nombre) + '</span>' : '<span class="corr-badge">' + r + '</span>';
    }).join(' ');

    const abreHtml = abre.length
      ? abre.map(n => {
          const found = CORR_DATA.find(x => x.nombre === n);
          return found ? `<span class="corr-badge naranja materia-link" onclick="closeModal();goMateria('${found.id}')">${found.alias || found.nombre}</span>` : `<span class="corr-badge">${n}</span>`;
        }).join(' ')
      : '<span style="color:#ccc;font-size:.85rem">—</span>';

    tr.innerHTML =
      '<td><span class="materia-link" onclick="closeModal();goMateria(\'' + m.id + '\')">' + m.nombre + '</span></td>' +
      '<td>' + reqHtml + '</td>' +
      '<td>' + abreHtml + '</td>';
    tbody.appendChild(tr);
  });
}

/* ── ORIENTACIONES TOGGLE ── */
// --- LOGICA DE ORIENTACIONES DINAMICA ---
let orientacionesData = [];

document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('ori-grid')) return;
  const currentScript = document.querySelector('script[src*="script.js"]');
  const basePath = currentScript ? new URL('.', currentScript.src).href : window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/');
  const orientacionesUrl = new URL('orientaciones.json', basePath).href;
    
  fetch(orientacionesUrl)
      .then(r => r.json())
      .then(data => {
          orientacionesData = data;
          renderOrientaciones();
          checkDeepLink();
      })
      .catch(e => console.error("Error cargando orientaciones:", e));
});

const ORI_SHORT_LABELS = {
    eaypp: 'Estado y Adm.',
    pc: 'Pol. Comparada',
    pl: 'Latinoamericana',
    rrii: 'RR. II.',
    op: 'Opinión Pública',
    tp: 'Teoría Política',
    sems: 'Seminarios'
};

function formatOriItemLabel(rawName) {
    const clean = String(rawName || '').replace(/^(\d+)\s*[-–—]\s*/, '$1 · ');
    const parts = clean.split('·');
    if (parts.length >= 2) {
        const last = parts.pop().trim();
        const head = parts.join('·').trim();
        if (head && last && !/^\d+$/.test(head)) {
            return `${head} <small class="ori-cat">· ${last}</small>`;
        }
    }
    return clean;
}

function renderOrientaciones() {
    const grid = document.getElementById('ori-grid');
    if (!grid || !orientacionesData.length) return;
    grid.innerHTML = '';
    grid.classList.add('ori-tabs-layout');

    const chipsWrap = document.createElement('div');
    chipsWrap.className = 'ori-chips';
    chipsWrap.setAttribute('role', 'tablist');
    chipsWrap.setAttribute('aria-label', 'Orientaciones de Ciencia Política');

    const panelsWrap = document.createElement('div');
    panelsWrap.className = 'ori-panels-wrap';

    orientacionesData.forEach(ori => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ori-chip ori-card';
        btn.id = 'card-' + ori.id;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', 'false');
        btn.setAttribute('aria-controls', 'panel-' + ori.id);
        btn.textContent = ori.short_name || ORI_SHORT_LABELS[ori.id] || ori.name;
        btn.onclick = () => toggleOri(ori.id, { updateHash: true });
        chipsWrap.appendChild(btn);

        const panel = document.createElement('div');
        panel.className = 'ori-panel';
        panel.id = 'panel-' + ori.id;
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', 'card-' + ori.id);

        const showSearch = ori.id === 'sems';
        let panelHTML = `<div class="ori-panel-title">${ori.name}</div>`;
        if (showSearch) {
            panelHTML += `<input type="search" class="ori-search-input" placeholder="Buscar seminario o cátedra..." oninput="filterOriItems(this, '${ori.id}')" aria-label="Buscar seminario o cátedra" />`;
        }
        panelHTML += `<div class="ori-panel-content" id="panel-content-${ori.id}">`;

        ori.sections.forEach(sec => {
            const normalizedTitle = (sec.title || '').toLowerCase();
            const sectionLabel = normalizedTitle.includes('semin')
              ? 'Seminarios disponibles'
              : normalizedTitle.includes('elect')
                ? 'Materias electivas (elegís 2 de 3)'
                : sec.title;

            panelHTML += `<div class="ori-section-label">${sectionLabel}</div>`;
            sec.items.forEach(item => {
                const isTaller = normalizedTitle.includes('taller');
                const itemClass = isTaller ? 'ori-taller-item' : 'ori-materia-item';

                const escapedName = item.name.replace(/'/g, "\\'");
                const escapedLink = (item.link || "").replace(/'/g, "\\'");

                panelHTML += `<div class="${itemClass} ori-searchable">
                    <a href="javascript:void(0)" onclick="toggleOriMateriaInfo(this.parentElement, '${escapedName}', '${escapedLink}')">
                        <span class="ori-item-label">${formatOriItemLabel(item.name)}</span>
                        <svg class="ori-expand-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </a>
                    <div class="ori-materia-dropdown" style="display:none;" onclick="event.stopPropagation()"></div>
                </div>`;
            });
        });

        panelHTML += `</div>`;
        panel.innerHTML = panelHTML;
        panelsWrap.appendChild(panel);
    });

    grid.appendChild(chipsWrap);
    grid.appendChild(panelsWrap);

    // Abrir la primera orientación por defecto (si no hay deep-link activo)
    const hashOri = (window.location.hash && window.location.hash.startsWith('#ori-'))
      ? window.location.hash.replace('#ori-', '')
      : '';
    const initialId = orientacionesData.some(o => o.id === hashOri) ? hashOri : orientacionesData[0].id;
    toggleOri(initialId, { updateHash: false });
}

function filterOriItems(input, oriId) {
    const filter = input.value.toLowerCase();
    const panelContent = document.getElementById('panel-content-' + oriId);
    if (!panelContent) return;
    
    const items = panelContent.querySelectorAll('.ori-searchable');
    items.forEach(item => {
        const text = item.textContent || item.innerText;
        if (text.toLowerCase().indexOf(filter) > -1) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}

async function toggleOriMateriaInfo(el, name, link) {
    const dropdown = el.querySelector('.ori-materia-dropdown');
    const icon = el.querySelector('.ori-expand-icon');
    
    if (dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
        el.classList.remove('ori-item-open');
        if (icon) icon.style.transform = 'rotate(0deg)';
        return;
    }
    dropdown.style.display = 'block';
    el.classList.add('ori-item-open');
    if (icon) icon.style.transform = 'rotate(180deg)';
    
    if (dropdown.dataset.loaded === '1') return;
    
    // Simplificamos la extracción del nombre para evitar errores con guiones o viñetas
    let coreName = name.replace(/^\d+\s*[-–—]\s*/, '').split('·')[0].trim().toLowerCase();
    
    const uniqueId = 'ori-coms-' + Math.random().toString(36).substr(2, 9);
    // Wrapper con direct-render para que renderMateriaComisiones sepa que no debe usar acordeón
    dropdown.innerHTML = `<div id="${uniqueId}" class="direct-render ori-coms-box">Cargando horarios...</div>`;
    
    try {
        if (!window.renderMateriaComisiones && typeof window.ensureUrbanaTools === 'function') {
            await window.ensureUrbanaTools();
        }
        if ((!window.URBANA_COMISIONES || !window.URBANA_COMISIONES.length) && typeof window.loadUrbanaComisionesData === 'function') {
            await window.loadUrbanaComisionesData();
        }
    } catch (_) {}
    
    // Buscar la materia exacta en la DB
    let exactMateria = coreName;
    if (window.URBANA_COMISIONES) {
        const normalizedCore = coreName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '');
        
        const com = window.URBANA_COMISIONES.find(c => {
            if (c.carrera !== "cp") return false;
            const matNorm = (c.materia || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/gi, '');
            return matNorm.includes(normalizedCore);
        });
        
        if (com) exactMateria = com.materia;
    }
    
    if (window.renderMateriaComisiones) {
        window.renderMateriaComisiones(exactMateria, uniqueId, 'cp');
        dropdown.dataset.loaded = '1';
    }
}

function toggleOri(id, opts) {
  var panel = document.getElementById('panel-' + id);
  var card  = document.getElementById('card-'  + id);
  if(!panel || !card) return;

  document.querySelectorAll('#ori-grid .ori-panel').forEach(function(p){ p.classList.remove('visible'); });
  document.querySelectorAll('#ori-grid .ori-card').forEach(function(c){
    c.classList.remove('open', 'active');
    c.setAttribute('aria-selected', 'false');
  });

  panel.classList.add('visible');
  card.classList.add('open', 'active');
  card.setAttribute('aria-selected', 'true');

  if (opts && opts.updateHash) {
    history.replaceState(null, null, '#ori-' + id);
  }
}

function checkDeepLink() {
    if (window.location.hash && window.location.hash.startsWith('#ori-')) {
        const oriId = window.location.hash.replace('#ori-', '');
        setTimeout(() => {
            toggleOri(oriId, { updateHash: false });
            const sec = document.getElementById('orientaciones');
            if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 250);
    }
}


function goToOri(oriId) {
  var viewHome = document.getElementById('view-home');
  var viewMat  = document.getElementById('view-materia');
  var isInMateria = viewMat && viewMat.classList.contains('active');
  if (isInMateria) {
    viewHome.classList.add('active');
    viewMat.classList.remove('active');
    window.scrollTo(0,0);
    updateURL('/ciencia-politica');
  }
  setTimeout(function() {
    toggleOri(oriId, { updateHash: true });
    var sec = document.getElementById('orientaciones');
    if (sec) setTimeout(function(){ sec.scrollIntoView({ behavior:'smooth', block:'start' }); }, 80);
  }, isInMateria ? 150 : 0);
}

// ══════════════════════════════════
//  HAMBURGER MENU – MOBILE NAV
// ══════════════════════════════════
function toggleMobileMenu() {
  var btn = document.getElementById('hamburger-btn');
  var navLinks = document.getElementById('nav-links-cp');
  if (!btn || !navLinks) return;
  var isOpen = btn.classList.toggle('open');
  navLinks.classList.toggle('mobile-open');
  document.body.classList.toggle('mobile-nav-open', isOpen);
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  btn.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
}

function closeMobileMenu() {
  var btn = document.getElementById('hamburger-btn');
  var navLinks = document.getElementById('nav-links-cp');
  if (btn) { btn.classList.remove('open'); btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-label','Abrir menú de navegación'); }
  if (navLinks) navLinks.classList.remove('mobile-open');
  document.body.classList.remove('mobile-nav-open');
}

// Close mobile menu on resize to desktop
window.addEventListener('resize', function() {
  if (window.innerWidth > 768) closeMobileMenu();
});

// ══════════════════════════════════════
//  CALCULADORA – ¿CUÁNTO ME FALTA?
// ══════════════════════════════════════

// Agrupación visual de materias para los checkboxes
var CALC_GROUPS = [
  {
    label: '1️⃣ Sin correlativas previas',
    color: 'verde',
    ids: ['teo1','fundamentos1','historia-contemp','historia-latinoam',
          'historia-argentina','filosofia-metodos','economia','constitucional']
  },
  {
    label: '2️⃣ Primer nivel',
    color: 'naranja',
    ids: ['teo2','teo-soc','fundamentos2','metodologia1','filosofia']
  },
  {
    label: '3️⃣ Segundo nivel',
    color: 'magenta',
    ids: ['teo-pol-contemp','sociologia-politica','metodologia2']
  },
  {
    label: '4️⃣ Tramo final',
    color: 'cyan',
    ids: ['opinion-publica','sistemas-politicos','relaciones-int',
          'adm-pp','politica-argentina','politica-latinoam']
  },
  {
    label: '5️⃣ Ciclo Orientado',
    color: 'verde',
    note: '2 seminarios · 2 electivas · 1 taller de tu orientación',
    items: [
      { id: 'ori-sem1',   label: 'Seminario 1 (a tu elección)' },
      { id: 'ori-sem2',   label: 'Seminario 2 (a tu elección)' },
      { id: 'ori-elec1',  label: 'Electiva 1 (a tu elección)' },
      { id: 'ori-elec2',  label: 'Electiva 2 (a tu elección)' },
      { id: 'ori-taller', label: 'Taller de la orientación' }
    ]
  }
];

var CALC_TOTAL      = UrbanaAcademic.summary('cp', []).total;   // 22 obligatorias + 5 ciclo orientado
var calcGroupsBuilt = false;

// ― Abrir/cerrar ―
function animatePercent(el, end, duration) {
  if (!el) return;
  if (el.animationId) cancelAnimationFrame(el.animationId);
  const start = parseInt(el.dataset.val || '0', 10);
  if (start === end) {
    el.textContent = end + '%';
    el.dataset.val = end;
    return;
  }
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(start + easeOut * (end - start)) + '%';
    if (progress < 1) {
      el.animationId = requestAnimationFrame(step);
    } else {
      el.textContent = end + '%';
    }
  };
  el.animationId = requestAnimationFrame(step);
  el.dataset.val = end;
}

function openCalc() {
  _lastFocusedCalc = document.activeElement;
  var modal = document.getElementById('modal-calc');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (!calcGroupsBuilt) {
    buildCalcGroups();
    calcGroupsBuilt = true;
  }
  calcLoadState();
  calcUpdate();
}

function closeCalc() {
  var modal = document.getElementById('modal-calc');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (_lastFocusedCalc) { _lastFocusedCalc.focus(); _lastFocusedCalc = null; }
}

// ― Construye los checkboxes UNA sola vez ―
function buildCalcGroups() {
  var container = document.getElementById('calc-groups-container');
  if (!container) return;
  var html = '';

  CALC_GROUPS.forEach(function(group) {
    html += '<div class="calc-group">';
    html += '<div class="calc-group-title calc-' + group.color + '">' + group.label + '</div>';
    if (group.note) {
      html += '<p class="calc-group-note">' + group.note + '</p>';
    }
    html += '<div class="calc-group-items">';
    if (group.items) {
      // Items genéricos (sin CORR_DATA)
      group.items.forEach(function(item) {
        html += '<label class="calc-check-item">' +
          '<input type="checkbox" id="calc-cb-' + item.id + '" onchange="calcUpdate()">' +
          '<span class="calc-check-custom"></span>' +
          '<span class="calc-check-label">' + item.label + '</span>' +
          '</label>';
      });
    } else {
      // Items desde CORR_DATA
      group.ids.forEach(function(id) {
        var item = CORR_DATA.find(function(m){ return m.id === id; });
        if (!item) return;
        html += '<label class="calc-check-item">' +
          '<input type="checkbox" id="calc-cb-' + id + '" onchange="calcUpdate()">' +
          '<span class="calc-check-custom"></span>' +
          '<span class="calc-check-label">' + (item.alias || item.nombre) + '</span>' +
          '</label>';
      });
    }
    html += '</div></div>';
  });

  container.innerHTML = html;
}

// ― Obtiene el set de IDs aprobados según los checkboxes ―
function calcGetApproved() {
  var approved = new Set();
  CALC_GROUPS.forEach(function(g) {
    var ids = g.items ? g.items.map(function(i){ return i.id; }) : (g.ids || []);
    ids.forEach(function(id) {
      var cb = document.getElementById('calc-cb-' + id);
      if (cb && cb.checked) approved.add(id);
    });
  });
  return approved;
}

function calcUpdate() {
  var approved     = calcGetApproved();
  var cbcDone      = document.getElementById('calc-cbc').checked;
  var approvedCount = UrbanaAcademic.summary('cp', Array.from(approved)).aprobadasCount;
  var remaining    = CALC_TOTAL - approvedCount;
  var percent      = Math.round((approvedCount / CALC_TOTAL) * 100);

  document.getElementById('calc-progress-bar').style.width = percent + '%';
  animatePercent(document.getElementById('calc-percent'), percent, 500);
  document.getElementById('calc-approved-num').textContent = approvedCount;
  document.getElementById('calc-remaining-num').textContent = Math.max(0, remaining);

  var cuatriEl = document.getElementById('calc-cuatri-num');
  if (remaining === 0) cuatriEl.textContent = '0';
  else cuatriEl.textContent = '~' + Math.ceil(remaining / 3);

  // ── Podés cursar ahora ──
  var pillsEl = document.getElementById('calc-cantake');
  if (pillsEl) {
    if (!cbcDone && approvedCount === 0) {
      pillsEl.innerHTML = '<span class="calc-empty-hint">Marcá el CBC para ver las disponibles</span>';
    } else {
      var canTake = CORR_DATA.filter(function(m) {
        if (approved.has(m.id)) return false;
        return m.requiere.every(function(r) {
          if (r === 'CBC') return cbcDone;
          return approved.has(r);
        });
      });
      if (canTake.length === 0 && remaining <= 0) {
        pillsEl.innerHTML = '<span class="calc-empty-hint">🎉 ¡Ya terminaste todas las obligatorias!</span>';
      } else if (canTake.length === 0) {
        pillsEl.innerHTML = '<span class="calc-empty-hint">Aprobá materias previas para desbloquear más opciones</span>';
      } else {
        pillsEl.innerHTML = canTake.map(function(m) {
          var label = (m.alias || m.nombre).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
          return '<button type="button" class="calc-pill calc-pill--link clickable" onclick="closeCalc();goMateria(\'' + m.id + '\')" aria-label="Ir a ' + label + '">' + label + ' <span aria-hidden="true">→</span></button>';
        }).join('');
      }
    }
  }

  // ── Motivacional ──
  var motivEl = document.getElementById('calc-motivational');
  if (motivEl) {
    if (approvedCount === 0) motivEl.textContent = 'Marcá tus materias aprobadas para ver tu camino hacia la licenciatura.';
    else if (percent < 25)   motivEl.textContent = '¡Buen arranque! Las primeras materias abren un montón de puertas.';
    else if (percent < 50)   motivEl.textContent = '¡Vas por buen camino! Ya tenés el tronco teórico encaminado.';
    else if (percent < 75)   motivEl.textContent = '¡Más de la mitad! El ciclo orientado está a la vista.';
    else if (percent < 100)  motivEl.textContent = '¡En la recta final! Unos pasos más y sos Licenciadx en CP.';
    else                     motivEl.textContent = '¡Completaste las 27 materias del cálculo! Revisá también CBC e idioma.';
  }

  calcSaveState(approved, cbcDone);
}

function calcSaveState(approved, cbcDone) {
  try {
    UrbanaState.setItem('hdr_cp_approved', JSON.stringify(Array.from(approved)));
    UrbanaState.setItem('hdr_cp_cbc', cbcDone ? '1' : '0');
    // Incentivar registro la primera vez que aprueban una materia
    if (approved.size > 0 && typeof window.showRegistroToast === 'function') {
      window.showRegistroToast();
    }
  } catch(e) {}
}


function calcLoadState() {
  try {
    var raw = UrbanaState.getItem('hdr_cp_approved');
    var savedIds = raw ? JSON.parse(raw) : [];
    var cbcVal   = UrbanaState.getItem('hdr_cp_cbc');
    var cbcDone  = (cbcVal === null) ? true : (cbcVal !== '0');

    var cbCbc = document.getElementById('calc-cbc');
    if (cbCbc) cbCbc.checked = cbcDone;

    CALC_GROUPS.forEach(function(g) {
      var ids = g.items ? g.items.map(function(i){ return i.id; }) : (g.ids || []);
      ids.forEach(function(id) {
        var cb = document.getElementById('calc-cb-' + id);
        if (cb) cb.checked = savedIds.includes(id);
      });
    });
  } catch(e) {}
}

function calcReset() {
  if (window.UrbanaUX && !UrbanaUX.resetConfirmed) { UrbanaUX.requestReset('cp', calcReset); return; }
  CALC_GROUPS.forEach(function(g) {
    var ids = g.items ? g.items.map(function(i){ return i.id; }) : (g.ids || []);
    ids.forEach(function(id) {
      var cb = document.getElementById('calc-cb-' + id);
      if (cb) cb.checked = false;
    });
  });
  var cbcEl = document.getElementById('calc-cbc');
  if (cbcEl) cbcEl.checked = false;
  try {
    UrbanaState.removeItem('hdr_cp_approved');
    UrbanaState.removeItem('hdr_cp_cbc');
  } catch(e) {}
  calcUpdate();
}

// Render CP home grid on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    buildGrid();
    filterMaterias('');
  });
} else {
  buildGrid();
  filterMaterias('');
}

// ══════════════════════════════════════
//  INIT: mover modales al body
// ══════════════════════════════════════
(function() {
  var modalCalcEl = document.getElementById('modal-calc');
  if (modalCalcEl) document.body.appendChild(modalCalcEl);
  var modalComuEl = document.getElementById('modal-calc-comu');
  if (modalComuEl) document.body.appendChild(modalComuEl);
})();

// ══════════════════════════════════════
//  CALCULADORA COMU – ¿CUÁNTO ME FALTA?
// ══════════════════════════════════════

var COMU_CALC_GROUPS = [
  {
    label: '📢 Área Comunicacional',
    color: 'verde',
    items: [
      { id: 'cc-teorias-comu',       label: 'Teorías de la Comunicación' },
      { id: 'cc-comu-cultura',       label: 'Comunicación y Cultura' },
      { id: 'cc-investigacion-comu', label: 'La Investigación en Comunicación' },
      { id: 'cc-semiotica',          label: 'Semiótica' },
      { id: 'cc-semiotica-medios',   label: 'Semiótica de los Medios' },
      { id: 'cc-historia-medios',    label: 'Historia de los Medios' },
      { id: 'cc-corrientes-contemp', label: 'Corrientes del Pensamiento Contemporáneo' },
      { id: 'cc-derecho-comu',       label: 'Derecho a la Comunicación' },
      { id: 'cc-politicas-comu',     label: 'Políticas Públicas de Comunicación' }
    ]
  },
  {
    label: '✍️ Área Práctica',
    color: 'azul',
    items: [
      { id: 'cc-escritura',   label: 'Taller de Escritura' },
      { id: 'cc-redaccion',   label: 'Taller de Redacción y Géneros Periodísticos' },
      { id: 'cc-radio',       label: 'Taller de Radio' },
      { id: 'cc-audiovisual', label: 'Taller Audiovisual' }
    ]
  },
  {
    label: '🌎 Área Ciencias Sociales',
    color: 'amarillo',
    note: 'Son obligatorias 3 de las 5 materias',
    items: [
      { id: 'cc-historia-gral',    label: 'Historia Social General' },
      { id: 'cc-historia-arg',     label: 'Historia Social Argentina y Latinoamericana' },
      { id: 'cc-metodologias',     label: 'Metodologías y Técnicas de la Investigación Social' },
      { id: 'cc-antropologia',     label: 'Antropología y Comunicación' },
      { id: 'cc-economia-pol',     label: 'Economía Política' }
    ]
  },
  {
    label: '🗣 Área Problemáticas',
    color: 'magenta',
    note: 'Son obligatorias 2 de las 3 materias',
    items: [
      { id: 'cc-cultura-popular', label: 'Cultura Popular y Cultura de Masas' },
      { id: 'cc-cuerpo-imagen',   label: 'Cuerpo, Imagen y Sentido' },
      { id: 'cc-tecnica-cultura', label: 'Técnica, Cultura y Sociedad' }
    ]
  },
  {
    label: '💼 Práctica Preprofesional',
    color: 'purple',
    items: [
      { id: 'cc-pp1', label: 'Práctica Preprofesional I' },
      { id: 'cc-pp2', label: 'Práctica Preprofesional II' }
    ]
  },
  {
    label: '🎓 Ciclo Orientado',
    color: 'naranja',
    note: 'Elegís una orientación: Intervención, Producción o Investigación',
    items: [
      { id: 'cc-ori-intro1', label: 'Materia introductoria 1' },
      { id: 'cc-ori-intro2', label: 'Materia introductoria 2' },
      { id: 'cc-ori-intro3', label: 'Materia introductoria 3' },
      { id: 'cc-ori-intro4', label: 'Materia introductoria 4' },
      { id: 'cc-ori-aplic1', label: 'Materia del recorrido aplicado 1' },
      { id: 'cc-ori-aplic2', label: 'Materia del recorrido aplicado 2' },
      { id: 'cc-ori-aplic3', label: 'Materia del recorrido aplicado 3' },
      { id: 'cc-ori-espec1', label: 'Materia específica 1' },
      { id: 'cc-ori-espec2', label: 'Materia específica 2' },
      { id: 'cc-ori-espec3', label: 'Materia específica 3' }
    ]
  },
  {
    label: '📚 Seminarios Optativos',
    color: 'naranja',
    items: [
      { id: 'cc-sem1', label: 'Seminario Optativo 1' },
      { id: 'cc-sem2', label: 'Seminario Optativo 2' }
    ]
  },
  {
    label: '🏁 TIF',
    color: 'purple',
    items: [
      { id: 'cc-tif', label: 'Taller TIF' }
    ]
  }
];

var COMU_CALC_TOTAL     = UrbanaAcademic.summary('comu', []).total;  // 9+4+3(de 5)+2(de 3) + 10 orientado
var comuCalcGroupsBuilt = false;

function openComuCalc() {
  _lastFocusedComuCalc = document.activeElement;
  var modal = document.getElementById('modal-calc-comu');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (!comuCalcGroupsBuilt) { buildComuCalcGroups(); comuCalcGroupsBuilt = true; }
  comuCalcLoadState();
  comuCalcUpdate();
}

function closeComuCalc() {
  var modal = document.getElementById('modal-calc-comu');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (_lastFocusedComuCalc) { _lastFocusedComuCalc.focus(); _lastFocusedComuCalc = null; }
}

function buildComuCalcGroups() {
  var container = document.getElementById('comu-calc-groups-container');
  if (!container) return;
  var html = '';
  COMU_CALC_GROUPS.forEach(function(group) {
    html += '<div class="calc-group">';
    html += '<div class="calc-group-title calc-' + group.color + '">' + group.label + '</div>';
    if (group.note) html += '<p class="calc-group-note">' + group.note + '</p>';
    html += '<div class="calc-group-items">';
    group.items.forEach(function(item) {
      html += '<label class="calc-check-item">' +
        '<input type="checkbox" id="comu-calc-cb-' + item.id + '" onchange="comuCalcUpdate()">' +
        '<span class="calc-check-custom comu-check"></span>' +
        '<span class="calc-check-label">' + item.label + '</span>' +
        '</label>';
    });
    html += '</div></div>';
  });
  container.innerHTML = html;
}

function comuCalcGetApproved() {
  var approved = new Set();
  COMU_CALC_GROUPS.forEach(function(g) {
    g.items.forEach(function(item) {
      var cb = document.getElementById('comu-calc-cb-' + item.id);
      if (cb && cb.checked) approved.add(item.id);
    });
  });
  return approved;
}

function comuCalcUpdate() {
  var approved      = comuCalcGetApproved();
  
  var approvedCount = UrbanaAcademic.summary('comu', Array.from(approved)).aprobadasCount;
  var remaining     = COMU_CALC_TOTAL - approvedCount;
  
  // No cuenta PP1 para estimar cuatrimestres porque se acredita automticamente
  var pp1Approved = false;
  approved.forEach(function(id) { if (id === 'cc-pp1') pp1Approved = true; });
  var remainingForCuatri = remaining - (pp1Approved ? 0 : 1);
  
  var percent       = Math.round((approvedCount / COMU_CALC_TOTAL) * 100);
  var estCuatri     = remainingForCuatri > 0 ? Math.ceil(remainingForCuatri / 3) : 0;

  var bar = document.getElementById('comu-calc-progress-bar');
  if (bar) bar.style.width = percent + '%';
  var pct = document.getElementById('comu-calc-percent');
  if (pct) animatePercent(pct, percent, 500);
  var apEl = document.getElementById('comu-calc-approved-num');
  if (apEl) apEl.textContent = approvedCount;
  var reEl = document.getElementById('comu-calc-remaining-num');
  if (reEl) reEl.textContent = remaining;
  var cuEl = document.getElementById('comu-calc-cuatri-num');
  if (cuEl) cuEl.textContent = remaining === 0 ? '🎓' : '~' + estCuatri;

  var motivEl = document.getElementById('comu-calc-motivational');
  if (motivEl) {
    if      (percent === 0)  motivEl.textContent = '¡Empezá marcando lo que ya aprobaste!';
    else if (percent < 25)   motivEl.textContent = '¡Buen comienzo! Las primeras materias son la base de todo.';
    else if (percent < 50)   motivEl.textContent = '¡Vas por buen camino! Ya tenés el tronco comunicacional.';
    else if (percent < 75)   motivEl.textContent = '¡Más de la mitad! El ciclo orientado está a la vista.';
    else if (percent < 100)  motivEl.textContent = '¡En la recta final! Unos pasos más y sos Licenciadx en Comunicación.';
    else                      motivEl.textContent = '¡Completaste las 33 unidades del cálculo! Revisá CBC, idioma y aprobación del trabajo final.';
  }

  comuCalcSaveState(approved);
}

function comuCalcSaveState(approved) {
  try {
    UrbanaState.setItem('hdr_comu_approved', JSON.stringify(Array.from(approved)));
    var cbcEl = document.getElementById('comu-calc-cbc');
    UrbanaState.setItem('hdr_comu_cbc', cbcEl && cbcEl.checked ? '1' : '0');
  } catch(e) {}
}

function comuCalcLoadState() {
  try {
    var raw = UrbanaState.getItem('hdr_comu_approved');
    var savedIds = raw ? JSON.parse(raw) : [];
    var cbcVal  = UrbanaState.getItem('hdr_comu_cbc');
    var cbcDone = (cbcVal === null) ? true : (cbcVal !== '0');
    var cbcEl   = document.getElementById('comu-calc-cbc');
    if (cbcEl) cbcEl.checked = cbcDone;
    savedIds.forEach(function(id) {
      var cb = document.getElementById('comu-calc-cb-' + id);
      if (cb) cb.checked = true;
    });
  } catch(e) {}
}

function comuCalcReset() {
  if (window.UrbanaUX && !UrbanaUX.resetConfirmed) { UrbanaUX.requestReset('comu', comuCalcReset); return; }
  COMU_CALC_GROUPS.forEach(function(g) {
    g.items.forEach(function(item) {
      var cb = document.getElementById('comu-calc-cb-' + item.id);
      if (cb) cb.checked = false;
    });
  });
  var cbcEl = document.getElementById('comu-calc-cbc');
  if (cbcEl) cbcEl.checked = false;
  try {
    UrbanaState.removeItem('hdr_comu_approved');
    UrbanaState.removeItem('hdr_comu_cbc');
  } catch(e) {}
  comuCalcUpdate();
}

// ══ SCROLL TO TOP ══
document.addEventListener('DOMContentLoaded', function() {
  var bttBtn = document.getElementById('back-to-top');
  if (!bttBtn) return;
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      bttBtn.classList.add('show');
    } else {
      bttBtn.classList.remove('show');
    }
    
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = Math.max(
      document.body.scrollHeight, document.documentElement.scrollHeight,
      document.body.offsetHeight, document.documentElement.offsetHeight,
      document.body.clientHeight, document.documentElement.clientHeight
    );
    var winHeight = window.innerHeight || document.documentElement.clientHeight;
    var scrollPercent = 0;
    if (docHeight > winHeight) {
      scrollPercent = scrollTop / (docHeight - winHeight);
    }
    scrollPercent = Math.max(0, Math.min(1, scrollPercent));
    bttBtn.style.setProperty('--scroll-pct', (scrollPercent * 100) + '%');
  }, { passive: true });
  
  bttBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

// ══ NAV SCROLL SPY ══
// Highlights the nav link that corresponds to the section currently in view
(function() {
  var sectionMap = {
    'materias':       ['materias', 'comu-materias-anchor', 'rt-materias'],
    'como':           ['como', 'comu-plan', 'rt-como'],
    'orientaciones':  ['orientaciones', 'comu-orientaciones', 'rt-orientaciones'],
    'consejos':       ['consejos', 'comu-consejos', 'rt-consejos'],
    'links':          ['links', 'comu-links', 'rt-links']
  };

  function setActiveNavLink(sectionType) {
    document.querySelectorAll('.nav-links a').forEach(function(a) {
      a.classList.remove('nav-active');
    });
    if (!sectionType) return;
    document.querySelectorAll('.nav-links a[onclick]').forEach(function(a) {
      var match = (a.getAttribute('onclick') || '').match(/navClick\(['"](\w+)['"]\)/);
      if (match && match[1] === sectionType) {
        a.classList.add('nav-active');
      }
    });
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var id = entry.target.id;
      for (var key in sectionMap) {
        if (sectionMap[key].indexOf(id) !== -1) {
          setActiveNavLink(key);
          return;
        }
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

  document.addEventListener('DOMContentLoaded', function() {
    Object.values(sectionMap).forEach(function(ids) {
      ids.forEach(function(id) {
        var el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    });
  });
})();

// ══ SEC-DIV BAR ANIMATION ══
// Plays the scaleX entrance on .sec-div and .comu-sec-div when visible
(function() {
  var barObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.classList.add('bar-visible');
        barObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.sec-div, .comu-sec-div').forEach(function(el) {
      barObserver.observe(el);
    });
  });
})();

// --- Interactive Map Functions ---
window.highlightMapNode = function(nodeId) {
  const svg = document.getElementById('cp-mapa-svg');
  if (!svg) return;
  svg.classList.add('mapa-interacting');
  
  const connectedNodes = new Set([nodeId]);
  
  svg.querySelectorAll('.mapa-edge').forEach(edge => {
    const from = edge.getAttribute('data-from');
    const to = edge.getAttribute('data-to');
    if (from === nodeId || to === nodeId) {
      edge.classList.add('highlighted');
      edge.classList.remove('dimmed');
      // edge.setAttribute('marker-end', 'url(#arr-o)'); // Keep native marker
      connectedNodes.add(from);
      connectedNodes.add(to);
    } else {
      edge.classList.add('dimmed');
      edge.classList.remove('highlighted');
      // edge.setAttribute('marker-end', 'url(#arr-b)'); // Keep native marker
    }
  });
  
  svg.querySelectorAll('.mapa-node-wrapper').forEach(node => {
    const id = node.getAttribute('data-id');
    if (connectedNodes.has(id)) {
      node.classList.remove('dimmed');
    } else {
      node.classList.add('dimmed');
    }
  });
};

window.resetMapHighlight = function() {
  const svg = document.getElementById('cp-mapa-svg');
  if (!svg) return;
  svg.classList.remove('mapa-interacting');
  svg.querySelectorAll('.mapa-edge').forEach(edge => {
    edge.classList.remove('highlighted', 'dimmed');
    // edge.setAttribute('marker-end', 'url(#arr-b)');
  });
  svg.querySelectorAll('.mapa-node-wrapper').forEach(node => {
    node.classList.remove('dimmed');
  });
};

/* ──────────────── EFECTO RIPPLE ──────────────── */
document.addEventListener('click', function(e) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var target = e.target.closest('.ripple-effect');
  if (!target) return;
  
  var rect = target.getBoundingClientRect();
  var ripple = document.createElement('span');
  ripple.classList.add('ripple');
  
  var diameter = Math.max(rect.width, rect.height);
  var radius = diameter / 2;
  
  ripple.style.width = ripple.style.height = diameter + 'px';
  ripple.style.left = e.clientX - rect.left - radius + 'px';
  ripple.style.top = e.clientY - rect.top - radius + 'px';
  
  if (target.classList.contains('career-option') && !target.classList.contains('active-cp') && !target.classList.contains('active-rt') && !target.classList.contains('active-comu')) {
    ripple.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
  }
  
  target.appendChild(ripple);
  
  setTimeout(function() {
    if (ripple.parentNode) ripple.remove();
  }, 600);
});

function descargarMapa(event) {
  if (event) event.preventDefault();
  var isComu = false;
  if (event && event.currentTarget && (event.currentTarget.dataset.mapCareer === 'comu' || event.currentTarget.classList.contains('comu-btn-correlatividades'))) {
      isComu = true;
  }
  const downloadPdf = function() {
      const a = document.createElement('a');
      a.href = isComu ? PDF_COMU : PDF_CP;
      a.download = isComu ? 'Mapa_Correlatividades_COMU.pdf' : 'Mapa_Correlatividades_CP.pdf';
      a.click();
  };
  try {
      if (isComu) { var test = PDF_COMU; } else { var test = PDF_CP; }
      downloadPdf();
  } catch (e) {
      const script = document.createElement('script');
      script.src = '/pdfs.js';
      script.onload = downloadPdf;
      document.body.appendChild(script);
  }
}
