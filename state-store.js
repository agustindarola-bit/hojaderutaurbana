(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else {
    root.UrbanaState = factory(root.localStorage, root.sessionStorage, function (type) {
      root.dispatchEvent(new CustomEvent(type));
    });
    function localStatus() {
      if (!document.body || document.querySelector('.sync-status')) return;
      const box = document.createElement('aside'); box.className = 'sync-status';
      box.setAttribute('aria-label', 'Guardado del progreso');
      const label = document.createElement('span'); label.setAttribute('role', 'status');
      label.textContent = 'Progreso local disponible · conexión con tu cuenta pendiente';
      box.append(label);
      const footer = document.querySelector('.community-bar');
      if (footer) footer.before(box); else document.body.append(box);
    }
    document.addEventListener('DOMContentLoaded', localStatus);
    root.setTimeout(localStatus, 12000);
    root.addEventListener('urbanaStorageError', function () {
      localStatus();
      const label = document.querySelector('.sync-status [role="status"]');
      if (label) label.textContent = 'No pudimos guardar en este dispositivo. Mantené esta página abierta y revisá el espacio disponible.';
    });
  }
})(typeof window === 'undefined' ? globalThis : window, function (storage, session, emit) {
  'use strict';
  const keys = ['hdr_cp_approved','hdr_comu_approved','hdr_cp_cbc','hdr_comu_cbc','hdr_roadmap_board','hdr_comu_roadmap_board','selectedComisiones','rtCalcState','hdr_rt_roadmap_board','notas_cp','notas_comu','notas_rt','hdr_interests','hdr_schedule_plans','hdr_notice_preferences'];
  const prefix = 'urbana:progress:v1:';
  let scope = session.getItem('urbana:scope') || 'guest';
  function read(name) {
    const raw = storage.getItem(prefix + name);
    if (!raw) return { values: {}, base: {}, pending: {} };
    try {
      const data = JSON.parse(raw);
      if (!data.values || !data.base || !data.pending) throw Error('Formato inválido');
      return data;
    } catch (_) {
      storage.setItem(prefix + 'backup:' + Date.now(), raw);
      return { values: {}, base: {}, pending: {} };
    }
  }
  if (!storage.getItem(prefix + 'migration')) {
    const legacy = {};
    keys.forEach(key => { const value = storage.getItem(key); if (value !== null) legacy[key] = value; });
    if (Object.keys(legacy).length) storage.setItem(prefix + 'recovery', JSON.stringify(legacy));
    storage.setItem(prefix + 'migration', '1');
  }
  let record = read(scope);
  const valueAt = (obj, key) => typeof obj[key] === 'string' ? obj[key] : null;
  function persist() {
    try { storage.setItem(prefix + scope, JSON.stringify(record)); }
    catch (error) { emit('urbanaStorageError'); throw error; }
  }
  function change(key, value) {
    if (!keys.includes(key)) { if (value === null) storage.removeItem(key); else storage.setItem(key, value); return; }
    record = read(scope);
    if (valueAt(record.values, key) === value) return;
    record.values[key] = value;
    if (valueAt(record.base, key) === value) delete record.pending[key];
    else record.pending[key] = { value, base: valueAt(record.base, key) };
    persist(); emit('urbanaStateChanged');
  }
  return {
    keys,
    get scope() { return scope; },
    getItem(key) { return keys.includes(key) ? valueAt(record.values, key) : storage.getItem(key); },
    setItem(key, value) { change(key, String(value)); },
    removeItem(key) { change(key, null); },
    importGuestForRegistration(uid) {
      if (!uid) return 0;
      const guest = read('guest');
      const target = read('user:' + uid);
      const marker = prefix + 'registration-import:' + uid;
      if (storage.getItem(marker)) return 0;
      storage.setItem(prefix + 'backup:registration:' + uid, JSON.stringify(guest));
      let count = 0;
      keys.forEach(key => {
        if (typeof guest.values[key] === 'string' && valueAt(target.values,key) === null) {
          target.values[key] = guest.values[key];
          target.pending[key] = {value:guest.values[key],base:valueAt(target.base,key)};
          count++;
        }
      });
      storage.setItem(prefix + 'user:' + uid, JSON.stringify(target));
      storage.setItem(marker, '1');
      if (scope === 'user:' + uid) record = target;
      emit('urbanaStateChanged');
      return count;
    },
    activate(uid) {
      const next = uid ? 'user:' + uid : 'guest';
      const changed = scope !== next;
      scope = next; session.setItem('urbana:scope', scope); record = read(scope);
      return changed;
    },
    pending() { return JSON.parse(JSON.stringify(record.pending)); },
    merge(remote) {
      record = read(scope);
      let changed = false;
      keys.forEach(key => {
        const value = valueAt(remote, key);
        if (!record.pending[key]) {
          if (valueAt(record.values, key) !== value) changed = true;
          record.values[key] = value; record.base[key] = value;
        }
      });
      persist(); return changed;
    },
    plan(remote, pending) {
      const changes = {}, conflicts = [];
      Object.entries(pending).forEach(([key, entry]) => {
        const cloud = valueAt(remote, key);
        if (cloud === entry.base || cloud === entry.value) changes[key] = entry.value;
        else conflicts.push(key);
      });
      return { changes, conflicts };
    },
    acknowledge(sent) {
      record = read(scope);
      Object.entries(sent).forEach(([key, value]) => {
        record.base[key] = value;
        const current = valueAt(record.values, key);
        if (current === value) delete record.pending[key];
        else record.pending[key] = { value: current, base: value };
      });
      persist();
    },
    resolve(remote, keepLocal) {
      storage.setItem(prefix + 'backup:' + Date.now(), JSON.stringify({ scope, record, remote }));
      Object.keys(record.pending).forEach(key => {
        const cloud = valueAt(remote, key);
        record.base[key] = cloud;
        if (keepLocal) record.pending[key].base = cloud;
        else { record.values[key] = cloud; delete record.pending[key]; }
      });
      persist();
    },
    hasRecovery() { return !!storage.getItem(prefix + 'recovery') || (scope !== 'guest' && Object.keys(read('guest').values).length > 0); },
    importRecovery() {
      const raw = storage.getItem(prefix + 'recovery');
      const recovered = { ...(raw ? JSON.parse(raw) : {}), ...(scope !== 'guest' ? read('guest').values : {}) };
      storage.setItem(prefix + 'backup:' + Date.now(), JSON.stringify({ scope, record: read(scope) }));
      keys.forEach(key => { if (typeof recovered[key] === 'string') change(key, recovered[key]); });
    }
  };
});
