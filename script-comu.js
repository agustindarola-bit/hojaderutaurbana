
function switchCareer(career, noHome) {
  try { UrbanaState.setItem('hdr_last_career', career); } catch (e) {}
  var overlay = document.getElementById('overlay');
  if (overlay) overlay.classList.add('flash');
  setTimeout(function() {
    var cpBtn    = document.getElementById('btn-cp');
    var comuBtn  = document.getElementById('btn-comu');
    var rtBtn    = document.getElementById('btn-rt');
    var cpWrap   = document.getElementById('career-cp');
    var comuWrap = document.getElementById('career-comu');
    var rtWrap   = document.getElementById('career-rt');
    var navEl    = document.querySelector('nav');
    var footerEl = document.querySelector('footer');
    var fabEl    = document.querySelector('.fab-drive');
    var badge    = document.querySelector('.nav-carrera-badge');
    var dlBtn    = document.getElementById('btn-dl-mapa');
    if (cpBtn) cpBtn.className = 'career-option';
    if (comuBtn) comuBtn.className = 'career-option';
    if (rtBtn) rtBtn.className = 'career-option';
    if (cpWrap) cpWrap.style.display = 'none';
    if (comuWrap) comuWrap.style.display = 'none';
    if (rtWrap) rtWrap.style.display = 'none';
    if (navEl) navEl.classList.remove('comu-nav', 'rt-nav');
    if (footerEl) footerEl.classList.remove('comu');
    if (fabEl) fabEl.classList.remove('comu');
    if (dlBtn) dlBtn.classList.remove('comu');
    document.documentElement.removeAttribute('data-career');
    if (career === 'cp') {
      if (cpBtn) cpBtn.classList.add('active-cp');
      if (cpWrap) cpWrap.style.display = '';
      if (badge) badge.textContent = 'Ciencia Política';
      document.documentElement.setAttribute('data-career', 'cp');
      if (!noHome && typeof goHome === 'function') goHome();
    } else if (career === 'comu') {
      if (comuBtn) comuBtn.classList.add('active-comu');
      if (comuWrap) comuWrap.style.display = '';
      if (navEl) navEl.classList.add('comu-nav');
      if (footerEl) footerEl.classList.add('comu');
      if (fabEl) fabEl.classList.add('comu');
      if (dlBtn) dlBtn.classList.add('comu');
      if (badge) badge.textContent = 'Comunicación';
      document.documentElement.setAttribute('data-career', 'comu');
      if (!noHome && typeof goComuHome === 'function') goComuHome();
    } else if (career === 'rt') {
      if (rtBtn) rtBtn.classList.add('active-rt');
      if (rtWrap) rtWrap.style.display = '';
      if (navEl) navEl.classList.add('rt-nav');
      if (badge) badge.textContent = 'Relaciones del Trabajo';
      document.documentElement.setAttribute('data-career', 'rt');
      if (!noHome && typeof updateURL === 'function') updateURL('/relaciones-del-trabajo');
    }
    [cpBtn, comuBtn, rtBtn].forEach(function(btn){ if (btn) btn.setAttribute('aria-selected','false'); });
    var activeBtn = career === 'cp' ? cpBtn : career === 'comu' ? comuBtn : rtBtn;
    if (activeBtn) activeBtn.setAttribute('aria-selected','true');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (overlay) overlay.classList.remove('flash');
  }, 180);
}

