// DH GUIDE — AL-HIKAM (SUBJ-04) visual-first engine. Simple, clear, best.
const hikamState = { lesson: 1, done: new Set() };
try {
  const saved = localStorage.getItem('dh_guide_hikam_done');
  if (saved) JSON.parse(saved).forEach(n => { const v = Number(n); if (v >= 1 && v <= 16) hikamState.done.add(v); });
} catch (e) {}
function saveHikamDone() { try { localStorage.setItem('dh_guide_hikam_done', JSON.stringify(Array.from(hikamState.done))); } catch (e) {} }
function getHikamProgress() {
  const total = typeof HIKAM_LESSONS !== 'undefined' ? HIKAM_LESSONS.length : 16;
  return { count: hikamState.done.size, total, pct: total ? Math.round(hikamState.done.size / total * 100) : 0 };
}
function openHikamLesson(num) {
  const data = HIKAM_LESSONS.find(l => l.lesson === Number(num));
  if (!data) return;
  if (typeof stopAutoTour === 'function') stopAutoTour();
  if (typeof cleanupActiveVisual === 'function') cleanupActiveVisual();
  state.view = 'hikam'; state.activeSubjectId = 'hikam'; state.activeChapterId = 'hikam-p' + data.part;
  hikamState.lesson = data.lesson;
  if (typeof playChime === 'function') playChime(320 + data.lesson * 14);
  if (typeof updateHeader === 'function') updateHeader();
  renderHikamLesson(data);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openHikamPart(partNum) {
  const part = HIKAM_PARTS.find(p => p.id === Number(partNum));
  openHikamLesson(part && part.lessons[0] ? part.lessons[0] : 1);
}
function toggleHikamMastered(num) {
  const n = Number(num);
  if (hikamState.done.has(n)) { hikamState.done.delete(n); if (typeof showToast === 'function') showToast('Lesson ' + n + ' unmarked'); }
  else { hikamState.done.add(n); if (typeof playChime === 'function') playChime(587.33); if (typeof showToast === 'function') showToast('Lesson ' + n + ' mastered! Keep going'); }
  saveHikamDone();
  const data = HIKAM_LESSONS.find(l => l.lesson === n);
  if (data && state.view === 'hikam') renderHikamLesson(data);
}
function hikamRing(prog, size) {
  const r = 34, c = 2 * Math.PI * r, off = c - prog.pct / 100 * c;
  return `<div class="relative shrink-0" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 84 84">
      <circle cx="42" cy="42" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="8"/>
      <circle cx="42" cy="42" r="${r}" fill="none" stroke="#d9b44a" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
    </svg>
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <span class="text-xl font-bold leading-none">${prog.count}/${prog.total}</span>
      <span class="text-[9px] uppercase tracking-widest text-purple-100 mt-1">mastered</span>
    </div></div>`;
}
function renderHikamSubjectPage(subj) {
  const stage = document.getElementById('stage');
  const prog = getHikamProgress();
  const next = HIKAM_LESSONS.find(l => !hikamState.done.has(l.lesson)) || HIKAM_LESSONS[0];
  stage.innerHTML = `
  <section class="station-enter space-y-5 max-w-5xl mx-auto">
    <div class="divine-hero hikam-hero p-6 sm:p-9">
      <div class="relative z-10 flex items-center justify-between gap-4">
        <div class="space-y-2 min-w-0">
          <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-amber-300">Subject ${subj.code} · Ibn ‘Ata Allah</div>
          <h1 class="font-display text-[34px] sm:text-6xl font-bold leading-[0.95]">Al-Hikam<br/><span class="text-amber-300">al-‘Ata’iyya</span></h1>
          <div dir="rtl" lang="ar" class="font-arabic text-2xl text-amber-200 text-left">${subj.nameAr}</div>
          <p class="text-sm text-purple-100">40 wisdoms. One clear picture each. Simple and deep.</p>
          <button id="hikam-start-btn" class="mt-1 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-95 transition text-[#24103f] text-sm font-bold shadow-lg min-h-[48px]">
            ${prog.count ? 'Continue · Lesson ' + next.lesson : 'Start the journey'} →
          </button>
        </div>
        ${hikamRing(prog, 88)}
      </div>
      <div class="relative z-10 flex gap-1.5 mt-6" aria-hidden="true">
        ${HIKAM_LESSONS.map(l => `<span class="h-1.5 flex-1 rounded-full ${hikamState.done.has(l.lesson) ? 'bg-amber-300' : 'bg-white/25'}"></span>`).join('')}
      </div>
    </div>
    ${HIKAM_PARTS.map(part => {
      const lessons = HIKAM_LESSONS.filter(l => l.part === part.id);
      const doneN = lessons.filter(l => hikamState.done.has(l.lesson)).length;
      return `<div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6">
        <div class="flex items-center justify-between gap-3 px-1 pb-3">
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#24103f] leading-none"><span aria-hidden="true">${part.icon}</span> ${part.title}</h2>
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full text-white shrink-0" style="background:${part.color}">${doneN}/${lessons.length}</span>
        </div>
        <p class="text-xs text-slate-500 px-1 pb-4">${part.blurb}</p>
        <div class="divine-path grid grid-cols-1 sm:grid-cols-2 gap-3" style="--divine-part:${part.color}">
          ${lessons.map((l, i) => {
            const done = hikamState.done.has(l.lesson);
            return `<button data-hikam-lesson="${l.lesson}" style="--i:${i}"
              class="divine-node text-left rounded-3xl border p-4 pl-[76px] sm:pl-4 min-h-[88px] hover:shadow-lg ${done ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50/80 border-slate-200 hover:bg-white'}">
              <span class="absolute left-3 sm:left-auto sm:right-4 top-4 w-11 h-11 rounded-2xl flex items-center justify-center text-[22px] shadow-sm border ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200'}">${done ? '✓' : l.emoji}</span>
              <span class="text-[10px] font-bold uppercase tracking-widest" style="color:${l.accent}">Lesson ${l.lesson} · ${l.ref.split('·')[0]}</span>
              <span class="block font-display text-[20px] font-bold text-[#24103f] leading-tight mt-0.5">${l.title}</span>
              <span class="block text-xs text-slate-500 mt-1 leading-snug">${l.bigQuestion}</span>
            </button>`;
          }).join('')}
        </div></div>`;
    }).join('')}
    <p class="text-center text-[11px] text-slate-400 px-4 pb-2">From al-Sharqawi's commentary (al-Manh al-Qudsiyya) on Ibn ‘Ata Allah al-Iskandari (658–709H). Arabic sayings are quoted briefly; explanations are simple summaries.</p>
  </section>`;
  document.getElementById('hikam-start-btn').addEventListener('click', () => openHikamLesson(next.lesson));
  stage.querySelectorAll('[data-hikam-lesson]').forEach(b => b.addEventListener('click', () => openHikamLesson(Number(b.dataset.hikamLesson))));
}
function renderHikamLesson(data) {
  const stage = document.getElementById('stage');
  const prog = getHikamProgress();
  const isDone = hikamState.done.has(data.lesson);
  const part = HIKAM_PARTS.find(p => p.id === data.part);
  const prevN = data.lesson > 1 ? data.lesson - 1 : null;
  const nextN = data.lesson < HIKAM_LESSONS.length ? data.lesson + 1 : null;
  stage.innerHTML = `
  <section class="station-enter space-y-4 max-w-5xl mx-auto">
    <div class="flex flex-wrap items-end justify-between gap-3 px-1">
      <div class="min-w-0">
        <div class="text-[10px] uppercase tracking-[0.2em] font-bold" style="color:${data.accent}">${part ? part.title : ''} · Lesson ${data.lesson}/16</div>
        <h1 class="font-display text-[32px] sm:text-5xl font-bold text-[#24103f] leading-[1.02] mt-1">${data.emoji} ${data.title}</h1>
        <div class="text-xs text-slate-500 mt-1.5">📖 ${data.ref} · Ibn ‘Ata Allah</div>
      </div>
      <button id="hikam-toggle-done" class="px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition border shrink-0 min-h-[48px] active:scale-95 ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-[#6d28d9] border-purple-200'}">${isDone ? '✓ Mastered' : 'Mark mastered'}</button>
    </div>

    <div class="divine-stage p-4 sm:p-6" style="--divine-glow:${data.accent}2e">
      <div class="relative z-10 flex items-center justify-between gap-3 pb-3">
        <h2 class="font-display text-[26px] sm:text-3xl font-bold text-[#24103f] leading-tight">${data.lab.title}</h2>
        <span class="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#6d28d9] text-white shrink-0">👆 Tap one</span>
      </div>
      ${visualLabHTML(data, 'hikam')}
      <div class="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${data.lab.choices.map((c, i) => `
          <button data-hikam-choice="${i}" class="divine-choice flex items-center gap-3 text-left rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-md transition p-4 min-h-[72px]">
            <span class="text-[28px] leading-none shrink-0">${c.emoji}</span>
            <span class="text-[15px] font-bold text-[#24103f] leading-snug">${c.label}</span>
          </button>`).join('')}
      </div>
      <div id="hikam-lab-panel" class="hidden relative z-10 mt-3 rounded-2xl border p-4 text-[15px] leading-relaxed"></div>
    </div>

    <div class="rounded-[28px] bg-[#2a1060] text-white p-5 sm:p-7 shadow-md relative overflow-hidden">
      <div class="absolute -right-6 -top-8 text-[110px] leading-none opacity-10 select-none" aria-hidden="true">${data.emoji}</div>
      <div class="relative z-10 space-y-2 max-w-2xl">
        <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-amber-300">Big question</div>
        <p class="font-display text-3xl sm:text-4xl font-bold leading-tight">${data.bigQuestion}</p>
        <p class="text-base sm:text-lg text-purple-100 leading-snug">${data.eli10}</p>
        <p class="text-sm text-amber-100 leading-snug pt-1"><span class="font-bold">🖼️ Picture it:</span> ${data.picture}</p>
      </div>
    </div>

    <div class="space-y-2.5">
      ${data.sayings.map(s => `
        <div class="rounded-[24px] bg-white border border-purple-100 shadow-sm p-4 sm:p-5">
          <div class="text-[10px] font-bold uppercase tracking-widest" style="color:${data.accent}">${s.n ? 'Hikma ' + s.n : 'From the book'}</div>
          <p dir="rtl" lang="ar" class="font-arabic text-[22px] sm:text-2xl leading-relaxed text-[#24103f] text-right mt-1">${s.ar}</p>
          <p class="text-sm text-slate-600 leading-snug mt-2">${s.mean}</p>
        </div>`).join('')}
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      ${data.steps.map((step, idx) => `
        <div class="divine-step open text-left rounded-3xl border border-slate-200 bg-white p-4 shadow-sm min-h-[92px]">
          <span class="w-9 h-9 rounded-full text-white text-sm font-bold flex items-center justify-center shadow-sm" style="background:${data.accent}">${idx + 1}</span>
          <span class="block font-display text-xl font-bold text-[#24103f] leading-tight mt-2">${step[0]}</span>
          <span class="block text-sm text-slate-600 leading-snug pt-1.5">${step[1]}</span>
        </div>`).join('')}
    </div>

    <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap gap-2">
        ${data.terms.map((t, i) => `<button class="divine-chip px-4 py-2.5 rounded-full border border-purple-200 bg-purple-50 text-sm font-bold text-[#6d28d9] min-h-[44px] active:scale-95" data-hikam-term="${i}">${t[0]}</button>`).join('')}
        <button id="hikam-cheat-chip" class="px-4 py-2.5 rounded-full border border-amber-300 bg-amber-50 text-sm font-bold text-amber-900 min-h-[44px] active:scale-95">⚡ 1-line cheat</button>
      </div>
      <p id="hikam-chip-panel" class="hidden rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-sm text-slate-700 leading-snug"></p>
    </div>

    <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-3">
      <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-emerald-700">Did it click?</div>
      <p class="font-display text-2xl font-bold text-[#24103f] leading-tight">${data.quiz.q}</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${data.quiz.options.map((opt, idx) => `<button data-hikam-opt="${idx}" class="divine-quiz-opt text-left px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 min-h-[56px]">${String.fromCharCode(65 + idx)}. ${opt}</button>`).join('')}
      </div>
      <div id="hikam-quiz-feedback" class="hidden rounded-2xl p-4 text-sm leading-snug border"></div>
    </div>

    <div class="rounded-[28px] bg-white border border-slate-200 shadow-sm p-3 space-y-3">
      <div class="divine-scrubber flex items-center gap-1.5 overflow-x-auto pb-1">
        ${HIKAM_LESSONS.map(l => {
          const active = l.lesson === data.lesson, done = hikamState.done.has(l.lesson);
          const p = HIKAM_PARTS.find(x => x.id === l.part);
          return `<button data-jump-hikam="${l.lesson}" title="Lesson ${l.lesson}: ${l.title}" class="shrink-0 w-11 h-11 rounded-full text-xs font-bold transition border active:scale-90" style="${active ? `background:${p.color};color:#fff;border-color:${p.color}` : done ? 'background:#ecfdf5;color:#047857;border-color:#a7f3d0' : `background:#fff;color:${p.color};border-color:${p.color}55`}">${done && !active ? '✓' : l.lesson}</button>`;
        }).join('')}
      </div>
      <div class="flex items-center justify-between gap-2">
        <button id="hikam-prev-btn" ${prevN ? '' : 'disabled'} class="px-4 py-3 rounded-2xl bg-slate-100 disabled:opacity-40 border border-slate-200 text-sm font-bold text-slate-700 min-h-[48px] active:scale-95">← ${prevN || ''}</button>
        <button id="hikam-all-btn" class="px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 text-sm font-bold text-amber-900 min-h-[48px] active:scale-95">🗺️ Journey map · ${prog.count}/16</button>
        <button id="hikam-next-btn" ${nextN ? '' : 'disabled'} class="px-5 py-3 rounded-2xl bg-[#6d28d9] disabled:opacity-40 text-sm font-bold text-white min-h-[48px] active:scale-95">${nextN ? 'Lesson ' + nextN : 'Done'} →</button>
      </div>
    </div>
  </section>`;

  mountVisualLab(data, 'hikam');
  const labPanel = document.getElementById('hikam-lab-panel');
  stage.querySelectorAll('[data-hikam-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = data.lab.choices[Number(btn.dataset.hikamChoice)];
      stage.querySelectorAll('[data-hikam-choice]').forEach(b => b.classList.remove('ring-2', 'ring-[#6d28d9]', 'bg-white', 'shadow-md'));
      btn.classList.add('ring-2', 'ring-[#6d28d9]', 'bg-white', 'shadow-md');
      labPanel.className = 'relative z-10 mt-3 rounded-2xl border p-4 text-[15px] leading-relaxed divine-verdict ' + (c.good ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900');
      labPanel.innerHTML = (c.good ? '<strong>✅ Yes.</strong> ' : '<strong>🤔 Look again.</strong> ') + c.verdict;
      if (typeof playChime === 'function') playChime(c.good ? 587.33 : 330);
    });
  });
  const panel = document.getElementById('hikam-chip-panel');
  const showPanel = html => { panel.innerHTML = html; panel.classList.remove('hidden'); };
  stage.querySelectorAll('[data-hikam-term]').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = data.terms[Number(btn.dataset.hikamTerm)];
      showPanel(`<strong class="text-[#6d28d9]">${t[0]}:</strong> ${t[1]}`);
    });
  });
  document.getElementById('hikam-cheat-chip').addEventListener('click', () => showPanel(`<strong class="text-amber-800">⚡ ${data.cheat}</strong>`));
  document.getElementById('hikam-toggle-done').addEventListener('click', () => toggleHikamMastered(data.lesson));
  document.getElementById('hikam-prev-btn').addEventListener('click', () => { if (prevN) openHikamLesson(prevN); });
  document.getElementById('hikam-next-btn').addEventListener('click', () => { if (nextN) openHikamLesson(nextN); });
  document.getElementById('hikam-all-btn').addEventListener('click', () => openSubject('hikam'));
  stage.querySelectorAll('[data-jump-hikam]').forEach(b => b.addEventListener('click', () => openHikamLesson(Number(b.dataset.jumpHikam))));

  const fb = document.getElementById('hikam-quiz-feedback');
  stage.querySelectorAll('[data-hikam-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.hikamOpt), correct = data.quiz.answer;
      stage.querySelectorAll('[data-hikam-opt]').forEach((b, i) => {
        b.classList.remove('bg-slate-50', 'border-slate-200', 'bg-emerald-50', 'border-emerald-400', 'text-emerald-900', 'bg-rose-50', 'border-rose-300', 'text-rose-900', 'opacity-60', 'divine-shake', 'divine-celebrate');
        if (i === correct) b.classList.add('bg-emerald-50', 'border-emerald-400', 'text-emerald-900');
        else if (i === picked) b.classList.add('bg-rose-50', 'border-rose-300', 'text-rose-900', 'divine-shake');
        else b.classList.add('bg-slate-50', 'border-slate-200', 'opacity-60');
      });
      fb.className = 'rounded-2xl p-4 text-sm leading-snug border divine-verdict ' + (picked === correct ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900');
      fb.innerHTML = (picked === correct ? '<strong>🎉 Spot on!</strong> ' : '<strong>Almost!</strong> ') + data.quiz.explain;
      if (picked === correct && !hikamState.done.has(data.lesson)) {
        hikamState.done.add(data.lesson); saveHikamDone();
        const db = document.getElementById('hikam-toggle-done');
        if (db) { db.textContent = '✓ Mastered'; db.className = 'px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition border shrink-0 min-h-[48px] active:scale-95 bg-emerald-600 text-white border-emerald-600 divine-celebrate'; }
        if (typeof playChime === 'function') playChime(587.33);
      }
    });
  });
}
