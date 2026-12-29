import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js';
import { doc, getDocFromServer, runTransaction } from 'https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js';

const state = window.UrbanaState;
let user = null, generation = 0, busy = false, timer, remoteConflict = null;
const box = document.querySelector('.sync-status') || document.createElement('aside');
box.className = 'sync-status';
box.setAttribute('aria-label', 'Guardado del progreso');
const label = box.querySelector('[role="status"]') || document.createElement('span');
label.setAttribute('role', 'status');
const retry = document.createElement('button');
retry.type = 'button'; retry.textContent = 'Reintentar'; retry.hidden = true;
retry.addEventListener('click', () => reconcile());
box.append(label, retry);
const footer = document.querySelector('.community-bar');
if (footer) footer.before(box); else document.body.append(box);
function status(text, failed = false) { label.textContent = text; retry.hidden = !failed; }
function reload() { window.location.reload(); }
function schedule() {
  clearTimeout(timer);
  status(user ? 'Cambios guardados en este dispositivo · pendientes de sincronizar' : 'Progreso guardado en este dispositivo');
  if (user) timer = setTimeout(flush, 800);
}
function conflictUI() {
  if (box.querySelector('[data-conflict]')) return;
  const choices = document.createElement('div'); choices.dataset.conflict = '1';
  [['Conservar mis cambios', true], ['Usar la copia de mi cuenta', false]].forEach(([text, keep]) => {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = text;
    button.addEventListener('click', () => {
      if (!remoteConflict) return;
      state.resolve(remoteConflict, keep); remoteConflict = null; choices.remove();
      if (keep) flush(); else reload();
    }); choices.append(button);
  }); box.append(choices);
}
async function flush() {
  if (!user || busy || remoteConflict) return;
  if (!navigator.onLine) { status('Sin conexión · tus cambios siguen guardados aquí', true); return; }
  const uid = user.uid, run = generation, scope = state.scope;
  const pending = state.pending();
  if (!Object.keys(pending).length) { status('Progreso sincronizado con tu cuenta'); return; }
  busy = true; status('Guardando en tu cuenta…');
  try {
    const result = await runTransaction(db, async transaction => {
      const ref = doc(db, 'progreso', uid);
      const snapshot = await transaction.get(ref);
      const remote = snapshot.exists() ? snapshot.data() : {};
      const plan = state.plan(remote, pending);
      if (plan.conflicts.length) return { remote, conflicts: plan.conflicts };
      if (Object.keys(plan.changes).length) transaction.set(ref, plan.changes, { merge: true });
      return { changes: plan.changes };
    });
    if (run !== generation || scope !== state.scope) return;
    if (result.conflicts) {
      remoteConflict = result.remote;
      status('Hay cambios distintos en otro dispositivo. Elegí qué copia conservar.'); conflictUI();
    } else {
      state.acknowledge(result.changes);
      if (Object.keys(state.pending()).length) schedule(); else status('Progreso sincronizado con tu cuenta');
    }
  } catch (_) {
    if (run === generation) status('No pudimos guardar en tu cuenta · tus cambios siguen aquí', true);
  } finally {
    busy = false;
    if (run !== generation && user) schedule();
  }
}
async function reconcile() {
  if (!user) return;
  const run = generation, uid = user.uid;
  status('Comprobando el progreso de tu cuenta…');
  try {
    const snapshot = await getDocFromServer(doc(db, 'progreso', uid));
    if (run !== generation) return;
    const changed = state.merge(snapshot.exists() ? snapshot.data() : {});
    if (changed) { reload(); return; }
    await flush();
  } catch (_) { if (run === generation) status('Tu copia local está disponible · no pudimos consultar tu cuenta', true); }
}
window.addEventListener('urbanaStateChanged', schedule);
window.addEventListener('online', () => reconcile());
window.addEventListener('offline', () => status('Sin conexión · el progreso se guarda en este dispositivo'));
onAuthStateChanged(auth, current => {
  generation++; user = current; remoteConflict = null; clearTimeout(timer);
  box.querySelector('[data-conflict]')?.remove();
  if (state.activate(current?.uid)) { reload(); return; }
  if (!current) { status('Progreso guardado en este dispositivo'); return; }
  reconcile();
});
if (state.hasRecovery()) {
  const recover = document.createElement('button'); recover.type = 'button';
  recover.textContent = 'Recuperar progreso anterior de este dispositivo';
  recover.addEventListener('click', () => {
    if (!confirm('El progreso anterior reemplazará los datos coincidentes de esta sesión. Conservamos una copia de seguridad. Continuá solo si ese progreso es tuyo.')) return;
    state.importRecovery(); reload();
  }); box.append(recover);
}

// Refresh another tab only when its active account's record changes.
window.addEventListener('storage', event => {
  if (event.key === 'urbana:progress:v1:' + state.scope) reload();
});
