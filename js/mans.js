// DH GUIDE — MU'ASARA · MAN'S CREATION engine (Chapter Two, 5 hadiths).
// Same visual-first pattern as Al-Hikam: lab first, ELI10, source points,
// steps, terms, quiz, mastered progress on the student's phone.
const mansState = { lesson: 1, overview: true, done: new Set() };
try {
  const saved = localStorage.getItem('dh_guide_mans_done');
  if (saved) JSON.parse(saved).forEach(n => { const v = Number(n); if (v >= 1 && v <= 5) mansState.done.add(v); });
} catch (e) {}
function saveMansDone() { try { localStorage.setItem('dh_guide_mans_done', JSON.stringify(Array.from(mansState.done))); } catch (e) {} }
function getMansProgress() {
  const total = typeof MANS_LESSONS !== 'undefined' ? MANS_LESSONS.length : 5;
  return { count: mansState.done.size, total, pct: total ? Math.round(mansState.done.size / total * 100) : 0 };
}
function openMansChapter() {
  if (typeof stopAutoTour === 'function') stopAutoTour();
  if (typeof cleanupActiveVisual === 'function') cleanupActiveVisual();
  state.view = 'mans'; state.activeSubjectId = 'muasara'; state.activeChapterId = 'mans-creation';
  mansState.overview = true;
  if (typeof playChime === 'function') playChime(392);
  if (typeof updateHeader === 'function') updateHeader();
  renderMansOverview();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openMansLesson(num) {
  const data = MANS_LESSONS.find(l => l.lesson === Number(num));
  if (!data) return;
  if (typeof stopAutoTour === 'function') stopAutoTour();
  if (typeof cleanupActiveVisual === 'function') cleanupActiveVisual();
  state.view = 'mans'; state.activeSubjectId = 'muasara'; state.activeChapterId = 'mans-creation';
  mansState.lesson = data.lesson; mansState.overview = false;
  if (typeof playChime === 'function') playChime(320 + data.lesson * 24);
  if (typeof updateHeader === 'function') updateHeader();
  renderMansLesson(data);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function toggleMansMastered(num) {
  const n = Number(num);
  if (mansState.done.has(n)) { mansState.done.delete(n); if (typeof showToast === 'function') showToast('Hadith ' + n + ' unmarked'); }
  else { mansState.done.add(n); if (typeof playChime === 'function') playChime(587.33); if (typeof showToast === 'function') showToast('Hadith ' + n + ' mastered! Keep going'); }
  saveMansDone();
  const data = MANS_LESSONS.find(l => l.lesson === n);
  if (data && state.view === 'mans' && !mansState.overview) renderMansLesson(data);
}
function mansRing(prog, size) {
  const r = 34, c = 2 * Math.PI * r, off = c - prog.pct / 100 * c;
  return `<div class="relative shrink-0" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 84 84">
      <circle cx="42" cy="42" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="8"/>
      <circle cx="42" cy="42" r="${r}" fill="none" stroke="#d9b44a" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
    </svg>
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <span class="text-xl font-bold leading-none">${prog.count}/${prog.total}</span>
      <span class="text-[9px] uppercase tracking-widest text-blue-100 mt-1">mastered</span>
    </div></div>`;
}
function renderMansOverview() {
  const stage = document.getElementById('stage');
  const prog = getMansProgress();
  const next = MANS_LESSONS.find(l => !mansState.done.has(l.lesson)) || MANS_LESSONS[0];
  stage.innerHTML = `
  <section class="station-enter space-y-5 max-w-5xl mx-auto">
    <div class="divine-hero p-6 sm:p-9">
      <div class="relative z-10 flex items-center justify-between gap-4">
        <div class="space-y-2 min-w-0">
          <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-amber-300">Mu‘āṣara · Chapter Two · Treasures in the Sunnah</div>
          <h1 class="font-display text-[34px] sm:text-6xl font-bold leading-[0.95]">Man’s<br/><span class="text-amber-300">Creation</span></h1>
          <p class="text-sm text-blue-100">Five hadiths on human creation. One clear picture each.</p>
          <button id="mans-start-btn" class="mt-1 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-95 transition text-[#0c2963] text-sm font-bold shadow-lg min-h-[48px]">
            ${prog.count ? 'Continue · Hadith ' + next.lesson : 'Start the journey'} →
          </button>
        </div>
        ${mansRing(prog, 88)}
      </div>
      <div class="relative z-10 flex gap-1.5 mt-6" aria-hidden="true">
        ${MANS_LESSONS.map(l => `<span class="h-1.5 flex-1 rounded-full ${mansState.done.has(l.lesson) ? 'bg-amber-300' : 'bg-white/25'}"></span>`).join('')}
      </div>
    </div>
    <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6">
      <div class="flex items-center justify-between gap-3 px-1 pb-3">
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b] leading-none">🧬 Five Hadiths</h2>
        <span class="text-[11px] font-bold px-2.5 py-1 rounded-full text-white shrink-0 bg-[#123c8c]">${prog.count}/${MANS_LESSONS.length}</span>
      </div>
      <p class="text-xs text-slate-500 px-1 pb-4">Embryo · Adam · Heredity · Joints · Breastfeeding — tap one to begin.</p>
      <div class="divine-path grid grid-cols-1 sm:grid-cols-2 gap-3" style="--divine-part:#123c8c">
        ${MANS_LESSONS.map((l, i) => {
          const done = mansState.done.has(l.lesson);
          return `<button data-mans-lesson="${l.lesson}" style="--i:${i}"
            class="divine-node text-left rounded-3xl border p-4 pl-[76px] sm:pl-4 min-h-[88px] hover:shadow-lg ${done ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50/80 border-slate-200 hover:bg-white'}">
            <span class="absolute left-3 sm:left-auto sm:right-4 top-4 w-11 h-11 rounded-2xl flex items-center justify-center text-[22px] shadow-sm border ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200'}">${done ? '✓' : l.emoji}</span>
            <span class="text-[10px] font-bold uppercase tracking-widest" style="color:${l.accent}">Hadith ${l.lesson}</span>
            <span class="block font-display text-[20px] font-bold text-[#13223b] leading-tight mt-0.5">${l.title}</span>
            <span class="block text-xs text-slate-500 mt-1 leading-snug">${l.bigQuestion}</span>
          </button>`;
        }).join('')}
      </div>
    </div>
    <p class="text-center text-[11px] text-slate-400 px-4 pb-2">From “Man’s Creation — Treasures in the Sunnah, Chapter Two”, prepared by Liyakath PK (16153). Simple summaries from the PDF; author and scholar views are labelled as views.</p>
  </section>`;
  document.getElementById('mans-start-btn').addEventListener('click', () => openMansLesson(next.lesson));
  stage.querySelectorAll('[data-mans-lesson]').forEach(b => b.addEventListener('click', () => openMansLesson(Number(b.dataset.mansLesson))));
}
function renderMansLesson(data) {
  const stage = document.getElementById('stage');
  const prog = getMansProgress();
  const isDone = mansState.done.has(data.lesson);
  const prevN = data.lesson > 1 ? data.lesson - 1 : null;
  const nextN = data.lesson < MANS_LESSONS.length ? data.lesson + 1 : null;
  stage.innerHTML = `
  <section class="station-enter space-y-4 max-w-5xl mx-auto">
    <div class="flex flex-wrap items-end justify-between gap-3 px-1">
      <div class="min-w-0">
        <div class="text-[10px] uppercase tracking-[0.2em] font-bold" style="color:${data.accent}">Man’s Creation · Hadith ${data.lesson}/5</div>
        <h1 class="font-display text-[32px] sm:text-5xl font-bold text-[#13223b] leading-[1.02] mt-1">${data.emoji} ${data.title}</h1>
        <div class="text-xs text-slate-500 mt-1.5">📖 ${data.ref}</div>
      </div>
      <button id="mans-toggle-done" class="px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition border shrink-0 min-h-[48px] active:scale-95 ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-[#123c8c] border-blue-200'}">${isDone ? '✓ Mastered' : 'Mark mastered'}</button>
    </div>

    <div class="divine-stage p-4 sm:p-6" style="--divine-glow:${data.accent}2e">
      <div class="relative z-10 flex items-center justify-between gap-3 pb-3">
        <h2 class="font-display text-[26px] sm:text-3xl font-bold text-[#13223b] leading-tight">${data.lab.title}</h2>
        <span class="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#123c8c] text-white shrink-0">👆 Tap one</span>
      </div>
      ${visualLabHTML(data, 'mans')}
      <div class="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${data.lab.choices.map((c, i) => `
          <button data-mans-choice="${i}" class="divine-choice flex items-center gap-3 text-left rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md transition p-4 min-h-[72px]">
            <span class="text-[28px] leading-none shrink-0">${c.emoji}</span>
            <span class="text-[15px] font-bold text-[#13223b] leading-snug">${c.label}</span>
          </button>`).join('')}
      </div>
      <div id="mans-lab-panel" class="hidden relative z-10 mt-3 rounded-2xl border p-4 text-[15px] leading-relaxed"></div>
    </div>

    <div class="rounded-[28px] bg-[#0c2963] text-white p-5 sm:p-7 shadow-md relative overflow-hidden">
      <div class="absolute -right-6 -top-8 text-[110px] leading-none opacity-10 select-none" aria-hidden="true">${data.emoji}</div>
      <div class="relative z-10 space-y-2 max-w-2xl">
        <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-amber-300">Big question</div>
        <p class="font-display text-3xl sm:text-4xl font-bold leading-tight">${data.bigQuestion}</p>
        <p class="text-base sm:text-lg text-blue-100 leading-snug">${data.eli10}</p>
        <p class="text-sm text-amber-100 leading-snug pt-1"><span class="font-bold">🖼️ Picture it:</span> ${data.picture}</p>
      </div>
    </div>

    <div class="space-y-2.5">
      ${data.points.map(p => `
        <div class="rounded-[24px] bg-white border border-blue-100 shadow-sm p-4 sm:p-5">
          <div class="text-[10px] font-bold uppercase tracking-widest" style="color:${data.accent}">${p[0]}</div>
          <p class="text-sm sm:text-[15px] text-slate-700 leading-relaxed mt-1.5">${p[1]}</p>
        </div>`).join('')}
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      ${data.steps.map((step, idx) => `
        <div class="divine-step open text-left rounded-3xl border border-slate-200 bg-white p-4 shadow-sm min-h-[92px]">
          <span class="w-9 h-9 rounded-full text-white text-sm font-bold flex items-center justify-center shadow-sm" style="background:${data.accent}">${idx + 1}</span>
          <span class="block font-display text-xl font-bold text-[#13223b] leading-tight mt-2">${step[0]}</span>
          <span class="block text-sm text-slate-600 leading-snug pt-1.5">${step[1]}</span>
        </div>`).join('')}
    </div>

    <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap gap-2">
        ${data.terms.map((t, i) => `<button class="divine-chip px-4 py-2.5 rounded-full border border-blue-200 bg-blue-50 text-sm font-bold text-[#123c8c] min-h-[44px] active:scale-95" data-mans-term="${i}">${t[0]}</button>`).join('')}
        <button id="mans-cheat-chip" class="px-4 py-2.5 rounded-full border border-amber-300 bg-amber-50 text-sm font-bold text-amber-900 min-h-[44px] active:scale-95">⚡ 1-line cheat</button>
      </div>
      <p id="mans-chip-panel" class="hidden rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-sm text-slate-700 leading-snug"></p>
    </div>

    <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-3">
      <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-emerald-700">Did it click?</div>
      <p class="font-display text-2xl font-bold text-[#13223b] leading-tight">${data.quiz.q}</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${data.quiz.options.map((opt, idx) => `<button data-mans-opt="${idx}" class="divine-quiz-opt text-left px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 min-h-[56px]">${String.fromCharCode(65 + idx)}. ${opt}</button>`).join('')}
      </div>
      <div id="mans-quiz-feedback" class="hidden rounded-2xl p-4 text-sm leading-snug border"></div>
    </div>

    <div class="rounded-[28px] bg-white border border-slate-200 shadow-sm p-3 space-y-3">
      <div class="divine-scrubber flex items-center gap-1.5 overflow-x-auto pb-1">
        ${MANS_LESSONS.map(l => {
          const active = l.lesson === data.lesson, done = mansState.done.has(l.lesson);
          return `<button data-jump-mans="${l.lesson}" title="Hadith ${l.lesson}: ${l.title}" class="shrink-0 w-11 h-11 rounded-full text-xs font-bold transition border active:scale-90" style="${active ? `background:${l.accent};color:#fff;border-color:${l.accent}` : done ? 'background:#ecfdf5;color:#047857;border-color:#a7f3d0' : `background:#fff;color:${l.accent};border-color:${l.accent}55`}">${done && !active ? '✓' : l.lesson}</button>`;
        }).join('')}
      </div>
      <div class="flex items-center justify-between gap-2">
        <button id="mans-prev-btn" ${prevN ? '' : 'disabled'} class="px-4 py-3 rounded-2xl bg-slate-100 disabled:opacity-40 border border-slate-200 text-sm font-bold text-slate-700 min-h-[48px] active:scale-95">← ${prevN || ''}</button>
        <button id="mans-all-btn" class="px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 text-sm font-bold text-amber-900 min-h-[48px] active:scale-95">🗺️ Journey map · ${prog.count}/5</button>
        <button id="mans-next-btn" ${nextN ? '' : 'disabled'} class="px-5 py-3 rounded-2xl bg-[#123c8c] disabled:opacity-40 text-sm font-bold text-white min-h-[48px] active:scale-95">${nextN ? 'Hadith ' + nextN : 'Done'} →</button>
      </div>
    </div>
  </section>`;

  mountVisualLab(data, 'mans');
  const labPanel = document.getElementById('mans-lab-panel');
  stage.querySelectorAll('[data-mans-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = data.lab.choices[Number(btn.dataset.mansChoice)];
      stage.querySelectorAll('[data-mans-choice]').forEach(b => b.classList.remove('ring-2', 'ring-[#123c8c]', 'bg-white', 'shadow-md'));
      btn.classList.add('ring-2', 'ring-[#123c8c]', 'bg-white', 'shadow-md');
      labPanel.className = 'relative z-10 mt-3 rounded-2xl border p-4 text-[15px] leading-relaxed divine-verdict ' + (c.good ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900');
      labPanel.innerHTML = (c.good ? '<strong>✅ Yes.</strong> ' : '<strong>🤔 Look again.</strong> ') + c.verdict;
      if (typeof playChime === 'function') playChime(c.good ? 587.33 : 330);
    });
  });
  const panel = document.getElementById('mans-chip-panel');
  const showPanel = html => { panel.innerHTML = html; panel.classList.remove('hidden'); };
  stage.querySelectorAll('[data-mans-term]').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = data.terms[Number(btn.dataset.mansTerm)];
      showPanel(`<strong class="text-[#123c8c]">${t[0]}:</strong> ${t[1]}`);
    });
  });
  document.getElementById('mans-cheat-chip').addEventListener('click', () => showPanel(`<strong class="text-amber-800">⚡ ${data.cheat}</strong>`));
  document.getElementById('mans-toggle-done').addEventListener('click', () => toggleMansMastered(data.lesson));
  document.getElementById('mans-prev-btn').addEventListener('click', () => { if (prevN) openMansLesson(prevN); });
  document.getElementById('mans-next-btn').addEventListener('click', () => { if (nextN) openMansLesson(nextN); });
  document.getElementById('mans-all-btn').addEventListener('click', () => openMansChapter());
  stage.querySelectorAll('[data-jump-mans]').forEach(b => b.addEventListener('click', () => openMansLesson(Number(b.dataset.jumpMans))));

  const fb = document.getElementById('mans-quiz-feedback');
  stage.querySelectorAll('[data-mans-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.mansOpt), correct = data.quiz.answer;
      stage.querySelectorAll('[data-mans-opt]').forEach((b, i) => {
        b.classList.remove('bg-slate-50', 'border-slate-200', 'bg-emerald-50', 'border-emerald-400', 'text-emerald-900', 'bg-rose-50', 'border-rose-300', 'text-rose-900', 'opacity-60', 'divine-shake', 'divine-celebrate');
        if (i === correct) b.classList.add('bg-emerald-50', 'border-emerald-400', 'text-emerald-900');
        else if (i === picked) b.classList.add('bg-rose-50', 'border-rose-300', 'text-rose-900', 'divine-shake');
        else b.classList.add('bg-slate-50', 'border-slate-200', 'opacity-60');
      });
      fb.className = 'rounded-2xl p-4 text-sm leading-snug border divine-verdict ' + (picked === correct ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900');
      fb.innerHTML = (picked === correct ? '<strong>🎉 Spot on!</strong> ' : '<strong>Almost!</strong> ') + data.quiz.explain;
      if (picked === correct && !mansState.done.has(data.lesson)) {
        mansState.done.add(data.lesson); saveMansDone();
        const db = document.getElementById('mans-toggle-done');
        if (db) { db.textContent = '✓ Mastered'; db.className = 'px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition border shrink-0 min-h-[48px] active:scale-95 bg-emerald-600 text-white border-emerald-600 divine-celebrate'; }
        if (typeof playChime === 'function') playChime(587.33);
      }
    });
  });
}
