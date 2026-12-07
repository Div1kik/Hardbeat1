function stopRestTimer() {
  if (ui.restHandle) { clearInterval(ui.restHandle); ui.restHandle = null; }
}

function stopInterval() {
  if (ui.interval && ui.interval.handle) clearInterval(ui.interval.handle);
  ui.interval = null;
  const el = document.getElementById('interval-overlay');
  if (el) el.classList.add('hidden');
}

function findLastLog(name) {
  const target = name.toLowerCase();
  for (let i = state.history.length - 1; i >= 0; i--) {
    const entry = state.history[i]; if (!entry || !Array.isArray(entry.exercises)) continue;
    const ex = entry.exercises.find(e => String(e?.name || '').toLowerCase() === target);
    if (ex && Array.isArray(ex.sets) && ex.sets.length) return { entry, exercise: ex };
  }
  return null;
}

function setDefaultsForExercise(ex) {
  const last = findLastLog(ex.name);
  if (!last) return { weight: ex.weight || 0, reps: ex.reps, hint: null };
  const lastSet = last.exercise.sets[last.exercise.sets.length - 1];
  const allDone = last.exercise.sets.every(s => (Number(s?.reps) || 0) >= ex.reps);
  const canIncrementWeight = Number(lastSet?.weight) > 0;
  const suggested = (allDone && canIncrementWeight) ? Math.round((Number(lastSet.weight) + 2.5) * 2) / 2 : (Number(lastSet?.weight) || 0);
  return { weight: suggested, reps: ex.reps, hint: { prev: `${Number(lastSet?.weight) || 0} кг × ${Number(lastSet?.reps) || 0}`, suggest: (allDone && canIncrementWeight) ? suggested : null, date: last.entry.date } };
}

function startWorkout(dayId) {
  const day = state.days.find(d => d.id === dayId);
  if (!day || day.exercises.length === 0) { alert('Добавьте упражнение в день.'); return; }
  stopRestTimer();
  ui.workout = { dayId, dayName: day.name, startTime: Date.now(), exIndex: 0, setIndex: 0, phase: 'work', restEndTime: 0, logs: {} };
  saveWorkoutState();
  document.body.classList.add('fullscreen');
  render();
}

function renderWorkout(el) {
  stopRestTimer();
  const w = ui.workout;
  const day = state.days.find(d => d.id === w.dayId);
  if (!day) { ui.workout = null; clearWorkoutState(); setTab('program'); return; }
  if (w.phase === 'done') {
    el.innerHTML = `<div class="done-screen"><div class="done-emoji">💪</div><h2>Тренировка завершена!</h2><p class="muted">${esc(day.name)} · ${fmtDur((Date.now() - w.startTime) / 1000)}</p><button type="button" class="btn-primary big" data-action="go-program">К программе</button><button type="button" class="btn-secondary big" data-action="restart" data-day="${esc(day.id)}">Ещё раз</button></div>`;
    return;
  }
  const ex = day.exercises[w.exIndex] || day.exercises[0];
  const totalEx = day.exercises.length;
  const totalSets = day.exercises.reduce((a, e) => a + e.sets, 0);
  let doneSets = 0;
  for (let i = 0; i < w.exIndex; i++) doneSets += (day.exercises[i]?.sets || 0);
  doneSets += w.setIndex;
  const pct = totalSets ? Math.min(100, Math.round((doneSets / totalSets) * 100)) : 0;
  const isRest = w.phase === 'rest';
  const logs = w.logs[ex.id] || [];
  const currentLog = logs[w.setIndex] || null;
  const defaults = setDefaultsForExercise(ex);
  const weight = currentLog ? currentLog.weight : (logs[logs.length - 1]?.weight ?? defaults.weight);
  const reps = currentLog ? currentLog.reps : defaults.reps;
  let restLeft = 0;
  if (isRest) restLeft = Math.max(0, Math.ceil((w.restEndTime - Date.now()) / 1000));
  if (isRest && restLeft <= 0) { finishRest(false); return; }

  el.innerHTML = `
    <div class="wo-head">
      <button type="button" class="btn-icon" data-action="go-program">←</button>
      <div><div class="wo-title">${esc(day.name)}</div><div class="wo-sub">Упр. ${w.exIndex + 1} из ${totalEx}</div></div>
      <div class="wo-progress">${pct}%</div>
    </div>
    <div class="wo-card">
      <h2 class="wo-exname">${esc(ex.name)}</h2>
      <div class="wo-meta">${ex.sets}×${ex.reps}${ex.weight ? ' · ' + ex.weight + ' кг' : ''}</div>
      ${exerciseMovementSvg(ex.name, getExerciseGroup(ex.name))}
      ${defaults.hint && !logs.length ? `<div class="prev-hint">Прошлый раз: <b>${esc(defaults.hint.prev)}</b>${defaults.hint.suggest ? `<br>💡 Рекомендую: <span class="suggest">${defaults.hint.suggest} кг</span>` : ''}</div>` : ''}
      <details class="tech"><summary>Схема, техника и советы</summary>${renderSchemeCard(ex.name, ex.technique)}</details>
      <div class="sets-row">${Array.from({ length: ex.sets }, (_, i) => { const log = logs[i]; const cls = i < w.setIndex ? 'done' : i === w.setIndex ? 'current' : ''; return `<div class="set-pill ${cls}">${log ? log.weight+'×'+log.reps : i + 1}</div>`; }).join('')}</div>
      ${isRest ? `<div class="timer-block"><div class="timer-label">Отдых</div><div class="timer-display" id="timer-display">${fmt(restLeft)}</div><div class="timer-controls"><button type="button" class="btn-secondary" data-action="adjust" data-delta="-15">−15с</button><button type="button" class="btn-secondary" data-action="adjust" data-delta="15">+15с</button></div></div><button type="button" class="btn-primary big" data-action="skip-rest">Пропустить →</button>` : `<div class="set-inputs"><label>Вес, кг<input id="set-weight" type="number" inputmode="decimal" step="0.5" min="0" value="${weight}"></label><label>Повторы<input id="set-reps" type="number" inputmode="numeric" min="0" value="${reps}"></label></div><button type="button" class="btn-primary big" data-action="complete-set">Выполнено ✓</button>`}
    </div>`;

  if (isRest && restLeft > 0) {
    ui.restHandle = setInterval(() => {
      if (!ui.workout) { stopRestTimer(); return; }
      const left = Math.ceil((ui.workout.restEndTime - Date.now()) / 1000);
      if (left <= 0) { finishRest(false); return; }
      const disp = document.getElementById('timer-display');
      if (disp) disp.textContent = fmt(left);
    }, 200);
  }
}