const COMU_MATERIAS = [
  // ── ÁREA COMUNICACIONAL ──
  {
    id: "teorias-comu",
    carpetaDrive: "https://drive.google.com/drive/folders/1dDWt4b_VvSpx2tNiN8MjlXJaUWsnJqkY",
    nombre: "Teorías de la Comunicación",
    alias: "Comu 1",
    area: "Área Comunicacional",
    color: "verde",
    catedras: "Lenarduzzi · Ex-Mangone",
    horas: "4 hs semanales",
    descripcion_corta: "La bienvenida al campo. Cultura de masas, industria cultural y la era digital.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra LENARDUZZI: 1º cuatrimestre.
Cátedra EX MANGONE: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Teorías de la Comunicación, en el plan viejo conocida como Teorías y Prácticas de la Comunicación 1, es la bienvenida a las diferentes corrientes de pensamiento de que es la Comunicación. Rompe con el esquema simplificado de la transmisión y la recepción para adentrarse en un abanico de enfoques que relacionan la comunicación con factores sociales, culturales, políticos, económicos y técnicos.

Teorías de la Comunicación es una gran elección para ingresantes a la carrera, o bien, para hacerla pronto en el recorrido de materias ¿Es porque nos va a costar aprobar las siguientes materias como Comunicación y Cultura o La Investigación en Comunicación (también conocidas como Comu 2 y Comu 3)? No necesariamente. La razón radica en que es un importante primer pantallazo sobre las teorías de la comunicación y un centro desde el cual entender la transdisciplinariedad del campo, a la vez que una interesante introducción a los textos y formas de evaluación del ámbito universitario. 
.`
      },
      {
        titulo: "Cátedra Lenarduzzi",
        texto: `En la cátedra Lenarduzzi se pretende, en primer término, introducir al estudiante a autores representativos de algunas de las principales corrientes teóricas que aportaron a la constitución de un cuerpo de saberes en torno a la comunicación, para presentar nociones tales como cultura de masas, industria cultural, recepción, opinión pública, sociedad-red, convergencia, conectividad, virtualización, entre otras. 
Los docentes de la cátedra saben que enseñan una materia introductoria en la carrera y que es probable que sus alumnos sean ingresantes o hayan hecho pocas materias. Por eso la primera mitad de la materia gira en torno a la reflexión sobre las teorías de comunicación en el contexto más general de la teoría social para luego adentrarse en las problemáticas de la era digital, en diálogo con las escuelas precursoras del campo. La evaluación consiste en dos parciales y un trabajo práctico de exposición oral. <strong class="mp-practical-recommendation">Te recomendamos los prácticos de Gabriela Samela, de Celeste Choclin y de Julián Mónaco</strong>
.`
      },
      {
        titulo: "Cátedra Ex-Mangone",
        texto: `En la cátedra Ex-Mangone el programa gira en torno a las determinaciones de contexto general y específico que explican la particular definición del objeto y la metodología de cada una de las tres escuelas —funcionalista, crítica y culturalista—, tanto como las articulaciones entre unas y otras; además, incluye una unidad en la que se abordan los enfoques mediológicos. Para ilustrar las aplicaciones posibles, se trabaja sobre dos prácticas comunicacionales (como ejemplo, en un cuatrimestre fueron el rumor y la canción de consumo). Se evalúa con dos parciales presenciales, escritos e individuales.`
      }
    ]
  },
  {
    id: "comu-cultura",
    carpetaDrive: "https://drive.google.com/drive/folders/1xsz7RGo1brZuiNNKv8itUnURETHKDp2J",
    nombre: "Comunicación y Cultura",
    alias: "Comu 2",
    area: "Área Comunicacional",
    color: "verde",
    catedras: "Gándara · Contursi",
    horas: "4 hs semanales",
    descripcion_corta: "Cómo los procesos culturales se entrelazan con la comunicación y los medios.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra CONTURSI: Verano y 2º cuatrimestre.
Cátedra GANDARA: 1º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Materia fundamental para entender cómo los procesos culturales se entrelazan con la comunicación, explorando la relación entre los medios y los procesos sociales. En ambas cátedras se trabaja fundamentalmente con los estudios culturales latinoamericanos,  Hegemonía, ideología y campo son conceptos que abarcan toda la materia, junto a grandes autores como Gramsci, Bourdieu y Sarlo.`
      },
      {
        titulo: "Cátedra Gándara",
        texto: `Divide el programa en dos ejes: por un lado el abordaje de la historia de los estudios latinoamericanos y por el otro el estudio del análisis ideológico, la economía política y los estudios culturales. <strong class="mp-practical-recommendation">Para prácticos te recomendamos a Maria Rosa Bruni.</strong>

Promocionás con promedio 7 o más siempre y cuando se hayan aprobado todas las instancias de evaluación.`
      },
      {
        titulo: "Cátedra Contursi",
        texto: `Incursiona en la hipótesis de la mediatización profunda en la era del internet. <strong class="mp-practical-recommendation">Para prácticos te recomendamos a Gabriela Constanzo.</strong>

Para promocionar se deben aprobar con 7 o más los dos parciales tomados en las comisiones de prácticos y un trabajo práctico grupal sobre prácticas activistas.`
      }
    ]
  },
  {
    id: "investigacion-comu",
    carpetaDrive: "https://drive.google.com/drive/folders/1MEXY8acmpluZ5tmPAb_SBdK71uLchSV7",
    nombre: "La Investigación en Comunicación",
    alias: "Comu 3",
    area: "Área Comunicacional",
    color: "naranja",
    catedras: "Romé · Gassmann",
    horas: "4 hs semanales",
    descripcion_corta: "La materia que si la hacés te recibís de comunicólogx viejo. Algo cambia dentro de vos.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra GASSMANN: 1º cuatrimestre.
Cátedra ROME: 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `La Investigación en Comunicación, comúnmente conocida como Comu 3, es la materia que al nombrarla se escuchan truenos, se rompen copas, se oyen llantos de estudiantes que deben el final desde hace 3 años. Algo, sin dudas, cambia dentro de nosotros después de hacer esta materia (en general para bien). Se verán formas de investigar distintos fenómenos sociales en relación al campo de la comunicación.

Recomendamos cursar Teorías de la Comunicación y Principales Corrientes del Pensamiento Contemporáneo antes de Comu 3.`
      },
      {
        titulo: "Cátedra Romé",
        texto: `Propone un acercamiento a las prácticas de investigación a partir de reconocer y analizar la específica mediación de lo ideológico entre las transformaciones histórico-sociales y el orden de la producción significante. Pone el foco en la producción de significaciones antes que la simple transmisión de información. Autores pilares: Louis Althusser, Michel Pêcheux y Slavoj Zizek.

Para regularizar se debe aprobar un trabajo final que consiste en un ejercicio de investigación más ejercicios semanales de lectura breves. El final es obligatorio. Destacamos la gran predisposición de toda la cátedra para acompañar a los estudiantes. Recomendamos a Martina Sosa y Carolina Ré.`
      },
      {
        titulo: "Cátedra Gassmann",
        texto: `Muy diferente en cuanto a contenidos (literalmente comparten un solo autor con Romé). Revisa algunos abordajes de investigación propios del campo y plantea problemas epistemológicos de las ciencias sociales. Programa más ligado al "paso a paso" de la investigación: construcción del objeto, efectos cognitivos, construcción de sentido.

Hay dos instancias de parcial y el final es obligatorio. Recomendamos a Juan Funes.`
      }
    ]
  },
  {
    id: "derecho-comu",
    carpetaDrive: "https://drive.google.com/drive/folders/1ctHj3CbyNbzoOvJX9ZjkzPve_HdsC_si",
    nombre: "Derecho a la Comunicación",
    alias: "Derecho Comu",
    area: "Área Comunicacional",
    color: "cyan",
    catedras: "Loreti · Arribá",
    horas: "4 hs semanales",
    descripcion_corta: "Marco legal, libertad de expresión y acceso a la información pública.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra LORETI: Verano y 2º cuatrimestre.
Cátedra ARRIBA: 1º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Materia considerada accesible dentro del plan. Es básicamente un recorrido por el marco legal que regula la comunicación, con foco en los principios del derecho constitucional: libertad de expresión y acceso a la información pública como derechos humanos fundamentales.`
      },
      {
        titulo: "Cátedra Loreti",
        texto: `Pone énfasis en la dimensión política y de derechos humanos. El esqueleto de la materia es el artículo 13 de la Convención Americana de Derechos Humanos, enfocándose en el rol del Estado para la protección u obstaculización de los discursos. En los teóricos se explican los principios fundamentales; en los prácticos se analizan casos y jurisprudencia.

Se puede promocionar con un 7 en cada parcial. <strong class="mp-practical-recommendation">Recomendamos los teóricos de Diego De Charras y los prácticos de Wanda Fraiman o Ezequiel Klass.</strong>`
      },
      {
        titulo: "Cátedra Arribá",
        texto: `Organizada en cuatro dimensiones: teoría, historia, normativa y praxis. Se enfoca en los límites y responsabilidades civiles, penales y administrativas, y otorga un lugar central a los desafíos tecnológicos actuales: ciberespacio, redes sociales e Inteligencia Artificial.`
      }
    ]
  },
  {
    id: "politicas-comu",
    carpetaDrive: "https://drive.google.com/drive/folders/1r27lhNau6fb5YMj4T7foa9v6ER5NJ81i",
    nombre: "Políticas Públicas de Comunicación",
    alias: "Políticas Comu",
    area: "Área Comunicacional",
    color: "cyan",
    catedras: "Mastrini · Hernández",
    horas: "4 hs semanales",
    descripcion_corta: "El negocio y el poder detrás de los medios. Economía política de la comunicación.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra MASTRINI: 1º cuatrimestre.
Cátedra HERNÁNDEZ: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `No es recomendable hacerla al principio de la carrera. Lo ideal es cursar Derecho a la Comunicación primero. Ambas cátedras requieren aprobar dos parciales con nota superior a 7 para promocionar.`
      },
      {
        titulo: "Cátedra Mastrini",
        texto: `Se enfoca en la economía política de la comunicación. Estudia los procesos de concentración de medios y cómo esto afecta a la democracia. Si te interesa entender el "negocio" y el poder detrás de las empresas de comunicación, esta es la cátedra para vos. <strong class="mp-practical-recommendation">Recomendamos el práctico de Nadia Koziner.</strong>`
      },
      {
        titulo: "Cátedra Hernández",
        texto: `Encara la materia desde una mirada más ligada al derecho a la comunicación y la intervención del Estado para garantizarlo. Se analiza la comunicación como un bien público esencial. Si te interesa el activismo social y el Estado, esta cátedra es para vos.`
      }
    ]
  },
  {
    id: "semiotica",
      videos: [{ titulo: "Clase de apoyo", youtubeId: "axh0QlUmsZc", descripcion: "Clase de apoyo de Urbana! Sociales" }, { titulo: "Semiótica de redes", youtubeId: "znkRFvHi5sY", descripcion: "Clase de apoyo de Urbana! Sociales" }],
    carpetaDrive: "https://drive.google.com/drive/folders/1hh53Oeg74xuKr90G7rjehynpw97NPdJm",
    nombre: "Semiótica",
    alias: "Semiótica",
    area: "Área Comunicacional",
    color: "magenta",
    catedras: "Petris (Ex-Aprea) · Carlón · Koldobsky",
    horas: "4 hs semanales",
    descripcion_corta: "Materia fundamental. La producción y circulación de sentido en la sociedad. ¡No la patees!",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra CARLON: Verano y 1º cuatrimestre.
Cátedra KOLDOBSKY: 1º cuatrimestre.
Cátedra EX APREA: 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Materia fundamental en la carrera, esencial para la formación del comunicador. Aborda la producción y circulación de sentido en nuestra sociedad. Conviene cursarla en el tercer o cuarto cuatrimestre como mucho. ¡No la patees!

En caso de que la nota sea menor a 7, en las tres cátedras se puede acceder a recuperatorio tanto para regularizar como para promocionar.`
      },
      {
        titulo: "Cátedra Petris (Ex-Aprea)",
        texto: `Creada por Óscar Steimberg, contiene una fuerte presencia de sus estudios semióticos y los de Eliseo Verón sobre la discursividad social y la dimensión significante, con la sociosemiótica como eje principal. Si te interesa la discursividad artística y la complejidad de los fenómenos políticos y antropológicos, esta cátedra es para vos.

<strong class="mp-practical-recommendation">Recomendamos a la docente de prácticos Claudia López Barros y que no te pierdas los magistrales teóricos de José Luis Petris.</strong> Para promocionar se deben aprobar ambos parciales y un trabajo práctico grupal de análisis de un discurso.`
      },
      {
        titulo: "Cátedra Koldobsky",
        texto: `Sigue el camino de la sociosemiótica pero enfatizando en la mediatización. Integra la actualidad (como el impacto de la inteligencia artificial), analizando tanto medios masivos como plataformas digitales. Incorpora una visión histórica de los soportes comunicacionales para observar qué permanece y qué se transforma.

Recomendamos a Ximena Tobi. Para promocionar se debe aprobar con 7 o más el examen parcial y el trabajo práctico grupal.`
      },
      {
        titulo: "Cátedra Carlón",
        texto: `Se enfoca en la circulación del sentido dentro de la sociedad hipermediatizada contemporánea, la dinámica de las plataformas digitales, la interactividad y los nuevos ecosistemas de medios. Propone una "semiótica abierta" en constante diálogo con otras disciplinas.

<strong class="mp-practical-recommendation">Para prácticos recomendamos a Rocío Rovner, Josefina De Mattei y Noelia Manso.</strong> Para promocionar se requiere 7 o más en dos parciales y un trabajo práctico grupal.`
      }
    ]
  },
  {
    id: "semiotica-medios",
    carpetaDrive: "https://drive.google.com/drive/folders/1e5YISRxy1DkAOdCbrROrzqm4dKX_Fip0",
    nombre: "Semiótica de los Medios",
    alias: "Semiótica Medios",
    area: "Área Comunicacional",
    color: "magenta",
    catedras: "Centocchi · Rocha Alonso",
    horas: "4 hs semanales",
    descripcion_corta: "Aprendés a leer los medios no solo por lo que dicen, sino por cómo lo dicen.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra ROCHA ALONSO: 1º cuatrimestre.
Cátedra CENTOCCHI: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `En esta materia aprendés a leer los medios no solo por lo que dicen, sino por cómo lo dicen y qué efectos de sentido producen. La base teórica es compartida pero las cátedras se diferencian en sus objetos de análisis actuales. Al ser la continuación de Semiótica, volvemos a ver a Eliseo Verón y Oscar Steimberg.

Ambas cátedras tienen como régimen de promoción obtener notas de 7 o más en los dos parciales y en el trabajo práctico grupal.`
      },
      {
        titulo: "Cátedra Rocha Alonso",
        texto: `Tiene una fuerte impronta semio-antropológica, mirando el proceso histórico de cómo las tecnologías se incorporan a la cultura, y analizando también la discursividad política. <strong class="mp-practical-recommendation">Recomendamos a Magalí Bucasich para los prácticos.</strong>`
      },
      {
        titulo: "Cátedra Centocchi",
        texto: `Busca superar "falsas dicotomías" como lo viejo versus lo nuevo para ofrecer una visión integral de la heterogeneidad del campo mediático actual. Mirada amplia sobre el ecosistema de medios. <strong class="mp-practical-recommendation">Recomendamos a Ana Slimovich para los prácticos.</strong>`
      }
    ]
  },
  {
    id: "historia-medios",
    carpetaDrive: "https://drive.google.com/drive/folders/1aRxb60duv1uOt4vcbzvqFz7iCJd-AP2J",
    nombre: "Historia de los Medios",
    alias: "Historia Medios",
    area: "Área Comunicacional",
    color: "naranja",
    catedras: "Ex-Rey · Moyano",
    horas: "4 hs semanales",
    descripcion_corta: "Cómo se formaron los medios, el gusto popular y los consumos culturales.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra MOYANO: 1º cuatrimestre.
Cátedra EX REY: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Se trata de literamente la historia de los medios, desde los inicios de la prensa gráfica hasta la actualidad, pasando por la historia de la fotografía y el cine. Ambas cátedras evalúan con dos parciales y un trabajo práctico grupal. Es necesario tener una nota mayor a 7 en cada instancia evaluativa para poder promocionar.`
      },
      {
        titulo: "Cátedra Ex-Rey (Margulis)",
        texto: `Tiene una impronta sociocultural y política. Pone el ojo especialmente en la historia de los medios en Argentina y América Latina, conectándolos con sucesos internacionales. Enfatiza la relación entre los medios y el Estado, la profesionalización de los periodistas y cómo se formó el "gusto popular" y los consumos culturales. En esta cátedra además de la bibliografía de texto, se utiliza mucho material audiovisual durante las clases (sobretodo en los teóricos). <strong class="mp-practical-recommendation">Recomendamos los prácticos de Mariana Rosales y Ela Mertnoff.</strong>`
      },
      {
        titulo: "Cátedra Moyano",
        texto: `Se caracteriza por estar ligada a la investigación. Los ejes del programa cambian cada cuatrimestre según los temas que el equipo docente esté investigando o lo que dicte la agenda actual. La investigación de la cátedra tiene un foco particular en la fotografía. <strong class="mp-practical-recommendation">Si querés cursar en esta cátedra te recomendamos los prácticos de Serena Moyano.</strong>`
      }
    ]
  },
  {
    id: "corrientes-contemp",
    carpetaDrive: "https://drive.google.com/drive/folders/1c20SFA-A7UvcXNrWPkMYd17TcvPszQjw",
    nombre: "Principales Corrientes del Pensamiento Contemporáneo",
    alias: "Corrientes Contemp.",
    area: "Área Comunicacional",
    color: "verde",
    catedras: "Marturet · Ex-Gutiérrez · Ex-Forster",
    horas: "4 hs semanales",
    descripcion_corta: "¿Las ideas de libertad e igualdad de la Ilustración se cumplieron o fallaron?",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra MARTURET: Verano y 1º cuatrimestre.
Cátedra EXGUTIERREZ: 2º cuatrimestre.
Cátedra EX FORSTER: 1º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Más conocida por sus siglas, PCPC es una de las materias con las que recomendamos arrancar la carrera. Como su nombre indica, vas a aprender sobre las bases del pensamiento filosófico y de las ciencias sociales actual, algo que te va a facilitar la cursada de muchas materias; o bueno, darte algo para hablar en la mesa familiar.`
      },
      {
        titulo: "Cátedra Marturet",
        texto: `Enfoque muy marcado en la filosofía política y cultural. Analiza si las ideas de libertad e igualdad de la Ilustración se cumplieron o fallaron; estudia las críticas a la modernidad viéndola como una "sociedad de control", de "consumo y del espectáculo" o "posmoderna". Además de los textos, debaten sobre manifestaciones artísticas contemporáneas.

Se evalúa con dos parciales a libro abierto, relacionando los temas vistos. Se puede promocionar con 7 o más en ambas instancias. <strong class="mp-practical-recommendation">Recomendamos los prácticos de Sebastián Levalle.</strong>`
      },
      {
        titulo: "Cátedra Ex-Gutiérrez",
        texto: `Perfil más volcado al pensamiento crítico y a la realidad política actual. Busca "actualizar" a los clásicos de los siglos XIX y XX para ver si sirven para pensar los problemas políticos de hoy. Se utiliza material digital (audio, video) para complementar a la bibliografía escrita. Recomendamos al profesor Mariano Mancuso. La forma de evaluar la elige cada profesor según la cursada (parcial o trabajo práctico).`
      },
      {
        titulo: "Cátedra Bruera (Ex-Forster)",
        texto: `Impronta más histórica e intelectual. Hace un recorrido interpretativo por los "mundos de ideas" desde el siglo XVIII hasta hoy: Ilustración, Romanticismo, anarquismo, marxismo, positivismo, vanguardias artísticas y rebeliones estudiantiles de los 60. No solo se lee filosofía o ciencia, sino también literatura, poesía y escritos de militancia política.

La asistencia es obligatoria tanto a teóricos como a prácticos (80%). Para promocionar es necesario tener 7 o más en los dos parciales escritos.`
      }
    ]
  },
  // ── ÁREA PRÁCTICA ──
  {
    id: "taller-radio",
    carpetaDrive: "https://drive.google.com/drive/folders/1Wm90jafQxglJOk8oF-nsnXH0Fe-CNUdg",
    nombre: "Taller de Radio",
    alias: "T. Radio",
    area: "Área Práctica",
    color: "naranja",
    catedras: "Aliverti · Bosetti",
    horas: "Taller",
    descripcion_corta: "Historia, escucha y práctica en el estudio de radio del CePIA. Muy llevadero.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra BOSETTI: 1º y 2º cuatrimestre.
Cátedra ALIVERTI: 1º y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `El Taller Radial es una mezcla entre un poco de teoría y mucha práctica. Se escucha radio, al mismo tiempo que se estudia su historia, para después poner trabajar los conocimientos en el estudio de la facultad.  Es decir, hay momentos de teoría, otros de práctica y otros momentos de debate grupal sobre la radio y la actualidad. No hay mucha bibliografía obligatoria, además es liviana y los textos vienen con guías de lectura.

La forma de evaluación es mediante trabajos prácticos. Algunos son escritos y otros se graban en el estudio del CePIA (en el subsuelo de la facu). En el momento de la edición (en el CePIA) se aplica la teoría estudiada en clase. Ambas cátedras funcionan como una sola. <strong class="mp-practical-recommendation">La experiencia cambia bastante según el profe, pero te recomendamos que la curses con Diego Ibarra en Aliverti.</strong> 
.`
      }
    ]
  },
  {
    id: "taller-audiovisual",
    carpetaDrive: "https://drive.google.com/drive/folders/1oT-abmO_K3hP7T7g_oq0JLHqO7vzvIrx",
    nombre: "Taller Audiovisual",
    alias: "T. Audiovisual",
    area: "Área Práctica",
    color: "naranja",
    catedras: "Direse · Armand (Ex-Sel) · Vinelli",
    horas: "4 hs semanales",
    descripcion_corta: "¡Luz, cámara y acción! Tu primer acercamiento al lenguaje cinematográfico.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra EX BAILO: 2º cuatrimestre.
Cátedra EX SEL: 1º cuatrimestre.
Cátedra VINELLI: 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Tu primer acercamiento al lenguaje cinematográfico como estudiante de Comu. Te recomendamos cursarla cuando tengas más disponibilidad horaria ya que —como el resto de los talleres— requiere tiempo de preproducción, producción y post-producción.`
      },
      {
        titulo: "Cátedra Vinelli",
        texto: `Si te gusta el área documental, el cine latinoamericano y la investigación periodística, esta es tu opción. Se produce un solo trabajo final grupal con entregas semanales. <strong class="mp-practical-recommendation">Te recomendamos cursar en el práctico de Natalia Vinelli, la mismísima jefa de cátedra.</strong>`
      },
      {
        titulo: "Cátedra Armand (Ex-Sel)",
        texto: `Se orienta a lo ficcional, trabajando esencialmente la estructura y escritura de guión, conflicto, temas y premisas. Se producen 4 trabajos, 2 individuales y 2 grupales.`
      },
      {
        titulo: "Cátedra Direse",
        texto: `Más bien experimental, se basa en el ensayo audiovisual trabajando con diferentes técnicas. Se producen 4 trabajos grupales a lo largo de la cursada.`
      }
    ]
  },
  {
    id: "taller-escritura",
    carpetaDrive: "https://drive.google.com/drive/folders/1dwOsRZJnRjaYyZVyhTl1fWKW0Bk9SYje",
    nombre: "Taller de Escritura",
    alias: "T. Escritura",
    area: "Área Práctica",
    color: "naranja",
    catedras: "Vernino · Setton · Reale",
    horas: "4 hs semanales",
    descripcion_corta: "Súper dinámico y llevadero. Hacelo en el primer año. La base de todo lo demás.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra REALE: 2º cuatrimestre.
Cátedra SETTON: 1º cuatrimestre.
Cátedra VERNINO: 1º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `No solo es súper importante y central en la cursada, sino que además es de los más dinámicos, disfrutables y llevaderos. Te recomendamos cursarla durante el primer año, más específicamente el primer cuatrimestre, porque será la base de muchas otras materias. En las tres cátedras se entrega una carpeta final que reúne todos los textos producidos semanalmente, y que servirá como método de evaluación.`
      },
      {
        titulo: "Cátedra Vernino",
        texto: `Trabaja fuertemente la autobiografía, el cuento ficcional y la reseña crítica. En los prácticos se realizan breves ejercicios de experimentación. Se entregan dos trabajos finales: un cuento individual y una reseña. Recomendamos a Bruno Calagioni, Osvaldo Beker y Carolina Bruck.`
      },
      {
        titulo: "Cátedra Setton",
        texto: `Divide su programa en tres unidades: historia de la escritura, la ficción (cuento) y la no ficción —la parte más vinculada al periodismo—. Estudia las leyes del género ficción, el manejo del tiempo narrativo, la construcción de personajes y la voz del narrador. Los dos trabajos finales son individuales: un cuento y un ensayo breve.`
      },
      {
        titulo: "Cátedra Reale",
        texto: `Propuesta muy amplia: textos explicativos, descriptivos, narrativos y argumentativos. Trabaja géneros periodísticos, literarios y académicos. Se exige un solo trabajo integrador final: un ensayo breve o una crónica.`
      }
    ]
  },
  {
    id: "taller-redaccion",
    carpetaDrive: "https://drive.google.com/drive/folders/1RQHT7k9geFpRnVcGWDAzUzjjOWk9T4h-",
    nombre: "Taller de Redacción y Géneros Periodísticos",
    alias: "T. Redacción",
    area: "Área Práctica",
    color: "naranja",
    catedras: "El Jaber · Flachsland",
    horas: "4 hs semanales",
    descripcion_corta: "El hermano mayor de Escritura. Salís a buscar fuentes, chequeás datos y escribís en serio.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra EX GOMEZ MR: 1º y 2º cuatrimestre.
Cátedra EL JABER: 1º y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Taller de Redacción vendría a ser el hermano mayor de Taller de Escritura: el que ya creció, se puso serio y ahora te pide que salgas a buscar fuentes, chequear datos y escribir como si estuvieras en una redacción de verdad.`
      },
      {
        titulo: "Cátedra Flachsland",
        texto: `Enfoque más clásico del periodismo. Trabaja fuerte con noticia, fuentes, crónica y entrevista, poniendo el acento en salir a buscar información, chequear datos y aprender a escribir como en una redacción. Ideal si te interesa el periodismo tradicional. Si te animás, cursá directamente con Cecilia Flachsland, la titular.`
      },
      {
        titulo: "Cátedra El Jaber",
        texto: `Más amplia: además de los géneros periodísticos, suma la producción de no ficción para distintos soportes (digitales, multimediales), con perspectiva de derechos y de género. Se enfoca más en narrativas contemporáneas y en pensar la escritura en el contexto de redes y plataformas. Recomendamos a Walter Kovacic (Kovacho para los amigos 😉).`
      }
    ]
  },
  // ── ÁREA CIENCIAS SOCIALES ──
  {
    id: "historia-social-general",
      videos: [{ titulo: "Clase de apoyo", youtubeId: "q9aUcoVKzl8", descripcion: "Clase de apoyo de Urbana! Sociales" }],
    carpetaDrive: "https://drive.google.com/drive/folders/1HS5lTw_GVjVV-phJGw5Dw0ONDv1c-OJX",
    nombre: "Historia Social General",
    alias: "Hist. Soc. General",
    area: "Área Ciencias Sociales",
    color: "cyan",
    catedras: "Passino · Lettieri",
    horas: "4 hs semanales",
    descripcion_corta: "Pesada pero formativa. Te enseña como ninguna otra cómo estudiar y responder en parciales.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra PASINO: Verano y 2º cuatrimestre.
Cátedra LETTIERI: 1º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Pesada pero formativa: esta materia te va a enseñar como ninguna otra cómo estudiar, qué evitar en los parciales y cómo organizar una respuesta concisa pero muy completa. En cuanto a la bibliografía, ambas cátedras incluyen autores como Hobsbawm, Béjar, Traverso y Evans.`
      },
      {
        titulo: "Cátedra Lettieri",
        texto: `Se orienta a la crítica de la colonialidad, el espacio público burgués y la formación de la opinión pública. Los contenidos incluyen las "nuevas derechas" y la "posmodernidad", profundizando también en conceptos como el patriarcado moderno y la subjetividad. Incorpora autores con perspectiva más sociológica como Byun-Chul Han y Rita Segato.

El sistema de evaluación cuenta con dos parciales que se deben aprobar con 7 o más para acceder a la promoción.`
      },
      {
        titulo: "Cátedra Passino",
        texto: `Se centra en explicar los procesos históricos desde el siglo XVIII hasta el XXI. Profundiza en temas específicos como la República de Weimar y los orígenes del nazismo, y prioriza conflictos geopolíticos contemporáneos como el conflicto en Medio Oriente y la guerra Rusia-Ucrania. <strong class="mp-practical-recommendation">Recomendamos al docente de prácticos Lautaro Mermet.</strong>

Para promocionar se requiere la aprobación de dos parciales con 7 o más que se toman en el horario de teóricos.`
      }
    ]
  },
  {
    id: "historia-social-arg",
    carpetaDrive: "https://drive.google.com/drive/folders/1KrVMuLSUu7f_R8BRlDOBVKkp2Drhrvvb",
    nombre: "Historia Social Argentina y Latinoamericana",
    alias: "Hist. Soc. Arg.",
    area: "Área Ciencias Sociales",
    color: "cyan",
    catedras: "Pelazas · López",
    horas: "4 hs semanales",
    descripcion_corta: "Del siglo XIX al XXI. Historia desde un enfoque multidimensional, sin que sea correlativa de Historia Social General.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra LOPEZ: 1º cuatrimestre.
Cátedra PELAZAS: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Sumamente importante para contextualizarnos históricamente tanto en nuestro país como en Latinoamérica. Ambas cátedras trabajan con el mismo recorte temporal (siglos XIX al XXI) y vinculan procesos políticos, económicos, sociales y culturales.

Contrario a la creencia popular, no es necesario cursar antes Historia Social General. Lo que sí se recomienda es cursar Historia Social Argentina y Latinoamericana antes que Historia de los Medios. Para promocionar hay que tener 7 o más en cada uno de los dos parciales que se toman en la comisión de prácticos.`
      },
      {
        titulo: "Cátedra Pelazas",
        texto: `Trabaja con un enfoque en derechos humanos, procesos económicos y género. Uno de los puntos fuertes de la cátedra es que el equipo docente es muy variado, desde historiadores hasta economistas. Cada cuatrimestre se profundiza en un país latinoamericano distinto. <strong class="mp-practical-recommendation">Recomendamos a Sebastián Comellini para los prácticos.</strong>`
      },
      {
        titulo: "Cátedra López",
        texto: `Se centra más en el debate entre las distintas corrientes historiográficas e impulsa el debate académico y la comprensión de las estructuras de poder a lo largo de tres siglos. <strong class="mp-practical-recommendation">Muy recomendados los prácticos de Gabriela Nannini y Daniel Kohen.</strong>`
      }
    ]
  },
  {
    id: "metodologia-inv",
    carpetaDrive: "https://drive.google.com/drive/folders/1ZCoTy_OxYgOhBRhuABVJPWiXlmUcXe--",
    nombre: "Metodologías y Técnicas de la Investigación Social",
    alias: "Metodología",
    area: "Área Ciencias Sociales",
    color: "cyan",
    catedras: "Di Virgilio · Salvia",
    horas: "4 hs semanales",
    descripcion_corta: "Odiada y temida, pero fundamental. No la hagas de las primeras.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra DI VIRGILIO: 1º cuatrimestre.
Cátedra SALVIA: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Aunque odiada y temida por muchos, es una materia fundamental. Apunta a que comprendamos los procesos y las prácticas científicas y que aprendamos a realizar investigación de calidad. Dado que tiene cierta complejidad, te recomendamos que no sea de las primeras materias que curses. Sus contenidos te serán útiles para Comunicación y Cultura, La Investigación en Comunicación y varias materias del Ciclo Orientado.`
      },
      {
        titulo: "Cátedra Di Virgilio",
        texto: `Se centra en el enfoque cualitativo. Revisa métodos como la etnografía, la semiótica visual, el análisis del discurso y los grupos focales, y técnicas de entrevista en profundidad y de observación. Se evalúa con dos parciales y el promedio de la nota de los trabajos prácticos grupales.`
      },
      {
        titulo: "Cátedra Salvia",
        texto: `Opta por el enfoque cuantitativo. Aprenderás sobre estadística y sus formas de producir y analizar datos. Se toman dos parciales y la tercera nota es un trabajo de investigación grupal. ¿Te van más los números o las palabras y lo visual? Si la respuesta es "los números", esta es tu cátedra.`
      }
    ]
  },
  {
    id: "antropologia-comu",
    carpetaDrive: "https://drive.google.com/drive/folders/1g2xO4Esu4Xabu2KfIr0ZE75tqFLE_w1l",
    nombre: "Antropología y Comunicación",
    alias: "Antropología",
    area: "Área Ciencias Sociales",
    color: "cyan",
    catedras: "Gaztañaga · Halpern",
    horas: "4 hs semanales",
    descripcion_corta: "Probablemente la más necesaria de las optativas. Sin mucha carga bibliográfica, textos agradables.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra GAZTAÑAGA: 1º cuatrimestre.
Cátedra HALPERN: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `De las optativas, probablemente la más necesaria junto a Metodología. Enriquece la mirada sobre la cultura, el "Otro" y la interacción con los procesos comunicacionales, aportando conocimientos sobre el método etnográfico y la entrevista. Se recomienda cursarla al principio, en el primer o segundo cuatrimestre, porque no posee demasiada carga bibliográfica y los textos son agradables y llevaderos.`
      },
      {
        titulo: "Cátedra Gaztañaga",
        texto: `Propone un recorrido más clásico de la disciplina que deviene en un análisis antropológico de la economía y la vida cotidiana. Contenidos como el marxismo, evolucionismo, antropología del consumo y la dimensión material: economías informales, hábitos y consumo social. Recomendamos a Natalia Verón.

Para estar en condición de promoción se deben aprobar con 7 o más el primer parcial y un trabajo práctico que sirve como segunda nota.`
      },
      {
        titulo: "Cátedra Halpern",
        texto: `Tiene como objetivo la desnaturalización de las prácticas. Establece un diálogo constante con las tramas culturales contemporáneas y está mucho más orientada a la comunicación, la subjetividad y la alteridad. No faltes a los teóricos del jefe de cátedra, que no tienen desperdicio alguno. Recomendamos a Livia Broitman o Victoria Irisarri.

Evalúa con dos parciales y un trabajo práctico individual: realizar una entrevista etnográfica (aprobado/desaprobado, sin recuperatorio).`
      }
    ]
  },
  {
    id: "economia-politica-comu",
      videos: [{ titulo: "Clase de apoyo", youtubeId: "F6I9DHCgPo4", descripcion: "Clase de apoyo de Urbana! Sociales" }],
    carpetaDrive: "https://drive.google.com/drive/folders/1RgiLj5rS_d8xcZdqNwY_RVK7iumdXa9R",
    nombre: "Economía Política",
    alias: "Economía Política",
    area: "Área Ciencias Sociales",
    color: "verde",
    catedras: "Castillo · Ex-Cárcamo",
    horas: "4 hs semanales",
    descripcion_corta: "Herramientas para entender la economía sin ser economista. Muy útil para el debate público.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra EX CARCAΜΟ: 2º cuatrimestre.
Cátedra CASTILLO: Verano y 1º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Elegir esta materia entre las optativas de su área brinda herramientas para entender la actualidad y el pasado de nuestro país, cuyo debate público está repleto de términos económicos difíciles de comprender para el común de los ciudadanos. Esta materia revela que no es necesario ser un experto para tener el conocimiento económico necesario para desempeñarnos como profesionales de la comunicación.`
      },
      {
        titulo: "Cátedra Castillo",
        texto: `Articula lo económico como hecho objetivo y político con el conjunto de las Ciencias Sociales. Trabaja la importancia de Smith, Ricardo, Marx, los Neoclásicos y Keynes, y el concepto foucaultiano de "la economía como discurso de poder". También aborda los grandes debates históricos de la economía argentina a partir de los modelos de acumulación, relacionando los contenidos con la actualidad. Recomendamos a Nicolás Núñez y Daniela Tumburús.`
      },
      {
        titulo: "Cátedra Barrios (Ex-Cárcamo)",
        texto: `Ofrece las nociones básicas de la disciplina para interpretar los distintos modelos de acumulación económicos, analizando sujetos sociales, contradicciones, contexto internacional y rol del Estado. Trabaja con las principales escuelas del pensamiento económico y con los principales indicadores y variables de la macroeconomía. Clases en dinámica dialogada y participativa. Recomendamos a Marcelo Mazzón y Gabriel Padin.`
      }
    ]
  },
  // ── ÁREA PROBLEMÁTICAS ──
  {
    id: "cultura-popular",
    carpetaDrive: "https://drive.google.com/drive/folders/1yitoZbbCso_b3ytfXvgoW-e2hIjx5nbr",
    nombre: "Cultura Popular y Cultura de Masas",
    alias: "Cultura Popular",
    area: "Área Problemáticas",
    color: "magenta",
    catedras: "Alabarces · Conde",
    horas: "4 hs semanales",
    descripcion_corta: "Todos dicen que es la mejor materia de la carrera. Tiene final obligatorio, pero vale.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra CONDE: 1º cuatrimestre.
Cátedra ALABARCES: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Se dedica a pensar cómo se producen, circulan y consumen los bienes culturales en la sociedad, sobre todo en relación con los medios y las industrias culturales. Se trabajan conceptos como cultura popular, cultura de masas, consumos culturales e identidades.

Los rumores son ciertos: esta materia tiene final obligatorio en ambas cátedras. Pero también es verdad que todxs lxs estudiantes que la cursan dicen que es la mejor materia de la carrera. ¡Animate!`
      },
      {
        titulo: "Cátedra Alabarces",
        texto: `Perfil más teórico y conceptual. Se centra en discutir las nociones de cultura popular y masiva desde los estudios culturales, analizando las relaciones entre medios, industrias culturales e identidades. Trabaja mucho con marcos teóricos y con la reflexión crítica. <strong class="mp-practical-recommendation">Recomendamos el práctico de Carolina Spataro.</strong>`
      },
      {
        titulo: "Cátedra Conde",
        texto: `Pone más el foco en las prácticas y consumos culturales concretos. Se interesa especialmente por cómo circulan hoy los productos culturales y cómo los públicos los usan, resignifican e integran a su vida cotidiana, en un contexto mediático atravesado por nuevas tecnologías.`
      }
    ]
  },
  {
    id: "cuerpo-imagen",
    carpetaDrive: "https://drive.google.com/drive/folders/1xJzwyxF1b3gQ6FVE6cuoRT5QAIlGHDJa",
    nombre: "Cuerpo, Imagen y Sentido",
    alias: "Cuerpo e Imagen",
    area: "Área Problemáticas",
    color: "magenta",
    catedras: "Ex-Santos · Varela",
    horas: "4 hs semanales",
    descripcion_corta: "El cuerpo como territorio de sentido y las imágenes como productoras de subjetividad.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra EX SANTOS: 1º cuatrimestre.
Cátedra VARELA: Verano y 2º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Esta materia aborda el cuerpo como territorio de sentido y las imágenes como productoras de subjetividad, en diálogo con la cultura contemporánea. <strong class="mp-practical-recommendation">Recomendamos a Miguel Savransky y a Santiago Mazzuchini en Ex-Santos, y explorar los prácticos de la cátedra Varela.</strong>`
      }
    ]
  },
  {
    id: "tecnica-cultura",
    carpetaDrive: "https://drive.google.com/drive/folders/12v57j_Tp1X-tRWUs18WsWNZ6anBvh7Zl",
    nombre: "Técnica, Cultura y Sociedad",
    alias: "Técnica y Soc.",
    area: "Área Problemáticas",
    color: "magenta",
    catedras: "Ferrer · Rodríguez",
    horas: "4 hs semanales",
    descripcion_corta: "Filosofía de la técnica, IA, algoritmos, redes sociales y posthumanismo. Fundamental.",
    secciones: [
      {
        titulo: "📅 Oferta de Cátedras",
        texto: `Cátedra RODRIGUEZ: 2º cuatrimestre.
Cátedra FERRER: 1º cuatrimestre.`
      },
      {
        titulo: "¿De qué trata?",
        texto: `Anteriormente el Seminario de Informática, esta materia abarca la relación entre la sociedad y la técnica en el pasado, el presente y el futuro. Ambas cátedras solían ser una sola, por lo que conservan muchas similitudes en el programa. Filosofía de la técnica, algoritmos, Internet, redes sociales, inteligencia artificial, post y transhumanismo son todos conceptos que se analizan en profundidad. Fundamental para comprender el mundo en el que vivimos (y el que vendrá).`
      },
      {
        titulo: "Cátedra Ferrer",
        texto: `Comienza presentando las teorías y autores clásicos que respondieron a la pregunta por la técnica en los siglos XX y XXI: Heidegger, Mumford, Haraway, Sloterdijk, entre otros. Luego se pregunta por los sujetos, las sociedades, el poder y el control, la inteligencia artificial, la economía y los cuerpos, enfocándose en lecturas contemporáneas. <strong class="mp-practical-recommendation">Recomendamos los prácticos de Shila Vilker.</strong>`
      },
      {
        titulo: "Cátedra Rodríguez",
        texto: `Inicia de manera similar, sumando a autores como Walter Benjamin, Gilbert Simondon y Norbert Weiner. Posteriormente se centra en la relación entre arte y técnica: las formas en las que se entrecruzan las transformaciones tecnológicas, las vanguardias y los medios de comunicación. Imperdible.`
      }
    ]
  }
];

