// =========================================================================
// DH GUIDE — APP STATE, ROUTER, PWA & VOYAGE ENGINE
// =========================================================================
// =========================================================================
// APP FEEL — block text selection / long-press Google search sheet.
// CSS (styles.css) does the main work; these guards stop Chrome Android's
// selection + "Tap to see search results" popup and image/link dragging.
// Real text fields (subject search) are exempt. Sliders/labs unaffected:
// we never preventDefault touch/pointer events themselves.
// =========================================================================
(function () {
  function isEditable(target) {
    return !!(target && target.closest &&
      target.closest('input:not([type="range"]), textarea, [contenteditable="true"], [contenteditable=""]'));
  }
  document.addEventListener('contextmenu', function (e) {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('selectstart', function (e) {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (!isEditable(e.target)) e.preventDefault();
  });
})();

const state = {
  view: 'hub', // 'hub' | 'subject' | 'voyage' | 'ob' | 'divine'
  activeSubjectId: null,
  activeChapterId: null,
  searchQuery: '',
  currentIndex: 0,
  visited: new Set(),
  autoTour: false,
  autoTourTimer: null,
  soundEnabled: false,
  activeRaf: null,
  activeChart: null,
  audioCtx: null,
  ambientGain: null,
  hadithLang: 'both',
  deferredInstallPrompt: null,
};

try {
  const saved = localStorage.getItem('sunnah_voyage_visited');
  if (saved) JSON.parse(saved).forEach(i => state.visited.add(i));
} catch (e) {}

function saveVisited() {
  try {
    localStorage.setItem('sunnah_voyage_visited', JSON.stringify(Array.from(state.visited)));
  } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById('toast');
  const m = document.getElementById('toast-msg');
  m.textContent = msg;
  el.classList.remove('opacity-0', 'translate-y-2');
  el.classList.add('opacity-100', 'translate-y-0');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-2');
    el.classList.remove('opacity-100', 'translate-y-0');
  }, 2400);
}

// =========================================================================
// PWA SERVICE WORKER & INSTALL PROMPT
// =========================================================================
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  // Update flow (2026-12-29 scroll fix): an installed PWA can resume the
  // same page for days without a fresh navigation, so a cache-first old
  // version never updated and scrolling stayed broken after the fix.
  // Now: register immediately, check for a new service worker on open,
  // on returning to the app, and on regaining connection; when a new
  // worker takes control, reload once so the phone runs the new code.
  const hadController = !!navigator.serviceWorker.controller;
  let updateReloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || updateReloaded) return;
    updateReloaded = true;
    try {
      if (sessionStorage.getItem('dh-guide-update-reload') === '1') return;
      sessionStorage.setItem('dh-guide-update-reload', '1');
    } catch (e) {}
    window.location.reload();
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(reg => {
      const check = () => { reg.update().catch(() => {}); };
      check();
      window.addEventListener('load', check);
      window.addEventListener('focus', check);
      window.addEventListener('online', check);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check();
      });
      if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      reg.addEventListener('updatefound', () => {
        const worker = reg.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            worker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    })
    .catch(() => {});
}

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  const btn = document.getElementById('btn-install');
  if (btn) btn.classList.add('ring-1', 'ring-amber-300/60');
});

window.addEventListener('appinstalled', () => {
  state.deferredInstallPrompt = null;
  const btn = document.getElementById('btn-install');
  if (btn) btn.classList.add('hidden');
  showToast('DH Guide installed!');
});

function handleInstallClick() {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    state.deferredInstallPrompt.userChoice.then(() => {
      state.deferredInstallPrompt = null;
    });
  } else {
    const modal = document.getElementById('install-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

// =========================================================================
// SYNTHESIZED COSMIC AUDIO (Web Audio API — zero external audio files)
// =========================================================================
function initAudio() {
  if (state.audioCtx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  state.audioCtx = new AC();
  const master = state.audioCtx.createGain();
  master.gain.value = 0.0;
  master.connect(state.audioCtx.destination);
  state.ambientGain = master;

  [110, 164.81, 220, 329.63].forEach((freq, idx) => {
    const osc = state.audioCtx.createOscillator();
    const g = state.audioCtx.createGain();
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.value = freq;
    g.gain.value = 0.035 / (idx + 1);
    osc.connect(g);
    g.connect(master);
    osc.start();
  });
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  const onIcon = document.getElementById('sound-icon-on');
  const offIcon = document.getElementById('sound-icon-off');
  if (state.soundEnabled) {
    initAudio();
    if (state.audioCtx && state.audioCtx.state === 'suspended') {
      state.audioCtx.resume().catch(() => {});
    }
    if (state.ambientGain && state.audioCtx) {
      state.ambientGain.gain.setTargetAtTime(0.35, state.audioCtx.currentTime, 0.4);
    }
    onIcon.classList.remove('hidden');
    offIcon.classList.add('hidden');
    playChime(523.25);
    showToast('Cosmic soundscape enabled');
  } else {
    if (state.ambientGain && state.audioCtx) {
      state.ambientGain.gain.setTargetAtTime(0.0, state.audioCtx.currentTime, 0.3);
    }
    onIcon.classList.add('hidden');
    offIcon.classList.remove('hidden');
  }
}

function playChime(freq = 440) {
  if (!state.soundEnabled || !state.audioCtx) return;
  try {
    const now = state.audioCtx.currentTime;
    const osc = state.audioCtx.createOscillator();
    const g = state.audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.55);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    osc.connect(g);
    g.connect(state.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.25);
  } catch (e) {}
}

// =========================================================================
// PERSISTENT GLOBAL STARFIELD
// =========================================================================
function startGlobalStarfield() {
  const canvas = document.getElementById('bg-stars');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;
  const stars = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.45 + 0.3,
      a: Math.random() * 0.65 + 0.2,
      s: Math.random() * 0.14 + 0.025,
      p: Math.random() * Math.PI * 2,
      c: i % 5 === 0 ? '184,142,40' : (i % 3 === 0 ? '18,60,140' : '148,163,184'),
    });
  }

  let t = 0;
  function loop() {
    t += 0.015;
    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
      st.y -= st.s;
      if (st.y < -4) { st.y = h + 4; st.x = Math.random() * w; }
      const twinkle = st.a * 0.22 * (0.65 + 0.35 * Math.sin(t * 1.4 + st.p));
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${st.c},${twinkle.toFixed(3)})`;
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  loop();
}

function cleanupActiveVisual() {
  if (state.activeRaf) { cancelAnimationFrame(state.activeRaf); state.activeRaf = null; }
  if (state.activeChart) { state.activeChart.destroy(); state.activeChart = null; }
}

function fitCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(260, Math.floor(rect.width));
  const h = Math.max(220, Math.floor(rect.height));
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function subjectIconSvg(kind, color) {
  const icons = {
    globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>`,
    book: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`,
    layers: `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
    sparkles: `<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/>`,
  };
  return `<svg class="w-5 h-5" style="color:${color}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[kind] || icons.book}</svg>`;
}

