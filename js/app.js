function renderSchemeCard(name, fallbackTechnique) {
  const info = getExerciseInfo(name);
  const group = info ? info.group : 'Общая';
  const tech = (info && info.technique) || fallbackTechnique || 'Держите корпус под контролем и выполняйте движение плавно без рывков.';
  const setup = info?.machineSetup || 'Проверьте устойчивую опору и ровное положение корпуса перед первым повторением.';
  const tips = (info && Array.isArray(info.tips) && info.tips.length)
    ? info.tips
    : ['Следите за дыханием: усилие — на выдохе', 'Не гонитесь за весом в ущерб амплитуде'];

  return `
    <div class="scheme-box">
      <div class="scheme-svg-wrap">${muscleDiagramSvg(group)}</div>
      <div>
        <span class="scheme-badge">Схема • ${esc(group)}</span>
        <div class="scheme-tech">${esc(tech)}</div>
        <div class="scheme-setup"><b>Настройка / положение:</b> ${esc(setup)}</div>
        <ul class="scheme-tips">
          ${tips.map(t => `<li>${esc(t)}</li>`).join('')}
        </ul>
      </div>
    </div>`;
}

function renderWarmupCooldownBlock(day) {
  const plan = buildWarmupAndCooldown(day);
  return `
    <details class="rz-box">
      <summary>
        <span>🔥 Разминка и заминка (${esc(plan.groups.join(', '))})</span>
        <span class="rz-pill warm">План</span>
      </summary>
      <div style="margin-top:10px;">
        <div style="font-weight:700;color:#ff9f0a;font-size:12px;text-transform:uppercase;">Разминка перед тренировкой</div>
        <ul class="rz-list">${plan.warmup.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div style="font-weight:700;color:var(--success);font-size:12px;text-transform:uppercase;margin-top:10px;">Заминка после тренировки</div>
        <ul class="rz-list">${plan.cooldown.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </details>`;
}

function applyPresetProgram(presetId) {
  const preset = WORKOUT_PRESETS.find(p => p.id === presetId) || WORKOUT_PRESETS[0];
  if (!preset) return;
  if (state.days.length > 0 && !confirm(`Загрузить «${preset.title}»? Текущие дни программы будут заменены.`)) return;
  state.days = preset.days.map(d => ({
    id: uid(),
    name: d.name,
    exercises: d.exercises.map(ex => ({
      id: uid(),
      name: ex.name,
      sets: ex.sets,
      reps: ex.reps,
      weight: ex.weight,
      rest: ex.rest,
      technique: getExerciseInfo(ex.name)?.technique || '',
    })),
  }));
  save();
  render();
}

function calculateTDEE() {
  const p = state.profile;
  let bmr = 0;
  if (p.bf > 0 && p.bf < 60) {
    const lbm = p.weight * (1 - p.bf / 100);
    bmr = 370 + (21.6 * lbm);
  } else if (p.gender === 'male') {
    bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + 5;
  } else {
    bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age - 161;
  }
  return Math.round(bmr * p.activity);
}

function estimateBodyFat(gender, height, measurements) {
  const { neck, waist, hips } = measurements;
  if (!(height > 0 && neck > 0 && waist > neck)) return null;
  if (gender === 'female' && !(hips > 0 && waist + hips > neck)) return null;
  const inches = value => value / 2.54;
  const circumference = inches(gender === 'female' ? waist + hips - neck : waist - neck);
  const heightInches = inches(height);
  const estimate = gender === 'female'
    ? 163.205 * Math.log10(circumference) - 97.684 * Math.log10(heightInches) - 78.387
    : 86.010 * Math.log10(circumference) - 70.041 * Math.log10(heightInches) + 36.76;
  return Number.isFinite(estimate) && estimate >= 2 && estimate <= 70 ? Math.round(estimate * 10) / 10 : null;
}

function readCalculatorInputs() {
  const profile = state.profile;
  profile.gender = document.getElementById('c-gender').value;
  profile.age = Math.max(10, Math.min(99, parseInt(document.getElementById('c-age').value, 10) || 25));
  profile.weight = Math.max(30, Math.min(250, parseFloat(document.getElementById('c-weight').value) || 75));
  profile.height = Math.max(100, Math.min(250, parseInt(document.getElementById('c-height').value, 10) || 175));
  profile.activity = parseFloat(document.getElementById('c-activity').value) || 1.375;
  profile.measurements = {
    neck: Math.max(0, parseFloat(document.getElementById('c-neck').value) || 0),
    waist: Math.max(0, parseFloat(document.getElementById('c-waist').value) || 0),
    hips: Math.max(0, parseFloat(document.getElementById('c-hips').value) || 0),
  };
}

function closeMoreMenu() {
  const menu = document.getElementById('more-menu');
  if (menu) menu.classList.add('hidden');
}

