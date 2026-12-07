const uid = () => Math.random().toString(36).slice(2, 10);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (sec) => { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec/60) + ':' + String(sec%60).padStart(2,'0'); };
const fmtDate = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('ru-RU', { day:'2-digit', month:'2-digit', year:'numeric' }); };
const fmtDur = (sec) => { const m = Math.max(0, Math.round(sec/60)); return m < 60 ? m+' мин' : Math.floor(m/60)+'ч '+(m%60)+'м'; };
const todayKey = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function fromBase64Utf8(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

const LS_KEY = 'gym_builder_v11';
const ACTIVE_WORKOUT_KEY = 'gym_active_workout_v11';
const DEFAULT_STATE = () => ({
  days: [], history: [], foodLog: {},
  profile: { gender: 'male', age: 25, weight: 75, height: 175, activity: 1.375, bf: 0, target: 2200, measurements: { neck: 0, waist: 0, hips: 0 } },
  settings: { theme: 'dark', sound: true, vibration: true, intWork: 40, intRest: 20, intRounds: 8, intPrep: 5 },
});

let state = DEFAULT_STATE();
let ui = { tab: 'program', workout: null, interval: null, editCtx: { dayId: null, exId: null }, restHandle: null, pickerGroup: 'Все' };

function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (_) {} }
function saveWorkoutState() { try { if (ui.workout) localStorage.setItem(ACTIVE_WORKOUT_KEY, JSON.stringify(ui.workout)); } catch (_) {} }
function clearWorkoutState() { try { localStorage.removeItem(ACTIVE_WORKOUT_KEY); } catch (_) {} }

function normalizeImportedState(rawObj) {
  const def = DEFAULT_STATE();
  const source = rawObj && typeof rawObj === 'object' ? rawObj : {};
  const days = Array.isArray(source.days) ? source.days.map(d => ({
    id: String(d?.id || uid()), name: String(d?.name || 'День'),
    exercises: Array.isArray(d?.exercises) ? d.exercises.map(ex => ({
      id: String(ex?.id || uid()), name: String(ex?.name || 'Упражнение'),
      sets: Math.max(1, parseInt(ex?.sets, 10) || 3), reps: Math.max(1, parseInt(ex?.reps, 10) || 10),
      weight: Math.max(0, parseFloat(ex?.weight) || 0), rest: Math.max(0, parseInt(ex?.rest, 10) || 90),
      technique: String(ex?.technique || getExerciseInfo(ex?.name)?.technique || ''),
    })) : [],
  })) : [];
  const history = Array.isArray(source.history) ? source.history.filter(entry => entry && typeof entry === 'object').map(entry => ({
    id: String(entry.id || uid()),
    date: String(entry.date || ''),
    dayId: String(entry.dayId || ''),
    dayName: String(entry.dayName || 'Тренировка'),
    duration: Math.max(0, Number(entry.duration) || 0),
    exercises: Array.isArray(entry.exercises) ? entry.exercises.filter(ex => ex && typeof ex === 'object').map(ex => ({
      name: String(ex.name || 'Упражнение'),
      sets: Array.isArray(ex.sets) ? ex.sets.filter(set => set && typeof set === 'object').map(set => ({
        weight: Math.max(0, Number(set.weight) || 0),
        reps: Math.max(0, Number(set.reps) || 0),
      })) : [],
    })) : [],
  })) : [];
  const foodLog = {};
  if (source.foodLog && typeof source.foodLog === 'object' && !Array.isArray(source.foodLog)) {
    Object.entries(source.foodLog).forEach(([date, foods]) => {
      if (!Array.isArray(foods)) return;
      foodLog[date] = foods.filter(food => food && typeof food === 'object').map(food => ({
        id: String(food.id || uid()),
        name: String(food.name || 'Еда'),
        kcal: Math.max(0, Number(food.kcal) || 0),
        p: Math.max(0, Number(food.p) || 0),
        f: Math.max(0, Number(food.f) || 0),
        c: Math.max(0, Number(food.c) || 0),
      }));
    });
  }
  const rawProfile = source.profile && typeof source.profile === 'object' ? source.profile : {};
  const rawMeasurements = rawProfile.measurements && typeof rawProfile.measurements === 'object' ? rawProfile.measurements : {};
  const profile = {
    ...def.profile,
    ...rawProfile,
    gender: rawProfile.gender === 'female' ? 'female' : 'male',
    age: Math.max(10, Math.min(99, Number(rawProfile.age) || def.profile.age)),
    weight: Math.max(30, Math.min(250, Number(rawProfile.weight) || def.profile.weight)),
    height: Math.max(100, Math.min(250, Number(rawProfile.height) || def.profile.height)),
    activity: Math.max(1.2, Math.min(1.9, Number(rawProfile.activity) || def.profile.activity)),
    bf: Math.max(0, Math.min(60, Number(rawProfile.bf) || 0)),
    target: Math.max(0, Number(rawProfile.target) || def.profile.target),
    measurements: {
      neck: Math.max(0, Number(rawMeasurements.neck) || 0),
      waist: Math.max(0, Number(rawMeasurements.waist) || 0),
      hips: Math.max(0, Number(rawMeasurements.hips) || 0),
    },
  };
  const rawSettings = source.settings && typeof source.settings === 'object' ? source.settings : {};
  const settings = {
    ...def.settings,
    ...rawSettings,
    theme: rawSettings.theme === 'light' ? 'light' : 'dark',
    sound: rawSettings.sound !== false,
    vibration: rawSettings.vibration !== false,
    intWork: Math.max(1, Number(rawSettings.intWork) || def.settings.intWork),
    intRest: Math.max(0, Number(rawSettings.intRest) || 0),
    intRounds: Math.max(1, Number(rawSettings.intRounds) || def.settings.intRounds),
    intPrep: Math.max(0, Number(rawSettings.intPrep) || 0),
  };
  return { days, history, foodLog, profile, settings };
}

function applyTheme() {
  document.body.dataset.theme = state.settings.theme === 'light' ? 'light' : 'dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = state.settings.theme === 'light' ? '#f3f5f9' : '#090a0d';
}

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') state = normalizeImportedState(p);
    }
  } catch (e) { console.warn(e); }
  applyTheme();
}