// =========================================================================
// HEADER CHROME & VIEW SWITCHER
// =========================================================================
function updateHeader() {
  const backBtn = document.getElementById('btn-back');
  const backLbl = document.getElementById('back-label');
  const titleEl = document.getElementById('header-title');
  const subEl = document.getElementById('header-sub');
  const vControls = document.getElementById('voyage-controls-bar');
  const pWrap = document.getElementById('top-progress-wrap');
  const bNav = document.getElementById('bottom-nav');

  if (state.view === 'hub') {
    backBtn.classList.add('hidden');
    titleEl.textContent = 'DH Guide';
    subEl.textContent = 'University Companion';
    vControls.classList.add('hidden'); vControls.classList.remove('flex');
    pWrap.classList.add('hidden');
    bNav.classList.add('hidden');
  } else if (state.view === 'subject') {
    const subj = SUBJECTS.find(s => s.id === state.activeSubjectId);
    backBtn.classList.remove('hidden');
    backLbl.textContent = 'Subjects';
    titleEl.textContent = subj ? subj.name : 'Subject';
    subEl.textContent = subj ? `${subj.nameAr} · ${subj.id === 'ob' ? '16 Weeks' : (subj.id === 'divine' ? '16 Chapters' : (subj.id === 'hikam' ? '16 Lessons' : 'Chapters'))}` : 'DH Guide';
    vControls.classList.add('hidden'); vControls.classList.remove('flex');
    pWrap.classList.add('hidden');
    bNav.classList.add('hidden');
  } else if (state.view === 'ob') {
    backBtn.classList.remove('hidden');
    backLbl.textContent = 'OB Syllabus';
    titleEl.textContent = 'Organisational Behaviour';
    subEl.textContent = `Week ${typeof obState !== 'undefined' ? obState.week : 1} of 16 · DHIU`;
    vControls.classList.add('hidden'); vControls.classList.remove('flex');
    pWrap.classList.add('hidden');
    bNav.classList.add('hidden');
  } else if (state.view === 'hikam') {
    backBtn.classList.remove('hidden');
    backLbl.textContent = 'Al-Hikam';
    titleEl.textContent = 'Al-Hikam al-‘Ata’iyya';
    subEl.textContent = `Lesson ${typeof hikamState !== 'undefined' ? hikamState.lesson : 1} of 16 · Ibn ‘Ata Allah`;
    vControls.classList.add('hidden'); vControls.classList.remove('flex');
    pWrap.classList.add('hidden');
    bNav.classList.add('hidden');
  } else if (state.view === 'mans') {
    backBtn.classList.remove('hidden');
    backLbl.textContent = 'Mu‘āṣara';
    titleEl.textContent = 'Man’s Creation';
    subEl.textContent = (typeof mansState !== 'undefined' && mansState.overview) ? 'Mu‘āṣara · Chapter Two' : `Hadith ${typeof mansState !== 'undefined' ? mansState.lesson : 1} of 5 · Human Creation`;
    vControls.classList.add('hidden'); vControls.classList.remove('flex');
    pWrap.classList.add('hidden');
    bNav.classList.add('hidden');
  } else if (state.view === 'divine') {
    backBtn.classList.remove('hidden');
    backLbl.textContent = 'Divine Reality';
    titleEl.textContent = 'The Divine Reality';
    subEl.textContent = `Chapter ${typeof divineState !== 'undefined' ? divineState.chapter : 1} of 16 · Tzortzis`;
    vControls.classList.add('hidden'); vControls.classList.remove('flex');
    pWrap.classList.add('hidden');
    bNav.classList.add('hidden');
  } else {
    const subj = SUBJECTS.find(s => s.id === state.activeSubjectId);
    backBtn.classList.remove('hidden');
    backLbl.textContent = subj ? subj.name : 'Chapters';
    titleEl.textContent = 'Treasures in the Sunnah';
    subEl.textContent = 'Mu‘āṣara · Ch. 1';
    vControls.classList.remove('hidden'); vControls.classList.add('flex');
    pWrap.classList.remove('hidden');
    bNav.classList.remove('hidden');
  }
}