function syncThemeButton() {
  const btn = document.getElementById('btn-theme-top');
  if (!btn) return;
  const isLight = state.settings.theme === 'light';
  btn.textContent = isLight ? '🌙' : '☀️';
  btn.title = isLight ? 'Тёмная тема' : 'Светлая тема';
}

function updateNav(tab) {
  document.querySelectorAll('.bottom-nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.dropdown-item').forEach(b => b.classList.toggle('active-tool', b.dataset.menuTab === tab));
  syncThemeButton();
}

function setTab(tab) {
  closeMoreMenu();
  ui.tab = tab;
  if (!ui.workout) document.body.classList.remove('fullscreen');
  updateNav(tab);
  render();
}

function render() {
  syncThemeButton();
  const el = document.getElementById('view');
  if (!el) return;
  if (ui.workout) return renderWorkout(el);
  if (ui.tab === 'program') return renderProgram(el);
  if (ui.tab === 'calories') return renderCalories(el);
  if (ui.tab === 'timer') return renderTimer(el);
  if (ui.tab === 'trainer') return renderTrainer(el);
  if (ui.tab === 'history') return renderHistory(el);
  if (ui.tab === 'settings') return renderSettings(el);
}

function renderProgram(el) {
  const q = QUOTES[ui.quoteIdx % QUOTES.length] || QUOTES[0];
  const selectedPreset = WORKOUT_PRESETS.find(p => p.id === ui.selectedPresetId) || WORKOUT_PRESETS[0];
  ui.selectedPresetId = selectedPreset.id;

  let html = `
    <div class="quote-card">
      <div class="quote-top">
        <span class="quote-tag">🔥 Мотивация дня</span>
        <button type="button" class="quote-btn" data-action="next-quote">Новая цитата</button>
      </div>
      <p class="quote-text">«${esc(q.text)}»</p>
      <div class="quote-author">${esc(q.author)}</div>
    </div>`;

  if (state.days.length === 0) {
    html += `<div class="empty"><span class="empty-ico">💪</span>Пока пусто.<br>Создайте свой день или выберите готовую программу в списке ниже 👇</div>`;
  } else {
    html += state.days.map(day => `
      <section class="day">
        <header class="day-head">
          <input class="day-name" data-day="${esc(day.id)}" value="${esc(day.name)}" placeholder="Название дня">
          <div class="day-actions">
            <button type="button" class="btn-icon" data-action="start" data-day="${esc(day.id)}" title="Начать">▶</button>
            <button type="button" class="btn-icon danger" data-action="delday" data-day="${esc(day.id)}" title="Удалить">✕</button>
          </div>
        </header>
        ${renderWarmupCooldownBlock(day)}
        <div class="exercises">
          ${day.exercises.map(ex => `
            <div class="ex">
              <div class="ex-main">
                <div class="ex-name">${esc(ex.name)}</div>
                <div class="ex-meta">${ex.sets}×${ex.reps}${ex.weight ? ' · ' + ex.weight + ' кг' : ''} · отдых ${ex.rest}с</div>
                  <button type="button" class="picker-item-svg movement-preview-trigger" data-preview-name="${esc(ex.name)}" data-preview-group="${esc(getExerciseGroup(ex.name))}" aria-label="Увеличить схему: ${esc(ex.name)}">${exerciseMovementSvg(ex.name, getExerciseGroup(ex.name), true)}</button>
              </div>
              <div class="ex-btns">
                <button type="button" class="btn-icon small" data-action="editex" data-day="${esc(day.id)}" data-ex="${esc(ex.id)}" title="Редактировать">✎</button>
                <button type="button" class="btn-icon small danger" data-action="delex" data-day="${esc(day.id)}" data-ex="${esc(ex.id)}" title="Удалить">✕</button>
              </div>
            </div>`).join('')}
        </div>
        <button type="button" class="btn-add-ex" data-action="addex" data-day="${esc(day.id)}">+ Добавить упражнение</button>
      </section>`).join('');
  }

  html += `<button type="button" class="btn-add-day" data-action="addday">+ Добавить день</button>`;

  html += `
    <div class="card" style="margin-top:18px;">
      <div class="card-title">Заготовленные тренировки</div>
      <p class="muted card-lead">Выберите программу из выпадающего списка, посмотрите состав дней и загрузите в конструктор.</p>
      <div class="preset-picker-box">
        <select id="preset-dropdown" class="preset-select" aria-label="Выбор готовой программы">
          ${WORKOUT_PRESETS.map(p => `<option value="${esc(p.id)}" ${p.id === selectedPreset.id ? 'selected' : ''}>${esc(p.title)}</option>`).join('')}
        </select>
        <div class="preset-card">
          <div class="preset-card-title">${esc(selectedPreset.title)}</div>
          <div class="preset-card-desc">${esc(selectedPreset.desc)}</div>
          <div class="preset-card-days">${selectedPreset.days.map(d => esc(d.name)).join(' · ')}</div>
          <button type="button" class="btn-secondary preset-btn-load" data-action="apply-preset" data-preset="${esc(selectedPreset.id)}">Загрузить выбранную программу</button>
        </div>
      </div>
    </div>`;

  el.innerHTML = html;
}

