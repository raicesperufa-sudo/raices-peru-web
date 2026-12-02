(() => {
  'use strict';
  const data = window.RaicesDecisionsData;
  if (!data) return;
  const activity = data.activities['RA-AV-001'];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clean = (value, max = 240) => String(value || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
  const journalKey = 'raices-decisiones-bitacora-v1';
  const laterKey = 'raices-decisiones-continuar-v1';
  let step = 0;
  const choices = new Set();

  const log = (type, detail, support = 'none') => window.RaicesPedagogy?.record({
    activityId: activity.id,
    activityTitle: activity.title,
    sceneId: data.program.method[step]?.[1] || 'cierre',
    type,
    detail,
    support,
    context: `programa:decisiones;metodo:${data.program.method[step]?.[0] || 'S'};nivel:${activity.level}`,
    uncertainty: 'La evidencia describe una elección contextual en esta actividad; no es una capacidad general.'
  });

  const panels = $$('.step-panel');
  const methodList = $('#method-list');
  data.program.method.forEach(([letter, label]) => {
    const item = document.createElement('li');
    item.innerHTML = `<b>${letter}</b>${label}`;
    methodList.append(item);
  });

  $('#situation').textContent = activity.situation;
  $('#decision-question').textContent = activity.question;
  $('#activity-feedback').textContent = activity.feedback;
  $('#creative-task').textContent = activity.creative;
  $('#family-task').textContent = activity.family;
  activity.reflections.forEach((text, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', () => { button.classList.toggle('is-selected'); log('estrategia', `Consideró la pregunta ${index + 1}.`); });
    $('#reflection-grid').append(button);
  });
  activity.journalPrompts.forEach((text) => $('#journal-prompt').add(new Option(text, text)));

  const alternativeById = (id) => activity.alternatives.find((item) => item.id === id);
  activity.alternatives.forEach((alternative) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.choice = alternative.id;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = alternative.label;
    button.addEventListener('click', () => {
      const selected = !choices.has(alternative.id);
      if (selected) choices.add(alternative.id); else choices.delete(alternative.id);
      button.setAttribute('aria-pressed', String(selected));
      log('decision', `${selected ? 'Consideró' : 'Retiró'} la posibilidad ${alternative.id}.`);
    });
    $('#alternatives').append(button);
  });

  const renderStep = (next) => {
    step = Math.max(0, Math.min(5, next));
    panels.forEach((panel, index) => { panel.hidden = index !== step; });
    $$('#method-list li').forEach((item, index) => item.classList.toggle('is-current', index === step));
    $('#step-label').textContent = `Paso ${step + 1} de 6`;
    $('#activity-state').textContent = data.program.method[step][1];
    $('#progress-bar').style.width = `${((step + 1) / 6) * 100}%`;
    if (step === 4) renderSummary();
    $('#aventura').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };

  const renderSummary = () => {
    const summary = $('#choice-summary');
    summary.replaceChildren();
    const labels = [...choices].map((id) => alternativeById(id)?.label).filter(Boolean);
    const other = clean($('#other-text').value, 180);
    if (!labels.length && !other) {
      const row = document.createElement('p'); row.textContent = 'Elegiste darte más tiempo. También es una decisión válida.'; summary.append(row);
      return;
    }
    labels.forEach((label) => { const row = document.createElement('p'); row.textContent = label; summary.append(row); });
    if (other) { const row = document.createElement('p'); row.textContent = `Otra idea: ${other}`; summary.append(row); }
  };

  const start = () => {
    if (!window.RaicesAccess?.require(activity.tier, activity.title)) return;
    window.RaicesPedagogy?.start({ id: activity.id, title: activity.title });
    $('#catalogo').hidden = true;
    $('#aventura').hidden = false;
    $('#completion').hidden = true;
    panels.forEach((panel) => { panel.hidden = true; });
    log('interes', 'Eligió explorar un dilema de inclusión y convivencia.');
    renderStep(0);
  };

  $$('[data-start]').forEach((button) => button.addEventListener('click', start));
  $$('[data-next]').forEach((button) => button.addEventListener('click', () => {
    if (step === 2) {
      const other = clean($('#other-text').value, 180);
      if (!choices.size && !other) $('#support-feedback').textContent = 'Puedes elegir una posibilidad, escribir otra o continuar para darte más tiempo.';
      if (other) log('creacion', 'Propuso una posibilidad propia.');
    }
    if (step === 3 && clean($('#reflection-text').value)) log('estrategia', 'Expresó una reflexión antes de elegir.');
    if (step === 4 && clean($('#explain-text').value)) log('respuesta', 'Explicó qué le hizo pensar en su posibilidad.');
    renderStep(step + 1);
  }));
  $$('[data-back]').forEach((button) => button.addEventListener('click', () => renderStep(step - 1)));
  $$('[data-need]').forEach((button) => button.addEventListener('click', () => { button.classList.toggle('is-seen'); log('estrategia', `Observó la perspectiva ${button.dataset.need}.`); }));
  $('[data-other-toggle]').addEventListener('click', () => { const box = $('[data-other-box]'); box.hidden = !box.hidden; if (!box.hidden) $('#other-text').focus(); });
  $('[data-hint]').addEventListener('click', () => { $('#support-feedback').textContent = activity.hint; log('pista', 'Pidió una pista para considerar diferentes necesidades.', 'requested'); });
  $('[data-time]').addEventListener('click', () => { $('#support-feedback').textContent = 'Tómate el tiempo que necesites. Puedes observar otra vez o continuar después.'; log('pausa', 'Eligió más tiempo para pensar.', 'requested'); });

  const speakSituation = () => {
    const text = `${activity.title}. ${activity.situation} ${activity.question}`;
    const rate = Number($('[data-rate]').value) || .76;
    if (!window.RaicesVoice?.speak(text, { force: true, rate })) $('#support-feedback').textContent = 'La voz no está disponible en este dispositivo. El texto permanece visible.';
    else log('lectura', 'Escuchó la situación narrada.');
  };
  $('[data-listen]').addEventListener('click', speakSituation);
  $('[data-replay]').addEventListener('click', speakSituation);
  $('[data-stop]').addEventListener('click', () => { window.RaicesVoice?.stop(); log('pausa', 'Detuvo la narración.'); });

  const readJournal = () => { try { const rows = JSON.parse(localStorage.getItem(journalKey) || '[]'); return Array.isArray(rows) ? rows.slice(0, 8) : []; } catch (_) { return []; } };
  const renderJournal = () => {
    const list = $('#journal-list'); list.replaceChildren();
    readJournal().forEach((entry) => { const item = document.createElement('li'); item.textContent = `${entry.prompt}: ${entry.text}`; list.append(item); });
  };
  $('[data-save-journal]').addEventListener('click', () => {
    const text = clean($('#journal-text').value, 240);
    if (!text) { $('#journal-status').textContent = 'Escribe una idea o deja la bitácora vacía. Guardar es opcional.'; return; }
    const rows = readJournal(); rows.unshift({ prompt: clean($('#journal-prompt').value, 80), text, activity: activity.id, at: new Date().toISOString() });
    localStorage.setItem(journalKey, JSON.stringify(rows.slice(0, 8)));
    $('#journal-text').value = '';
    $('#journal-status').textContent = 'Guardado solo en este dispositivo.';
    log('transferencia', 'Guardó voluntariamente una idea local en la bitácora.');
    renderJournal();
  });
  $('[data-clear-journal]').addEventListener('click', () => { localStorage.removeItem(journalKey); $('#journal-status').textContent = 'La bitácora local fue borrada.'; renderJournal(); });
  $('[data-later]').addEventListener('click', () => { localStorage.setItem(laterKey, JSON.stringify({ activity: activity.id, step, at: new Date().toISOString() })); log('pausa', 'Eligió continuar después.'); $('#journal-status').textContent = 'Tu punto de la ruta quedó guardado en este dispositivo.'; });
  $('[data-finish]').addEventListener('click', () => {
    log('cierre', 'Cerró la aventura sin calificación.');
    window.RaicesPedagogy?.finish('CREATING');
    window.RaicesPedagogy?.saveCurrent();
    panels.forEach((panel) => { panel.hidden = true; });
    $('#completion').hidden = false;
    localStorage.removeItem(laterKey);
  });
  $('[data-restart]').addEventListener('click', start);
  renderJournal();
})();