// =========================================================================
// BACK BUTTON (real-app behaviour)
// Subject/detail -> Back steps back (detail -> subject -> Home); Back on
// Home exits. Modal closes first. Lock screen cannot be bypassed by Back.
// =========================================================================
let dhNavDepth = 0;        // history entries we pushed inside the app
let dhNavSuppress = false; // true while handling popstate (no new pushes)
let dhGoHomePending = false;
function dhNavPush(view) {
  if (dhNavSuppress) return;
  try { history.pushState({ dhView: view }, ''); dhNavDepth++; } catch (e) {}
}
window.addEventListener('popstate', () => {
  if (document.documentElement.classList.contains('dh-locked')) {
    try { history.pushState({ dhView: 'locked' }, ''); } catch (e) {}
    return;
  }
  const mapModal = document.getElementById('map-modal');
  const installModal = document.getElementById('install-modal');
  const openModal = [mapModal, installModal].find(m => m && !m.classList.contains('hidden'));
  if (openModal) {
    openModal.classList.add('hidden'); openModal.classList.remove('flex');
    try { history.pushState({ dhView: state.view }, ''); } catch (e) {}
    return;
  }
  if (dhNavDepth > 0) dhNavDepth--;
  dhNavSuppress = true;
  try {
    if (dhGoHomePending) { dhGoHomePending = false; dhNavDepth = 0; goHome(); }
    else if (state.view === 'voyage') openSubject(state.activeSubjectId || 'muasara');
    else if (state.view === 'ob') openSubject('ob');
    else if (state.view === 'divine') openSubject('divine');
    else if (state.view === 'hikam') openSubject('hikam');
    else if (state.view === 'mans') openSubject('muasara');
    else if (state.view === 'subject') goHome();
    // hub: nothing to do — next Back exits normally
  } finally { dhNavSuppress = false; }
});
// OB / Divine detail openers live in ob.js / divine.js — wrap them so
// entering a week/chapter pushes one history entry (not per week/chapter).
['openObWeek', 'openDivineChapter', 'openHikamLesson', 'openMansChapter'].forEach(name => {
  const orig = window[name];
  if (typeof orig !== 'function') return;
  window[name] = function () {
    const before = state.view;
    const result = orig.apply(this, arguments);
    if (state.view !== before && (state.view === 'ob' || state.view === 'divine' || state.view === 'hikam' || state.view === 'mans')) dhNavPush(state.view);
    return result;
  };
});