function renderCalories(el) {
  const today = todayKey();
  const todayFoods = Array.isArray(state.foodLog[today]) ? state.foodLog[today] : [];
  const totalKcal = todayFoods.reduce((s, f) => s + (Number(f.kcal) || 0), 0);
  const totalP = todayFoods.reduce((s, f) => s + (Number(f.p) || 0), 0);
  const totalF = todayFoods.reduce((s, f) => s + (Number(f.f) || 0), 0);
  const totalC = todayFoods.reduce((s, f) => s + (Number(f.c) || 0), 0);
  const target = state.profile.target || calculateTDEE();
  const pct = target > 0 ? Math.min(100, Math.round((totalKcal / target) * 100)) : 0;
  const targetP = Math.max(1, Math.round(state.profile.weight * 2));
  const targetF = Math.max(1, Math.round(state.profile.weight * 1));
  const targetC = Math.max(1, Math.round((target - (targetP * 4) - (targetF * 9)) / 4));

  el.innerHTML = `
    <h2 style="margin:0 0 14px;">Калории</h2>
    <div class="card" style="text-align:center;">
      <div style="font-size:13px;color:var(--text-muted);font-weight:700;text-transform:uppercase;letter-spacing:0.8px;">Съедено сегодня</div>
      <div style="font-size:clamp(42px,12vw,54px);font-weight:800;line-height:1.05;margin:8px 0;color:var(--accent);">${totalKcal}</div>
      <div style="font-size:16px;color:var(--text-muted);font-weight:600;">из ${target} ккал (${pct}%)</div>
      <div class="macro-bar">
        <div class="macro-p" style="width:${Math.min(100,(totalP/targetP)*100)}%"></div>
        <div class="macro-f" style="width:${Math.min(100,(totalF/targetF)*100)}%"></div>
        <div class="macro-c" style="width:${Math.min(100,(totalC/targetC)*100)}%"></div>
      </div>
      <div class="macro-stats">
        <span><span class="dot dot-p"></span>Б ${Math.round(totalP)}/${targetP}</span>
        <span><span class="dot dot-f"></span>Ж ${Math.round(totalF)}/${targetF}</span>
        <span><span class="dot dot-c"></span>У ${Math.round(totalC)}/${targetC}</span>
      </div>
      <button type="button" class="btn-primary" data-action="add-food">+ Добавить еду</button>
    </div>
    <div class="card">
      <div class="card-title">Дневник питания (${today})</div>
      ${todayFoods.length === 0 ? '<div class="empty" style="padding:18px;font-size:16px;">Пока ничего не записано</div>' : ''}
      ${todayFoods.map((f, i) => `<div class="food-item"><div><div class="food-name">${esc(f.name)}</div><div class="food-macros">Б: ${f.p}г · Ж: ${f.f}г · У: ${f.c}г</div></div><div class="food-right"><div class="food-kcal">${f.kcal} ккал</div><button type="button" class="btn-icon small danger" data-action="del-food" data-idx="${i}">✕</button></div></div>`).join('')}
    </div>
    <div class="card">
      <div class="card-title">Профиль и расход энергии</div>
      <div class="calc-grid">
        <div class="calc-input"><label>Пол</label><select id="c-gender"><option value="male" ${state.profile.gender === 'male' ? 'selected' : ''}>Мужской</option><option value="female" ${state.profile.gender === 'female' ? 'selected' : ''}>Женский</option></select></div>
        <div class="calc-input"><label>Возраст</label><input id="c-age" type="number" min="10" max="99" value="${state.profile.age}"></div>
        <div class="calc-input"><label>Вес, кг</label><input id="c-weight" type="number" min="30" max="250" step="0.1" value="${state.profile.weight}"></div>
        <div class="calc-input"><label>Рост, см</label><input id="c-height" type="number" min="100" max="250" value="${state.profile.height}"></div>
        <div class="calc-input calc-span-2"><label>Активность</label><select id="c-activity"><option value="1.2" ${state.profile.activity == 1.2 ? 'selected' : ''}>Сидячий образ жизни</option><option value="1.375" ${state.profile.activity == 1.375 ? 'selected' : ''}>Лёгкая (1–3 трен./нед)</option><option value="1.55" ${state.profile.activity == 1.55 ? 'selected' : ''}>Средняя (3–5 трен./нед)</option><option value="1.725" ${state.profile.activity == 1.725 ? 'selected' : ''}>Высокая (6–7 трен./нед)</option></select></div>
        <div class="calc-input"><label>Шея, см</label><input id="c-neck" type="number" min="20" max="80" step="0.1" value="${state.profile.measurements.neck || ''}" placeholder="Например: 38"></div>
        <div class="calc-input"><label>Талия, см</label><input id="c-waist" type="number" min="40" max="200" step="0.1" value="${state.profile.measurements.waist || ''}" placeholder="На уровне пупка"></div>
        <div class="calc-input calc-span-2"><label>Бёдра, см (для женщин)</label><input id="c-hips" type="number" min="50" max="200" step="0.1" value="${state.profile.measurements.hips || ''}" placeholder="Самая широкая часть"></div>
      </div>
      <p class="calc-note">Процент жира оценивается по формуле ВМС США и замерам окружностей. Это ориентир, а не медицинское измерение.</p>
      <button type="button" class="btn-secondary big" data-action="calc-body-fat">Рассчитать жир и норму</button>
      <button type="button" class="btn-secondary big" data-action="calc-tdee">Сохранить профиль и пересчитать норму</button>
      <div class="calc-result">${state.profile.bf > 0 ? `Оценка жира: <b>${state.profile.bf}%</b><br>` : ''}Суточная норма: <b>${calculateTDEE()} ккал</b></div>
    </div>`;
}

