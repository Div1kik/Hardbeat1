let audioCtx = null;

function ensureAudio() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function beep(freq = 880, count = 2, dur = 0.35) {
  if (state.settings.sound) {
    try {
      const ctx = ensureAudio();
      if (ctx) {
        for (let i = 0; i < count; i++) {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.connect(g); g.connect(ctx.destination);
          o.type = 'sine'; o.frequency.value = freq;
          const t = ctx.currentTime + i * (dur + 0.05);
          g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
          o.start(t); o.stop(t + dur);
        }
      }
    } catch (_) {}
  }
  if (state.settings.vibration && navigator.vibrate) {
    try { navigator.vibrate([180, 80, 180]); } catch (_) {}
  }
}

(function initMusicSheet() {
  const audio = document.getElementById('mp-audio');
  const sheet = document.getElementById('music-sheet');
  const toggleBtn = document.getElementById('btn-music-toggle');
  const closeBtn = document.getElementById('mp-close-btn');
  const titleEl = document.getElementById('mp-track-title');
  const playBtn = document.getElementById('mp-play');
  const prevBtn = document.getElementById('mp-prev');
  const nextBtn = document.getElementById('mp-next');
  const filesInput = document.getElementById('mp-files');
  const seekEl = document.getElementById('mp-seek');

  if (!audio || !sheet || !toggleBtn) return;

  let playlist = [];
  let currentIdx = -1;

  function setSheetOpen(open) {
    sheet.classList.toggle('hidden', !open);
    toggleBtn.classList.toggle('active-tool', open);
  }

  function syncPlayLabel() {
    playBtn.textContent = audio.paused ? '▶ Играть' : '⏸ Пауза';
  }

  function loadTrack(idx, autoplay = true) {
    if (!playlist.length) return;
    currentIdx = ((idx % playlist.length) + playlist.length) % playlist.length;
    const item = playlist[currentIdx];
    audio.src = item.url;
    titleEl.textContent = `🎵 ${item.name}`;
    if (autoplay) audio.play().catch(() => {});
    syncPlayLabel();
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = document.getElementById('more-menu');
    if (menu) menu.classList.add('hidden');
    setSheetOpen(sheet.classList.contains('hidden'));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => setSheetOpen(false));
  }

  filesInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    playlist.forEach(p => { try { URL.revokeObjectURL(p.url); } catch (_) {} });
    playlist = files.map(f => ({ name: f.name.replace(/\.[^.]+$/, ''), url: URL.createObjectURL(f) }));
    loadTrack(0, true);
    e.target.value = '';
  });

  playBtn.addEventListener('click', () => {
    if (!playlist.length) { filesInput.click(); return; }
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
    syncPlayLabel();
  });

  prevBtn.addEventListener('click', () => loadTrack(currentIdx - 1, !audio.paused));
  nextBtn.addEventListener('click', () => loadTrack(currentIdx + 1, !audio.paused));
  audio.addEventListener('ended', () => loadTrack(currentIdx + 1, true));
  audio.addEventListener('play', syncPlayLabel);
  audio.addEventListener('pause', syncPlayLabel);

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration || Number.isNaN(audio.duration)) return;
    seekEl.value = String(Math.round((audio.currentTime / audio.duration) * 100));
  });

  seekEl.addEventListener('input', () => {
    if (!audio.duration || Number.isNaN(audio.duration)) return;
    audio.currentTime = (Number(seekEl.value) / 100) * audio.duration;
  });
})();
