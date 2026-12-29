import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword, updateProfile, onAuthStateChanged, sendEmailVerification, signOut, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const GOOGLE_BTN_HTML = '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Continuar con Google';

let authBusy = false;
const pendingKey = 'urbana:pending-registration';
function recordRegistration() {
  if (!window.UrbanaAccountTools) return;
  const source = new URLSearchParams(window.location.search || '').get('origen') || 'general';
  window.UrbanaAccountTools.metric(localStorage, 'registered', source);
}
function carryGuestProgress(user) {
  if (!document.getElementById('carry-progress')?.checked) return '';
  try { window.UrbanaState?.importGuestForRegistration(user.uid); return ''; }
  catch (_) { return ' No pudimos incorporar el progreso de este dispositivo. Conservamos la copia anterior; podés recuperarla desde la página de la carrera.'; }
}
function setBusy(value) {
  authBusy = value;
  document.querySelectorAll('#btn-google, #registro-form button[type="submit"], #google-complete-form button[type="submit"]').forEach(button => { button.disabled = value; });
}
function showGoogleCompleteScreen(user) {
  const choice = document.getElementById("choice-screen");
  const emailForm = document.getElementById("form-screen");
  const googleScreen = document.getElementById("google-complete-screen");
  if (choice) choice.style.display = "none";
  if (emailForm) emailForm.classList.remove("visible");
  if (googleScreen) googleScreen.classList.add("visible");

  const partes = (user?.displayName || "").trim().split(/\s+/).filter(Boolean);
  const gNombre = document.getElementById("google-nombre");
  const gApellido = document.getElementById("google-apellido");
  if (gNombre && !gNombre.value) gNombre.value = partes[0] || "";
  if (gApellido && !gApellido.value) gApellido.value = partes.slice(1).join(" ") || "";
}
// Navegacion entre pantallas
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn-show-form").addEventListener("click", () => {
    document.getElementById("choice-screen").style.display = "none";
    document.getElementById("form-screen").classList.add("visible");
  });
  document.getElementById("btn-back").addEventListener("click", () => {
    document.getElementById("form-screen").classList.remove("visible");
    document.getElementById("choice-screen").style.display = "flex";
  });
  document.getElementById("btn-google-cancel")?.addEventListener("click", async () => {
    sessionStorage.removeItem(pendingKey);
    try { await signOut(auth); } catch (_) {}
    document.getElementById("google-complete-screen")?.classList.remove("visible");
    const choice = document.getElementById("choice-screen");
    if (choice) choice.style.display = "flex";
  });
});

// Si ya hay sesión activa, redirige salvo que falte completar datos de Google
onAuthStateChanged(auth, async (user) => {
  if (!user || authBusy) return;
  let pending = null;
  try { pending = JSON.parse(sessionStorage.getItem(pendingKey) || 'null'); } catch (_) {}
  if (pending && pending.uid === user.uid && pending.provider === 'google') {
    try {
      const snap = await getDoc(doc(db, "usuarios", user.uid));
      if (!snap.exists()) {
        showGoogleCompleteScreen(user);
        return;
      }
      sessionStorage.removeItem(pendingKey);
    } catch (_) {
      showGoogleCompleteScreen(user);
      return;
    }
  }
  if (!sessionStorage.getItem(pendingKey)) {
    window.location.href = "perfil.html";
  }
});

document.getElementById("registro-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (authBusy) return;

  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();
  const carrera = document.getElementById("carrera").value.trim();
  const anioIngreso = document.getElementById("anioIngreso").value;
  const celular = document.getElementById("celular").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmarPassword = document.getElementById("confirmarPassword").value;
  const errorMsg = document.getElementById("error-msg");
  const submitBtn = e.target.querySelector("button[type='submit']");

  errorMsg.style.color = "red";
  errorMsg.textContent = "";

  if (password !== confirmarPassword) {
    errorMsg.textContent = "Las contraseñas no coinciden";
    return;
  }

  if (!validarCelular(celular)) {
    errorMsg.textContent = "Ingresá un celular argentino válido (con código de área, ej: 011 1234-5678 o +54 9 351 123-4567)";
    return;
  }

  const textoOriginalBtn = submitBtn.textContent;
  setBusy(true);
  submitBtn.textContent = "Registrando...";

  try {
    let user = auth.currentUser;
    const pending = JSON.parse(sessionStorage.getItem(pendingKey) || 'null');
    if (!user || !pending || pending.uid !== user.uid) {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      user = userCredential.user;
    }
    sessionStorage.setItem(pendingKey, JSON.stringify({ uid: user.uid }));
    if ((user.email || '').toLowerCase() !== email.toLowerCase()) {
      errorMsg.textContent = 'Tu cuenta se creó con otro email. Usá ese email para completar el perfil.';
      return;
    }

    await updateProfile(user, { displayName: `${nombre} ${apellido}` });

    await setDoc(doc(db, "usuarios", user.uid), {
      nombre,
      apellido,
      carrera,
      anioIngreso: Number(anioIngreso),
      celular,
      email: user.email,
      fechaRegistro: new Date().toISOString()
    });

    let verificationSent = false;
    try {
      await sendEmailVerification(user);
      verificationSent = true;
    } catch (verifError) {
      console.error("Error al enviar mail de verificación:", verifError);
    }

    const progressNotice = carryGuestProgress(user);
    sessionStorage.removeItem(pendingKey);
    recordRegistration();
    alert((verificationSent ? '¡Registro exitoso! Te enviamos un mail para verificar tu cuenta.' : 'Tu cuenta se creó. No pudimos enviar la verificación; podés reintentarlo desde tu perfil.') + progressNotice);
    window.location.href = 'perfil.html';

  } catch (error) {
    errorMsg.textContent = sessionStorage.getItem(pendingKey)
      ? 'Tu cuenta ya se creó, pero falta guardar el perfil. Revisá tu conexión y volvé a tocar Registrarme con los mismos datos.'
      : traducirError(error.code);
  } finally {
    setBusy(false);
    submitBtn.textContent = textoOriginalBtn;
  }
});