// ── CICLO ORIENTADO: solo nombres ──
const COMU_ORIENTADOS = {
  intervencion: {
    nombre: "Intervención",
    intro: [
      "Estado, Democracia y Políticas de Comunicación <span class='cuatri-tag'>[2º C + Verano]</span>",
      "Procesos Organizacionales y Comunicación <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Planificación en Comunicación <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Comunicación, Educación y Cultura <span class='cuatri-tag'>[1º C + Verano]</span>",
      "Intervención Social y Comunicación <span class='cuatri-tag'>[2º C]</span>"
    ],
    aplicado: [
      "Comunicación Institucional y Corporativa <span class='cuatri-tag'>[Ambos + Verano]</span>",
      "Diseño Estratégico de la Comunicación en Políticas Públicas <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Medios de Comunicación Comunitarios, Populares y Alternativos <span class='cuatri-tag'>[2º C]</span>",
      "Comunicación y Cultura Comunitaria <span class='cuatri-tag'>[1º C]</span>",
      "Prácticas Comunicacionales en Entornos Educativos <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Tecnologías Educativas <span class='cuatri-tag'>[1º C]</span>",
      "Intervención-Acción Socio-Comunitaria <span class='cuatri-tag'>[2º C + Verano]</span>",
      "Legislación Comparada <span class='cuatri-tag'>[1º y 2º C]</span>"
    ],
    especificas: [
      "Intervención-Acción Socio-Comunitaria <span class='cuatri-tag'>[2º C + Verano]</span>",
      "Legislación Comparada <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Tecnologías Educativas <span class='cuatri-tag'>[1º C]</span>"
    ]
  },
  produccion: {
    nombre: "Producción",
    intro: [
      "Técnicas de Investigación en Opinión Pública <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Editorialidad y Estrategias de Comunicación <span class='cuatri-tag'>[Ambos + Verano]</span>",
      "Planificación y Gestión de Emprendimientos Comunicacionales <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Elementos y Estructuras de la Expresión Audiovisual <span class='cuatri-tag'>[2º C]</span>"
    ],
    aplicado: [
      "Taller de Realización Gráfica <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Taller de Realización Radial <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Taller de Realización Audiovisual",
      "Taller de Investigación Periodística <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Comercialización <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Planificación de Medios <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Creatividad Publicitaria <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Periodismo, Política y Sociedad <span class='cuatri-tag'>[1º C]</span>",
      "Diseño y Comunicación <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Campañas Publicitarias <span class='cuatri-tag'>[1º y 2º C]</span>",
      "La Narración en la Cultura Audiovisual <span class='cuatri-tag'>[1º y 2º C]</span>"
    ],
    especificas: [
      "Diseño y Comunicación <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Campañas Publicitarias <span class='cuatri-tag'>[1º y 2º C]</span>",
      "La Narración en la Cultura Audiovisual <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Periodismo, Política y Sociedad <span class='cuatri-tag'>[1º C]</span>"
    ]
  },
  investigacion: {
    nombre: "Investigación",
    intro: [
      "Políticas de la Convergencia <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Teoría Social y Problemas de la Comunicación <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Epistemología de la Comunicación <span class='cuatri-tag'>[2º C + Verano]</span>",
      "Psicología y Comunicación <span class='cuatri-tag'>[Ambos + Verano]</span>"
    ],
    aplicado: [
      "Procesos Culturales <span class='cuatri-tag'>[2º C]</span>",
      "Discursos y Semiótica de Redes <span class='cuatri-tag'>[2º C + Verano]</span>",
      "Economía Política de la Comunicación <span class='cuatri-tag'>[2º C]</span>",
      "Espacio Público y Opinión <span class='cuatri-tag'>[1º C]</span>",
      "Estética y Comunicación <span class='cuatri-tag'>[2º C]</span>",
      "Audiencias y Recepción <span class='cuatri-tag'>[1º C]</span>",
      "Políticas Culturales <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Pantallas, Cultura y Educación en la Era Digital <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Historia del Arte y su Relación con los Medios Masivos de Comunicación <span class='cuatri-tag'>[2º C]</span>",
      "Políticas Internacionales de Comunicación <span class='cuatri-tag'>[1º C]</span>"
    ],
    especificas: [
      "Pantallas, Cultura y Educación en la Era Digital <span class='cuatri-tag'>[1º y 2º C]</span>",
      "Historia del Arte y su Relación con los Medios Masivos de Comunicación <span class='cuatri-tag'>[2º C]</span>",
      "Políticas Internacionales de Comunicación <span class='cuatri-tag'>[1º C]</span>"
    ]
  }
};