function goHome() {
  stopAutoTour();
  cleanupActiveVisual();
  state.view = 'hub';
  state.activeSubjectId = null;
  state.activeChapterId = null;
  updateHeader();
  renderHub();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openSubject(subjectId) {
  const subj = SUBJECTS.find(s => s.id === subjectId);
  if (!subj) return;
  if (subj.status !== 'available') {
    showToast('This subject slot is ready to be added in js/subjects.js');
    return;
  }
  stopAutoTour();
  cleanupActiveVisual();
  state.view = 'subject';
  dhNavPush('subject');
  state.activeSubjectId = subjectId;
  state.activeChapterId = null;
  playChime(392);
  updateHeader();
  if (subj.id === 'ob' && typeof renderObSubjectPage === 'function') renderObSubjectPage(subj);
  else if (subj.id === 'divine' && typeof renderDivineSubjectPage === 'function') renderDivineSubjectPage(subj);
  else if (subj.id === 'hikam' && typeof renderHikamSubjectPage === 'function') renderHikamSubjectPage(subj);
  else renderSubject(subj);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openChapter(subjectId, chapterId) {
  const subj = SUBJECTS.find(s => s.id === subjectId);
  const ch = subj && subj.chapters.find(c => c.id === chapterId);
  if (!ch || ch.status !== 'available') {
    showToast('This chapter is marked Coming Soon');
    return;
  }
  if (ch.module === 'ob-guide' && typeof openObPart === 'function') {
    const pNum = Number(String(ch.id).replace('ob-p', '')) || 1;
    openObPart(pNum);
    return;
  }
  if (ch.module === 'divine-guide' && typeof openDivinePart === 'function') {
    const pNum = Number(String(ch.id).replace('divine-p', '')) || 1;
    openDivinePart(pNum);
    return;
  }
  if (ch.module === 'mans-guide' && typeof openMansChapter === 'function') {
    openMansChapter();
    return;
  }
  if (ch.module === 'hikam-guide' && typeof openHikamPart === 'function') {
    const pNum = Number(String(ch.id).replace('hikam-p', '')) || 1;
    openHikamPart(pNum);
    return;
  }
  state.view = 'voyage';
  dhNavPush('voyage');
  state.activeSubjectId = subjectId;
  state.activeChapterId = chapterId;
  updateHeader();
  goToStation(0);
}

// =========================================================================
// VIEW 1: DH GUIDE — SUBJECTS HUB (FIRST SCREEN)
// =========================================================================
function renderHub() {
  const stage = document.getElementById('stage');
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = SUBJECTS.filter(s =>
    !q ||
    s.name.toLowerCase().includes(q) ||
    s.nameAr.includes(q) ||
    s.tagline.toLowerCase().includes(q) ||
    s.chapters.some(c => c.title.toLowerCase().includes(q))
  );
  const explored = state.visited.size;
  const pct = Math.round((explored / 13) * 100);
  const obProg = typeof getObProgress === 'function' ? getObProgress() : { count: 0, total: 16, pct: 0 };
  const divineProg = typeof getDivineProgress === 'function' ? getDivineProgress() : { count: 0, total: 16, pct: 0 };
  const hikamProg = typeof getHikamProgress === 'function' ? getHikamProgress() : { count: 0, total: 16, pct: 0 };
  const mansProg = typeof getMansProgress === 'function' ? getMansProgress() : { count: 0, total: 5, pct: 0 };
  const muasaraPct = Math.round(((explored + mansProg.count) / (13 + mansProg.total)) * 100);
  const availableCount = SUBJECTS.filter(s => s.status === 'available').length;

  stage.innerHTML = `
    <section class="station-enter space-y-6 max-w-5xl mx-auto">
      <!-- Clean Prestigious Welcome Banner -->
      <div class="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200/90 shadow-lg shadow-blue-950/[0.04] relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#123c8c] via-sky-500 to-[#b88e28]"></div>
        <div class="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-blue-100/60 blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-amber-100/60 blur-3xl pointer-events-none"></div>
        <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div class="space-y-2.5 max-w-xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#123c8c] text-[11px] uppercase tracking-widest font-semibold">
              <span>University Study Hub</span>
              <span>·</span>
              <span>Darul Huda</span>
            </div>
            <h1 class="font-display text-4xl sm:text-5xl font-bold gold-gradient-text leading-tight">Welcome to DH Guide</h1>
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
              Select a subject below to explore interactive chapters, verified Arabic texts, and clean visual simulations designed for focused study.
            </p>
          </div>
          <div class="flex gap-3 shrink-0">
            <div class="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-center min-w-[96px]">
              <div class="text-2xl font-bold text-[#123c8c]">${availableCount}</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Live Subjects</div>
            </div>
            <div class="bg-amber-50/70 border border-amber-200/80 rounded-2xl px-4 py-3 text-center min-w-[96px]">
              <div class="text-2xl font-bold text-amber-800">${explored + mansProg.count + obProg.count + divineProg.count + hikamProg.count}/${13 + mansProg.total + obProg.total + divineProg.total + hikamProg.total}</div>
              <div class="text-[10px] uppercase tracking-wider text-amber-900/70 font-medium">Items Done</div>
            </div>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="relative z-10 mt-6">
          <div class="relative">
            <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input id="subject-search" type="search" value="${state.searchQuery.replace(/"/g, '&quot;')}"
              placeholder="Search subjects or chapters (e.g., Mu‘āṣara, OB, Divine Reality)..."
              class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#123c8c] focus:ring-2 focus:ring-blue-100 transition" />
          </div>
        </div>
      </div>

      <!-- Subjects Section -->
      <div class="space-y-3">
        <div class="flex items-center justify-between px-1">
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b]">Subjects</h2>
          <span class="text-xs text-slate-500">Tap a subject to open its chapters</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${filtered.map(s => {
            const isLive = s.status === 'available';
            const liveChCount = s.chapters.filter(c => c.status === 'available').length;
            return `
              <button data-subj="${s.id}" class="subj-btn subject-card text-left bg-white rounded-2xl p-5 sm:p-6 border ${isLive ? 'border-blue-200/90 hover:border-[#123c8c]' : 'border-slate-200/80 opacity-80 hover:opacity-100'} shadow-sm">
                <div class="flex items-start justify-between gap-3 mb-4">
                  <div class="w-11 h-11 rounded-2xl flex items-center justify-center border" style="background:${s.accent}12; border-color:${s.accent}35">
                    ${subjectIconSvg(s.icon, s.accent)}
                  </div>
                  <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${isLive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}">
                    ${isLive ? 'Available' : 'Coming Soon'}
                  </span>
                </div>
                <div class="flex items-baseline justify-between gap-2">
                  <h3 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b] leading-tight">${s.name}</h3>
                  <span dir="rtl" lang="ar" class="font-arabic text-xl" style="color:${s.accent}">${s.nameAr}</span>
                </div>
                <p class="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">${s.tagline}</p>

                ${isLive ? (() => {
                  const sPct = s.id === 'ob' ? obProg.pct : (s.id === 'divine' ? divineProg.pct : (s.id === 'hikam' ? hikamProg.pct : muasaraPct));
                  const sLabel = s.id === 'ob' ? `${obProg.count} / ${obProg.total} weeks mastered` : (s.id === 'divine' ? `${divineProg.count} / ${divineProg.total} chapters mastered` : (s.id === 'hikam' ? `${hikamProg.count} / ${hikamProg.total} lessons mastered` : `${liveChCount} interactive chapters · ${explored + mansProg.count}/${13 + mansProg.total} done`));
                  return `
                  <div class="mt-4 pt-3 border-t border-slate-100 space-y-2">
                    <div class="flex items-center justify-between text-[11px] text-slate-600">
                      <span>${sLabel}</span>
                      <span class="text-[#123c8c] font-semibold">${sPct}% done</span>
                    </div>
                    <div class="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div class="h-full bg-gradient-to-r from-[#123c8c] to-[#b88e28] rounded-full transition-all duration-500" style="width:${sPct}%"></div>
                    </div>
                  </div>`;
                })() : `
                  <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Template Slot</span>
                    <span class="font-medium">${s.code}</span>
                  </div>
                `}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;

  document.getElementById('subject-search').addEventListener('input', e => {
    state.searchQuery = e.target.value;
    renderHub();
    const inp = document.getElementById('subject-search');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  });
  stage.querySelectorAll('.subj-btn').forEach(btn => {
    btn.addEventListener('click', () => openSubject(btn.dataset.subj));
  });
}

// =========================================================================
// VIEW 2: SUBJECT CHAPTERS PAGE (e.g., Mu'asara)
// =========================================================================
function renderSubject(subj) {
  const stage = document.getElementById('stage');
  const explored = state.visited.size;
  const mansProg = typeof getMansProgress === 'function' ? getMansProgress() : { count: 0, total: 5, pct: 0 };
  const pct = Math.round(((explored + mansProg.count) / (13 + mansProg.total)) * 100);

  stage.innerHTML = `
    <section class="station-enter space-y-6 max-w-5xl mx-auto">
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg shadow-blue-950/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#123c8c] to-[#b88e28]"></div>
        <div class="space-y-1.5">
          <div class="text-[11px] uppercase tracking-widest text-[#123c8c] font-semibold">Subject · ${subj.code}</div>
          <div class="flex flex-wrap items-baseline gap-3">
            <h1 class="font-display text-4xl sm:text-5xl font-bold gold-gradient-text leading-none">${subj.name}</h1>
            <span dir="rtl" lang="ar" class="font-arabic text-2xl sm:text-3xl text-[#b88e28]">${subj.nameAr}</span>
          </div>
          <p class="text-sm text-slate-600 max-w-2xl leading-relaxed">${subj.description}</p>
        </div>
        <div class="bg-blue-50/70 border border-blue-200/80 rounded-2xl px-4 py-3 text-center shrink-0 min-w-[122px]">
          <div class="text-2xl font-bold text-[#123c8c]">${pct}%</div>
          <div class="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Mu‘āṣara Progress</div>
        </div>
      </div>

      <div class="space-y-3">
        <div class="flex items-center justify-between px-1">
          <h2 class="font-display text-2xl font-bold text-[#13223b]">Chapters</h2>
          <span class="text-xs text-slate-500">${subj.chapters.length} modules</span>
        </div>

        <div class="space-y-3">
          ${subj.chapters.map(ch => {
            const isLive = ch.status === 'available';
            return `
              <button data-ch="${ch.id}" class="ch-btn chapter-card w-full text-left bg-white rounded-2xl p-5 sm:p-6 border ${isLive ? 'border-blue-200 hover:border-[#123c8c]' : 'border-slate-200/80 opacity-80'} shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="flex items-start gap-4 min-w-0">
                  <div class="w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center font-display text-xl font-bold border ${isLive ? 'bg-[#123c8c] border-[#123c8c] text-white' : 'bg-slate-100 border-slate-200 text-slate-500'}">
                    ${ch.num}
                  </div>
                  <div class="min-w-0 space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                      <h3 class="font-display text-2xl font-bold text-[#13223b] leading-tight">${ch.title}</h3>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${isLive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}">
                        ${isLive ? 'Interactive' : 'Coming Soon'}
                      </span>
                    </div>
                    <div class="text-xs sm:text-sm text-[#123c8c] font-medium">${ch.subtitle}</div>
                    <p class="text-xs text-slate-600 leading-relaxed max-w-2xl">${ch.description}</p>
                    <div class="text-[11px] text-slate-400 pt-0.5">${ch.meta} · ${ch.itemsLabel}</div>
                  </div>
                </div>
                <div class="shrink-0">
                  ${isLive ? `<span class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123c8c] hover:bg-[#0e3070] text-white font-semibold text-xs sm:text-sm shadow-sm transition">Open Chapter →</span>`
                    : `<span class="inline-flex items-center px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-500">Planned</span>`}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;

  stage.querySelectorAll('.ch-btn').forEach(btn => {
    btn.addEventListener('click', () => openChapter(subj.id, btn.dataset.ch));
  });
}

// =========================================================================
// VIEW 3: INTERACTIVE VOYAGE (Treasures in the Sunnah — Ch. 1)
// =========================================================================
function goToStation(idx) {
  if (idx < 0 || idx >= STATIONS.length) return;
  state.currentIndex = idx;
  if (idx > 0) {
    state.visited.add(idx);
    saveVisited();
  }
  cleanupActiveVisual();
  playChime(260 + idx * 24);
  renderChrome();
  if (idx === 0) renderPrologue();
  else renderHadithStation(STATIONS[idx]);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderChrome() {
  const explored = state.visited.size;
  document.getElementById('progress-label').textContent = `${explored} / 13 Explored`;
  const pct = Math.round((explored / 13) * 100);
  document.getElementById('top-progress-bar').style.width = `${pct}%`;

  const prevBtn = document.getElementById('btn-prev');
  const nextBtn = document.getElementById('btn-next');
  prevBtn.disabled = state.currentIndex === 0;
  nextBtn.disabled = state.currentIndex === STATIONS.length - 1;
  document.getElementById('next-label').textContent =
    state.currentIndex === 0 ? 'Start' : (state.currentIndex === STATIONS.length - 1 ? 'Done' : 'Next');

  const dotsEl = document.getElementById('scrubber-dots');
  dotsEl.innerHTML = STATIONS.map((s, i) => {
    const active = i === state.currentIndex;
    const seen = state.visited.has(i);
    return `
      <button data-idx="${i}" title="${s.num === 0 ? 'Prologue' : 'Hadīth ' + s.num + ': ' + s.title}"
        class="scrubber-dot shrink-0 h-6 sm:h-7 rounded-full transition-all flex items-center justify-center text-[10px] font-semibold px-1.5 sm:px-2
        ${active ? 'bg-[#123c8c] text-white shadow-md scale-105' :
          (seen ? 'bg-blue-50 text-[#123c8c] border border-blue-200 hover:bg-blue-100' :
           'bg-slate-100 text-slate-500 border border-slate-200 hover:bg-slate-200')}">
        ${i === 0 ? '★' : i}
      </button>`;
  }).join('');
  dotsEl.querySelectorAll('.scrubber-dot').forEach(btn => {
    btn.addEventListener('click', () => { stopAutoTour(); goToStation(Number(btn.dataset.idx)); });
  });
}

function renderPrologue() {
  const stage = document.getElementById('stage');
  stage.innerHTML = `
    <section class="station-enter space-y-6">
      <div class="relative rounded-3xl overflow-hidden border border-amber-400/30 hero-glow min-h-[420px] sm:min-h-[480px] flex items-center justify-center p-6 sm:p-12">
        <img src="${HERO_IMG}" alt="Curved Earth horizon bathed in golden sunlight from deep space"
          class="absolute inset-0 w-full h-full object-cover object-center opacity-85" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#030612] via-[#030612]/55 to-[#030612]/40"></div>
        <svg class="absolute w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] opacity-20 pointer-events-none spin-slow" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="92" stroke="#f5dca0" stroke-width="0.6" stroke-dasharray="3 4"/>
          <circle cx="100" cy="100" r="76" stroke="#d9b44a" stroke-width="0.7"/>
          <ellipse cx="100" cy="100" rx="76" ry="28" stroke="#38bdf8" stroke-width="0.5"/>
          <ellipse cx="100" cy="100" rx="76" ry="28" transform="rotate(60 100 100)" stroke="#d9b44a" stroke-width="0.5"/>
          <ellipse cx="100" cy="100" rx="76" ry="28" transform="rotate(120 100 100)" stroke="#d9b44a" stroke-width="0.5"/>
        </svg>
        <div class="relative z-10 text-center max-w-3xl space-y-4">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-200 text-xs tracking-widest uppercase">
            <span>Mu‘āṣara · Chapter 1</span>
            <span>·</span>
            <span>13 Living Stations</span>
          </div>
          <h1 class="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] gold-gradient-text drop-shadow">
            Treasures in the Sunnah
          </h1>
          <p class="font-display italic text-xl sm:text-2xl text-sky-200/95">
            A Scientific Approach — Creation &amp; Universe
          </p>
          <p class="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Step inside Prof. <span class="text-amber-100 font-medium">Zaghlul El-Naggar</span>’s 2004 work published by Al-Falah Foundation. Journey through all 13 Hadīths with verified Arabic texts, grading notes, and interactive simulations.
          </p>
          <div class="pt-3 flex flex-wrap items-center justify-center gap-3">
            <button id="btn-begin" class="px-7 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-300 text-slate-950 font-semibold text-sm sm:text-base shadow-xl shadow-amber-500/25 hover:brightness-110 transition">
              Begin the Journey →
            </button>
            <button id="btn-open-map-hero" class="px-5 py-3 rounded-2xl bg-white/95 hover:bg-white text-[#123c8c] font-semibold text-sm border border-white shadow-sm transition">
              Explore All 13 Hadīths
            </button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${STATIONS.slice(1).map(s => `
          <button data-jump="${s.num}" class="jump-card text-left bg-white rounded-2xl p-4 border border-slate-200 hover:border-[#123c8c] hover:shadow-md transition group">
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <span class="text-[11px] uppercase tracking-wider font-semibold" style="color:${s.accent}">Hadīth ${s.num}</span>
              <span class="text-[10px] text-slate-400">${s.pages}</span>
            </div>
            <div class="font-display text-xl font-bold text-[#13223b] group-hover:text-[#123c8c] transition">${s.title}</div>
            <div class="text-xs text-slate-500 mt-1 leading-relaxed">${s.subtitle}</div>
          </button>
        `).join('')}
      </div>
    </section>
  `;

  document.getElementById('btn-begin').addEventListener('click', () => goToStation(1));
  document.getElementById('btn-open-map-hero').addEventListener('click', openMapModal);
  stage.querySelectorAll('.jump-card').forEach(btn => {
    btn.addEventListener('click', () => goToStation(Number(btn.dataset.jump)));
  });
}

function renderHadithStation(station) {
  const stage = document.getElementById('stage');
  stage.innerHTML = `
    <section class="station-enter space-y-5">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <div class="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold mb-1" style="color:${station.accent}">
            <span>${station.badge}</span>
            <span class="text-slate-600">•</span>
            <span class="text-slate-400">${station.pages}</span>
          </div>
          <h1 class="font-display text-3xl sm:text-5xl font-bold text-[#13223b] leading-tight">${station.title}</h1>
          <p class="text-sm sm:text-base text-slate-600 mt-1">${station.subtitle}</p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-xs text-[#123c8c] font-medium">
            Stop <strong class="text-[#123c8c]">${station.num}</strong> of 13
          </span>
        </div>
      </div>

      ${typeof treasuresOneLookHTML === 'function' ? treasuresOneLookHTML(station) : ''}

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div class="lg:col-span-7 space-y-3">
          <div class="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg shadow-blue-950/[0.06]">
            <div class="relative w-full h-[330px] sm:h-[410px] bg-[#04091a]">
              <canvas id="sim-canvas" class="w-full h-full block"></canvas>
              <div id="sim-overlay" class="absolute top-3 left-3 right-3 flex items-start justify-between pointer-events-none"></div>
            </div>
            <div id="sim-controls" class="p-4 border-t border-slate-200 bg-slate-50 space-y-3"></div>
          </div>
          <div id="sim-extra" class="hidden bg-white border border-slate-200 rounded-2xl p-4 shadow-sm"></div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <div class="bg-white rounded-2xl p-5 space-y-3 border border-slate-200 shadow-sm border-l-4" style="border-left-color:${station.accent}">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="text-[11px] uppercase tracking-wider font-semibold text-[#123c8c]">Prophetic Narration</span>
                ${station.grading ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">${station.grading}</span>` : ''}
              </div>
              <div class="flex items-center gap-1 bg-slate-100 rounded-lg p-0.5 border border-slate-200" id="hadith-lang-toggle">
                <button data-lang="both" class="lang-btn px-2 py-0.5 rounded text-[10px] font-medium transition ${state.hadithLang==='both'?'bg-[#123c8c] text-white':'text-slate-600 hover:text-slate-900'}">Both</button>
                <button data-lang="ar" class="lang-btn px-2 py-0.5 rounded text-[10px] font-medium transition ${state.hadithLang==='ar'?'bg-[#123c8c] text-white':'text-slate-600 hover:text-slate-900'}">عربي</button>
                <button data-lang="en" class="lang-btn px-2 py-0.5 rounded text-[10px] font-medium transition ${state.hadithLang==='en'?'bg-[#123c8c] text-white':'text-slate-600 hover:text-slate-900'}">EN</button>
              </div>
            </div>
            <div id="hadith-ar-block" class="${state.hadithLang==='en'?'hidden':''} rounded-xl bg-amber-50/70 border border-amber-200/80 px-4 py-3.5">
              <p dir="rtl" lang="ar" class="font-arabic text-xl sm:text-2xl text-[#13223b] text-right">${station.hadithAr || ''}</p>
            </div>
            <p id="hadith-en-block" class="${state.hadithLang==='ar'?'hidden':''} font-display text-lg sm:text-xl italic text-slate-800 leading-snug">${station.hadith}</p>
            <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              <span>Narrator: <strong class="text-slate-800 font-medium">${station.narrator}</strong></span>
              <span>${station.source}</span>
            </div>
          </div>

          <div class="glass rounded-2xl p-4 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[11px] uppercase tracking-wider text-[#123c8c] font-semibold">Companion Verse / Theme</span>
              <span class="text-[11px] text-slate-400">${station.verseRef}</span>
            </div>
            <p class="text-sm text-slate-700 italic leading-relaxed">${station.verse}</p>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            ${station.metrics.map(m => `
              <div class="glass rounded-xl p-3">
                <div class="text-[10px] uppercase tracking-wider text-slate-400">${m.label}</div>
                <div class="text-sm sm:text-base font-semibold text-[#13223b] mt-0.5">${m.value}</div>
              </div>
            `).join('')}
          </div>

          <div class="glass rounded-2xl p-4 space-y-1.5">
            <div class="text-[11px] uppercase tracking-wider text-amber-800 font-semibold">Author’s Scientific Context</div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${station.insight}</p>
          </div>
        </div>
      </div>
    </section>
  `;

  stage.querySelectorAll('#hadith-lang-toggle .lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.hadithLang = btn.dataset.lang;
      const arEl = document.getElementById('hadith-ar-block');
      const enEl = document.getElementById('hadith-en-block');
      if (arEl) arEl.classList.toggle('hidden', state.hadithLang === 'en');
      if (enEl) enEl.classList.toggle('hidden', state.hadithLang === 'ar');
      stage.querySelectorAll('#hadith-lang-toggle .lang-btn').forEach(b => {
        b.className = `lang-btn px-2 py-0.5 rounded text-[10px] font-medium transition ${b.dataset.lang===state.hadithLang?'bg-[#123c8c] text-white':'text-slate-600 hover:text-slate-900'}`;
      });
    });
  });

  const canvas = document.getElementById('sim-canvas');
  const controls = document.getElementById('sim-controls');
  const overlay = document.getElementById('sim-overlay');
  const extra = document.getElementById('sim-extra');

  const builders = {
    h1: initSimSevenEarths,
    h2: initSimRollingHeavens,
    h3: initSimStarsSecure,
    h4: initSimSunWest,
    h5: initSimEclipse,
    h6: initSimMoonSplit,
    h7: initSimMercyRain,
    h8: initSimWaterCycle,
    h9: initSimIronHeaven,
    h10: initSimMountains,
    h11: initSimSeaFire,
    h12: initSimCoccyx,
    h13: initSimManCreation,
  };
  builders[station.id](canvas, controls, overlay, extra);
}

// =========================================================================
// VOYAGE MAP MODAL & AUTO-TOUR
// =========================================================================
function openMapModal() {
  const modal = document.getElementById('map-modal');
  const grid = document.getElementById('map-grid');
  grid.innerHTML = STATIONS.slice(1).map(s => {
    const seen = state.visited.has(s.num);
    const cur = state.currentIndex === s.num;
    return `
      <button data-m="${s.num}" class="text-left p-3.5 rounded-xl border transition ${cur ? 'bg-blue-50 border-[#123c8c]' : (seen ? 'bg-amber-50/40 border-amber-200 hover:bg-amber-50' : 'bg-slate-50 border-slate-200 hover:bg-slate-100')}">
        <div class="flex items-center justify-between text-[10px] uppercase tracking-wider mb-1">
          <span style="color:${s.accent}" class="font-semibold">Hadīth ${s.num}</span>
          <span class="text-slate-400">${cur ? '● Current' : (seen ? '✓ Explored' : s.pages)}</span>
        </div>
        <div class="font-display text-lg font-bold text-[#13223b] leading-snug">${s.title}</div>
      </button>`;
  }).join('');
  grid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    modal.classList.add('hidden'); modal.classList.remove('flex');
    goToStation(Number(b.dataset.m));
  }));
  modal.classList.remove('hidden'); modal.classList.add('flex');
}

function stopAutoTour() {
  state.autoTour = false;
  clearInterval(state.autoTourTimer);
  state.autoTourTimer = null;
  const txt = document.getElementById('autotour-text');
  const dot = document.getElementById('autotour-dot');
  if (txt) txt.textContent = 'Auto-Tour';
  if (dot) dot.className = 'w-1.5 h-1.5 rounded-full bg-[#123c8c]';
}

function toggleAutoTour() {
  if (state.autoTour) {
    stopAutoTour();
    showToast('Auto-Tour paused');
  } else {
    state.autoTour = true;
    document.getElementById('autotour-text').textContent = 'Touring...';
    document.getElementById('autotour-dot').className = 'w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping';
    showToast('Auto-Tour active (9s per stop)');
    if (state.currentIndex === 0) goToStation(1);
    state.autoTourTimer = setInterval(() => {
      if (state.currentIndex < STATIONS.length - 1) goToStation(state.currentIndex + 1);
      else { stopAutoTour(); showToast('Voyage complete!'); }
    }, 9000);
  }
}

// =========================================================================
// INIT & GLOBAL EVENT LISTENERS
// =========================================================================
document.getElementById('btn-brand').addEventListener('click', () => {
  if (dhNavDepth > 0 && state.view !== 'hub') {
    dhGoHomePending = true;
    history.go(-dhNavDepth);
  } else goHome();
});
document.getElementById('btn-back').addEventListener('click', () => {
  if (dhNavDepth > 0) history.back();
  else if (state.view === 'voyage') openSubject(state.activeSubjectId || 'muasara');
  else if (state.view === 'ob') openSubject('ob');
  else if (state.view === 'divine') openSubject('divine');
  else if (state.view === 'hikam') openSubject('hikam');
  else if (state.view === 'mans') openSubject('muasara');
  else goHome();
});
document.getElementById('btn-install').addEventListener('click', handleInstallClick);
document.getElementById('btn-close-install').addEventListener('click', () => {
  document.getElementById('install-modal').classList.add('hidden');
  document.getElementById('install-modal').classList.remove('flex');
});
document.getElementById('install-modal').addEventListener('click', e => {
  if (e.target.id === 'install-modal') {
    e.target.classList.add('hidden'); e.target.classList.remove('flex');
  }
});

document.getElementById('btn-prev').addEventListener('click', () => { stopAutoTour(); goToStation(state.currentIndex - 1); });
document.getElementById('btn-next').addEventListener('click', () => { stopAutoTour(); goToStation(state.currentIndex + 1); });
document.getElementById('btn-sound').addEventListener('click', toggleSound);
document.getElementById('btn-autotour').addEventListener('click', toggleAutoTour);
document.getElementById('btn-map').addEventListener('click', openMapModal);
document.getElementById('btn-close-map').addEventListener('click', () => {
  document.getElementById('map-modal').classList.add('hidden');
  document.getElementById('map-modal').classList.remove('flex');
});
document.getElementById('map-modal').addEventListener('click', e => {
  if (e.target.id === 'map-modal') {
    e.target.classList.add('hidden'); e.target.classList.remove('flex');
  }
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('map-modal').classList.add('hidden');
    document.getElementById('map-modal').classList.remove('flex');
    document.getElementById('install-modal').classList.add('hidden');
    document.getElementById('install-modal').classList.remove('flex');
    return;
  }
  if (state.view === 'voyage') {
    if (e.key === 'ArrowRight') { stopAutoTour(); goToStation(state.currentIndex + 1); }
    if (e.key === 'ArrowLeft') { stopAutoTour(); goToStation(state.currentIndex - 1); }
  } else if (state.view === 'ob' && typeof obState !== 'undefined') {
    if (e.key === 'ArrowRight' && obState.week < OB_WEEKS.length) openObWeek(obState.week + 1);
    if (e.key === 'ArrowLeft' && obState.week > 1) openObWeek(obState.week - 1);
  } else if (state.view === 'divine' && typeof divineState !== 'undefined') {
    if (e.key === 'ArrowRight' && divineState.chapter < DIVINE_CHAPTERS.length) openDivineChapter(divineState.chapter + 1);
    if (e.key === 'ArrowLeft' && divineState.chapter > 1) openDivineChapter(divineState.chapter - 1);
  } else if (state.view === 'hikam' && typeof hikamState !== 'undefined') {
    if (e.key === 'ArrowRight' && hikamState.lesson < HIKAM_LESSONS.length) openHikamLesson(hikamState.lesson + 1);
    if (e.key === 'ArrowLeft' && hikamState.lesson > 1) openHikamLesson(hikamState.lesson - 1);
  } else if (state.view === 'mans' && typeof mansState !== 'undefined' && !mansState.overview) {
    if (e.key === 'ArrowRight' && mansState.lesson < MANS_LESSONS.length) openMansLesson(mansState.lesson + 1);
    if (e.key === 'ArrowLeft' && mansState.lesson > 1) openMansLesson(mansState.lesson - 1);
  }
});

startGlobalStarfield();
updateHeader();
renderHub();

// =========================================================================
// ONE-FINGER SWIPE NAVIGATION (2026-12-28)
// Swipe left = next, swipe right = previous, on chapter/week/lesson pages.
// Vertical one-finger scroll is native (touch-action: pan-y on #stage);
// this handler is passive and never preventDefault, so scrolling, taps,
// sliders, scrubber rows, charts and the passcode lock are untouched.
// =========================================================================
(function () {
  var startX = 0, startY = 0, startT = 0, tracking = false, ignore = false;

  function swipeTargetOk(target) {
    if (!target || !target.closest) return false;
    // Never hijack: sliders, text fields, horizontal scrubber rows,
    // charts/canvases, modals, lock screen, bottom nav, header.
    if (target.closest('input, textarea, select, [contenteditable="true"], canvas')) return false;
    if (target.closest('.divine-scrubber, #scrubber-dots, #dh-lock, #bottom-nav, header')) return false;
    if (target.closest('#map-modal:not(.hidden), #install-modal:not(.hidden)')) return false;
    var el = target;
    while (el && el !== document.body) {
      if (el.scrollWidth > el.clientWidth + 8) {
        var ox = getComputedStyle(el).overflowX;
        if (ox === 'auto' || ox === 'scroll') return false;
      }
      el = el.parentElement;
    }
    return true;
  }

  function navigate(dir) {
    if (document.documentElement.classList.contains('dh-locked')) return;
    if (state.view === 'voyage') {
      stopAutoTour();
      goToStation(state.currentIndex + dir);
    } else if (state.view === 'ob' && typeof obState !== 'undefined') {
      var w = obState.week + dir;
      if (w >= 1 && w <= OB_WEEKS.length) openObWeek(w);
    } else if (state.view === 'divine' && typeof divineState !== 'undefined') {
      var c = divineState.chapter + dir;
      if (c >= 1 && c <= DIVINE_CHAPTERS.length) openDivineChapter(c);
    } else if (state.view === 'hikam' && typeof hikamState !== 'undefined') {
      var l = hikamState.lesson + dir;
      if (l >= 1 && l <= HIKAM_LESSONS.length) openHikamLesson(l);
    } else if (state.view === 'mans' && typeof mansState !== 'undefined' && !mansState.overview) {
      var m = mansState.lesson + dir;
      if (m >= 1 && m <= MANS_LESSONS.length) openMansLesson(m);
    }
  }

  document.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) { tracking = false; return; }
    var t = e.touches[0];
    startX = t.clientX; startY = t.clientY; startT = Date.now();
    ignore = !swipeTargetOk(e.target);
    tracking = !ignore;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    if (!tracking) return;
    tracking = false;
    if (e.changedTouches.length !== 1) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - startX;
    var dy = t.clientY - startY;
    var dt = Date.now() - startT;
    // One-finger horizontal swipe: clear sideways move, mostly horizontal,
    // not a long press. Vertical moves are scrolling — never navigate.
    if (dt > 800) return;
    if (Math.abs(dx) < 56) return;
    if (Math.abs(dx) < Math.abs(dy) * 1.6) return;
    navigate(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener('touchcancel', function () { tracking = false; }, { passive: true });
})();
