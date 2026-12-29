import { auth } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

// Nota: la clase 'auth-loading' se agrega sincrónicamente desde el script inline
// en el <head> del HTML, ANTES de que se renderice el body. Eso garantiza que
// los elementos de auth estén ocultos desde el primer frame, sin ningún "flash".
// Este módulo se encarga de removerla cuando Firebase resuelve el estado de sesión.

/* == TOAST == */
function showToast(msg, durationMs) {
  if (!durationMs) durationMs = 6000;
  var container = document.getElementById("toast-container");
  if (!container) return;
  var toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.innerHTML = msg;
  container.appendChild(toast);
  setTimeout(function() {
    toast.style.transition = "opacity .4s";
    toast.style.opacity = "0";
    setTimeout(function() { toast.remove(); }, 400);
  }, durationMs);
}

window.showRegistroToast = function() {
  if (window.UrbanaAccountTools) return;
  if (localStorage.getItem("toastShown")) return;
  localStorage.setItem("toastShown", "1");
  showToast('Guarda tu progreso! <a href="registro.html">Crea tu cuenta gratis</a>', 7000);
};

/* == NAV + INCENTIVOS == */
function setAuthControlsVisibility(user) {
  var desktopOut = ["#login-link-desktop", "#registro-link-desktop"];
  var desktopIn  = ["#perfil-link-desktop", "#logout-btn-desktop"];
  desktopOut.forEach(function(sel) {
    document.querySelectorAll(sel).forEach(function(el) { el.style.display = user ? "none" : "inline-flex"; });
  });
  desktopIn.forEach(function(sel) {
    document.querySelectorAll(sel).forEach(function(el) { el.style.display = user ? "inline-flex" : "none"; });
  });

  var mobileOut = ["#login-link", "#registro-link", "#login-link-strip", "#registro-link-strip"];
  var mobileIn  = ["#perfil-link", "#logout-btn", "#perfil-link-strip", "#logout-btn-strip"];
  mobileOut.forEach(function(sel) {
    document.querySelectorAll(sel).forEach(function(el) { el.style.display = user ? "none" : ""; });
  });
  mobileIn.forEach(function(sel) {
    document.querySelectorAll(sel).forEach(function(el) { el.style.display = user ? "" : "none"; });
  });

  var banner     = document.getElementById("registro-banner");
  var beneficios = document.getElementById("seccion-beneficios");
  var beneficiosComu = document.getElementById("seccion-beneficios-comu");
  if (!user) {
    if (banner && !localStorage.getItem("bannerClosed")) banner.style.display = "flex";
    if (beneficios) beneficios.style.display = "block";
    if (beneficiosComu) beneficiosComu.style.display = "block";
  } else {
    if (banner) banner.style.display = "none";
    if (beneficios) beneficios.style.display = "none";
    if (beneficiosComu) beneficiosComu.style.display = "none";
  }
}

onAuthStateChanged(auth, function(user) {
  // Firebase resolvió → quitamos la clase de carga y mostramos el estado correcto
  document.documentElement.classList.remove("auth-loading");
  setAuthControlsVisibility(Boolean(user));
  window.dispatchEvent(new CustomEvent('urbanaAuthChanged'));
});

/* == LOGOUT == */
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll("#logout-btn, #logout-btn-strip, #logout-btn-desktop").forEach(function(btn) {
    btn.addEventListener("click", async function() {
      await signOut(auth);
      localStorage.removeItem("bannerClosed");
      localStorage.removeItem("toastShown");
      window.location.reload();
    });
  });
});