function goComuHome(noPush) {
  document.getElementById('comu-home').style.display = '';
  document.getElementById('comu-materia-view').style.display = 'none';
  var grid = document.getElementById('comu-grid-container');
  if (!grid.innerHTML) buildComuGrid();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (typeof resetPageSEO === 'function') resetPageSEO();
  if (!noPush && typeof updateURL === 'function') updateURL('/comunicacion');
}

function goComuMateria(id, noPush) {
  var m = COMU_MATERIAS.find(function(x){ return x.id === id; });
  if (!m) return;
  document.getElementById('comu-home').style.display = 'none';
  document.getElementById('comu-materia-view').style.display = '';
  renderComuMateria(m);
  if (typeof updatePageSEO === 'function') updatePageSEO(m, 'comu');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (!noPush && typeof updateURL === 'function') updateURL('/comunicacion/' + id);
}

function filterComuOrientados(cuatri, btn) {
  document.querySelectorAll('.comu-filter-cuatris button').forEach(function(b){ b.classList.remove('active'); });
  btn.classList.add('active');
  var items = document.querySelectorAll('.orientado-list li');
  items.forEach(function(li) {
    var text = li.textContent.toLowerCase();
    var match = (cuatri === 'all') || 
                (cuatri === '1' && text.includes('1º')) || 
                (cuatri === '2' && text.includes('2º')) || 
                (cuatri === 'verano' && text.includes('verano'));
    li.style.display = match ? '' : 'none';
  });
}

