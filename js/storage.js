const uid = () => Math.random().toString(36).slice(2, 10);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (sec) => { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec/60) + ':' + String(sec%60).padStart(2,'0'); };
const fmtDate = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('ru-RU', { day:'2-digit', month:'2-digit', year:'numeric' }); };
const fmtDur = (sec) => { const m = Math.max(0, Math.round(sec/60)); return m < 60 ? m+' мин' : Math.floor(m/60)+'ч '+(m%60)+'м'; };
const todayKey = () => new Date().toISOString().slice(0, 10);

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

const LS_KEY = 'gym_builder_v10';
const ACTIVE_WORKOUT_KEY = 'gym_active_workout_v10';
const DEFAULT_STATE = () => ({
  days: [], history: [], foodLog: {},
  profile: { gender: 'male', age: 25, weight: 75, height: 175, activity: 1.375, bf: 0, target: 2200 },
  settings: { theme: 'dark', sound: true, vibration: true, intWork: 40, intRest: 20, intRounds: 8, intPrep: 5 },
});

let state = DEFAULT_STATE();
let ui = { tab: 'program', workout: null, interval: null, editCtx: { dayId: null, exId: null }, restHandle: null, pickerGroup: 'Все' };

function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (_) {} }
function saveWorkoutState() { try { if (ui.workout) localStorage.setItem(ACTIVE_WORKOUT_KEY, JSON.stringify(ui.workout)); } catch (_) {} }
function clearWorkoutState() { try { localStorage.removeItem(ACTIVE_WORKOUT_KEY); } catch (_) {} }

function normalizeImportedState(rawObj) {
  const def = DEFAULT_STATE();
  const days = Array.isArray(rawObj.days) ? rawObj.days.map(d => ({
    id: String(d?.id || uid()), name: String(d?.name || 'День'),
    exercises: Array.isArray(d?.exercises) ? d.exercises.map(ex => ({
      id: String(ex?.id || uid()), name: String(ex?.name || 'Упражнение'),
      sets: Math.max(1, parseInt(ex?.sets, 10) || 3), reps: Math.max(1, parseInt(ex?.reps, 10) || 10),
      weight: Math.max(0, parseFloat(ex?.weight) || 0), rest: Math.max(0, parseInt(ex?.rest, 10) || 90),
      technique: String(ex?.technique || getExerciseInfo(ex?.name)?.technique || ''),
    })) : [],
  })) : [];
  const history = Array.isArray(rawObj.history) ? rawObj.history : [];
  const foodLog = (rawObj.foodLog && typeof rawObj.foodLog === 'object') ? rawObj.foodLog : {};
  const profile = { ...def.profile, ...(rawObj.profile && typeof rawObj.profile === 'object' ? rawObj.profile : {}) };
  const settings = { ...def.settings, ...(rawObj.settings && typeof rawObj.settings === 'object' ? rawObj.settings : {}) };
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