function renderTimer(el) {
  const s = state.settings;
  el.innerHTML = `<h2 style="margin:0 0 14px;">Таймер</h2><div class="timer-preset"><button type="button" class="preset-btn" data-action="preset" data-w="40" data-r="20" data-n="8"><b>HIIT 40/20</b><span class="muted">8 кругов</span></button><button type="button" class="preset-btn" data-action="preset" data-w="30" data-r="30" data-n="10"><b>Табата 30/30</b><span class="muted">10 кругов</span></button><button type="button" class="preset-btn" data-action="preset" data-w="60" data-r="15" data-n="6"><b>Силовой 60/15</b><span class="muted">6 кругов</span></button></div><div class="card"><div class="card-title">Настройки интервалов</div><div class="int-config-row"><label>Работа, с<input id="int-work" type="number" min="1" value="${s.intWork}"></label><label>Отдых, с<input id="int-rest" type="number" min="0" value="${s.intRest}"></label><label>Кругов<input id="int-rounds" type="number" min="1" value="${s.intRounds}"></label><label>Подготовка, с<input id="int-prep" type="number" min="0" value="${s.intPrep}"></label></div><button type="button" class="btn-primary" data-action="int-start">▶ Старт</button></div>`;
}

function buildTextProgram() {
  let textProg = "🏋️ Моя программа тренировок\n\n";
  if (state.days.length === 0) return textProg + "Программа пока пуста.";
  state.days.forEach(d => {
    const plan = buildWarmupAndCooldown(d);
    textProg += `📅 ${d.name}\n`;
    textProg += `  🔥 Разминка: ${plan.warmup.join('; ')}\n`;
    d.exercises.forEach(ex => {
      textProg += `  • ${ex.name}: ${ex.sets}×${ex.reps}${ex.weight ? ' (' + ex.weight + 'кг)' : ''}, отдых ${ex.rest}с\n`;
    });
    textProg += `  🌿 Заминка: ${plan.cooldown.join('; ')}\n\n`;
  });
  return textProg;
}

function renderTrainer(el) {
  const textProg = buildTextProgram();
  el.innerHTML = `<h2 style="margin:0 0 14px;">Режим тренера</h2><div class="card"><div class="card-title">Отправить программу</div><p class="muted card-lead">Отправьте текст клиенту или скопируйте код для загрузки.</p><button type="button" class="btn-secondary big" data-action="trainer-share-text">📝 Поделиться текстом</button><button type="button" class="btn-secondary big" data-action="trainer-copy-code">🔗 Скопировать код</button></div><div class="card"><div class="card-title">Загрузить программу</div><p class="muted card-lead">Вставьте код программы.</p><textarea id="trainer-import-code" rows="3" placeholder="Вставьте код..." class="trainer-code-box"></textarea><button type="button" class="btn-primary big" data-action="trainer-load-code">Загрузить</button></div><div class="card"><div class="card-title">Предпросмотр</div><pre class="trainer-preview">${esc(textProg)}</pre></div>`;
}

function renderHistory(el) {
  if (state.history.length === 0) {
    el.innerHTML = `<div class="empty"><span class="empty-ico">📊</span>Пока нет завершённых тренировок.</div>`;
    return;
  }
  const sorted = [...state.history].reverse();
  el.innerHTML = `<div class="hist-head"><h2 style="margin:0;">История</h2><span class="muted" style="margin-left:auto;font-size:15px;font-weight:600;">${state.history.length} трен.</span></div>${sorted.map(h => `<div class="hist-entry"><div class="hist-head"><div class="hist-date">${esc(h.dayName)}</div><div class="hist-meta">${fmtDate(h.date)} · ${fmtDur(h.duration)}</div></div>${(h.exercises || []).map(ex => `<div class="hist-ex"><b>${esc(ex.name)}</b>: ${(ex.sets || []).map(s => `${esc(s.weight)}кг×${esc(s.reps)}`).join(', ')}</div>`).join('')}<div style="text-align:right;margin-top:10px;"><button type="button" class="btn-secondary danger" style="padding:8px 16px;font-size:14px;width:auto;" data-action="delhist" data-id="${esc(h.id)}">Удалить</button></div></div>`).join('')}`;
}

