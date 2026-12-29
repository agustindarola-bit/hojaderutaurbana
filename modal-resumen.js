(function () {
  var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyQlTWQ850HvoE19gFdcEMKhZIFCvFBMH7eSCmnz7z_PUyMPYaWJIjE0MQBjUyS2mot/exec';
  var MODAL_ID = 'modal-resumen-overlay';

  // ── MAPA DE CÁTEDRAS POR MATERIA ─────────────────────────────────────────
  var CATEDRAS_MAP = {
    // CP
    'Teoría Política y Social I':               ['Rossi', 'Várnagy / Demirdjian'],
    'Fundamentos de Ciencia Política I':         ['Rodríguez Rial', 'De Luca'],
    'Filosofía y Métodos de las Ciencias Sociales': ['Schuster', 'Lulo'],
    'Historia Contemporánea':                    ['De Privitellio', 'Pedrosa'],
    'Teoría y Derecho Constitucional':           ['Cao', 'Sola'],
    'Economía':                                  ['Venancio', 'Iglesias'],
    'Fundamentos de Ciencia Política II':        ['Bertino', "D'Alessandro"],
    'Metodología de la Investigación I':         ['Tesio', 'Lago Martínez'],
    'Teoría Sociológica':                        ['Mayer', 'Dufour'],
    'Teoría Política y Social II':               ['Várnagy / Abdo Ferez', 'Sirczuk / Volco'],
    'Teoría Política Contemporánea':             ['Tirenni', 'Novaro'],
    'Sociología Política':                       ['De Luca', 'Thwaites Rey'],
    'Historia Latinoamericana':                  ['Cicerchia', 'Paz'],
    'Historia Argentina':                        ['Rodríguez / Simone', 'Miguez'],
    'Metodología de la Investigación II':        ['Cabrera', 'Rotman'],
    'Filosofía':                                 ['Naishtat', 'García Valiña'],
    'Opinión Pública':                           ['Boschi', 'Amadeo'],
    'Administración y Políticas Públicas':       ['Thwaites Rey', 'Estévez'],
    'Teoría de las Relaciones Internacionales':  ['Battaleme', 'Llenderrozas'],
    'Sistemas Políticos Comparados':             ['Abal Medina', 'Leiras-Saguir'],
    'Política Argentina':                        ['De Piero', 'Tonelli'],
    'Política Latinoamericana':                  ['Toer-Montero', 'Zelaznik-Bavastro'],
    // COMU
    'Teorías de la Comunicación':                ['Lenarduzzi', 'Ex-Mangone'],
    'Comunicación y Cultura':                    ['Gándara', 'Contursi'],
    'La Investigación en Comunicación':          ['Romé', 'Gassmann'],
    'Derecho a la Comunicación':                 ['Loreti', 'Arribá'],
    'Políticas Públicas de Comunicación':        ['Mastrini', 'Hernández'],
    'Semiótica':                                 ['Petris (Ex-Aprea)', 'Carlón', 'Koldobsky'],
    'Semiótica de los Medios':                   ['Centocchi', 'Rocha Alonso'],
    'Historia de los Medios':                    ['Ex-Rey', 'Moyano'],
    'Principales Corrientes del Pensamiento Contemporáneo': ['Marturet', 'Ex-Gutiérrez', 'Ex-Forster'],
    'Taller de Radio':                           ['Aliverti', 'Bosetti'],
    'Taller Audiovisual':                        ['Direse', 'Armand (Ex-Sel)', 'Vinelli'],
    'Taller de Escritura':                       ['Vernino', 'Setton', 'Reale'],
    'Taller de Redacción y Géneros Periodísticos': ['El Jaber', 'Flachsland'],
    'Historia Social General':                   ['Passino', 'Lettieri'],
    'Historia Social Argentina y Latinoamericana': ['Pelazas', 'López'],
    'Metodologías y Técnicas de la Investigación Social': ['Di Virgilio', 'Salvia'],
    'Antropología y Comunicación':               ['Gaztañaga', 'Halpern'],
    'Economía Política':                         ['Castillo', 'Ex-Cárcamo'],
    'Cultura Popular y Cultura de Masas':        ['Alabarces', 'Conde'],
    'Cuerpo, Imagen y Sentido':                  ['Ex-Santos', 'Varela'],
    'Técnica, Cultura y Sociedad':               ['Ferrer', 'Rodríguez'],
  };

  var overlay;
  var currentMateria = '';
  var currentCarrera = '';
  var submitButton;
  var statusBox;
  var form;
  var nombreInput;
  var emailInput;
  var telefonoInput;
  var catedraSelect;
  var checkboxInput;

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    return /^\d{8,}$/.test(value);
  }

  function createField(labelText, inputElement, hintText) {
    var field = document.createElement('div');
    field.className = 'modal-resumen-field';
    var label = document.createElement('label');
    label.textContent = labelText;
    if (inputElement.id) label.setAttribute('for', inputElement.id);
    field.appendChild(label);
    field.appendChild(inputElement);
    if (hintText) {
      var hint = document.createElement('p');
      hint.className = 'modal-resumen-field-hint';
      hint.textContent = hintText;
      field.appendChild(hint);
    }
    return field;
  }

  function createModalOverlay() {
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.className = 'modal-resumen-overlay';
    overlay.id = MODAL_ID;
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="modal-resumen-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-resumen-title">
        <div class="modal-resumen-card">
          <div class="modal-resumen-header">
            <div>
              <h2 id="modal-resumen-title">Pedir resumen</h2>
              <p class="modal-resumen-subtitle"></p>
            </div>
            <button type="button" class="modal-resumen-close" aria-label="Cerrar modal">✕</button>
          </div>
          <form class="modal-resumen-form" novalidate>
            <div class="modal-resumen-content">
              <div class="modal-resumen-field-wrapper"></div>
            </div>
            <div class="modal-resumen-footer">
              <div class="modal-resumen-status" aria-live="polite"></div>
              <button type="submit" class="modal-resumen-submit">Enviar pedido</button>
            </div>
          </form>
        </div>
      </div>`;

    document.body.appendChild(overlay);

    var closeButton = overlay.querySelector('.modal-resumen-close');
    statusBox = overlay.querySelector('.modal-resumen-status');
    form = overlay.querySelector('.modal-resumen-form');
    var fieldsContainer = overlay.querySelector('.modal-resumen-field-wrapper');

    nombreInput = document.createElement('input');
    nombreInput.type = 'text';
    nombreInput.id = 'modal-resumen-nombre';
    nombreInput.name = 'nombre';
    nombreInput.autocomplete = 'name';
    nombreInput.required = true;
    nombreInput.placeholder = 'Nombre completo';

    emailInput = document.createElement('input');
    emailInput.type = 'email';
    emailInput.id = 'modal-resumen-email';
    emailInput.name = 'email';
    emailInput.autocomplete = 'email';
    emailInput.required = true;
    emailInput.placeholder = 'Email';

    telefonoInput = document.createElement('input');
    telefonoInput.type = 'tel';
    telefonoInput.id = 'modal-resumen-telefono';
    telefonoInput.name = 'telefono';
    telefonoInput.autocomplete = 'tel';
    telefonoInput.required = true;
    telefonoInput.placeholder = 'Teléfono';
    telefonoInput.inputMode = 'numeric';
    telefonoInput.pattern = '\\d*';
    telefonoInput.addEventListener('input', function () {
      this.value = this.value.replace(/[^\d]/g, '');
    });

    // ── DROPDOWN DE CÁTEDRAS ─────────────────────────────────────────────────
    catedraSelect = document.createElement('select');
    catedraSelect.id = 'modal-resumen-catedra';
    catedraSelect.name = 'catedra';
    catedraSelect.required = true;

    var checkboxField = document.createElement('div');
    checkboxField.className = 'modal-resumen-checkbox-field';

    checkboxInput = document.createElement('input');
    checkboxInput.type = 'checkbox';
    checkboxInput.id = 'modal-resumen-acepto';
    checkboxInput.name = 'acepto';
    checkboxInput.required = true;

    var checkboxLabel = document.createElement('label');
    checkboxLabel.setAttribute('for', checkboxInput.id);
    checkboxLabel.textContent = 'Acepto recibir comunicaciones de Urbana! Sociales';

    checkboxField.appendChild(checkboxInput);
    checkboxField.appendChild(checkboxLabel);

    fieldsContainer.appendChild(createField('Nombre completo *', nombreInput));
    fieldsContainer.appendChild(createField('Email *', emailInput, 'Ingresá tu correo para que te enviemos el resumen.'));
    fieldsContainer.appendChild(createField('Teléfono *', telefonoInput, 'Solo números, mínimo 8 dígitos.'));
    fieldsContainer.appendChild(createField('Cátedra *', catedraSelect));
    fieldsContainer.appendChild(checkboxField);

    submitButton = overlay.querySelector('.modal-resumen-submit');

    closeButton.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleFormSubmit();
    });

    return overlay;
  }

  function populateCatedras(materia) {
    if (!catedraSelect) return;
    catedraSelect.innerHTML = '';

    var opciones = CATEDRAS_MAP[materia];

    if (!opciones || opciones.length === 0) {
      // Si no hay cátedras mapeadas, mostramos un input libre
      catedraSelect.parentNode.style.display = 'none';
      // Creamos input libre si no existe
      if (!document.getElementById('modal-resumen-catedra-libre')) {
        var libreInput = document.createElement('input');
        libreInput.type = 'text';
        libreInput.id = 'modal-resumen-catedra-libre';
        libreInput.name = 'catedra';
        libreInput.required = true;
        libreInput.placeholder = 'Escribí el apellido del/la docente';
        catedraSelect.parentNode.parentNode.insertBefore(
          (function() {
            var f = document.createElement('div');
            f.className = 'modal-resumen-field';
            var l = document.createElement('label');
            l.setAttribute('for', 'modal-resumen-catedra-libre');
            l.textContent = 'Cátedra *';
            f.appendChild(l);
            f.appendChild(libreInput);
            return f;
          })(),
          catedraSelect.parentNode.nextSibling
        );
      }
      return;
    }

    // Ocultar input libre si existe
    var libreField = document.getElementById('modal-resumen-catedra-libre');
    if (libreField && libreField.parentNode) {
      libreField.parentNode.style.display = 'none';
    }
    catedraSelect.parentNode.style.display = '';

    var placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Seleccioná una cátedra';
    placeholder.disabled = true;
    placeholder.selected = true;
    catedraSelect.appendChild(placeholder);

    opciones.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      catedraSelect.appendChild(opt);
    });
  }

  function setModalContext(materia, carrera) {
    currentMateria = String(materia || '').trim();
    currentCarrera = String(carrera || '').trim();
    var subtitle = overlay.querySelector('.modal-resumen-subtitle');
    if (subtitle) {
      subtitle.textContent = currentCarrera + ' · ' + currentMateria;
    }
    populateCatedras(currentMateria);
  }

  function openModal(materia, carrera) {
    if (materia && carrera) {
      if (!overlay) createModalOverlay();
      setModalContext(materia, carrera);
    }
    if (!overlay) createModalOverlay();
    if (!currentMateria || !currentCarrera) {
      console.warn('openModalResumen requiere materia y carrera.');
      return;
    }
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    nombreInput.focus();
  }

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeyDown);
    clearStatus();
    form.reset();
    submitButton.disabled = false;
    submitButton.textContent = 'Enviar pedido';
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') closeModal();
  }

  function clearStatus() {
    if (statusBox) {
      statusBox.textContent = '';
      statusBox.className = 'modal-resumen-status';
    }
  }

  function showStatus(message, isError) {
    if (!statusBox) return;
    statusBox.textContent = message;
    statusBox.className = 'modal-resumen-status ' + (isError ? 'error' : 'success');
  }

  function getCatedraValue() {
    // Intenta del select; si está oculto, del input libre
    if (catedraSelect && catedraSelect.parentNode.style.display !== 'none') {
      return catedraSelect.value.trim();
    }
    var libre = document.getElementById('modal-resumen-catedra-libre');
    return libre ? libre.value.trim() : '';
  }

  function handleFormSubmit() {
    if (submitButton.disabled) return;
    clearStatus();

    var nombre = nombreInput.value.trim();
    var email = emailInput.value.trim();
    var telefono = telefonoInput.value.trim();
    var catedra = getCatedraValue();
    var acepto = checkboxInput.checked;

    if (!nombre) {
      showStatus('Por favor completá tu nombre.', true);
      nombreInput.focus();
      return;
    }
    if (!email || !isValidEmail(email)) {
      showStatus('Por favor ingresá un email válido.', true);
      emailInput.focus();
      return;
    }
    if (!telefono || !isValidPhone(telefono)) {
      showStatus('El teléfono debe tener al menos 8 números.', true);
      telefonoInput.focus();
      return;
    }
    if (!catedra) {
      showStatus('Por favor seleccioná una cátedra.', true);
      catedraSelect.focus();
      return;
    }
    if (!acepto) {
      showStatus('Debés aceptar las comunicaciones para continuar.', true);
      checkboxInput.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = '⏳ Enviando...';

    fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        nombre: nombre,
        email: email,
        telefono: telefono,
        materia: currentMateria,
        carrera: currentCarrera,
        catedra: catedra,
        timestamp: new Date().toISOString()
      })
    })
    .then(function () {
      showStatus('El pedido se envió, pero este servicio todavía no permite confirmar la recepción. Si no recibís el resumen, contactanos en @urbanasociales.', false);
      submitButton.textContent = 'Envío sin confirmar';
    })
    .catch(function () {
      showStatus('No pudimos confirmar el envío. Podés reintentar o escribirnos a @urbanasociales.', true);
      submitButton.disabled = false;
      submitButton.textContent = 'Enviar pedido';
    });
  }

  function initModalResumen(options) {
    if (!options || typeof options !== 'object') {
      console.warn('initModalResumen requiere un objeto con materia y carrera.');
      return;
    }
    var materia = String(options.materia || '').trim();
    var carrera = String(options.carrera || '').trim();
    if (!materia || !carrera) {
      console.warn('initModalResumen requiere materia y carrera.');
      return;
    }
    createModalOverlay();
    setModalContext(materia, carrera);
    if (document.getElementById(MODAL_ID + '-button')) return;

    var insertTarget = document.querySelector('h1, h2');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'modal-resumen-button';
    button.id = MODAL_ID + '-button';
    button.textContent = '📄 Pedir resumen';
    button.addEventListener('click', function () { openModal(); });

    if (insertTarget) {
      insertTarget.insertAdjacentElement('afterend', button);
    } else {
      document.body.appendChild(button);
    }
  }

  window.initModalResumen = initModalResumen;
  window.openModalResumen = openModal;
})();