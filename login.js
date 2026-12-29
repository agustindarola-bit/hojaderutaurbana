import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

let authBusy = false;
function setBusy(value) {
  authBusy = value;
  document.querySelectorAll('#btn-google, #login-form button[type="submit"]').forEach(button => { button.disabled = value; });
}

// Si ya hay sesión activa, no tiene sentido mostrar el login
onAuthStateChanged(auth, (user) => {
  if (user && !authBusy) {
    window.location.href = "perfil.html";
  }
});

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (authBusy) return;

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-msg");
  const submitBtn = e.target.querySelector("button[type='submit']");

  errorMsg.style.color = "red";
  errorMsg.textContent = "";

  const textoOriginalBtn = submitBtn.textContent;
  setBusy(true);
  submitBtn.textContent = "Ingresando...";

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "perfil.html";
  } catch (error) {
    errorMsg.textContent = traducirErrorLogin(error.code);
    setBusy(false);
    submitBtn.textContent = textoOriginalBtn;
  }
});

function traducirErrorLogin(code) {
  const errores = {
    "auth/invalid-email": "Email inválido",
    "auth/user-not-found": "No existe una cuenta con ese email",
    "auth/wrong-password": "Contraseña incorrecta",
    "auth/invalid-credential": "Email o contraseña incorrectos",
    "auth/missing-password": "Ingresá tu contraseña",
    "auth/too-many-requests": "Demasiados intentos. Esperá un momento e intentá de nuevo",
    "auth/network-request-failed": "Error de conexión. Revisá tu internet e intentá de nuevo",
    "auth/user-disabled": "Esta cuenta fue deshabilitada"
  };
  return errores[code] || "Email o contraseña incorrectos";
}

// Recuperar contraseña
const forgotLink = document.getElementById("forgot-password-link");
if (forgotLink) {
  forgotLink.addEventListener("click", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const errorMsg = document.getElementById("error-msg");
    errorMsg.textContent = "";

    if (!email) {
      errorMsg.style.color = "red";
      errorMsg.textContent = "Escribí tu email arriba y volvé a tocar el link para recuperar la contraseña";
      return;
    }

    const textoOriginalLink = forgotLink.textContent;
    forgotLink.textContent = "Enviando...";

    try {
      await sendPasswordResetEmail(auth, email);
      errorMsg.style.color = "green";
      errorMsg.textContent = "Te enviamos un mail para restablecer tu contraseña. Revisá tu bandeja de entrada (y spam).";
    } catch (error) {
      errorMsg.style.color = "red";
      errorMsg.textContent = traducirErrorReset(error.code);
    } finally {
      forgotLink.textContent = textoOriginalLink;
    }
  });
}

function traducirErrorReset(code) {
  const errores = {
    "auth/invalid-email": "Ese email no es válido",
    "auth/user-not-found": "No existe una cuenta con ese email",
    "auth/too-many-requests": "Demasiados intentos. Esperá un momento e intentá de nuevo",
    "auth/network-request-failed": "Error de conexión. Revisá tu internet e intentá de nuevo"
  };
  return errores[code] || "No pudimos enviar el mail. Verificá que el email sea correcto.";
}
// ── Google Sign-In ──
import { GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const googleProvider = new GoogleAuthProvider();

document.getElementById("btn-google").addEventListener("click", async () => {
  if (authBusy) return;
  setBusy(true);
  const btn = document.getElementById("btn-google");
  const errorMsg = document.getElementById("error-msg");
  btn.disabled = true;
  btn.textContent = "Conectando...";
  errorMsg.textContent = "";
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    const ref = doc(db, "usuarios", user.uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      sessionStorage.setItem('urbana:pending-registration', JSON.stringify({ uid: user.uid, provider: 'google' }));
      window.location.href = "registro.html";
      return;
    }
    window.location.href = "perfil.html";
  } catch (error) {
    errorMsg.style.color = "red";
    if (error.code === "auth/popup-closed-by-user") {
      errorMsg.textContent = "Cerraste la ventana de Google antes de terminar.";
    } else {
      errorMsg.textContent = "Error al iniciar con Google. Intenta de nuevo.";
    }
    setBusy(false);
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Continuar con Google';
  }
});