function renderSettings(el) {
  const s = state.settings;
  el.innerHTML = `<h2 style="margin:0 0 14px;">Настройки</h2><div class="card"><div class="card-title">Интерфейс</div><div class="setting-row"><div class="label">Тёмная тема<div class="sub">Также переключается кнопкой вверху экрана</div></div><button type="button" class="switch ${s.theme === 'dark' ? 'on' : ''}" data-action="toggle-theme"></button></div></div><div class="card"><div class="card-title">Обратная связь</div><div class="setting-row"><div class="label">Звук таймера</div><button type="button" class="switch ${s.sound ? 'on' : ''}" data-action="toggle-sound"></button></div><div class="setting-row"><div class="label">Вибрация</div><button type="button" class="switch ${s.vibration ? 'on' : ''}" data-action="toggle-vibration"></button></div></div><div class="card"><div class="card-title">Данные</div><button type="button" class="btn-secondary big" data-action="export">📤 Экспорт в JSON</button><button type="button" class="btn-secondary big" data-action="import-trigger">📥 Импорт из JSON</button><input type="file" id="import-file" accept="application/json,.json" hidden></div><div class="card"><div class="card-title" style="color:var(--danger);">Опасная зона</div><button type="button" class="btn-secondary big danger" data-action="clear-history">Очистить историю</button><button type="button" class="btn-secondary big danger" data-action="clear-all">Удалить всё</button></div><p class="muted" style="text-align:center;font-size:14px;margin-top:20px;">Данные хранятся локально на устройстве.</p>`;
}

const modal = document.getElementById('modal');
const fName = document.getElementById('f-name');
const fSets = document.getElementById('f-sets');
const fReps = document.getElementById('f-reps');
const fWeight = document.getElementById('f-weight');
const fRest = document.getElementById('f-rest');
const fTechnique = document.getElementById('f-technique');

function openExerciseModal(dayId, exId) {
  ui.editCtx = { dayId, exId };
  const day = state.days.find(d => d.id === dayId);
  if (!day) return;
  const ex = exId ? day.exercises.find(e => e.id === exId) : null;
  document.getElementById('modal-title').textContent = ex ? 'Редактировать' : 'Новое упражнение';
  fName.value = ex ? ex.name : '';
  fSets.value = ex ? ex.sets : 3;
  fReps.value = ex ? ex.reps : 10;
  fWeight.value = ex ? ex.weight : 0;
  fRest.value = ex ? ex.rest : 90;
  fTechnique.value = ex ? ex.technique : '';
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

function saveExercise() {
  const day = state.days.find(d => d.id === ui.editCtx.dayId);
  if (!day) { closeModal(); return; }
  const rawName = fName.value.trim() || 'Упражнение';
  const rawTech = fTechnique.value.trim() || getExerciseInfo(rawName)?.technique || '';
  const data = {
    name: rawName,
    sets: Math.max(1, parseInt(fSets.value, 10) || 1),
    reps: Math.max(1, parseInt(fReps.value, 10) || 1),
    weight: Math.max(0, parseFloat(fWeight.value) || 0),
    rest: Math.max(0, parseInt(fRest.value, 10) || 0),
    technique: rawTech,
  };
  if (ui.editCtx.exId) {
    const target = day.exercises.find(e => e.id === ui.editCtx.exId);
    if (target) Object.assign(target, data);
  } else {
    day.exercises.push({ id: uid(), ...data });
  }
  save();
  closeModal();
  render();
}

const pickerModal = document.getElementById('picker-modal');
const pickerSearch = document.getElementById('picker-search');
const pickerList = document.getElementById('picker-list');
const pickerChips = document.getElementById('picker-chips');
const movementPreviewModal = document.getElementById('movement-preview-modal');
const movementPreviewVisual = document.getElementById('movement-preview-visual');

function openMovementPreview(name, group) {
  document.getElementById('movement-preview-title').textContent = name;
  document.getElementById('movement-preview-group').textContent = group;
  movementPreviewVisual.innerHTML = exerciseMovementSvg(name, group);
  movementPreviewModal.classList.remove('hidden');
  document.getElementById('movement-preview-close').focus();
}

function closeMovementPreview() {
  movementPreviewModal.classList.add('hidden');
}

document.getElementById('movement-preview-close').addEventListener('click', closeMovementPreview);
movementPreviewModal.addEventListener('click', event => {
  if (event.target === movementPreviewModal) closeMovementPreview();
});
document.addEventListener('error', event => {
  if (!event.target.matches('.exercise-media-frame')) return;
  event.target.closest('.movement-guide-media')?.classList.add('media-failed');
}, true);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !movementPreviewModal.classList.contains('hidden')) closeMovementPreview();
});