function buildComuGrid() {
  var areas = [
    { key: 'Área Comunicacional',    icon: '📢', color: 'verde' },
    { key: 'Área Práctica',          icon: '✒️', color: 'naranja' },
    { key: 'Área Ciencias Sociales', icon: '🌎', color: 'cyan' },
    { key: 'Área Problemáticas',     icon: '🗣', color: 'magenta' }
  ];
  var html = '';
  areas.forEach(function(a) {
    var mats = COMU_MATERIAS.filter(function(m){ return m.area === a.key; });
    if (!mats.length) return;
    html += '<div class="area-badge area-' + a.color + '">' + a.icon + ' ' + a.key + '</div>';
    html += '<div class="materias-grid">';
    mats.forEach(function(m) {
      html += '<div class="materia-card ' + m.color + '" onclick="goComuMateria(\'' + m.id + '\')">'
        + '<div class="mc-nombre">' + m.nombre + '</div>'
        + '<div class="mc-catedras">' + m.catedras + '</div>'
        + (m.carpetaDrive ? '<a class="mc-prog-link" href="' + m.carpetaDrive + '" target="_blank" rel="noopener">📄 Ver programas</a>' : '')
        + '<div class="mc-desc">' + m.descripcion_corta + '</div>'
        + '<div class="mc-footer"><span class="mc-horas">' + m.horas + '</span><span class="mc-arrow">→</span></div>'
        + '</div>';
    });
    html += '</div>';
  });

  // Ciclo Orientado
  html += '<div id="comu-orientaciones" style="margin-top:48px">'
    + '<div class="comu-sec-title">Ciclo <span>Orientado</span></div>'
    + '<div class="comu-sec-div"></div>'
    + '<p style="color:#555;font-size:.95rem;line-height:1.75;margin-bottom:28px;max-width:680px">'
    + 'Las últimas 10 materias de la carrera. Elegís uno de tres ciclos: <strong>Intervención</strong>, <strong>Producción</strong> o <strong>Investigación</strong>. Cada uno corresponde a un área de desempeño profesional.</p>'
    + '<div class="comu-filter-cuatris">'
    + '<div style="display:flex; gap:8px; flex-wrap:wrap;">'
    + '<button class="active" onclick="filterComuOrientados(\'all\', this)">Todos</button>'
    + '<button onclick="filterComuOrientados(\'1\', this)">1º Cuatri</button>'
    + '<button onclick="filterComuOrientados(\'2\', this)">2º Cuatri</button>'
    + '<button onclick="filterComuOrientados(\'verano\', this)">Verano</button>'
    + '</div>'
    + '<span style="font-size:0.85rem; color:#888; align-self:center; margin-left:auto; font-style:italic;">* Oferta lectiva 2026</span>'
    + '</div>'
    + '<div class="orientados-grid">';

  Object.entries(COMU_ORIENTADOS).forEach(function(entry) {
    var o = entry[1];
    var formatMateria = function(m) {
      var name = m.replace(/<span.*$/, '').trim();
      var safeName = name.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      var badge = m.match(/\[(.*?)\]/);
      return '<li><button type="button" class="orientado-materia-button" data-materia="' + safeName + '" onclick="openComuOrientadoSchedule(this)" disabled><span>' + name + '</span><span class="orientado-horarios-label"></span></button>'
        + (badge ? '<span class="orientado-badge">' + badge[1] + '</span>' : '') + '</li>';
    };
    html += '<div class="orientado-card">'
      + '<div class="orientado-title" onclick="toggleComuOrientacion(this.parentElement)">' + o.nombre 
      + '<span class="orientado-toggle-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></span></div>'
      + '<div class="orientado-content">'
      + '<div class="orientado-section-label">Materias Introductorias</div>'
      + '<ul class="orientado-list">' + o.intro.map(formatMateria).join('') + '</ul>'
      + '<div class="orientado-section-label" style="margin-top:10px">Recorrido Aplicado</div>'
      + '<ul class="orientado-list">' + o.aplicado.map(formatMateria).join('') + '</ul>'
      + '<div class="orientado-section-label" style="margin-top:10px">Materias Específicas</div>'
      + '<ul class="orientado-list">' + o.especificas.map(formatMateria).join('') + '</ul>'
      + '</div>'
      + '</div>';
  });
  html += '</div></div>';
  document.getElementById('comu-grid-container').innerHTML = html;
  const orientations = document.getElementById('comu-orientaciones');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      loadComuOrientadoSchedules();
    }
  });
  observer.observe(orientations);
}

function refreshComuOrientadoSchedules() {
  document.querySelectorAll('.orientado-materia-button').forEach(button => {
    const coms = window.getUrbanaMateriaComisiones?.(button.dataset.materia, 'comu');
    if (coms === null || coms === undefined) return;
    button.disabled = !coms.length;
    button.querySelector('.orientado-horarios-label').textContent = coms.length ? 'Ver horarios · 2C 2026 →' : '';
    button.title = coms.length ? 'Ver comisiones de este cuatrimestre' : 'Sin horarios registrados en 2C 2026';
  });
}

async function loadComuOrientadoSchedules() {
  try {
    if (!window.loadUrbanaComisionesData) await window.ensureUrbanaTools();
    window.loadUrbanaComisionesData();
    refreshComuOrientadoSchedules();
  } catch (_) {
    window.UrbanaEveryday?.notify('No pudimos cargar los horarios. Volvé a intentar al abrir una orientación.');
  }
}
document.addEventListener('urbanaSchedulerReady', refreshComuOrientadoSchedules);

window.openComuOrientadoSchedule = function(button) {
  const name = button.dataset.materia;
  const coms = window.getUrbanaMateriaComisiones?.(name, 'comu');
  if (!coms?.length) return;
  const modal = document.getElementById('comu-schedule-modal');
  document.getElementById('comu-schedule-modal-title').textContent = coms[0].materia;
  document.getElementById('comu-schedule-modal-body').innerHTML = '';
  modal.classList.add('open');
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'comu-schedule-modal-title');
  modal.querySelector('.comu-schedule-close').setAttribute('aria-label', 'Cerrar horarios');
  document.body.style.overflow = 'hidden';
  window.renderMateriaComisiones(name, 'comu-schedule-modal-body', 'comu');
  modal.querySelector('.comu-schedule-close').focus();
  modal._opener = button;
};
window.closeComuScheduleModal = function() {
  const modal = document.getElementById('comu-schedule-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
  modal._opener?.focus();
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.getElementById('comu-schedule-modal')?.classList.contains('open')) window.closeComuScheduleModal();
});

function toggleComuOrientacion(card) {
  loadComuOrientadoSchedules();
  const shouldOpen = !card.classList.contains('is-open');
  card.parentElement.querySelectorAll('.orientado-card').forEach(other => {
    other.classList.toggle('is-open', other === card && shouldOpen);
  });
}

