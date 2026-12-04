(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const MODE_KEY = 'raices-leer-alegria-reader-v1';
  const activities = {
    'Detectives de sonidos': { text: 'SOL', instruction: 'Escucha la palabra sol. Elige la letra con la que comienza.', hint: 'Alarga el comienzo: sssol.', kind: 'letters' },
    'Construimos una palabra': { text: 'CAMINO', instruction: 'Toca las sílabas en orden para construir la palabra camino.', hint: 'Primero ca, después mi y al final no.', kind: 'syllables' },
    'La frase que crece': { text: 'La luna ilumina el camino.', instruction: 'Lee cada línea. Puedes escucharla o mostrar un fragmento por vez.', hint: 'Empieza con la primera palabra y agrega una parte en cada línea.', kind: 'words' },
    'La semilla viajera': { text: 'El viento levantó una semilla y la llevó hasta un jardín. Allí encontró tierra húmeda, descansó y empezó a crecer.', instruction: 'Lee la historia y elige qué ayudó a la semilla a comenzar su viaje.', hint: 'Busca la acción del viento en la primera oración.', kind: 'words' },
    'Luces que cuentan': { text: 'Azul, amarillo, verde', instruction: 'Observa los colores de izquierda a derecha y luego elige la misma secuencia.', hint: 'Nombra los colores en voz baja: azul, amarillo, verde.', kind: 'words' }
  };
  window.RaicesReadingRegister = (newActivities) => Object.assign(activities, newActivities);
  let mode = localStorage.getItem(MODE_KEY) || 'voice';
  let active = null;
  let scope = null;
  let utterance = null;
  let timer = 0;
  let index = 0;
  let paused = false;
  let boundaryReceived = false;

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  }

  function words(text) {
    return text.split(/(\s+)/).map((part) => /^\s+$/.test(part) ? part : `<span class="read-unit" data-read-unit>${escapeHtml(part)}</span>`).join('');
  }

  function letters(text) {
    return [...text].map((letter) => `<span class="read-unit read-letter" data-read-unit>${escapeHtml(letter)}</span>`).join('');
  }

  function currentActivity() {
    return activities[$('#practice-title')?.textContent.trim()] || null;
  }

  function units() {
    return scope ? $$('[data-read-unit]', scope) : [];
  }

  function clearMarks() {
    units().forEach((unit) => unit.classList.remove('is-reading', 'was-read'));
  }

  function mark(position) {
    const items = units();
    if (!items.length) return;
    index = Math.max(0, Math.min(position, items.length - 1));
    items.forEach((unit, unitIndex) => {
      unit.classList.toggle('is-reading', unitIndex === index);
      unit.classList.toggle('was-read', unitIndex < index);
    });
    items[index].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function status(message) {
    $('#reader-status').textContent = message;
  }

  function buttons(running, isPaused = false) {
    $('#reader-play').disabled = running && !isPaused;
    $('#reader-pause').disabled = !running || isPaused || mode === 'guided';
    $('#reader-resume').disabled = !isPaused;
    $('#reader-stop').disabled = !running && !isPaused;
  }

  function cancelVoice() {
    utterance = null;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function stop(reset = true) {
    window.clearTimeout(timer);
    cancelVoice();
    paused = false;
    if (reset) {
      index = 0;
      clearMarks();
      status('Lista para escuchar o seguir con luz.');
    }
    buttons(false);
  }

  function guidedStep(position = 0) {
    const items = units();
    if (!items.length) return;
    if (position >= items.length) {
      items.forEach((unit) => { unit.classList.add('was-read'); unit.classList.remove('is-reading'); });
      status('Lectura visual completada. Puedes repetirla cuando quieras.');
      buttons(false);
      return;
    }
    mark(position);
    status(`Siguiendo con luz: parte ${position + 1} de ${items.length}.`);
    const savedRate = Number(localStorage.getItem('raices-reader-rate')) || Number($('#voice-rate')?.value) || .85;
    timer = window.setTimeout(() => guidedStep(position + 1), Math.max(520, 900 / savedRate));
  }

  function boundaryIndex(event, text, count) {
    if (!count) return 0;
    if (active?.kind === 'letters' && scope === $('#practice-stage')) {
      return Math.min([...text.slice(0, Number(event.charIndex) || 0).replace(/\s/g, '')].length, count - 1);
    }
    const before = text.slice(0, Number(event.charIndex) || 0).trim();
    return Math.min(before ? before.split(/\s+/).length - 1 : 0, count - 1);
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) {
      mode = 'guided';
      applyMode();
      guidedStep(0);
      status('La voz del dispositivo no está disponible. Continúo con luz.');
      return;
    }
    window.clearTimeout(timer);
    cancelVoice();
    clearMarks();
    index = 0;
    boundaryReceived = false;
    const speech = new SpeechSynthesisUtterance(text);
    utterance = speech;
    speech.lang = 'es-PE';
    speech.rate = Number($('#voice-rate')?.value) || .85;
    const voices = window.speechSynthesis.getVoices().filter((voice) => /^es/i.test(voice.lang));
    speech.voice = voices.find((voice) => /Elvira|Helena|Laura|Mónica|Paulina|Sabina|Sofia/i.test(voice.name)) || voices[0] || null;
    const items = units();
    speech.onstart = () => { mark(0); status('Audio y luz en curso. Sigue la parte iluminada.'); buttons(true); };
    speech.onboundary = (event) => {
      boundaryReceived = active?.kind === 'words';
      mark(boundaryIndex(event, text, items.length));
    };
    speech.onend = () => {
      if (utterance !== speech) return;
      items.forEach((unit) => { unit.classList.add('was-read'); unit.classList.remove('is-reading'); });
      utterance = null;
      paused = false;
      status('Lectura completada. Puedes repetirla cuando quieras.');
      buttons(false);
    };
    speech.onerror = () => {
      if (utterance !== speech) return;
      utterance = null;
      mode = 'guided';
      applyMode();
      clearMarks();
      guidedStep(0);
      status('No se pudo usar la voz. Continúo con luz para no interrumpir la lectura.');
    };
    window.speechSynthesis.speak(speech);
    if (items.length > 1) {
      const interval = Math.max(500, (text.length * 55 / items.length) / speech.rate);
      const fallback = (position) => {
        if (utterance !== speech || boundaryReceived || paused) return;
        mark(position);
        if (position + 1 < items.length) timer = window.setTimeout(() => fallback(position + 1), interval);
      };
      timer = window.setTimeout(() => fallback(0), 320);
    }
  }

  function play(text = active?.text, target = $('#practice-stage')) {
    if (!text || !target) return;
    stop(false);
    scope = target;
    clearMarks();
    index = 0;
    if (mode === 'guided') { buttons(true); guidedStep(0); } else speak(text);
  }

  function pause() {
    if (!utterance || !('speechSynthesis' in window)) return;
    window.speechSynthesis.pause();
    window.clearTimeout(timer);
    paused = true;
    status('Lectura pausada. Pulsa Continuar cuando estés listo.');
    buttons(true, true);
  }

  function resume() {
    if (!paused || !('speechSynthesis' in window)) return;
    window.speechSynthesis.resume();
    paused = false;
    status('Audio y luz en curso. Sigue la parte iluminada.');
    buttons(true);
  }

  function applyMode() {
    $$('[data-reader-mode]').forEach((button) => {
      const chosen = button.dataset.readerMode === mode;
      button.classList.toggle('active', chosen);
      button.setAttribute('aria-pressed', String(chosen));
    });
    $('#reader-play').textContent = mode === 'voice' ? '🔊 Escuchar y ver' : '✨ Seguir con luz';
    $('#reader-pause').hidden = mode === 'guided';
    $('#reader-resume').hidden = mode === 'guided';
    localStorage.setItem(MODE_KEY, mode);
  }

  function enhanceStage() {
    const stage = $('#practice-stage');
    if (!stage) return;
    active = currentActivity();
    if (!active) return;
    const alreadyTracked = stage.querySelector('[data-read-unit]');
    if (!alreadyTracked && active.kind === 'letters') {
      const target = $('.big-word', stage);
      if (target) target.innerHTML = letters(active.text);
    } else if (!alreadyTracked && active.kind === 'syllables') {
      $$('[data-part]', stage).forEach((part) => part.classList.add('read-unit', 'read-syllable'));
      $$('[data-part]', stage).forEach((part) => part.setAttribute('data-read-unit', ''));
    } else if (!alreadyTracked && $('#practice-title').textContent.trim() === 'La frase que crece') {
      const lines = $$('.pyramid span', stage);
      const target = lines.at(-1);
      if (target) { target.classList.add('tracked-line'); target.innerHTML = words(active.text); }
    } else if (!alreadyTracked && $('#practice-title').textContent.trim() === 'La semilla viajera') {
      const target = $('article > p', stage);
      if (target) { target.classList.add('story-text'); target.innerHTML = words(active.text); }
    } else if (!alreadyTracked) {
      const row = $('.memory-row', stage);
      if (row) row.insertAdjacentHTML('beforebegin', `<p class="color-words">${words(active.text)}</p>`);
    }
    $('#reader-text-preview').textContent = active.text;
    $('#instruction-live').innerHTML = words(active.instruction);
    scope = stage;
    stop();
  }

  const observer = new MutationObserver(() => window.requestAnimationFrame(enhanceStage));
  observer.observe($('#practice-stage'), { childList: true, subtree: true });
  $$('[data-reader-mode]').forEach((button) => {
    button.onclick = () => { stop(); mode = button.dataset.readerMode; applyMode(); status(mode === 'voice' ? 'Audio y luz seleccionados.' : 'Lectura visual sin audio seleccionada.'); };
  });
  $('#reader-play').onclick = () => play();
  $('#reader-repeat').onclick = () => play();
  $('#reader-pause').onclick = pause;
  $('#reader-resume').onclick = resume;
  $('#reader-stop').onclick = () => stop();
  $('#hear-instruction').onclick = () => {
    active = currentActivity();
    if (!active) return;
    $('#instruction-live').innerHTML = words(active.instruction);
    play(active.instruction, $('#instruction-live'));
  };
  $('#show-help').onclick = () => {
    active = currentActivity();
    if (!active) return;
    $('#feedback').textContent = active.hint;
    $('#instruction-live').innerHTML = words(active.hint);
    play(active.hint, $('#instruction-live'));
  };
  $('#close-practice').addEventListener('click', () => stop());
  $('#voice-rate').addEventListener('input', (event) => localStorage.setItem('raices-reader-rate', event.target.value));
  window.addEventListener('beforeunload', () => stop(false));
  applyMode();
  buttons(false);
})();