function renderPickerChips() {
  pickerChips.innerHTML = PICKER_GROUPS.map(g => `<button type="button" class="chip-btn ${ui.pickerGroup === g ? 'active' : ''}" data-group="${esc(g)}">${esc(g)}</button>`).join('');
}

function renderPickerList(query) {
  const q = String(query || '').trim().toLowerCase();
  const groups = {};
  LIBRARY.forEach(ex => {
    if (ui.pickerGroup !== 'Все' && ex.group !== ui.pickerGroup) return;
    const hay = `${ex.name} ${ex.group} ${ex.technique} ${ex.machineSetup || ''}`.toLowerCase();
    if (q && !hay.includes(q)) return;
    if (!groups[ex.group]) groups[ex.group] = [];
    groups[ex.group].push(ex);
  });
  let html = '';
  for (const [group, exs] of Object.entries(groups)) {
    html += `<div class="picker-group-title">${esc(group)}</div>`;
    exs.forEach(ex => {
      const firstTip = (ex.tips && ex.tips[0]) ? `Совет: ${ex.tips[0]}` : '';
      html += `
        <div class="picker-item" data-name="${esc(ex.name)}" data-tech="${esc(ex.technique)}">
          <div class="picker-item-inner">
            <button type="button" class="picker-item-svg movement-preview-trigger" data-preview-name="${esc(ex.name)}" data-preview-group="${esc(ex.group)}" aria-label="Увеличить схему: ${esc(ex.name)}">${exerciseMovementSvg(ex.name, ex.group, true)}</button>
            <div class="picker-item-body">
              <div class="picker-item-top">${esc(ex.name)}</div>
              <div class="picker-item-sub">${esc(ex.technique)}</div>
              ${ex.machineSetup ? `<div class="picker-item-sub"><b>Настройка:</b> ${esc(ex.machineSetup)}</div>` : ''}
              ${firstTip ? `<div class="picker-item-sub picker-item-tip">${esc(firstTip)}</div>` : ''}
            </div>
          </div>
        </div>`;
    });
  }
  pickerList.innerHTML = html || '<div class="empty">Ничего не найдено</div>';
}

function openPicker() {
  ui.pickerGroup = 'Все';
  pickerSearch.value = '';
  renderPickerChips();
  renderPickerList('');
  pickerModal.classList.remove('hidden');
}

document.getElementById('btn-open-picker').addEventListener('click', openPicker);
document.getElementById('picker-cancel').addEventListener('click', () => pickerModal.classList.add('hidden'));
pickerModal.addEventListener('click', (e) => { if (e.target === pickerModal) pickerModal.classList.add('hidden'); });
pickerChips.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip-btn');
  if (!chip) return;
  ui.pickerGroup = chip.dataset.group;
  renderPickerChips();
  renderPickerList(pickerSearch.value);
});
pickerSearch.addEventListener('input', (e) => renderPickerList(e.target.value));
pickerList.addEventListener('click', (e) => {
  const preview = e.target.closest('.movement-preview-trigger');
  if (preview) {
    e.stopPropagation();
    openMovementPreview(preview.dataset.previewName, preview.dataset.previewGroup);
    return;
  }
  const item = e.target.closest('.picker-item');
  if (item) {
    fName.value = item.dataset.name;
    fTechnique.value = item.dataset.tech;
    pickerModal.classList.add('hidden');
  }
});

const foodModal = document.getElementById('food-modal');
function openFoodModal() {
  document.getElementById('food-name').value = '';
  document.getElementById('food-kcal').value = '';
  document.getElementById('food-p').value = '';
  document.getElementById('food-f').value = '';
  document.getElementById('food-c').value = '';
  foodModal.classList.remove('hidden');
}
function closeFoodModal() {
  foodModal.classList.add('hidden');
}
document.getElementById('food-cancel').addEventListener('click', closeFoodModal);
document.getElementById('food-save').addEventListener('click', () => {
  const name = document.getElementById('food-name').value.trim() || 'Еда';
  const kcal = parseFloat(document.getElementById('food-kcal').value) || 0;
  const p = parseFloat(document.getElementById('food-p').value) || 0;
  const f = parseFloat(document.getElementById('food-f').value) || 0;
  const c = parseFloat(document.getElementById('food-c').value) || 0;
  const today = todayKey();
  if (!state.foodLog[today]) state.foodLog[today] = [];
  state.foodLog[today].push({ id: uid(), name, kcal, p, f, c });
  save();
  closeFoodModal();
  render();
});

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gym-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function importData(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || (!Array.isArray(parsed.days) && !Array.isArray(parsed.history))) {
      throw new Error('Файл не похож на резервную копию');
    }
    if (!confirm('Заменить текущие данные импортированными?')) return;
    state = normalizeImportedState(parsed);
    save();
    applyTheme();
    render();
    alert('Импорт выполнен ✓');
  } catch (e) {
    alert('Ошибка импорта: ' + e.message);
  }
}