function renderComuMateria(m) {
  var secsHtml = '';
  (m.secciones || []).forEach(function(s) {
    if (s.titulo === "📅 Oferta de Cátedras") {
      var listItems = s.texto.split('\n').map(function(line) {
        var parts = line.split(':');
        if (parts.length === 2) {
          var cat = parts[0].trim();
          var cuat = parts[1].replace('.', '').trim(); // Remove trailing period
          return '<li><span class="oferta-catedra">' + cat + '</span><span class="oferta-cuatri">' + cuat + '</span></li>';
        }
        return '<li>' + line + '</li>';
      }).join('');
      
      secsHtml += '<div class="comu-oferta-box">'
        + '<h4>' + s.titulo + '</h4>'
        + '<ul>' + listItems + '</ul>'
        + '<div style="font-size: 0.8rem; color: #777; margin-top: 12px; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 6px;">* Oferta de cátedras correspondientes al ciclo lectivo 2026. Podría estar sujeto a modificaciones.</div>'
        + '</div>';
    } else {
      secsHtml += '<div class="comu-mp-sec">'
        + '<div class="comu-mp-sec-title">' + s.titulo + '</div>'
        + '<div class="comu-mp-sec-body"><p>' + s.texto.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>') + '</p></div>'
        + '</div>';
    }
  });

  // prev / next nav
  var idx  = COMU_MATERIAS.findIndex(function(x){ return x.id === m.id; });
  var prev = COMU_MATERIAS[idx - 1];
  var next = COMU_MATERIAS[idx + 1];
  var navHtml = '<div class="comu-mp-nav">';
  if (prev) {
    navHtml += '<button class="comu-mp-nav-btn" onclick="goComuMateria(\'' + prev.id + '\')">'
      + '<small>← Anterior</small>' + prev.nombre + '</button>';
  } else {
    navHtml += '<div></div>';
  }
  if (next) {
    navHtml += '<button class="comu-mp-nav-btn next" onclick="goComuMateria(\'' + next.id + '\')">'
      + '<small>Siguiente →</small>' + next.nombre + '</button>';
  } else {
    navHtml += '<div></div>';
  }
  navHtml += '</div>';
    var videosHtml = '';
    if (m.videos && m.videos.length) {
      videosHtml += '<div class="mp-videos-section" id="mp-videos" style="margin-top: 2rem;">' +
        '<div class="mp-videos-header" style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">' +
          '<span class="mp-videos-yt-icon">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
              '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" fill="#FF0000"/>' +
              '<polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>' +
            '</svg>' +
          '</span>' +
          '<span class="mp-videos-title" style="font-family: \'Barlow Condensed\', sans-serif; font-size: 1.5rem; font-weight: 700;">Clases de apoyo</span>' +
          '<a class="mp-videos-canal" href="https://www.youtube.com/@urbanasociales/videos" target="_blank" rel="noopener" style="margin-left: auto; color: #ff0000; text-decoration: none; font-weight: 600;">Ver canal &rarr;</a>' +
        '</div>' +
        '<div class="mp-videos-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; margin-top: 1rem;">' +
          m.videos.map(function(v) {
            return '<a class="mp-video-card" href="https://www.youtube.com/watch?v=' + v.youtubeId + '" target="_blank" rel="noopener" aria-label="Ver video: ' + v.titulo + '" style="display: block; background: #f9f9f9; border-radius: 12px; overflow: hidden; text-decoration: none; color: inherit; transition: transform 0.2s; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">' +
              '<div class="mp-video-thumb" style="position: relative; width: 100%; padding-bottom: 56.25%;">' +
                '<img src="https://img.youtube.com/vi/' + v.youtubeId + '/mqdefault.jpg" alt="' + v.titulo + '" loading="lazy" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover;">' +
                '<div class="mp-video-play" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.7); border-radius: 50%; width: 48px; height: 48px; display: flex; align-items: center; justify-content: center;">' +
                  '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>' +
                '</div>' +
              '</div>' +
              '<div class="mp-video-info" style="padding: 12px;">' +
                '<div class="mp-video-name" style="font-weight: 700; font-size: 1rem; margin-bottom: 4px;">' + v.titulo + '</div>' +
                (v.descripcion ? '<div class="mp-video-desc" style="font-size: 0.85rem; color: #666;">' + v.descripcion + '</div>' : '') +
              '</div>' +
            '</a>';
          }).join('') +
        '</div>' +
        '<p class="mp-videos-note" style="font-size: 0.85rem; color: #666; margin-top: 1rem;">📌 Los videos son clases de apoyo de <strong>Urbana! Sociales</strong>. Hacé click para verlos en YouTube.</p>' +
      '</div>';
    }

  var safeComuName = m.nombre.replace(/'/g, "\\'");
  var svgDoc = '<svg class="mh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>';
  var svgFolder = '<svg class="mh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>';
  var svgPlay = '<svg class="mh-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
  var comuActions = [];
  comuActions.push('<button type="button" class="mh-btn mh-btn-primary" onclick="openModalResumen(\'' + safeComuName + '\', \'Comunicación\')">' + svgDoc + '<span>Pedir resumen</span></button>');
  if (m.carpetaDrive) {
    comuActions.push('<a class="mh-btn mh-btn-secondary" href="' + m.carpetaDrive + '" target="_blank" rel="noopener">' + svgFolder + '<span>Ver programas</span></a>');
  }
  if (m.videos && m.videos.length) {
    comuActions.push('<button type="button" class="mh-btn mh-btn-secondary" onclick="document.getElementById(\'mp-videos\')?.scrollIntoView({behavior:\'smooth\'})">' + svgPlay + '<span>Ver clases</span></button>');
  }

  document.getElementById('comu-materia-view').innerHTML =
    '<div class="comu-mp-hero ' + (m.color || 'naranja') + '" data-area-color="' + (m.color || 'naranja') + '">'
    + '<div class="comu-mp-inner">'
    + '<div class="mh-top">'
    + '<button type="button" class="comu-mp-back mh-back" onclick="goComuHome()">← Todas las materias</button>'
    + (m.area ? '<span class="mh-tag mh-tag-' + (m.color || 'naranja') + '">' + m.area + '</span>' : '')
    + '</div>'
    + '<h1 class="comu-mp-title mh-title">' + m.nombre + '</h1>'
    + '<div class="comu-mp-meta mh-meta-grid">'
    + (m.catedras ? '<div class="mh-meta-item"><span class="mh-meta-label">Cátedras</span><span class="mh-meta-value">' + m.catedras + '</span></div>' : '')
    + (m.horas ? '<div class="mh-meta-item"><span class="mh-meta-label">Carga horaria</span><span class="mh-meta-value">' + m.horas + '</span></div>' : '')
    + '</div>'
    + '<div class="mh-actions mh-actions-' + comuActions.length + '">' + comuActions.join('') + '</div>'
    + '</div></div>'
    + '<div class="comu-mp-body">' + secsHtml + videosHtml 
    + '<div id="comu-comisiones-section" class="mp-section mp-comisiones"><h2>🕒 Horarios y Comisiones <small style=\'font-size:0.7em;font-weight:500;color:#999;font-family:Barlow,sans-serif\'>(2C 2026)</small></h2><div class="skeleton-comisiones"><div class="skeleton-row"></div><div class="skeleton-row"></div><div class="skeleton-row"></div></div></div>'
      + navHtml
    + '</div>';

  if (window.renderMateriaComisiones) {
    window.renderMateriaComisiones(m.nombre, 'comu-comisiones-section', 'comu');
  } else {
    document.addEventListener('urbanaSchedulerReady', function() {
      window.renderMateriaComisiones(m.nombre, 'comu-comisiones-section', 'comu');
    }, { once: true });
  }
}


function switchCareer(career, noHome) {
  try {
    UrbanaState.setItem('hdr_last_career', career);
  } catch (e) {}
  var overlay = document.getElementById('overlay');
  overlay.classList.add('flash');
  setTimeout(function() {
    var cpBtn    = document.getElementById('btn-cp');
    var comuBtn  = document.getElementById('btn-comu');
    var rtBtn    = document.getElementById('btn-rt');
    var cpWrap   = document.getElementById('career-cp');
    var comuWrap = document.getElementById('career-comu');
    var rtWrap   = document.getElementById('career-rt');
    var navEl    = document.querySelector('nav');
    var footerEl = document.querySelector('footer');
    var fabEl    = document.querySelector('.fab-drive');
    var badge    = document.querySelector('.nav-carrera-badge');
    var dlBtn    = document.getElementById('btn-dl-mapa');

    // Reset styles
    if (cpBtn) cpBtn.className = 'career-option';
    if (comuBtn) comuBtn.className = 'career-option';
    if (rtBtn) rtBtn.className = 'career-option';
    
    if (cpWrap) cpWrap.style.display = 'none';
    if (comuWrap) comuWrap.style.display = 'none';
    if (rtWrap) rtWrap.style.display = 'none';

    if (navEl) navEl.classList.remove('comu-nav', 'rt-nav');
    if (footerEl) footerEl.classList.remove('comu');
    if (fabEl) fabEl.classList.remove('comu');
    if (dlBtn) dlBtn.classList.remove('comu');
    document.documentElement.removeAttribute('data-career');

    if (career === 'cp') {
      if (cpBtn) cpBtn.classList.add('active-cp');
      if (cpWrap) cpWrap.style.display = '';
      if (badge) badge.textContent = 'Ciencia Política';
      document.documentElement.setAttribute('data-career', 'cp');
      if (!noHome && typeof goHome === 'function') goHome();
    } else if (career === 'comu') {
      if (comuBtn) comuBtn.classList.add('active-comu');
      if (comuWrap) comuWrap.style.display = '';
      if (navEl) navEl.classList.add('comu-nav');
      if (footerEl) footerEl.classList.add('comu');
      if (fabEl) fabEl.classList.add('comu');
      if (dlBtn) dlBtn.classList.add('comu');
      if (badge) badge.textContent = 'Comunicación';
      document.documentElement.setAttribute('data-career', 'comu');
      if (!noHome && typeof goComuHome === 'function') goComuHome();
    } else if (career === 'rt') {
      if (rtBtn) rtBtn.classList.add('active-rt');
      if (rtWrap) rtWrap.style.display = '';
      if (navEl) navEl.classList.add('rt-nav');
      if (badge) badge.textContent = 'Relaciones del Trabajo';
      document.documentElement.setAttribute('data-career', 'rt');
      if (!noHome && typeof updateURL === 'function') updateURL('/relaciones-del-trabajo');
      // Initialization for RT is handled in script-rt.js
    }

    // Actualizar aria-selected en los botones del career switcher
    [cpBtn, comuBtn, rtBtn].forEach(function(btn) {
      if (btn) btn.setAttribute('aria-selected', 'false');
    });
    var activeBtn = career === 'cp' ? cpBtn : career === 'comu' ? comuBtn : rtBtn;
    if (activeBtn) activeBtn.setAttribute('aria-selected', 'true');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    overlay.classList.remove('flash');
    window.dispatchEvent(new CustomEvent('urbanaCareerReady', {detail: {career}}));
  }, 180);
}


function filterComuMaterias(query) {
  var q = query.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  var clear = document.getElementById('comu-search-clear');
  var noRes = document.getElementById('comu-no-results');
  if (clear) clear.classList.toggle('visible', q.length > 0);
  var cards = document.querySelectorAll('#comu-grid-container .materia-card');
  var found = 0;
  cards.forEach(function(card) {
    var match = !q || card.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(q);
    card.style.display = match ? '' : 'none';
    if (match) found++;
  });
  if (noRes) noRes.style.display = (found === 0 && q.length > 0) ? 'block' : 'none';
}
function clearComuSearch() {
  var inp = document.getElementById('comu-search-input');
  if (inp) { inp.value = ''; filterComuMaterias(''); inp.focus(); }
}

// ══════════════════════════════════════
//  COMU CORRELATIVIDADES
// ══════════════════════════════════════

const COMU_CORR_DATA = [
  // ── ÁREA COMUNICACIONAL (9 materias, todas obligatorias, sin correlativas entre sí) ──
  { id:'c-teorias',    nombre:'Teorías de la Comunicación',                       alias:'Comu 1',         area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-cultura',    nombre:'Comunicación y Cultura',                           alias:'Comu 2',         area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-invest',     nombre:'La Investigación en Comunicación',                 alias:'Comu 3',         area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-corrientes', nombre:'Principales Corrientes del Pensamiento Contemporáneo', alias:'PCPC',       area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-semiotica',  nombre:'Semiótica',                                        alias:'Semiótica',      area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-semio-med',  nombre:'Semiótica de los Medios',                          alias:'Semio. Medios',  area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-hist-med',   nombre:'Historia de los Medios',                           alias:'Hist. Medios',   area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-derecho',    nombre:'Derecho a la Comunicación',                        alias:'Derecho',        area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  { id:'c-politicas',  nombre:'Políticas Públicas de Comunicación',               alias:'Políticas',      area:'comunicacional', color:'c-naranja', horas:'4hs', requiere:['CBC'] },
  // ── ÁREA PRÁCTICA (4 talleres, todos obligatorios, sin correlativas) ──
  { id:'c-escritura',  nombre:'Taller de Escritura',                              alias:'T. Escritura',   area:'practica',       color:'c-verde',   horas:'4hs', requiere:['CBC'] },
  { id:'c-redaccion',  nombre:'Taller de Redacción y Géneros Periodísticos',      alias:'T. Redacción',   area:'practica',       color:'c-verde',   horas:'4hs', requiere:['CBC'] },
  { id:'c-radio',      nombre:'Taller de Radio',                                  alias:'T. Radio',       area:'practica',       color:'c-verde',   horas:'4hs', requiere:['CBC'] },
  { id:'c-audiovisual',nombre:'Taller Audiovisual',                               alias:'T. Audiovisual', area:'practica',       color:'c-verde',   horas:'4hs', requiere:['CBC'] },
  // ── ÁREA CIENCIAS SOCIALES (5 materias, aprobás 3, sin correlativas) ──
  { id:'c-metodo',     nombre:'Metodología y Técnicas de la Investigación Social', alias:'Metodología',   area:'cs-sociales',    color:'c-cyan',    horas:'4hs', requiere:['CBC'] },
  { id:'c-economia',   nombre:'Economía Política',                                alias:'Economía Pol.',  area:'cs-sociales',    color:'c-cyan',    horas:'4hs', requiere:['CBC'] },
  { id:'c-antropo',    nombre:'Antropología y Comunicación',                      alias:'Antropología',   area:'cs-sociales',    color:'c-cyan',    horas:'4hs', requiere:['CBC'] },
  { id:'c-hist-gral',  nombre:'Historia Social General',                          alias:'Hist. Gral.',    area:'cs-sociales',    color:'c-cyan',    horas:'4hs', requiere:['CBC'] },
  { id:'c-hist-arg',   nombre:'Historia Social Argentina y Latinoamericana',      alias:'Hist. Arg.',     area:'cs-sociales',    color:'c-cyan',    horas:'4hs', requiere:['CBC'] },
  // ── ÁREA PROBLEMAS DEL CAMPO (3 materias, aprobás 2 — req: 7 mat + 1 taller) ──
  { id:'c-cultura-pop',nombre:'Cultura Popular y Cultura de Masas',               alias:'Cultura Pop.',   area:'problematicas',  color:'c-magenta', horas:'4hs', requiere:['7mat+1taller'] },
  { id:'c-tecnica',    nombre:'Técnica, Cultura y Sociedad',                      alias:'Técnica',        area:'problematicas',  color:'c-magenta', horas:'4hs', requiere:['7mat+1taller'] },
  { id:'c-cuerpo',     nombre:'Cuerpo, Imagen y Sentido',                         alias:'Cuerpo',         area:'problematicas',  color:'c-magenta', horas:'4hs', requiere:['7mat+1taller'] },
  // ── PRÁCTICA PRE-PROFESIONAL I (req: 2 talleres + 4 mat CI, 2 del Área Comunicacional) ──
  { id:'c-pp1',        nombre:'Práctica Pre-Profesional I',                       alias:'PP1',            area:'ppp',            color:'c-purple',  horas:'—',   requiere:['2talleres+4mat'] },
  // ── CICLO ORIENTADO (req: 10 mat + 2 talleres + PP1) ──
  { id:'c-co-intro1',  nombre:'Asignatura Introductoria 1',                       alias:'Intro 1',        area:'co',             color:'c-purple',  horas:'4hs',   requiere:['10mat+2talleres+PP1'] },
    { id:'c-co-intro2',  nombre:'Asignatura Introductoria 2',                       alias:'Intro 2',        area:'co',             color:'c-purple',  horas:'4hs',   requiere:['10mat+2talleres+PP1'] },
    { id:'c-co-intro3',  nombre:'Asignatura Introductoria 3',                       alias:'Intro 3',        area:'co',             color:'c-purple',  horas:'4hs',   requiere:['10mat+2talleres+PP1'] },
    { id:'c-pp2',        nombre:'Práctica Pre-Profesional II',                      alias:'PP2',            area:'co',             color:'c-purple',  horas:'4hs',   requiere:['c-co-intro1','c-co-intro2'] },
    { id:'c-co-apli1',   nombre:'Recorrido Aplicado 1',                             alias:'Aplicado 1',     area:'co',             color:'c-purple',  horas:'4hs',   requiere:['c-co-intro1','c-co-intro2','c-co-intro3'] },
    { id:'c-co-apli2',   nombre:'Recorrido Aplicado 2',                             alias:'Aplicado 2',     area:'co',             color:'c-purple',  horas:'4hs',   requiere:['c-co-intro1','c-co-intro2','c-co-intro3'] },
    { id:'c-co-apli3',   nombre:'Recorrido Aplicado 3',                             alias:'Aplicado 3',     area:'co',             color:'c-purple',  horas:'4hs',   requiere:['c-co-intro1','c-co-intro2','c-co-intro3'] },
    { id:'c-co-apli4',   nombre:'Recorrido Aplicado 4',                             alias:'Aplicado 4',     area:'co',             color:'c-purple',  horas:'4hs',   requiere:['c-co-intro1','c-co-intro2','c-co-intro3'] },
    { id:'c-co-espe1',   nombre:'Asignatura Específica 1',                          alias:'Específica 1',   area:'co',             color:'c-purple',  horas:'4hs',   requiere:['c-co-apli1','c-co-apli2'] },
    { id:'c-co-espe2',   nombre:'Asignatura Específica 2',                          alias:'Específica 2',   area:'co',             color:'c-purple',  horas:'4hs',   requiere:['c-co-apli1','c-co-apli2'] },
    { id:'c-seminario1', nombre:'Seminario Optativo 1',                             alias:'Seminario 1',    area:'co',             color:'c-purple',  horas:'4hs',   requiere:['10mat+2talleres+PP1'] },
    { id:'c-seminario2', nombre:'Seminario Optativo 2',                             alias:'Seminario 2',    area:'co',             color:'c-purple',  horas:'4hs',   requiere:['10mat+2talleres+PP1'] },
    { id:'c-idioma_1',   nombre:'Idioma Nivel 1',                                   alias:'Idioma 1',       area:'co',             color:'c-gray',    horas:'4hs',   requiere:['CBC'] },
    { id:'c-idioma_2',   nombre:'Idioma Nivel 2',                                   alias:'Idioma 2',       area:'co',             color:'c-gray',    horas:'4hs',   requiere:['CBC'] },
    { id:'c-idioma_3',   nombre:'Idioma Nivel 3',                                   alias:'Idioma 3',       area:'co',             color:'c-gray',    horas:'4hs',   requiere:['CBC'] },
    { id:'c-idioma_libre',nombre:'Examen Libre de Idioma',                          alias:'Idioma Libre',   area:'co',             color:'c-gray',    horas:'-',     requiere:['CBC'] },
    { id:'c-tif',        nombre:'Taller de TIF + Trabajo Integrador Final',         alias:'TIF',            area:'co',             color:'c-purple',  horas:'-',     requiere:['c-co-espe1','c-co-espe2','c-seminario1','c-seminario2'] },
];

function openComuModal() {
  document.getElementById('comu-modal-corr').classList.add('open');
  document.body.style.overflow = 'hidden';
  buildComuMapa();
  buildComuTabla();
}
function switchComuTab(id) {
  document.querySelectorAll('.comu-modal-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.comu-tab-panel').forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('comu-tab-' + id).classList.add('active');
}
function closeComuModal() {
  document.getElementById('comu-modal-corr').classList.remove('open');
  document.body.style.overflow = '';
}
// Escape cubierto por listener global en script.js
// (también llama a closeComuModal si el modal está abierto)
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeComuModal(); });

