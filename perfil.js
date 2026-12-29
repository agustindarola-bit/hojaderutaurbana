import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, signOut, sendEmailVerification, reload } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

// Total de materias por carrera (para calcular el %)
const TOTAL_MATERIAS = Object.fromEntries(Object.keys(UrbanaAcademic.careers).map(career => [career, UrbanaAcademic.summary(career, []).total]));

const NOMBRES_CARRERA = {
  comu: "Comunicación",
  cp: "Ciencia Política",
  rt: "Relaciones del Trabajo"
};

// Rutas de las otras secciones del sitio (ajustar si los nombres reales difieren)
function rutaHerramienta(tool) {
  return UrbanaNavigation.toolURL(carreraActual || UrbanaState.getItem('hdr_last_career') || 'cp', tool);
}

let uidActual = null;
let usuarioAuth = null;
let carreraActual = null;
let progresoDatosActual = null;

let diccionarioMaterias = null;
async function obtenerNombresMaterias() {
  if (diccionarioMaterias) return diccionarioMaterias;
  diccionarioMaterias = {};
  const archivos = ['script.js', 'script-comu.js', 'script-rt.js'];
  for (const archivo of archivos) {
    try {
      const res = await fetch(archivo);
      const text = await res.text();
      const regex = /id\s*:\s*['"`]([^'"`]+)['"`],\s*nombre\s*:\s*['"`]((?:[^'"`\\]|\\.)*)['"`]/g;
      let match;
      while ((match = regex.exec(text)) !== null) {
        diccionarioMaterias[match[1]] = match[2];
      }
    } catch (e) { console.error(e); }
  }
  return diccionarioMaterias;
}

// Guarda la nota localmente; sync.js confirma el guardado en la cuenta.
async function guardarNota(uid, carrera, id, nota) {
  if(nota && (!Number.isFinite(Number(nota)) || Number(nota)<1 || Number(nota)>10)) {
    window.UrbanaProfileNotice?.('Ingresá una nota entre 1 y 10.');return;
  }
  try {
    const key = "notas_" + carrera;
    let notas = parseJSONSeguro(progresoDatosActual[key], {});
    if (nota) {
      notas[id] = Number(nota);
    } else {
      delete notas[id];
    }
    UrbanaState.setItem(key, JSON.stringify(notas));
    progresoDatosActual[key] = JSON.stringify(notas);
    window.UrbanaProfileNotice?.('Nota guardada en este dispositivo.');
  } catch (e) {
    console.error("Error al guardar nota", e);
    window.UrbanaProfileNotice?.('No pudimos guardar la nota. Volvé a intentarlo.');
  }
}

// Si no hay usuario logueado, mandamos al login
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  if (UrbanaState.activate(user.uid)) { window.location.reload(); return; }
  uidActual = user.uid;
  usuarioAuth = user;

  const banner = document.getElementById("verificacion-banner");
  if (!user.emailVerified) {
    banner.style.display = "";
  }

  pintarAvatar(user);

  let carreraUsuario = null;
  try { carreraUsuario = await cargarDatosPersonales(user.uid); }
  catch (_) {
    document.getElementById('perfil-subtitulo').textContent = 'No pudimos cargar tus datos personales. Recargá para reintentar.';
  }
  if (auth.currentUser?.uid !== user.uid) return;
  carreraActual = carreraUsuario;
  await cargarProgreso(user.uid, carreraUsuario);
  window.dispatchEvent(new CustomEvent('urbanaProfileReady',{detail:{career:carreraUsuario}}));
});

// ── Avatar (foto de Google o iniciales) ──
function pintarAvatar(user) {
  const avatarEl = document.getElementById("perfil-avatar");
  if (user.photoURL) {
    avatarEl.innerHTML = `<img src="${user.photoURL}" alt="Foto de perfil">`;
    return;
  }
  // Se completa con iniciales una vez que tengamos nombre/apellido cargados
  avatarEl.dataset.pendiente = "true";
}

function actualizarInicialesAvatar(nombre, apellido) {
  const avatarEl = document.getElementById("perfil-avatar");
  if (avatarEl.dataset.pendiente !== "true") return; // ya tiene foto de Google
  const inicial1 = (nombre || "").trim().charAt(0).toUpperCase();
  const inicial2 = (apellido || "").trim().charAt(0).toUpperCase();
  avatarEl.textContent = (inicial1 + inicial2) || "?";
}

document.getElementById("reenviar-verificacion-btn").addEventListener("click", async () => {
  const btn = document.getElementById("reenviar-verificacion-btn");
  btn.disabled = true;
  btn.textContent = "Enviando...";

  try {
    await sendEmailVerification(usuarioAuth);
    btn.textContent = "¡Mail enviado!";
  } catch (error) {
    console.error("Error al reenviar verificación:", error);
    btn.textContent = "No se pudo enviar, probá de nuevo";
    btn.disabled = false;
  }
});

document.getElementById("ya-verifique-btn").addEventListener("click", async () => {
  const btn = document.getElementById("ya-verifique-btn");
  const textoOriginal = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Comprobando...";

  try {
    await reload(usuarioAuth);
    if (usuarioAuth.emailVerified) {
      document.getElementById("verificacion-banner").style.display = "none";
    } else {
      btn.textContent = "Todavía no verificaste, probá de nuevo";
    }
  } catch (error) {
    console.error("Error al comprobar verificación:", error);
    btn.textContent = "No se pudo comprobar, probá de nuevo";
  } finally {
    btn.disabled = false;
    if (usuarioAuth.emailVerified) btn.textContent = textoOriginal;
  }
});

async function cargarDatosPersonales(uid) {
  const snap = await getDoc(doc(db, "usuarios", uid));
  if (!snap.exists()) {
    document.getElementById('perfil-email').textContent = usuarioAuth.email || '';
    document.getElementById('perfil-nombre').textContent = usuarioAuth.displayName || '';
    document.getElementById('perfil-incompleto-banner').style.display = '';
    return null;
  }

  const datos = snap.data();
  document.getElementById("perfil-nombre").textContent = datos.nombre || "";
  document.getElementById("perfil-apellido").textContent = datos.apellido || "";
  document.getElementById("perfil-carrera").textContent = NOMBRES_CARRERA[datos.carrera] || datos.carrera || "Sin especificar";
  document.getElementById("perfil-email").textContent = datos.email || usuarioAuth.email || "";
  document.getElementById("perfil-celular").textContent = datos.celular || "Sin especificar";
  document.getElementById("perfil-anio").textContent = datos.anioIngreso || "Sin especificar";

  document.getElementById("perfil-subtitulo").textContent =
    datos.carrera ? `${NOMBRES_CARRERA[datos.carrera] || datos.carrera} · desde ${datos.anioIngreso || "?"}` : "";

  actualizarInicialesAvatar(datos.nombre, datos.apellido);

  // Mostrar banner si faltan datos clave (usuarios que entraron con Google)
  if (!datos.carrera || !datos.celular) {
    const banner = document.getElementById("perfil-incompleto-banner");
    if (banner) banner.style.display = "";
  }

  return datos.carrera || null;
}

async function cargarProgreso(uid, carreraUsuario) {
  if (UrbanaState.scope !== 'user:' + uid) return;
  const datos = {};
  UrbanaState.keys.forEach(key => { const value = UrbanaState.getItem(key); if (value !== null) datos[key] = value; });
  progresoDatosActual = datos;

  const nombres = await obtenerNombresMaterias();

  // Solo miramos la carrera con la que se registró el usuario
  const carreras = carreraUsuario ? [carreraUsuario] : [];

  // ── 1. Progreso (materias aprobadas, %, hitos y detalle) ──
  const contenedorProgreso = document.getElementById("perfil-progreso-texto");
  contenedorProgreso.innerHTML = "";

  if (carreras.length === 0) {
    contenedorProgreso.appendChild(crearEmptyState({
      icono: "🎓",
      texto: "Elegí tu carrera en \"Mis datos\" para ver tu progreso.",
      cta: null
    }));
  }

  carreras.forEach((carrera) => {
    const { aprobadasCount, idsAprobadas, extra } = calcularAprobadas(datos, carrera);
    const total = TOTAL_MATERIAS[carrera];
    const porcentaje = total ? Math.round((aprobadasCount / total) * 100) : 0;
    const restantes = Math.max(total - aprobadasCount, 0);

    const bloque = document.createElement("div");
    bloque.className = "progreso-item";
    bloque.innerHTML = `
      <div class="progreso-header-row">
        <div class="progreso-header" style="flex:1;">
          <span class="progreso-carrera">${NOMBRES_CARRERA[carrera]}</span>
          <span class="progreso-cifra">${aprobadasCount} de ${total} (${porcentaje}%)</span>
        </div>
      </div>
      <div class="progreso-bar"><div class="progreso-fill" data-target="${porcentaje}" style="background:${colorProgreso(porcentaje)}"></div></div>
      <div class="progreso-hitos">
        <span class="progreso-hito" data-hito="25">25%</span>
        <span class="progreso-hito" data-hito="50">50%</span>
        <span class="progreso-hito" data-hito="75">75%</span>
        <span class="progreso-hito" data-hito="100">100%</span>
      </div>
      <p class="progreso-restantes">${restantes > 0 ? `Te quedan ${restantes} materias.` : "¡Completaste las materias incluidas en este cálculo!"}</p>
      <p class="progreso-restantes">${UrbanaAcademic.careers[carrera].note} <a href="https://www.sociales.uba.ar/wp-content/blogs.dir/219/files/2025/05/Promedio-historico-y-porcentaje-de-materias.pdf" target="_blank" rel="noopener">Ver composición oficial del plan</a></p>
      ${extra ? '<p class="progreso-restantes">Marcaste opciones adicionales: para el avance cuentan como máximo 3 de Ciencias Sociales y 2 de Problemáticas.</p>' : ''}
      <div class="progreso-medallas"></div>
      <div class="materias-lista"></div>
    `;

    // Hitos alcanzados
    bloque.querySelectorAll(".progreso-hito").forEach((el) => {
      if (porcentaje >= Number(el.dataset.hito)) el.classList.add("alcanzado");
    });

    // Medallas
    const medallasEl = bloque.querySelector(".progreso-medallas");
    [25, 50, 75, 100].forEach((hito) => {
      const m = document.createElement("span");
      m.className = "medalla" + (porcentaje >= hito ? " ganada" : "");
      m.textContent = hito === 100 ? "🏆 Materias completadas" : `🔥 ${hito}%`;
      medallasEl.appendChild(m);
    });

    // Detalle de materias
    const listaEl = bloque.querySelector(".materias-lista");
    if (idsAprobadas.length > 0) {
      const notasCarrera = parseJSONSeguro(datos["notas_" + carrera], {});
      let suma = 0;
      let cant = 0;

      listaEl.innerHTML = idsAprobadas.map((id) => {
        const nombreStr = nombres[id] || UrbanaAcademic.label(carrera, id) || id;
        const nota = notasCarrera[id] || "";
        if (nota) {
          suma += Number(nota);
          cant++;
        }
        return `
        <div class="materia-check">
          <div style="display:flex; align-items:center; gap:0.6rem; flex:1;">
            <input type="checkbox" id="materia-${carrera}-${id}" checked data-carrera="${carrera}" data-id="${id}">
            <label for="materia-${carrera}-${id}">${escapeHtml(nombreStr)}</label>
          </div>
          <input type="number" class="nota-input" aria-label="Nota de ${escapeHtml(nombreStr)}" placeholder="Nota" min="1" max="10" data-carrera="${carrera}" data-id="${id}" value="${nota}">
        </div>
        `;
      }).join("");

      const promedioHtml = cant > 0 
        ? `<div class="promedio-box">Promedio actual: <strong>${(suma / cant).toFixed(2)}</strong></div>`
        : `<div class="promedio-box">Aún no cargaste notas para calcular tu promedio.</div>`;
      listaEl.insertAdjacentHTML("beforeend", promedioHtml);

      listaEl.querySelectorAll("input[type=checkbox]").forEach((chk) => {
        chk.addEventListener("change", async (e) => {
          await desmarcarMateria(uid, e.target.dataset.carrera, e.target.dataset.id);
        });
      });
      listaEl.querySelectorAll(".nota-input").forEach((inp) => {
        inp.addEventListener("change", async (e) => {
          await guardarNota(uid, e.target.dataset.carrera, e.target.dataset.id, e.target.value);
          await cargarProgreso(uid, carreraActual);
        });
      });
    }

    const details=document.createElement('details');details.className='profile-approved';
    const summary=document.createElement('summary');summary.textContent='Ver materias aprobadas y notas ('+idsAprobadas.length+')';
    const list= bloque.querySelector('.materias-lista');details.append(summary,list);bloque.append(details);
    bloque.querySelector('.progreso-fill').style.setProperty('--profile-progress',porcentaje+'%');
    contenedorProgreso.appendChild(bloque);
  });

  if (contenedorProgreso.children.length === 0) {
    contenedorProgreso.appendChild(crearEmptyState({
      icono: "📚",
      texto: "Todavía no marcaste materias aprobadas.",
      cta: { texto: "Marcar mis materias aprobadas", href: rutaHerramienta('progreso') }
    }));
  }

  // Animar barras al valor real (siguiente frame para que la transición se vea)
  requestAnimationFrame(() => {
    document.querySelectorAll(".progreso-fill").forEach((barra) => {
      barra.classList.add("animar");
      barra.style.width = barra.dataset.target + "%";
    });
  });

  // ── 2. Dónde curso (grilla semanal por día/aula) ──
  const comisiones = UrbanaAccountTools.blocks(datos["selectedComisiones"]).filter(c=>c.carrera===carreraUsuario);
  pintarDondeCurso(comisiones);

  // ── 4. Resumen del planificador de carrera (roadmap) ──
  let roadmapHTML = "";
  carreras.forEach((carrera) => {
    const key = carrera === "cp" ? "hdr_roadmap_board" : (carrera === "rt" ? "hdr_rt_roadmap_board" : "hdr_comu_roadmap_board");
    const raw = datos[key];
    if (!raw) return;

    const board = parseJSONSeguro(raw, {});
    const cuatrisConMaterias = Object.entries(board).filter(
      ([, materias]) => Array.isArray(materias) && materias.length > 0
    );

    if (cuatrisConMaterias.length === 0) return;

    roadmapHTML += `<p class="roadmap-carrera">${NOMBRES_CARRERA[carrera]}</p><div class="roadmap-chips">`;
    cuatrisConMaterias.forEach(([cuatri, materias]) => {
      const num = cuatri.replace("cuatri-", "");
      roadmapHTML += `<span class="chip chip-cuatri">Cuatri ${num}: ${materias.length} materia(s)</span>`;
    });
    roadmapHTML += "</div>";
  });

  const contenedorRoadmap = document.getElementById("perfil-roadmap");
  if (roadmapHTML) {
    contenedorRoadmap.innerHTML = roadmapHTML + `<a class="perfil-acceso-rapido" href="${rutaHerramienta('roadmap')}">Ver mi plan de carrera →</a>`;
  } else {
    contenedorRoadmap.innerHTML = "";
    contenedorRoadmap.appendChild(crearEmptyState({
      icono: "🗺️",
      texto: "Todavía no armaste tu planificador de carrera.",
      cta: { texto: "Armar mi plan de carrera", href: rutaHerramienta('roadmap') }
    }));
  }
}

// Calcula cantidad de aprobadas + lista de ids, según la carrera
function calcularAprobadas(datos, carrera) {
  return UrbanaAcademic.fromStored(carrera, datos);
}

// Destilda una materia y conserva el cambio local hasta sincronizarlo.
async function desmarcarMateria(uid, carrera, id) {
  const key=carrera==='rt'?'rtCalcState':carrera==='cp'?'hdr_cp_approved':'hdr_comu_approved';
  const before=UrbanaState.getItem(key);
  try {
    if (carrera === "rt") {
      const estado = parseJSONSeguro(progresoDatosActual["rtCalcState"], {});
      estado[id] = false;
      progresoDatosActual["rtCalcState"] = JSON.stringify(estado);
      UrbanaState.setItem('rtCalcState', JSON.stringify(estado));
    } else {
      const key = carrera === "cp" ? "hdr_cp_approved" : "hdr_comu_approved";
      let lista = parseJSONSeguro(progresoDatosActual[key], []);
      lista = lista.filter((m) => String(m) !== String(id));
      progresoDatosActual[key] = JSON.stringify(lista);
      UrbanaState.setItem(key, JSON.stringify(lista));
    }
    // Recalculamos toda la sección de progreso para reflejar el cambio
    await cargarProgreso(uid, carreraActual);
    const after=UrbanaState.getItem(key);
    window.UrbanaEveryday?.notify('Materia quitada de tus aprobadas.',window.UrbanaEveryday.undo(key,before,after,()=>cargarProgreso(uid,carreraActual)));
  } catch (error) {
    console.error("Error al actualizar materia:", error);
    window.UrbanaProfileNotice?.('No pudimos guardar el cambio. Volvé a intentarlo.');
  }
}

// Color de la barra según el % (naranja → verde)
function colorProgreso(porcentaje) {
  if (porcentaje >= 100) return "linear-gradient(90deg, var(--verde) 0%, var(--verde-claro) 100%)";
  if (porcentaje >= 50) return "linear-gradient(90deg, #c98a1a 0%, var(--verde) 100%)";
  return "linear-gradient(90deg, var(--naranja) 0%, #c98a1a 100%)";
}

// Arma un empty state con ícono, texto y CTA opcional
function crearEmptyState({ icono, texto, cta }) {
  const div = document.createElement("div");
  div.className = "perfil-empty";
  div.innerHTML = `
    <span class="perfil-empty-icono">${icono}</span>
    <p>${texto}</p>
    ${cta ? `<a class="perfil-empty-btn" href="${cta.href}">${cta.texto}</a>` : ""}
  `;
  return div;
}

// ── Dónde curso: agrupa las comisiones por día y arma una grilla ──
const ORDEN_DIAS = ["lunes", "martes", "miércoles", "miercoles", "jueves", "viernes", "sábado", "sabado", "domingo"];

function renderDondeCursoPeriodo(comisiones, titulo) {
  const wrap = document.createElement("div");
  wrap.className = "donde-curso-periodo";
  if (titulo) {
    const h = document.createElement("h3");
    h.className = "donde-curso-period-title";
    h.textContent = titulo;
    wrap.appendChild(h);
  }

  // Agrupar por día
  const porDia = {};
  comisiones.forEach((c) => {
    const dia = c.dia || "Sin día";
    if (!porDia[dia]) porDia[dia] = [];
    porDia[dia].push(c);
  });

  // Ordenar días según orden habitual de semana, y el resto al final
  const dias = Object.keys(porDia).sort((a, b) => {
    const ia = ORDEN_DIAS.indexOf(a.toLowerCase());
    const ib = ORDEN_DIAS.indexOf(b.toLowerCase());
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  const grid = document.createElement("div");
  grid.className = "donde-curso-grid";
  const todayStr = UrbanaCalendar.today();

  dias.forEach((dia) => {
    const clases = porDia[dia].slice().sort((a, b) => (a.inicio || "").localeCompare(b.inicio || ""));
    const col = document.createElement("div");
    col.className = "donde-curso-dia";

    let clasesHtml = clases.map((c) => {
      let calendarLink = null;
      let calendarFallback = 'Fecha u horario por confirmar';
      const periodId = c.periodo === 'verano-2027' ? 'verano-27' : '2c-cursada';
      const exactPeriod = UrbanaCalendar.events.find((e) => e.id === periodId);
      if (exactPeriod && exactPeriod.end < todayStr) {
        calendarFallback = 'Cursada finalizada';
      } else {
        try {
          const period = UrbanaScheduleCalendar.defaults(UrbanaCalendar.events, todayStr, periodId);
          calendarLink = UrbanaScheduleCalendar.google(UrbanaScheduleCalendar.event(c, period.start, period.end));
        } catch (_) {}
      }
      const summerTag = c.periodo === 'verano-2027' ? '<span class="verano-profile-tag">Verano 2027</span> ' : '';
      return `
      <div class="donde-curso-clase">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 0.3rem;">
          <p class="donde-curso-hora">${escapeHtml(c.inicio)}–${escapeHtml(c.fin)}</p>
          ${calendarLink ? `<a href="${escapeHtml(calendarLink)}" target="_blank" rel="noopener" class="donde-curso-add-btn" title="Revisar y guardar esta clase en Google Calendar">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google">
            Google Calendar
          </a>` : `<span class="donde-curso-aula">${calendarFallback}</span>`}
        </div>
        <p class="donde-curso-materia">${summerTag}${escapeHtml(c.materia)}</p>
        <p class="donde-curso-aula">${c.aula ? 'Aula '+escapeHtml(c.aula) : 'Aula por confirmar'}</p>
      </div>
      `;
    }).join("");

    col.innerHTML = `<h3>${escapeHtml(dia)}</h3>` + clasesHtml;
    grid.appendChild(col);
  });

  wrap.appendChild(grid);
  return wrap;
}

function pintarDondeCurso(comisiones) {
  const contenedor = document.getElementById("perfil-donde-curso");
  contenedor.innerHTML = "";

  if (!comisiones || comisiones.length === 0) {
    contenedor.appendChild(crearEmptyState({
      icono: "📍",
      texto: "Armá tu horario en el planificador para ver acá dónde cursás cada día.",
      cta: { texto: "Ir al planificador", href: rutaHerramienta('planificador') }
    }));
    return;
  }

  const verano = comisiones.filter((c) => c.periodo === 'verano-2027');
  const regular = comisiones.filter((c) => c.periodo !== 'verano-2027');
  const both = verano.length > 0 && regular.length > 0;

  if (verano.length > 0) {
    contenedor.appendChild(renderDondeCursoPeriodo(verano, both ? 'Verano 2027' : ''));
  }
  if (regular.length > 0) {
    contenedor.appendChild(renderDondeCursoPeriodo(regular, both ? '2º cuatrimestre 2026' : ''));
  }

  contenedor.insertAdjacentHTML("beforeend", `<a class="perfil-acceso-rapido" style="margin-top:1.2rem; display:inline-block;" href="${rutaHerramienta('planificador')}">Editar en el planificador →</a>`);
}

// ── Logout con confirmación ──
const modalOverlay = document.getElementById("confirm-modal");

document.getElementById("perfil-logout-btn").addEventListener("click", () => {
  modalOverlay.style.display = "flex";
});

document.getElementById("confirm-logout-no").addEventListener("click", () => {
  modalOverlay.style.display = "none";
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.style.display = "none";
});

document.getElementById("confirm-logout-si").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

// ── Edición de datos personales (nombre, apellido, celular, carrera, año) ──
const datosVista = document.getElementById("datos-vista");
const datosEdicion = document.getElementById("datos-edicion");
const edicionMsg = document.getElementById("perfil-edicion-msg");
const guardarBtn = document.getElementById("perfil-guardar-btn");

const campoNombre = document.getElementById("edit-nombre");
const campoApellido = document.getElementById("edit-apellido");
const campoCelular = document.getElementById("edit-celular");
const campoAnio = document.getElementById("edit-anio");
const campoCarrera = document.getElementById("edit-carrera");

function abrirEdicionDatos(focusTarget) {
  // Precargar valores actuales
  campoNombre.value = document.getElementById("perfil-nombre").textContent;
  campoApellido.value = document.getElementById("perfil-apellido").textContent;
  campoCelular.value = document.getElementById("perfil-celular").textContent.replace("Sin especificar", "");
  campoAnio.value = document.getElementById("perfil-anio").textContent.replace("Sin especificar", "");

  // Precargar select de carrera
  const carreraTexto = document.getElementById("perfil-carrera").textContent;
  const carreraInverso = Object.entries(NOMBRES_CARRERA).find(([k, v]) => v === carreraTexto);
  campoCarrera.value = carreraInverso ? carreraInverso[0] : "";

  limpiarValidacion();
  edicionMsg.textContent = "";
  datosVista.style.display = "none";
  datosEdicion.style.display = "";
  (focusTarget || campoNombre).focus();
}

document.getElementById("perfil-editar-btn").addEventListener("click", () => abrirEdicionDatos(campoNombre));

window.completarPerfilAhora = () => {
  abrirEdicionDatos(!campoCarrera.value ? campoCarrera : campoCelular);
  document.getElementById("datos-personales")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

document.getElementById("perfil-cancelar-btn").addEventListener("click", () => {
  datosEdicion.style.display = "none";
  datosVista.style.display = "";
  document.getElementById('perfil-editar-btn').focus();
});

// ── Validación en vivo ──
function limpiarValidacion() {
  ["nombre", "apellido", "anio", "celular", "carrera"].forEach((campo) => {
    const el = document.getElementById(`err-${campo}`);
    if (el) el.textContent = "";
  });
  [campoNombre, campoApellido, campoAnio, campoCelular, campoCarrera].forEach((el) => {
    el.classList.remove("campo-invalido", "campo-valido");
  });
  guardarBtn.disabled = false;
}

function marcarCampo(input, errorId, mensaje) {
  const errorEl = document.getElementById(errorId);
  if (mensaje) {
    input.classList.add("campo-invalido");
    input.classList.remove("campo-valido");
    if (errorEl) errorEl.textContent = mensaje;
    return false;
  }
  input.classList.remove("campo-invalido");
  input.classList.add("campo-valido");
  if (errorEl) errorEl.textContent = "";
  return true;
}

function validarFormulario() {
  const okNombre = marcarCampo(campoNombre, "err-nombre", campoNombre.value.trim() ? "" : "Ingresá tu nombre.");
  const okApellido = marcarCampo(campoApellido, "err-apellido", campoApellido.value.trim() ? "" : "Ingresá tu apellido.");
  const okCarrera = marcarCampo(campoCarrera, "err-carrera", campoCarrera.value ? "" : "Elegí tu carrera.");

  const anio = campoAnio.value.trim();
  const anioNum = Number(anio);
  const okAnio = marcarCampo(
    campoAnio, "err-anio",
    !anio || (anioNum >= 2000 && anioNum <= 2030) ? "" : "Ingresá un año entre 2000 y 2030."
  );

  const celular = campoCelular.value.trim();
  const okCelular = marcarCampo(
    campoCelular, "err-celular",
    !celular || validarCelular(celular) ? "" : "Ingresá un celular argentino válido (ej: 011 1234-5678)"
  );

  const todoOk = okNombre && okApellido && okCarrera && okAnio && okCelular;
  guardarBtn.disabled = !todoOk;
  return todoOk;
}

[campoNombre, campoApellido, campoAnio, campoCelular].forEach((input) => {
  input.addEventListener("input", validarFormulario);
});
campoCarrera.addEventListener("change", validarFormulario);

document.getElementById("perfil-guardar-btn").addEventListener("click", async () => {
  if (!validarFormulario()) {
    edicionMsg.style.color = "#b91c1c";
    edicionMsg.textContent = "Revisá los campos marcados en rojo.";
    return;
  }

  const nombre = campoNombre.value.trim();
  const apellido = campoApellido.value.trim();
  const celular = campoCelular.value.trim();
  const carrera = document.getElementById("edit-carrera").value;
  const anioIngreso = campoAnio.value.trim();

  guardarBtn.disabled = true;
  const textoOriginal = guardarBtn.textContent;
  guardarBtn.textContent = "Guardando...";

  try {
    const dataToSave = { nombre, apellido, celular, email: usuarioAuth.email || '' };
    if (carrera) dataToSave.carrera = carrera;
    if (anioIngreso) dataToSave.anioIngreso = Number(anioIngreso);

    await setDoc(doc(db, "usuarios", uidActual), dataToSave, { merge: true });

    document.getElementById("perfil-nombre").textContent = nombre;
    document.getElementById("perfil-apellido").textContent = apellido;
    document.getElementById("perfil-celular").textContent = celular || "Sin especificar";
    document.getElementById("perfil-anio").textContent = anioIngreso || "Sin especificar";
    if (carrera) document.getElementById("perfil-carrera").textContent = NOMBRES_CARRERA[carrera] || carrera;

    document.getElementById("perfil-subtitulo").textContent =
      carrera ? `${NOMBRES_CARRERA[carrera] || carrera} · desde ${anioIngreso || "?"}` : "";

    delete document.getElementById("perfil-avatar").dataset.pendiente;
    document.getElementById("perfil-avatar").dataset.pendiente = "true";
    actualizarInicialesAvatar(nombre, apellido);

    // Ocultar banner de perfil incompleto si ya completaron todo
    if (carrera && celular) {
      const banner = document.getElementById("perfil-incompleto-banner");
      if (banner) banner.style.display = "none";
    }

    // Si cambió la carrera, recargamos el progreso con la nueva carrera
    if (carrera && carrera !== carreraActual) {
      carreraActual = carrera;
      await cargarProgreso(uidActual, carreraActual);
      window.dispatchEvent(new CustomEvent('urbanaProfileReady',{detail:{career:carreraActual}}));
    }

    datosEdicion.style.display = "none";
    datosVista.style.display = "";
    window.UrbanaProfileNotice?.('Tus datos se guardaron en tu cuenta.');
    document.getElementById('perfil-editar-btn').focus();
  } catch (error) {
    console.error("Error al actualizar datos:", error);
    edicionMsg.style.color = "#b91c1c";
    edicionMsg.textContent = "No pudimos guardar los cambios. Intentá de nuevo.";
  } finally {
    guardarBtn.disabled = false;
    guardarBtn.textContent = textoOriginal;
  }
});

// ── Utilidades ──
function escapeHtml(str) {
  if (str === undefined || str === null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseJSONSeguro(raw, valorPorDefecto) {
  if (!raw) return valorPorDefecto;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return valorPorDefecto;
  }
}

function validarCelular(celular) {
  let limpio = celular.replace(/[\s\-()]/g, "");
  limpio = limpio.replace(/^\+/, "");
  limpio = limpio.replace(/^54/, "");
  limpio = limpio.replace(/^9/, "");
  limpio = limpio.replace(/^0/, "");
  return /^\d{8,10}$/.test(limpio);
}