document.getElementById('btn-home-brand')?.addEventListener('click', (e) => {
  e.stopPropagation();
  const sheet = document.getElementById('music-sheet');
  const toggleBtn = document.getElementById('btn-music-toggle');
  if (sheet) sheet.classList.add('hidden');
  if (toggleBtn) toggleBtn.classList.remove('active-tool');
  setTab('program');
});

document.getElementById('btn-theme-top').addEventListener('click', (e) => {
  e.stopPropagation();
  closeMoreMenu();
  state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  save();
  render();
});

document.getElementById('btn-more-menu').addEventListener('click', (e) => {
  e.stopPropagation();
  const menu = document.getElementById('more-menu');
  const sheet = document.getElementById('music-sheet');
  const toggleBtn = document.getElementById('btn-music-toggle');
  if (sheet) sheet.classList.add('hidden');
  if (toggleBtn) toggleBtn.classList.remove('active-tool');
  if (menu) menu.classList.toggle('hidden');
});

document.addEventListener('click', async (e) => {
  const movementTrigger = e.target.closest('.movement-preview-trigger');
  if (movementTrigger && !movementTrigger.closest('#picker-list')) {
    openMovementPreview(movementTrigger.dataset.previewName, movementTrigger.dataset.previewGroup);
    return;
  }
  const menuItem = e.target.closest('.dropdown-item');
  if (menuItem) {
    setTab(menuItem.dataset.menuTab);
    return;
  }

  const menu = document.getElementById('more-menu');
  if (menu && !menu.classList.contains('hidden') && !e.target.closest('.menu-wrap')) {
    menu.classList.add('hidden');
  }

  const navBtn = e.target.closest('.bottom-nav button');
  if (navBtn) {
    setTab(navBtn.dataset.tab);
    return;
  }

  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const a = btn.dataset.action;
  const dayId = btn.dataset.day;
  const exId = btn.dataset.ex;

  switch (a) {
    case 'next-quote':
      ui.quoteIdx = (ui.quoteIdx + 1) % QUOTES.length;
      render(); break;
    case 'addday':
      state.days.push({ id: uid(), name: 'День ' + (state.days.length + 1), exercises: [] });
      save(); render(); break;
    case 'apply-preset':
      applyPresetProgram(btn.dataset.preset); break;
    case 'delday':
      if (confirm('Удалить день?')) {
        state.days = state.days.filter(d => d.id !== dayId);
        save(); render();
      } break;
    case 'addex': openExerciseModal(dayId, null); break;
    case 'editex': openExerciseModal(dayId, exId); break;
    case 'delex': {
      const day = state.days.find(d => d.id === dayId);
      if (day && confirm('Удалить упражнение?')) {
        day.exercises = day.exercises.filter(x => x.id !== exId);
        save(); render();
      } break;
    }
    case 'start':
    case 'restart':
      startWorkout(dayId); break;
    case 'go-program':
      if (ui.workout?.phase === 'done' || confirm('Выйти из тренировки?')) {
        stopRestTimer();
        ui.workout = null;
        setTab('program');
      } break;
    case 'complete-set': completeSet(); break;
    case 'skip-rest': finishRest(true); break;
    case 'adjust': adjustRest(parseInt(btn.dataset.delta, 10)); break;
    case 'preset': applyPreset(btn.dataset.w, btn.dataset.r, btn.dataset.n); break;
    case 'int-start': startInterval(); break;
    case 'int-close': closeInterval(); break;
    case 'int-reset': resetInterval(); break;
    case 'int-toggle': toggleInterval(); break;
    case 'delhist':
      if (confirm('Удалить запись?')) {
        state.history = state.history.filter(h => h.id !== btn.dataset.id);
        save(); render();
      } break;
    case 'add-food': openFoodModal(); break;
    case 'del-food': {
      const today = todayKey();
      if (state.foodLog[today]) {
        state.foodLog[today].splice(parseInt(btn.dataset.idx, 10), 1);
        save(); render();
      } break;
    }
    case 'calc-tdee': {
      readCalculatorInputs();
      state.profile.target = calculateTDEE();
      save(); render();
      alert('Норма пересчитана: ' + state.profile.target + ' ккал');
      break;
    }
    case 'calc-body-fat': {
      readCalculatorInputs();
      const estimate = estimateBodyFat(state.profile.gender, state.profile.height, state.profile.measurements);
      if (estimate === null) {
        alert('Проверьте замеры: нужны корректные значения шеи и талии, а для женщин также бёдер.');
        break;
      }
      state.profile.bf = estimate;
      state.profile.target = calculateTDEE();
      save(); render();
      alert(`Оценка процента жира: ${estimate}%. Суточная норма: ${state.profile.target} ккал.`);
      break;
    }
    case 'toggle-theme':
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      applyTheme(); save(); render(); break;
    case 'toggle-sound':
      state.settings.sound = !state.settings.sound; save(); render(); break;
    case 'toggle-vibration':
      state.settings.vibration = !state.settings.vibration;
      if (state.settings.vibration && navigator.vibrate) {
        try { navigator.vibrate(100); } catch (_) {}
      }
      save(); render(); break;
    case 'export': exportData(); break;
    case 'import-trigger': document.getElementById('import-file')?.click(); break;
    case 'clear-history':
      if (confirm('Удалить историю тренировок?')) { state.history = []; save(); render(); } break;
    case 'clear-all':
      if (confirm('Удалить ВСЁ?')) { state = DEFAULT_STATE(); applyTheme(); save(); clearWorkoutState(); render(); } break;
    case 'trainer-share-text': {
      const text = buildTextProgram();
      if (navigator.share) {
        try { await navigator.share({ title: 'Программа', text }); break; }
        catch (err) { if (err?.name === 'AbortError') break; }
      }
      const copied = await copyToClipboard(text);
      alert(copied ? 'Скопировано!' : 'Ошибка.');
      break;
    }
    case 'trainer-copy-code': {
      try {
        const b64 = toBase64Utf8(JSON.stringify(state.days));
        const copied = await copyToClipboard(b64);
        alert(copied ? 'Код скопирован!' : 'Ошибка.');
      } catch (e) { alert('Ошибка'); }
      break;
    }
    case 'trainer-load-code': {
      const code = (document.getElementById('trainer-import-code')?.value || '').trim();
      if (!code) { alert('Вставьте код!'); break; }
      try {
        const parsedDays = JSON.parse(fromBase64Utf8(code));
        if (!Array.isArray(parsedDays)) throw new Error('Неверный формат');
        if (confirm('Заменить программу?')) {
          state = normalizeImportedState({ ...state, days: parsedDays });
          save(); render();
          alert('Загружено!');
        }
      } catch (e) { alert('Неверный код.'); }
      break;
    }
  }
});