// ── MAPA ──
const COMU_AREA_LABELS = {
  'CBC': 'CBC',
  'comunicacional': 'Área Comunicacional',
  'practica': 'Área Práctica',
  'cs-sociales': 'Ciencias Sociales',
  'problematicas': 'Área Problemáticas',
  'ppp': 'Práctica Pre-Prof. I',
  'co': 'Ciclo Orientado',
};

let comuMapaBuilt = false;
function buildComuMapa() {
  if (comuMapaBuilt) return;
  comuMapaBuilt = true;

  const container = document.getElementById('comu-mapa-flow');
  container.innerHTML = '';
  const V = '#1a7a2e', N = '#e85c1a', BL = '#111', WH = '#fff';

  const cs = 'border:1px solid #bbb;padding:8px 10px;font-size:.77rem;line-height:1.35;vertical-align:middle;text-align:center;';
  const csHdr = cs + 'font-weight:700;color:'+WH+';';

  // ── SECCIÓN 1: CICLO INICIAL ──────────────────────────────
  const s1 = document.createElement('div');
  s1.style.cssText = 'font-size:1.1rem;font-weight:900;letter-spacing:.05em;margin-bottom:10px;color:'+BL+';border-left:4px solid '+V+';padding-left:10px;';
  s1.textContent = 'CICLO INICIAL  —  todas las materias requieren CBC';
  container.appendChild(s1);

  const t = document.createElement('table');
  t.style.cssText = 'width:100%;border-collapse:collapse;margin-bottom:6px;table-layout:fixed;word-wrap:break-word;overflow-wrap:break-word;';

  // helper tr
  function tr(...cells) {
    const row = document.createElement('tr');
    cells.forEach(c => row.appendChild(c));
    return row;
  }
  // helper td
  function td(text, bg, color, rs, cs2, italic, rightCol) {
    const el = document.createElement(bg && (bg===V||bg===BL) ? 'th' : 'td');
    el.style.cssText = cs + (bg ? 'background:'+bg+';' : '') + (color ? 'color:'+color+';' : '');
    if (bg===V||bg===BL) { el.style.fontWeight='700'; el.style.color=WH; }
    if (rs) el.rowSpan = rs;
    if (cs2) el.colSpan = cs2;
    if (italic) el.style.fontStyle = 'italic';
    if (rightCol) {
      el.style.borderLeft = '3px solid #e85c1a';
      el.style.paddingTop = '14px';
      el.style.paddingBottom = '14px';
      el.style.lineHeight = '1.5';
    }
    el.innerHTML = text;
    return el;
  }

  // Fila header invisible para anchos
  const colgroup = document.createElement('colgroup');
  [13,13,13,13,13,13,22].forEach(w => {
    const col = document.createElement('col');
    col.style.width = w + '%';
    colgroup.appendChild(col);
  });
  t.appendChild(colgroup);

  // ÁREA COMUNICACIONAL – 2 filas
  t.appendChild(tr(
    td('Área Comunicacional', V, WH, 2),
    td('Teorías de la Comunicación'),
    td('Comunicación y Cultura'),
    td('La Investigación en Comunicación'),
    td('Ppales. Corrientes del Pensamiento Contemporáneo'),
    td(''),
    td('<strong>Práctica Pre-Profesional I</strong><br><small style="opacity:.8;">(PP1)</small><br><small style="opacity:.7;font-size:.7rem;">2 talleres + 4 materias CI<br>al menos 2 del Área Comunicacional</small>', null, null, 2, null, null, true)
  ));
  t.appendChild(tr(
    td('Semiótica'),
    td('Semiótica de los Medios'),
    td('Historia de los Medios'),
    td('Derecho a la Comunicación'),
    td('Políticas Públicas de Comunicación')
  ));

  // ÁREA PRÁCTICA
  t.appendChild(tr(
    td('Área Práctica', V, WH),
    td('Taller de Escritura'),
    td('Taller de Redacción y Géneros Periodísticos'),
    td('Taller Radial'),
    td('Taller Audiovisual'),
    td(''),
    td('<strong>Práctica Pre-Profesional II</strong><br><small style="opacity:.8;">(PP2)</small><br><small style="opacity:.7;font-size:.7rem;">2 asig. introductorias CO aprobadas</small>', null, null, null, null, null, true)
  ));

  // ÁREA CIENCIAS SOCIALES
  t.appendChild(tr(
    td('Área Ciencias Sociales', V, WH),
    td('Metodología y Técnicas de la Inv. Social'),
    td('Economía Política'),
    td('Antropología y Comunicación'),
    td('Historia Social General'),
    td('Historia Social Arg. y Latinoam.'),
    td('<strong>2 Seminarios Optativos</strong>', null, null, null, null, null, true)
  ));

  // ÁREA PROBLEMÁTICAS
  t.appendChild(tr(
    td('Área Problemáticas del Campo<br><small style="font-weight:400;font-size:.7rem;">Req: 7 materias + 1 taller · Aprobar 2</small>', BL, WH),
    td('Cultura Popular y Cultura de Masas'),
    td('Técnica, Cultura y Sociedad'),
    td('Cuerpo, Imagen y Sentido'),
    td('', null, null, null, 2),
    td('<strong>3 Niveles de un Idioma</strong>', null, null, null, null, null, true)
  ));

  const twrap = document.createElement('div');
  twrap.className = 'comu-mapa-flow'; // Para barra de scroll
  twrap.style.cssText = 'overflow-x:auto;margin-bottom:0;';
  twrap.appendChild(t);
  container.appendChild(twrap);

  // Nota + flecha CI → CO
  const nota1 = document.createElement('div');
  nota1.style.cssText = 'font-size:.76rem;color:#555;margin-bottom:16px;padding:8px 12px;background:#f9f9f9;border-radius:6px;border-left:3px solid '+N+';';
  nota1.innerHTML = '<strong>Para PP1:</strong> aprobá 2 talleres del Área Práctica + 4 materias del CI, incluyendo al menos 2 del Área Comunicacional.';
  container.appendChild(nota1);

  // ── FLECHA ──────────────────────────────────────────────────
  const flecha = document.createElement('div');
  flecha.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 24px;flex-wrap:wrap;font-size:.8rem;font-weight:700;letter-spacing:.05em;';
  flecha.innerHTML =
    mkChip('Ciclo Inicial completo<br><small style="font-weight:400">(10 mat + 2 talleres + PP1)</small>', BL) +
    '<span style="font-size:1.8rem;color:'+N+';">⟶</span>' +
    mkChip('Ciclo Orientado (CO)', N);
  container.appendChild(flecha);

  function mkChip(html, bg) {
    return '<span style="background:'+bg+';color:#fff;padding:8px 18px;border-radius:6px;line-height:1.4;text-align:center;display:inline-block;">'+html+'</span>';
  }

  // ── SECCIÓN 2: CICLO ORIENTADO ────────────────────────────
  const s2 = document.createElement('div');
  s2.style.cssText = 'font-size:1.1rem;font-weight:900;letter-spacing:.05em;margin-bottom:10px;color:'+BL+';border-left:4px solid '+N+';padding-left:10px;';
  s2.textContent = 'CICLO ORIENTADO (CO)  —  elegí uno de los tres';
  container.appendChild(s2);

  const coData = [
    {
      titulo: 'INTERVENCIÓN', 
      intro: ['Comunicación, Educación y Cultura','Estado, Democracia y Políticas de Comunicación *','Intervención Social y Comunicación','Planificación en Comunicación','Procesos Organizacionales y Comunicación'],
      aplicado: ['Comunicación Institucional y Corporativa','Comunicación y Cultura Comunitaria','Diseño Estratégico de la Comunicación en PP.PP.','Medios de Comunicación Comunitarios, Populares y Alternativos','Prácticas Comunicacionales en Entornos Educativos'],
      especif: ['Tecnologías Educativas','Legislación Comparada','Investigación-Acción Socio-Comunitaria'],
    },
    {
      titulo: 'PRODUCCIÓN',
      intro: ['Editorialidad y Estrategias de Comunicación','Elementos y Estructuras de la Expresión Audiovisual','Planificación y Gestión de Emprendimientos Comunicacionales','Técnicas de la Investigación en Opinión Pública *'],
      aplicado: ['Comercialización','Creatividad Publicitaria','Planificación de Medios','Taller de Realización Gráfica','Taller de Realización Radial','Taller de Realización Audiovisual','Taller de Investigación Periodística'],
      especif: ['Campañas Publicitarias','Diseño y Comunicación','La Narración en la Cultura Audiovisual','Periodismo, Política y Sociedad'],
    },
    {
      titulo: 'INVESTIGACIÓN',
      intro: ['Epistemología de la Comunicación','Psicología y Comunicación','Políticas de la Convergencia *','Teoría Social y Problemas de la Comunicación'],
      aplicado: ['Audiencias y Recepción','Discursos y Semiótica de Redes','Economía Política de la Comunicación','Espacio Público y Opinión','Estética y Comunicación','Políticas Culturales','Procesos Culturales'],
      especif: ['Historia del Arte y los Medios Masivos de Comunicación','Pantallas, Cultura y Educación en la Era Digital','Políticas Internacionales de Comunicación'],
    },
  ];

  // Tabla CO: filas = subcategorías, columnas = orientaciones
  const tco = document.createElement('table');
  tco.style.cssText = 'width:100%;border-collapse:collapse;margin-bottom:10px;table-layout:fixed;';

  const cgco = document.createElement('colgroup');
  [16, 28, 28, 28].forEach(w => {
    const col = document.createElement('col');
    col.style.width = w + '%';
    cgco.appendChild(col);
  });
  tco.appendChild(cgco);

  // Header orientaciones
  const hrow = document.createElement('tr');
  const seccionCell = document.createElement('th');
  seccionCell.style.cssText = cs + 'background:#f0f0f0;color:'+BL+';font-weight:700;';
  seccionCell.textContent = 'Sección';
  hrow.appendChild(seccionCell);
  coData.forEach(co => {
    const th = document.createElement('th');
    th.style.cssText = cs + 'background:'+V+';color:'+WH+';font-weight:900;font-size:.85rem;letter-spacing:.06em;';
    th.textContent = co.titulo;
    hrow.appendChild(th);
  });
  tco.appendChild(hrow);

  // Filas por sección
  const secciones = [
    { label: 'Asignaturas Introductorias (3)\nReq: 10 mat + 2 talleres + PP1', key: 'intro', bg: '#f5f9f5' },
    { label: 'Recorrido Aplicado (4) **', key: 'aplicado', bg: '#fff' },
    { label: 'Asignaturas Específicas (2)', key: 'especif', bg: '#f5f9f5' },
  ];

  secciones.forEach(sec => {
    const row = document.createElement('tr');
    const labelCell = document.createElement('td');
    labelCell.style.cssText = cs + 'font-weight:700;font-size:.73rem;background:#f0f0f0;color:'+BL+';line-height:1.4;';
    labelCell.textContent = sec.label;
    row.appendChild(labelCell);

    coData.forEach(co => {
      const cell2 = document.createElement('td');
      cell2.style.cssText = cs + 'text-align:left;vertical-align:top;padding:8px 10px;background:'+sec.bg+';';
      co[sec.key].forEach(item => {
        const li = document.createElement('div');
        li.style.cssText = 'font-size:.73rem;padding:3px 0 3px 8px;border-left:2px solid #ccc;margin-bottom:3px;line-height:1.3;color:#222;';
        li.textContent = '• ' + item;
        cell2.appendChild(li);
      });
      row.appendChild(cell2);
    });
    tco.appendChild(row);
  });

  // Fila PP2
  const pp2row = document.createElement('tr');
  const pp2label = document.createElement('td');
  pp2label.style.cssText = cs + 'font-weight:700;font-size:.73rem;background:#f0f0f0;';
  pp2label.textContent = 'PP2\nReq: 2 asig. introductorias CO';
  pp2row.appendChild(pp2label);
  const pp2cell = document.createElement('td');
  pp2cell.colSpan = 3;
  pp2cell.style.cssText = cs + 'text-align:left;font-size:.73rem;background:#fff8f5;';
  pp2cell.innerHTML = '<strong>Práctica Pre-Profesional II</strong> — Debés tener aprobadas 2 asignaturas introductorias del CO.';
  pp2row.appendChild(pp2cell);
  tco.appendChild(pp2row);

  const tcowrap = document.createElement('div');
  tcowrap.className = 'comu-mapa-flow'; // Reutilizamos la clase para la barra de scroll
  tcowrap.style.cssText = 'overflow-x:auto;margin-bottom:0;';
  tcowrap.appendChild(tco);
  container.appendChild(tcowrap);

  // Notas finales CO
  const notaFinal = document.createElement('div');
  notaFinal.style.cssText = 'font-size:.73rem;color:#666;line-height:1.6;padding:8px 12px;background:#f9f9f9;border-radius:6px;margin-top:4px;';
  notaFinal.innerHTML =
    '<strong>*</strong> Cualquier estudiante puede cursar estas materias aunque no sea su CO. &nbsp;|&nbsp; ' +
    '<strong>**</strong> Podés cursar 1 asignatura del recorrido aplicado y 1 específica de otro CO.';
  container.appendChild(notaFinal);
}

