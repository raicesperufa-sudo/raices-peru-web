(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const KEY = 'raices-leer-alegria-expanded-v1';
  const BASE_KEY = 'raices-leer-alegria-v1';
  const TOTAL = 29;
  const saved = JSON.parse(localStorage.getItem(KEY) || '{"completed":[]}');
  const completed = new Set(saved.completed || []);
  const originalComplete = $('#complete-practice').onclick;

  const activities = [
    { id: 'eco-vocales', icon: '🎵', family: 'Vocales y escucha', title: 'El eco de las vocales', intro: 'Escucha el inicio de una palabra y reconoce su vocal.', routes: ['descubridores'], text: 'A E I O U', instruction: 'Escucha oso. ¿Con qué vocal comienza?', hint: 'Di la palabra lentamente: ooo-so.', type: 'choice', visual: '🐻', prompt: 'OSO', options: ['A', 'O', 'U'], answer: 'O', kind: 'letters' },
    { id: 'ronda-vocales', icon: '🌈', family: 'Vocales y secuencias', title: 'La ronda de las vocales', intro: 'Ordena las cinco vocales y descubre cuál falta.', routes: ['descubridores'], text: 'A E I O U', instruction: 'Mira la serie A, E, I, espacio, U. Elige la vocal que falta.', hint: 'Después de la I viene la O.', type: 'choice', visual: 'A · E · I · ? · U', prompt: 'A E I O U', options: ['A', 'O', 'E'], answer: 'O', kind: 'letters' },
    { id: 'tren-consonantes', icon: '🚂', family: 'Consonante y vocal', title: 'El tren de la M', intro: 'Combina una consonante con cada vocal.', routes: ['descubridores', 'aventureros'], text: 'MA ME MI MO MU', instruction: 'Escucha mesa. Elige la sílaba con la que comienza.', hint: 'Alarga el inicio: mmme-sa.', type: 'choice', visual: '🚂 MA · ME · MI · MO · MU', prompt: 'MA ME MI MO MU', parts: ['MA', 'ME', 'MI', 'MO', 'MU'], options: ['MA', 'ME', 'MI'], answer: 'ME', kind: 'syllables' },
    { id: 'sonido-perdido', icon: '🧩', family: 'Sonido inicial', title: 'La letra que se escondió', intro: 'Completa una palabra con su sonido inicial.', routes: ['descubridores', 'aventureros'], text: 'LUNA', instruction: 'Completa la palabra luna. ¿Qué letra falta al comienzo?', hint: 'Escucha: llluna.', type: 'choice', visual: '🌙  _ U N A', prompt: 'LUNA', options: ['L', 'P', 'S'], answer: 'L', kind: 'letters' },
    { id: 'puente-dos', icon: '🌉', family: 'Palabras de dos sílabas', title: 'El puente de dos sílabas', intro: 'Une dos partes para formar una palabra.', routes: ['descubridores', 'aventureros'], text: 'LUNA', instruction: 'Toca LU y después NA para construir luna.', hint: 'La primera parte es LU.', type: 'build', visual: '🌙', prompt: 'LUNA', parts: ['LU', 'NA'], answer: 'LUNA', kind: 'syllables' },
    { id: 'camino-tres', icon: '🛤️', family: 'Palabras de tres sílabas', title: 'El camino de tres pasos', intro: 'Construye una palabra avanzando sílaba por sílaba.', routes: ['aventureros', 'exploradores'], text: 'CAMINO', instruction: 'Toca CA, MI y NO en ese orden.', hint: 'Empieza con CA y termina con NO.', type: 'build', visual: '🧭', prompt: 'CAMINO', parts: ['CA', 'MI', 'NO'], answer: 'CAMINO', kind: 'syllables' },
    { id: 'mariposa-cuatro', icon: '🦋', family: 'Palabras de cuatro sílabas', title: 'Las alas de cuatro sílabas', intro: 'Reúne cuatro sílabas para completar una palabra.', routes: ['aventureros', 'exploradores'], text: 'MARIPOSA', instruction: 'Toca MA, RI, PO y SA para formar mariposa.', hint: 'La palabra empieza con MA.', type: 'build', visual: '🦋', prompt: 'MARIPOSA', parts: ['MA', 'RI', 'PO', 'SA'], answer: 'MARIPOSA', kind: 'syllables' },
    { id: 'palmas-pelota', icon: '👏', family: 'Conciencia silábica', title: 'Palmas para cada sílaba', intro: 'Cuenta cuántas partes tiene una palabra.', routes: ['descubridores', 'aventureros'], text: 'PELOTA', instruction: 'Di pe-lo-ta dando una palma por cada parte. ¿Cuántas sílabas tiene?', hint: 'PE es una, LO es dos y TA es tres.', type: 'choice', visual: '⚽ PE · LO · TA', prompt: 'PELOTA', parts: ['PE', 'LO', 'TA'], options: ['2', '3', '4'], answer: '3', kind: 'syllables' },
    { id: 'vocal-perdida', icon: '🔤', family: 'Fijación de letras', title: 'La vocal perdida', intro: 'Completa una palabra observando sus sonidos.', routes: ['aventureros', 'exploradores'], text: 'GATO', instruction: 'Completa G, espacio, T, O. ¿Qué vocal falta?', hint: 'Escucha la primera sílaba: GA.', type: 'choice', visual: '🐈  G _ T O', prompt: 'GATO', options: ['E', 'A', 'I'], answer: 'A', kind: 'letters' },
    { id: 'frase-colibri', icon: '🐦', family: 'Orden y fluidez', title: 'La frase del colibrí', intro: 'Reconoce una oración que conserva el orden y el sentido.', routes: ['aventureros', 'exploradores'], text: 'El colibrí visita la flor.', instruction: 'Escucha la frase y elige la opción que está ordenada.', hint: 'Busca quién realiza la acción, qué hace y dónde.', type: 'choice', visual: '🐦 🌸', prompt: 'El colibrí visita la flor.', options: ['La flor visita el colibrí.', 'El colibrí visita la flor.', 'Visita el la flor colibrí.'], answer: 'El colibrí visita la flor.', kind: 'words' },
    { id: 'paseo-quenal', icon: '🌳', family: 'Fluidez y comprensión', title: 'El paseo de Queñal', intro: 'Lee una oración completa y encuentra información directa.', routes: ['aventureros', 'exploradores'], text: 'Queñal camina por el bosque y saluda al río.', instruction: 'Lee la oración. ¿Por dónde camina Queñal?', hint: 'Busca el lugar después de la palabra por.', type: 'choice', visual: '🌳 🦊 🌊', prompt: 'Queñal camina por el bosque y saluda al río.', options: ['Por el bosque', 'Por una casa', 'Por el cielo'], answer: 'Por el bosque', kind: 'words' },
    { id: 'semilla-secuencia', icon: '🌱', family: 'Secuencia y comprensión', title: 'La aventura de una semilla', intro: 'Lee una historia original y reconoce qué ocurrió primero.', routes: ['exploradores'], text: 'Una semilla cayó junto al sendero. La lluvia humedeció la tierra. Días después apareció un brote verde.', instruction: 'Lee la historia. ¿Qué ocurrió primero?', hint: 'Mira la primera oración.', type: 'choice', visual: '🌰 → 🌧️ → 🌱', prompt: 'Una semilla cayó junto al sendero. La lluvia humedeció la tierra. Días después apareció un brote verde.', options: ['Apareció un brote', 'Cayó una semilla', 'Llegó la lluvia'], answer: 'Cayó una semilla', kind: 'words' },
    { id: 'safari-palabras', icon: '🦁', family: 'Vocabulario: animales', title: 'Safari de palabras', intro: 'Relaciona cada animal con su nombre y amplía tu vocabulario.', routes: ['descubridores', 'aventureros'], text: 'JIRAFA', instruction: 'Mira la imagen y elige el nombre correcto.', hint: 'Es un animal alto, con cuello largo y manchas.', type: 'choice', visual: '🦒', prompt: 'JIRAFA', options: ['JIRAFA', 'JAGUAR', 'GORILA'], answer: 'JIRAFA', kind: 'letters' },
    { id: 'selva-nombres', icon: '🐾', family: 'Vocabulario: animales', title: 'Nombres de la selva', intro: 'Lee nombres de animales y encuentra la palabra que falta.', routes: ['descubridores', 'aventureros'], text: 'CEBRA ELEFANTE LEÓN', instruction: '¿Cuál de estas palabras nombra al animal que ruge?', hint: 'El león vive en la selva y ruge.', type: 'choice', visual: '🦓  🐘  🦁', prompt: 'CEBRA ELEFANTE LEÓN', options: ['CEBRA', 'ELEFANTE', 'LEÓN'], answer: 'LEÓN', kind: 'words' },
    { id: 'cocina-palabras', icon: '🥄', family: 'Vocabulario: cocina', title: 'La cocina de palabras', intro: 'Reconoce objetos de la cocina mediante sus nombres.', routes: ['descubridores', 'aventureros'], text: 'LICUADORA', instruction: 'Elige la palabra que corresponde a la imagen.', hint: 'Sirve para mezclar frutas y preparar jugos.', type: 'choice', visual: '🥤', prompt: 'LICUADORA', options: ['LICUADORA', 'NEVERA', 'BALANZA'], answer: 'LICUADORA', kind: 'letters' },
    { id: 'utensilios-casa', icon: '🍲', family: 'Vocabulario: cocina', title: 'Objetos de la cocina', intro: 'Une cada dibujo con el nombre del utensilio.', routes: ['aventureros', 'exploradores'], text: 'CUCHARÓN OLLA DELANTAL', instruction: '¿Qué palabra nombra el objeto para servir sopa?', hint: 'Tiene un mango largo y una parte redonda.', type: 'choice', visual: '🍲', prompt: 'CUCHARÓN OLLA DELANTAL', options: ['CUCHARÓN', 'OLLA', 'DELANTAL'], answer: 'CUCHARÓN', kind: 'words' },
    { id: 'canasta-frutas', icon: '🍎', family: 'Vocabulario: frutas', title: 'La canasta de frutas', intro: 'Lee palabras de frutas y elige la que corresponde al dibujo.', routes: ['descubridores', 'aventureros'], text: 'MANZANA', instruction: 'Mira la fruta y elige su nombre.', hint: 'Es redonda y puede ser roja, verde o amarilla.', type: 'choice', visual: '🍎', prompt: 'MANZANA', options: ['MANZANA', 'BANANO', 'PIÑA'], answer: 'MANZANA', kind: 'letters' },
    { id: 'frutas-silabas', icon: '🍉', family: 'Vocabulario: frutas', title: 'Frutas por sílabas', intro: 'Separa una fruta en sus partes y luego léela completa.', routes: ['aventureros', 'exploradores'], text: 'SAN DÍA', instruction: 'Une SAN y DÍA para formar el nombre de la fruta.', hint: 'La palabra tiene dos partes: SAN-DÍA.', type: 'build', visual: '🍉', prompt: 'SANDÍA', parts: ['SAN', 'DÍA'], answer: 'SANDÍA', kind: 'syllables' },
    { id: 'viaje-universo', icon: '🚀', family: 'Vocabulario: universo', title: 'Viaje por el universo', intro: 'Reconoce palabras del cielo y el espacio.', routes: ['aventureros', 'exploradores'], text: 'TELESCOPIO', instruction: '¿Qué objeto usamos para observar estrellas lejanas?', hint: 'Tiene lentes y se apunta hacia el cielo.', type: 'choice', visual: '🔭', prompt: 'TELESCOPIO', options: ['TELESCOPIO', 'SATÉLITE', 'COHETE'], answer: 'TELESCOPIO', kind: 'letters' },
    { id: 'planetas-palabras', icon: '🪐', family: 'Vocabulario: universo', title: 'Planetas y estrellas', intro: 'Lee palabras del sistema solar y encuentra el planeta correcto.', routes: ['aventureros', 'exploradores'], text: 'SATURNO', instruction: 'Elige el planeta conocido por sus anillos.', hint: 'Su nombre empieza con SA.', type: 'choice', visual: '🪐', prompt: 'SATURNO', options: ['SATURNO', 'TIERRA', 'JÚPITER'], answer: 'SATURNO', kind: 'words' },
    { id: 'piramide-sol', icon: '🔺', family: 'Lectura piramidal', title: 'La pirámide del sol', intro: 'Lee la misma idea en pasos cada vez más largos.', routes: ['descubridores', 'aventureros'], text: 'El sol calienta la tierra.', instruction: 'Avanza de una línea a la siguiente y lee sin prisa.', hint: 'Sigue la pirámide desde la palabra más corta.', type: 'pyramid', visual: '☀️', lines: ['Sol', 'El sol', 'El sol calienta', 'El sol calienta la tierra.'], kind: 'words' },
    { id: 'piramide-luna', icon: '🌙', family: 'Lectura piramidal', title: 'La pirámide de la luna', intro: 'Gana confianza agregando una palabra en cada línea.', routes: ['aventureros', 'exploradores'], text: 'La luna acompaña la noche.', instruction: 'Lee cada escalón y observa cómo crece la frase.', hint: 'Empieza con luna y termina con una oración completa.', type: 'pyramid', visual: '🌙', lines: ['Luna', 'La luna', 'La luna acompaña', 'La luna acompaña la noche.'], kind: 'words' }
  ];

  const byId = Object.fromEntries(activities.map((activity) => [activity.id, activity]));
  const readerEntries = Object.fromEntries(activities.map((activity) => [activity.title, { text: activity.text, instruction: activity.instruction, hint: activity.hint, kind: activity.kind }]));
  window.RaicesReadingRegister?.(readerEntries);

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function tracked(text, kind = 'words') {
    if (kind === 'letters') return [...text.replace(/\s/g, '')].map((letter) => `<span class="read-unit read-letter" data-read-unit>${escapeHtml(letter)}</span>`).join('');
    if (kind === 'syllables') return text.split(/\s+/).map((part) => `<span class="read-unit read-syllable" data-read-unit>${escapeHtml(part)}</span>`).join(' ');
    return text.split(/(\s+)/).map((part) => /^\s+$/.test(part) ? part : `<span class="read-unit" data-read-unit>${escapeHtml(part)}</span>`).join('');
  }

  function route() {
    return $('.route.active')?.dataset.route || 'descubridores';
  }

  function save() {
    localStorage.setItem(KEY, JSON.stringify({ completed: [...completed] }));
  }

  function baseCompleted() {
    try { return new Set(JSON.parse(localStorage.getItem(BASE_KEY) || '{}').completed || []); } catch { return new Set(); }
  }

  function updateProgress() {
    const count = new Set([...baseCompleted(), ...completed]).size;
    $('#completed-count').textContent = count;
    $('#total-count').textContent = TOTAL;
    $('#progress-bar').style.width = `${Math.min(100, count / TOTAL * 100)}%`;
  }

  function card(activity) {
    return `<article class="lesson-card expanded-card ${completed.has(activity.id) ? 'completed' : ''}" data-expanded-card="${activity.id}"><span class="lesson-icon">${activity.icon}</span><small>${activity.family}</small><h3>${activity.title}</h3><p>${activity.intro}</p><button class="primary" type="button" data-expanded-lesson="${activity.id}">${completed.has(activity.id) ? 'Volver a explorar' : 'Abrir experiencia'}</button></article>`;
  }

  function addCards() {
    const grid = $('#lesson-grid');
    if (!grid || grid.dataset.expanding === 'yes') return;
    grid.dataset.expanding = 'yes';
    const selected = route();
    activities.filter((activity) => activity.routes.includes(selected)).forEach((activity) => {
      if (!grid.querySelector(`[data-expanded-card="${activity.id}"]`)) grid.insertAdjacentHTML('beforeend', card(activity));
    });
    $$('[data-expanded-lesson]', grid).forEach((button) => { button.onclick = () => open(button.dataset.expandedLesson); });
    grid.dataset.expanding = 'no';
    updateProgress();
  }

  function stage(activity) {
    const modelText = activity.kind === 'syllables' ? (activity.parts?.join(' ') || activity.text) : activity.text;
    const reading = `<div class="expanded-reading"><span class="expanded-visual" aria-hidden="true">${activity.visual}</span><p class="expanded-text ${activity.kind === 'syllables' ? 'model-syllables' : ''}">${tracked(modelText, activity.kind)}</p></div>`;
    if (activity.type === 'pyramid') {
      return `<div class="expanded-reading"><span class="expanded-visual" aria-hidden="true">${activity.visual}</span><div class="reading-pyramid">${activity.lines.map((line, index) => `<p class="pyramid-line pyramid-level-${index + 1}">${tracked(line, activity.kind)}</p>`).join('')}</div></div><p class="expanded-question">${escapeHtml(activity.instruction)}</p>`;
    }
    if (activity.type === 'build') {
      return `${reading}<p class="built-label">Tu palabra: <b id="expanded-built">—</b></p><div class="syllables expanded-parts">${activity.parts.map((part) => `<button type="button" data-expanded-part="${part}">${part}</button>`).join('')}</div><button type="button" class="secondary" id="expanded-clear">Borrar</button>`;
    }
    return `${reading}<p class="expanded-question">${escapeHtml(activity.instruction)}</p><div class="choice-grid">${activity.options.map((option) => `<button class="choice" type="button" data-expanded-answer="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join('')}</div>`;
  }

  function open(id) {
    const activity = byId[id];
    if (!activity) return;
    $('#practice-family').textContent = activity.family;
    $('#practice-title').textContent = activity.title;
    $('#practice-intro').textContent = activity.intro;
    $('#practice-stage').innerHTML = stage(activity);
    $('#reader-text-preview').textContent = activity.text;
    $('#instruction-live').textContent = activity.instruction;
    $('#feedback').textContent = 'Puedes probar, cambiar de respuesta o pedir una pista.';
    $$('[data-expanded-answer]').forEach((button) => {
      button.onclick = () => {
        $$('[data-expanded-answer]').forEach((item) => item.classList.remove('selected'));
        button.classList.add('selected');
        $('#feedback').textContent = button.dataset.expandedAnswer === activity.answer ? '¡Muy bien! Encontraste la respuesta.' : 'Todavía puedes probar otra opción o pedir una pista.';
      };
    });
    let built = [];
    $$('[data-expanded-part]').forEach((button) => {
      button.onclick = () => {
        built.push(button.dataset.expandedPart);
        $('#expanded-built').textContent = built.join('');
        $('#feedback').textContent = built.join('') === activity.answer ? `¡Construiste ${activity.answer}!` : 'Continúa con la siguiente sílaba.';
      };
    });
    if ($('#expanded-clear')) $('#expanded-clear').onclick = () => { built = []; $('#expanded-built').textContent = '—'; };
    $('#complete-practice').onclick = () => {
      completed.add(activity.id); save(); updateProgress(); addCards();
      $('#feedback').textContent = 'Experiencia guardada en este dispositivo. Puedes repetirla cuando quieras.';
    };
    $('#practice').hidden = false;
    $('#practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const gridObserver = new MutationObserver(() => window.requestAnimationFrame(addCards));
  gridObserver.observe($('#lesson-grid'), { childList: true });
  document.addEventListener('click', (event) => {
    if (event.target.closest('.route')) window.setTimeout(addCards);
    if (event.target.closest('[data-lesson]')) {
      window.setTimeout(() => { $('#complete-practice').onclick = originalComplete; updateProgress(); }, 0);
    }
    if (event.target.id === 'complete-practice') window.setTimeout(updateProgress, 0);
  });
  $('#reset-progress').onclick = () => {
    if (!window.confirm('¿Quieres borrar el progreso guardado en este dispositivo?')) return;
    const base = JSON.parse(localStorage.getItem(BASE_KEY) || '{}');
    base.completed = [];
    localStorage.setItem(BASE_KEY, JSON.stringify(base));
    completed.clear();
    save(); addCards(); updateProgress();
  };
  addCards();
})();