document.addEventListener('change', (e) => {
  const presetSel = e.target.closest('#preset-dropdown');
  if (presetSel) {
    ui.selectedPresetId = presetSel.value;
    render();
    return;
  }
  const input = e.target.closest('.day-name');
  if (input) {
    const day = state.days.find(d => d.id === input.dataset.day);
    if (day) { day.name = input.value.trim() || 'Без названия'; save(); }
    return;
  }
  if (e.target.id === 'import-file' && e.target.files && e.target.files[0]) {
    importData(e.target.files[0]);
    e.target.value = '';
  }
});

document.getElementById('modal-save').addEventListener('click', saveExercise);
document.getElementById('modal-cancel').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
foodModal.addEventListener('click', (e) => { if (e.target === foodModal) closeFoodModal(); });

ui.quoteIdx = 0;
ui.selectedPresetId = WORKOUT_PRESETS[0].id;

function restoreWorkout(parsed) {
  if (!parsed || typeof parsed !== 'object' || parsed.phase === 'done') return null;
  const day = state.days.find(item => item.id === parsed.dayId);
  if (!day || !day.exercises.length || !Number.isInteger(parsed.exIndex) || parsed.exIndex < 0 || parsed.exIndex >= day.exercises.length) return null;
  const exercise = day.exercises[parsed.exIndex];
  if (!Number.isInteger(parsed.setIndex) || parsed.setIndex < 0 || parsed.setIndex >= exercise.sets) return null;
  const logs = {};
  day.exercises.forEach(item => {
    const savedSets = parsed.logs && Array.isArray(parsed.logs[item.id]) ? parsed.logs[item.id] : [];
    logs[item.id] = savedSets.slice(0, item.sets).map(set => set && typeof set === 'object' ? {
      weight: Math.max(0, Number(set.weight) || 0),
      reps: Math.max(0, Number(set.reps) || 0),
    } : null);
  });
  const phase = parsed.phase === 'rest' ? 'rest' : 'work';
  const restEndTime = Number(parsed.restEndTime) || 0;
  const restActive = phase === 'rest' && restEndTime > Date.now();
  return {
    dayId: day.id,
    dayName: day.name,
    startTime: Number.isFinite(Number(parsed.startTime)) ? Number(parsed.startTime) : Date.now(),
    exIndex: parsed.exIndex,
    setIndex: parsed.setIndex,
    phase: restActive ? 'rest' : 'work',
    restEndTime: restActive ? restEndTime : 0,
    logs,
  };
}

load();
try {
  const savedWorkout = localStorage.getItem(ACTIVE_WORKOUT_KEY);
  if (savedWorkout) {
    ui.workout = restoreWorkout(JSON.parse(savedWorkout));
    if (ui.workout) {
      document.body.classList.add('fullscreen');
    } else {
      clearWorkoutState();
    }
  }
} catch (e) {
  clearWorkoutState();
}
render();