// ── TABLA ──
let comuTablaBuilt = false;
function buildComuTabla() {
  if (comuTablaBuilt) return;
  comuTablaBuilt = true;
  const tbody = document.getElementById('comu-corr-tbody');
  tbody.innerHTML = '';
  const areaLabel = {
    'comunicacional': 'Área Comunicacional',
    'practica': 'Área Práctica',
    'cs-sociales': 'Ciencias Sociales',
    'problematicas': 'Área Problemáticas',
    'ppp': 'Práctica Pre-Profesional',
    'co': 'Ciclo Orientado'
  };
  COMU_CORR_DATA.forEach(function(m) {
    var abre = COMU_CORR_DATA.filter(function(x){ return x.requiere.includes(m.id); });
    var tr = document.createElement('tr');

    var reqHtml = m.requiere.map(function(r) {
      if (r === 'CBC') return '<span class="comu-corr-badge">CBC completado</span>';
      if (r === '7mat+1taller') return '<span class="comu-corr-badge naranja">7 materias + 1 taller</span>';
      if (r === '10mat+2talleres+PP1') return '<span class="comu-corr-badge naranja">10 mat. + 2 talleres + PP1</span>';
      if (r === '2talleres+4mat') return '<span class="comu-corr-badge naranja">2 talleres + 4 mat. CI (2 del Área Comunicacional)</span>';
      var found = COMU_CORR_DATA.find(function(x){ return x.id === r; });
      return found
        ? '<span class="comu-corr-badge verde link" onclick="closeComuModal();goComuMateria(\'' + r.replace('c-','') + '\')">' + found.alias + '</span>'
        : '<span class="comu-corr-badge">' + r + '</span>';
    }).join(' ');

    var abreHtml = abre.length
      ? abre.map(function(x){ return '<span class="comu-corr-badge naranja">' + x.alias + '</span>'; }).join(' ')
      : '<span style="color:#ccc;font-size:.85rem">—</span>';

    tr.innerHTML =
      '<td><strong>' + m.nombre + '</strong><br><small style="color:#999">' + (areaLabel[m.area]||m.area) + '</small></td>' +
      '<td>' + reqHtml + '</td>' +
      '<td>' + abreHtml + '</td>';
    tbody.appendChild(tr);
  });
}


// ══ PDFs embebidos ══



function descargarMapa(event) {
  const isComu = document.getElementById('career-comu') &&
                 document.getElementById('career-comu').style.display !== 'none';
  const filename = isComu ? 'Mapa_Correlatividades_Comunicacion.pdf' : 'Mapa_Correlatividades_CienciaPolitica.pdf';
  
  if (typeof PDF_CP === 'undefined' || typeof PDF_COMU === 'undefined') {
    const btn = event.target.closest('button');
    if (btn) btn.textContent = 'Cargando PDF...';
    
    const script = document.createElement('script');
    script.src = '/pdfs.js';
    script.onload = function() {
      if (btn) btn.innerHTML = isComu ? 'Descargar Mapa (PDF) &darr;' : 'Descargar Mapa<br><small>Correlatividades (PDF)</small>';
      const url = isComu ? PDF_COMU : PDF_CP;
      const a = document.createElement('a');
      a.href = url; a.download = filename; a.click();
    };
    document.body.appendChild(script);
  } else {
    const url = isComu ? PDF_COMU : PDF_CP;
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
  }
}

buildComuGrid();

function goLogoClick() {
  const career = document.documentElement.getAttribute('data-career');
  if (career === 'rt') goRTHome(false);
  else if (career === 'comu') goComuHome(false);
  else goHome(false);
}
