// Valida números argentinos: acepta con/sin +54, con/sin 9, con/sin 0 inicial,
// con o sin espacios/guiones/paréntesis. Ej válidos:
// "011 1234-5678", "1123456789", "+54 9 351 123-4567", "0351 15-123456"
function validarCelular(celular) {
  let limpio = celular.replace(/[\s\-()]/g, "");
  limpio = limpio.replace(/^\+/, "");
  limpio = limpio.replace(/^54/, "");
  limpio = limpio.replace(/^9/, "");
  limpio = limpio.replace(/^0/, "");
  return /^\d{8,10}$/.test(limpio);
}

function traducirError(code) {
  const errores = {
    "auth/email-already-in-use": "Ese email ya está registrado",
    "auth/invalid-email": "Email inválido",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres",
    "auth/missing-password": "Ingresá una contraseña",
    "auth/operation-not-allowed": "El registro con email y contraseña no está habilitado",
    "auth/too-many-requests": "Demasiados intentos. Esperá un momento e intentá de nuevo",
    "auth/network-request-failed": "Error de conexión. Revisá tu internet e intentá de nuevo",
    "auth/internal-error": "Ocurrió un error interno. Intentá de nuevo",
    "auth/user-disabled": "Esta cuenta fue deshabilitada"
  };
  return errores[code] || "Error al registrarse. Intentá de nuevo.";
}
// ── Google Sign-In ──
const googleProviderReg = new GoogleAuthProvider();

document.getElementById("btn-google").addEventListener("click", async () => {
  if (authBusy) return;
  setBusy(true);
  const btn = document.getElementById("btn-google");
  const errorMsg = document.getElementById("error-msg-choice") || document.getElementById("error-msg");
  btn.disabled = true;
  btn.textContent = "Conectando...";
  errorMsg.textContent = "";
  try {
    const result = await signInWithPopup(auth, googleProviderReg);
    const user = result.user;
    const ref = doc(db, "usuarios", user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      sessionStorage.setItem(pendingKey, JSON.stringify({ uid: user.uid, provider: 'google' }));
      setBusy(false);
      btn.innerHTML = GOOGLE_BTN_HTML;
      showGoogleCompleteScreen(user);
      return;
    }
    sessionStorage.removeItem(pendingKey);
    window.location.href = "perfil.html";
  } catch (error) {
    errorMsg.style.color = "red";
    if (error.code === "auth/popup-closed-by-user") {
      errorMsg.textContent = "Cerraste la ventana de Google antes de terminar.";
    } else {
      errorMsg.textContent = "Error al iniciar con Google. Intenta de nuevo.";
    }
    setBusy(false);
    btn.innerHTML = GOOGLE_BTN_HTML;
  }
});

document.getElementById("google-complete-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (authBusy) return;

  const user = auth.currentUser;
  const errorMsg = document.getElementById("google-error-msg") || document.getElementById("error-msg");
  errorMsg.style.color = "red";
  errorMsg.textContent = "";

  if (!user) {
    errorMsg.textContent = "Tu sesión de Google se cerró. Volvé a intentarlo.";
    return;
  }

  const nombre = document.getElementById("google-nombre").value.trim();
  const apellido = document.getElementById("google-apellido").value.trim();
  const carrera = document.getElementById("google-carrera").value.trim();
  const anioIngreso = document.getElementById("google-anioIngreso").value;
  const celular = document.getElementById("google-celular").value.trim();
  const submitBtn = e.target.querySelector("button[type='submit']");

  if (!nombre || !apellido) {
    errorMsg.textContent = "Completá tu nombre y apellido.";
    return;
  }
  if (!carrera) {
    errorMsg.textContent = "Elegí tu carrera.";
    return;
  }
  if (!anioIngreso || Number(anioIngreso) < 2000 || Number(anioIngreso) > 2030) {
    errorMsg.textContent = "Ingresá un año de ingreso válido.";
    return;
  }
  if (!validarCelular(celular)) {
    errorMsg.textContent = "Ingresá un celular argentino válido (con código de área, ej: 011 1234-5678 o +54 9 351 123-4567)";
    return;
  }

  const textoOriginalBtn = submitBtn.textContent;
  setBusy(true);
  submitBtn.textContent = "Guardando...";

  try {
    await setDoc(doc(db, "usuarios", user.uid), {
      nombre,
      apellido,
      carrera,
      anioIngreso: Number(anioIngreso),
      celular,
      email: user.email || "",
      fechaRegistro: new Date().toISOString(),
      loginConGoogle: true
    });
    const progressNotice = carryGuestProgress(user);
    sessionStorage.removeItem(pendingKey);
    recordRegistration();
    if (progressNotice) alert('Tu cuenta se creó.' + progressNotice);
    window.location.href = "perfil.html";
  } catch (_) {
    errorMsg.textContent = "No pudimos guardar tus datos. Revisá tu conexión e intentá de nuevo.";
  } finally {
    setBusy(false);
    submitBtn.textContent = textoOriginalBtn;
  }
});