function completeSet() {
  const w = ui.workout; if (!w) return; const day = state.days.find(d => d.id === w.dayId); if (!day) return; const ex = day.exercises[w.exIndex]; if (!ex) return;
  const weight = Math.max(0, parseFloat(document.getElementById('set-weight')?.value) || 0); const reps = Math.max(0, parseInt(document.getElementById('set-reps')?.value, 10) || 0);
  if (!w.logs[ex.id]) w.logs[ex.id] = []; w.logs[ex.id][w.setIndex] = { weight, reps };
  const restSec = ex.rest || 0; const isLastSet = w.setIndex + 1 >= ex.sets; const isLastEx = w.exIndex + 1 >= day.exercises.length;
  if (!isLastSet) { w.setIndex++; startRestTimer(restSec); } else if (!isLastEx) { w.exIndex++; w.setIndex = 0; startRestTimer(restSec); } else { finishWorkout(); }
}

function startRestTimer(sec) { stopRestTimer(); ui.workout.phase = 'rest'; ui.workout.restEndTime = Date.now() + sec * 1000; saveWorkoutState(); if (sec <= 0) { finishRest(true); return; } render(); }
function finishRest(silent) { stopRestTimer(); if (!ui.workout) return; ui.workout.phase = 'work'; ui.workout.restEndTime = 0; if (!silent) beep(660, 2); saveWorkoutState(); render(); }
function adjustRest(delta) { if (!ui.workout) return; ui.workout.restEndTime += delta * 1000; if (ui.workout.restEndTime - Date.now() <= 0) { finishRest(true); return; } saveWorkoutState(); const left = Math.ceil((ui.workout.restEndTime - Date.now()) / 1000); const disp = document.getElementById('timer-display'); if (disp) disp.textContent = fmt(left); }
function finishWorkout() { stopRestTimer(); const w = ui.workout; const day = state.days.find(d => d.id === w.dayId); if (!day) return; const duration = Math.max(0, Math.round((Date.now() - w.startTime) / 1000)); const entry = { id: uid(), date: new Date().toISOString(), dayId: w.dayId, dayName: day.name, duration, exercises: day.exercises.map(ex => ({ name: ex.name, sets: (w.logs[ex.id] || []).filter(Boolean) })).filter(e => e.sets.length > 0) }; state.history.push(entry); save(); w.phase = 'done'; beep(880, 3); clearWorkoutState(); render(); }

function applyPreset(w, r, n) { const iw = document.getElementById('int-work'), ir = document.getElementById('int-rest'), inb = document.getElementById('int-rounds'); if (iw) iw.value = w; if (ir) ir.value = r; if (inb) inb.value = n; }
function startInterval() {
  stopInterval(); const work = Math.max(1, parseInt(document.getElementById('int-work')?.value, 10) || 40); const rest = Math.max(0, parseInt(document.getElementById('int-rest')?.value, 10) || 20); const rounds = Math.max(1, parseInt(document.getElementById('int-rounds')?.value, 10) || 8); const prep = Math.max(0, parseInt(document.getElementById('int-prep')?.value, 10) || 5);
  state.settings.intWork = work; state.settings.intRest = rest; state.settings.intRounds = rounds; state.settings.intPrep = prep; save();
  ui.interval = { paused: false, pausedLeft: null, phase: prep > 0 ? 'prep' : 'work', round: 1, work, rest, rounds, prep, phaseEnd: Date.now() + (prep > 0 ? prep : work) * 1000, handle: null };
  document.getElementById('interval-overlay').classList.remove('hidden'); document.body.classList.add('fullscreen'); updateIntervalUI(); ui.interval.handle = setInterval(intervalTick, 150);
}
function intervalTick() { const it = ui.interval; if (!it || it.paused) return; const left = Math.ceil((it.phaseEnd - Date.now()) / 1000); if (left <= 0) intervalAdvance(); else updateIntervalUI(left); }
function intervalAdvance() { const it = ui.interval; if (!it) return; if (it.phase === 'prep') { it.phase = 'work'; it.phaseEnd = Date.now() + it.work * 1000; beep(880, 2); } else if (it.phase === 'work') { if (it.round >= it.rounds) { it.phase = 'done'; clearInterval(it.handle); it.handle = null; beep(1046, 3, 0.5); updateIntervalUI(0); return; } if (it.rest > 0) { it.phase = 'rest'; it.phaseEnd = Date.now() + it.rest * 1000; beep(440, 1, 0.4); } else { it.round++; it.phase = 'work'; it.phaseEnd = Date.now() + it.work * 1000; beep(660, 1, 0.3); } } else if (it.phase === 'rest') { it.round++; it.phase = 'work'; it.phaseEnd = Date.now() + it.work * 1000; beep(880, 2); } updateIntervalUI(); }
function updateIntervalUI(forceLeft) { const it = ui.interval; if (!it) return; const ov = document.getElementById('interval-overlay'); ov.className = 'interval-overlay phase-' + (it.phase === 'done' ? 'work' : it.phase); let phaseLabel = 'ПОДГОТОВКА'; if (it.phase === 'work') phaseLabel = 'РАБОТА'; else if (it.phase === 'rest') phaseLabel = 'ОТДЫХ'; else if (it.phase === 'done') phaseLabel = 'ГОТОВО'; let left = 0; if (it.phase !== 'done') { if (it.paused && it.pausedLeft != null) left = it.pausedLeft; else if (forceLeft !== undefined) left = forceLeft; else left = Math.max(0, Math.ceil((it.phaseEnd - Date.now()) / 1000)); } document.getElementById('int-phase').textContent = phaseLabel; document.getElementById('int-time').textContent = it.phase === 'done' ? '✓' : fmt(left); document.getElementById('int-round').textContent = it.phase === 'done' ? `Все ${it.rounds} кругов` : `Круг ${it.round} / ${it.rounds}`; document.getElementById('int-toggle').textContent = it.phase === 'done' ? 'Заново' : (it.paused ? 'Продолжить' : 'Пауза'); }
function toggleInterval() { const it = ui.interval; if (!it) return; if (it.phase === 'done') { startInterval(); return; } if (it.paused) { it.phaseEnd = Date.now() + (it.pausedLeft || 0) * 1000; it.paused = false; it.pausedLeft = null; } else { it.pausedLeft = Math.max(0, Math.ceil((it.phaseEnd - Date.now()) / 1000)); it.paused = true; } updateIntervalUI(); }
function resetInterval() { const it = ui.interval; if (!it) return; if (it.handle) clearInterval(it.handle); it.paused = false; it.pausedLeft = null; it.phase = it.prep > 0 ? 'prep' : 'work'; it.round = 1; it.phaseEnd = Date.now() + (it.prep > 0 ? it.prep : it.work) * 1000; updateIntervalUI(); it.handle = setInterval(intervalTick, 150); }
function closeInterval() { stopInterval(); document.body.classList.remove('fullscreen'); render(); }
