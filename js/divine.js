// =========================================================================
// DH GUIDE — THE DIVINE REALITY (INTERACTIVE LEARNING ENGINE)
// ELI10 storyboards + 16 touch-first visual labs, one per chapter.
// Original summaries of Hamza Andreas Tzortzis, "The Divine Reality" (2016).
// =========================================================================
const divineState = {
  chapter: 1,
  done: new Set(),
};

try {
  const savedDivine = localStorage.getItem('dh_guide_divine_done');
  if (savedDivine) JSON.parse(savedDivine).forEach(n => {
    const num = Number(n);
    if (num >= 1 && num <= 16) divineState.done.add(num);
  });
} catch (e) {}

function saveDivineDone() {
  try {
    localStorage.setItem('dh_guide_divine_done', JSON.stringify(Array.from(divineState.done)));
  } catch (e) {}
}

function getDivineProgress() {
  const count = divineState.done.size;
  const total = typeof DIVINE_CHAPTERS !== 'undefined' ? DIVINE_CHAPTERS.length : 16;
  return { count, total, pct: total ? Math.round((count / total) * 100) : 0 };
}

function divineSafeCall(fn) {
  if (typeof fn === 'function') {
    try { fn(); } catch (e) {}
  }
}

function openDivineChapter(chapterNum) {
  const n = Number(chapterNum);
  const data = DIVINE_CHAPTERS.find(item => item.chapter === n);
  if (!data) return;
  divineSafeCall(typeof stopAutoTour !== 'undefined' ? stopAutoTour : null);
  divineSafeCall(typeof cleanupActiveVisual !== 'undefined' ? cleanupActiveVisual : null);
  state.view = 'divine';
  state.activeSubjectId = 'divine';
  state.activeChapterId = `divine-p${data.part}`;
  divineState.chapter = n;
  if (typeof playChime === 'function') playChime(300 + n * 16);
  if (typeof updateHeader === 'function') updateHeader();
  renderDivineChapter(data);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openDivinePart(partNum) {
  const part = DIVINE_PARTS.find(p => p.id === Number(partNum));
  const first = part && part.chapters[0] ? part.chapters[0] : 1;
  openDivineChapter(first);
}

function toggleDivineMastered(chapterNum) {
  const n = Number(chapterNum);
  if (divineState.done.has(n)) {
    divineState.done.delete(n);
    if (typeof showToast === 'function') showToast(`Chapter ${n} unmarked`);
  } else {
    divineState.done.add(n);
    if (typeof playChime === 'function') playChime(587.33);
    if (typeof showToast === 'function') showToast(`Chapter ${n} mastered! Keep going`);
  }
  saveDivineDone();
  const data = DIVINE_CHAPTERS.find(item => item.chapter === n);
  if (data && state.view === 'divine') renderDivineChapter(data);
}

function renderDivineSubjectPage(subj) {
  const stage = document.getElementById('stage');
  const prog = getDivineProgress();

  stage.innerHTML = `
    <section class="station-enter space-y-6 max-w-5xl mx-auto">
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg shadow-blue-950/[0.04] relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#123c8c] via-emerald-500 to-[#b88e28]"></div>
        <div class="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-amber-100/70 blur-3xl pointer-events-none"></div>
        <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div class="space-y-2">
            <div class="text-[11px] uppercase tracking-widest text-[#123c8c] font-semibold">Subject · ${subj.code} · Hamza Andreas Tzortzis</div>
            <div class="flex flex-wrap items-baseline gap-3">
              <h1 class="font-display text-3xl sm:text-5xl font-bold gold-gradient-text leading-tight">${subj.name}</h1>
              <span dir="rtl" lang="ar" class="font-arabic text-2xl text-[#b88e28]">${subj.nameAr}</span>
            </div>
            <p class="text-sm text-slate-600 max-w-2xl leading-relaxed">${subj.description}</p>
            <div class="flex flex-wrap gap-2 pt-1 text-[11px] text-slate-500">
              <span class="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">16 Chapters · 4 Parts</span>
              <span class="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">Explain Like I’m 10</span>
              <span class="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">16 Interactive Visual Labs</span>
            </div>
          </div>
          <div class="bg-blue-50/70 border border-blue-200/80 rounded-2xl px-5 py-3.5 text-center shrink-0 min-w-[140px]">
            <div class="text-2xl font-bold text-[#123c8c]">${prog.count}/${prog.total}</div>
            <div class="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Chapters Mastered</div>
            <div class="mt-2 h-1.5 rounded-full bg-white overflow-hidden border border-blue-100">
              <div class="h-full bg-gradient-to-r from-[#123c8c] to-[#b88e28] rounded-full transition-all" style="width:${prog.pct}%"></div>
            </div>
            <div class="text-[11px] text-slate-500 mt-1.5">${prog.pct}% of the journey</div>
          </div>
        </div>
      </div>

      <div class="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-[#123c8c] to-[#0c2963] text-white shadow-md relative overflow-hidden">
        <div class="absolute -right-8 -top-10 text-[120px] leading-none opacity-10 select-none">🏜️</div>
        <div class="relative z-10 space-y-2 max-w-3xl">
          <div class="text-[10px] uppercase tracking-widest font-bold text-amber-300">Preface · My Journey — start here</div>
          <h2 class="font-display text-2xl sm:text-3xl font-bold leading-tight">A boy who asked big questions, and a mirage that looked real</h2>
          <p class="text-sm text-blue-100 leading-relaxed">
            Tzortzis grew up in London in a Greek family, surrounded by his father’s books and big questions about existence.
            His search led him to Islam — and to the claim at the heart of this book: atheism is an <strong class="text-white">intellectual mirage</strong>,
            impressive from a distance, dissolving when you walk closer with reason and an open heart.
            Tap Chapter 1 and walk the journey step by step.
          </p>
          <button id="divine-start-btn" class="mt-1 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#13223b] text-sm font-bold shadow-sm transition">
            Begin Chapter 1 →
          </button>
        </div>
      </div>

      <div class="space-y-5">
        ${DIVINE_PARTS.map(part => {
          const chapters = DIVINE_CHAPTERS.filter(c => c.part === part.id);
          const partDone = chapters.filter(c => divineState.done.has(c.chapter)).length;
          return `
            <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
              <div class="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                <div class="space-y-1">
                  <div class="flex items-center gap-2.5">
                    <span class="w-3 h-3 rounded-full shrink-0" style="background:${part.color}"></span>
                    <h2 class="font-display text-2xl font-bold text-[#13223b] leading-tight">${part.title}</h2>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-500 max-w-2xl">${part.blurb}</p>
                </div>
                <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600 shrink-0">${partDone} / ${chapters.length} mastered</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${chapters.map(c => {
                  const done = divineState.done.has(c.chapter);
                  return `
                    <button data-divine-chapter="${c.chapter}" class="divine-chapter-card text-left rounded-2xl p-4 border transition hover:shadow-md min-h-[118px] ${done ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-400' : 'bg-slate-50/70 border-slate-200 hover:bg-white hover:border-[#123c8c]'}">
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <span class="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full text-white" style="background:${c.accent}">Chapter ${c.chapter}</span>
                        <span class="text-[11px] font-medium ${done ? 'text-emerald-700' : 'text-slate-400'}">${done ? '✓ Mastered' : 'Open →'}</span>
                      </div>
                      <div class="font-display text-xl font-bold text-[#13223b] leading-snug">${c.emoji} ${c.title}</div>
                      <div class="text-xs text-slate-500 mt-1 leading-relaxed">${c.bigQuestion}</div>
                      <div class="text-[10px] text-slate-400 mt-2">${c.ref}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <p class="text-center text-[11px] text-slate-400 px-4">
        Study summaries are paraphrased in simple words for learning. For the full arguments, references and responses to objections, read the book itself.
      </p>
    </section>
  `;

  const startBtn = document.getElementById('divine-start-btn');
  if (startBtn) startBtn.addEventListener('click', () => openDivineChapter(1));
  stage.querySelectorAll('.divine-chapter-card').forEach(btn => {
    btn.addEventListener('click', () => openDivineChapter(Number(btn.dataset.divineChapter)));
  });
}

function renderDivineChapter(data) {
  const stage = document.getElementById('stage');
  const prog = getDivineProgress();
  const isDone = divineState.done.has(data.chapter);
  const part = DIVINE_PARTS.find(p => p.id === data.part);
  const prevN = data.chapter > 1 ? data.chapter - 1 : null;
  const nextN = data.chapter < DIVINE_CHAPTERS.length ? data.chapter + 1 : null;

  stage.innerHTML = `
    <section class="station-enter space-y-5 max-w-5xl mx-auto">
      <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-md shadow-blue-950/[0.04] relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-1" style="background:linear-gradient(90deg, ${data.accent}, #b88e28)"></div>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest font-semibold" style="color:${data.accent}">
              <span>${part ? part.title : ''}</span>
              <span class="text-slate-300">•</span>
              <span>Chapter ${data.chapter} of 16</span>
              <span class="text-slate-300">•</span>
              <span class="text-slate-500 normal-case tracking-normal">${data.ref}</span>
            </div>
            <h1 class="font-display text-3xl sm:text-5xl font-bold text-[#13223b] leading-tight">${data.emoji} ${data.title}</h1>
            <p class="text-sm sm:text-base text-slate-500">${data.subtitle}</p>
          </div>
          <button id="divine-toggle-done" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition border shrink-0 min-h-[44px] ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white hover:bg-blue-50 text-[#123c8c] border-blue-200'}">
            ${isDone ? '✓ Mastered' : 'Mark Mastered'}
          </button>
        </div>
        <div class="mt-4 rounded-2xl bg-blue-50/80 border border-blue-200/80 p-4">
          <div class="text-[10px] uppercase tracking-widest font-bold text-[#123c8c]">The Big Question</div>
          <p class="font-display text-xl sm:text-2xl font-bold text-[#13223b] leading-snug mt-1">${data.bigQuestion}</p>
        </div>
      </div>

      <section class="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-amber-50/90 via-white to-blue-50/70 border border-amber-200/90 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-3">
            <span class="w-11 h-11 rounded-2xl bg-white border border-amber-200 shadow-sm flex items-center justify-center text-2xl">${data.emoji}</span>
            <div>
              <div class="text-[10px] uppercase tracking-widest font-bold text-amber-800">Explain Like I’m 10</div>
              <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b] leading-none">See it once, understand it</h2>
            </div>
          </div>
          <button id="divine-btn-cheat" class="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#123c8c] hover:bg-[#0e3070] text-white shadow-sm transition min-h-[44px]">
            Reveal 1-Line Memory Cheat
          </button>
        </div>
        <p class="text-sm sm:text-base text-slate-700 leading-relaxed bg-white/90 border border-slate-200/80 rounded-2xl p-4">${data.eli10}</p>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
          <div class="md:col-span-7 p-4 rounded-2xl bg-white/95 border border-blue-200/80 text-xs sm:text-sm text-slate-700">
            <strong class="text-[#123c8c]">${data.analogyTitle}:</strong> ${data.analogy}
          </div>
          <button id="divine-cheat-box" class="md:col-span-5 p-4 rounded-2xl bg-gradient-to-br from-[#123c8c] to-[#0c2963] text-white text-xs sm:text-sm flex items-center justify-center text-center font-medium cursor-pointer hover:brightness-110 transition shadow-sm min-h-[72px]">
            <span id="divine-cheat-text">Tap to reveal the 1-line memory cheat!</span>
          </button>
        </div>
      </section>

      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
        <div>
          <div class="text-[11px] uppercase tracking-widest font-semibold text-[#123c8c]">The Argument Staircase</div>
          <h2 class="font-display text-2xl font-bold text-[#13223b]">Climb it step by step</h2>
        </div>
        <div class="space-y-2.5">
          ${data.steps.map((step, idx) => `
            <div class="flex gap-3 items-start rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5" style="margin-left:${Math.min(idx * 14, 42)}px">
              <span class="w-8 h-8 rounded-full text-white text-sm font-bold flex items-center justify-center shrink-0 shadow-sm" style="background:${data.accent}">${idx + 1}</span>
              <p class="text-sm text-slate-700 leading-relaxed pt-1">${step}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md shadow-blue-950/[0.04] space-y-4">
        <div class="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <div class="text-[11px] uppercase tracking-widest font-semibold text-[#123c8c]">Interactive Visual Lab</div>
            <h2 class="font-display text-2xl font-bold text-[#13223b]" id="divine-lab-title">Touch &amp; See How It Works</h2>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#123c8c] font-medium shrink-0">Touch it</span>
        </div>
        <div id="divine-visual-mount" class="space-y-4"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div class="text-[11px] uppercase tracking-widest font-semibold text-[#123c8c]">Simple Key Terms</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${data.terms.map(item => `
              <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1">
                <div class="text-sm font-bold text-[#13223b]">${item.term}</div>
                <p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed">${item.def}</p>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="lg:col-span-4 bg-gradient-to-br from-[#123c8c] to-[#0c2963] rounded-3xl p-5 sm:p-6 text-white shadow-md flex flex-col justify-between gap-4">
          <div class="space-y-2">
            <div class="text-[10px] uppercase tracking-widest font-semibold text-amber-300">★ Heart Takeaway</div>
            <p class="font-display text-2xl leading-snug text-white">${data.takeaway}</p>
          </div>
          <div class="pt-3 border-t border-white/15 text-[11px] text-blue-100 flex items-center justify-between">
            <span>Journey Mastery</span>
            <span class="font-semibold text-amber-300">${prog.count} / ${prog.total} Chapters</span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
        <div>
          <div class="text-[11px] uppercase tracking-widest font-semibold text-emerald-700">10-Second Memory Check</div>
          <h3 class="font-display text-2xl font-bold text-[#13223b]">Did It Click?</h3>
        </div>
        <p class="text-sm sm:text-base font-medium text-slate-800">${data.quiz.q}</p>
        <div id="divine-quiz-options" class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          ${data.quiz.options.map((opt, idx) => `
            <button data-opt="${idx}" class="divine-quiz-opt text-left px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-[#123c8c] text-xs sm:text-sm font-medium text-slate-700 transition min-h-[52px]">
              ${String.fromCharCode(65 + idx)}. ${opt}
            </button>
          `).join('')}
        </div>
        <div id="divine-quiz-feedback" class="hidden rounded-2xl p-4 text-xs sm:text-sm leading-relaxed border"></div>
      </div>

      <div class="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-sm flex flex-col gap-3">
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
          ${DIVINE_CHAPTERS.map(c => {
            const active = c.chapter === data.chapter;
            const done = divineState.done.has(c.chapter);
            return `<button data-jump-divine="${c.chapter}" class="divine-jump shrink-0 px-2.5 py-1.5 rounded-full text-[11px] font-semibold transition border min-h-[36px] ${active ? 'bg-[#123c8c] text-white border-[#123c8c]' : (done ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100')}">Ch ${c.chapter}</button>`;
          }).join('')}
        </div>
        <div class="flex items-center justify-between gap-2">
          <button id="divine-prev-btn" ${prevN ? '' : 'disabled'} class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 transition min-h-[44px]">
            ← ${prevN ? `Chapter ${prevN}` : 'Start'}
          </button>
          <button id="divine-all-btn" class="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs sm:text-sm font-semibold text-amber-900 transition min-h-[44px]">
            All 16 Chapters
          </button>
          <button id="divine-next-btn" ${nextN ? '' : 'disabled'} class="px-4 py-2.5 rounded-xl bg-[#123c8c] hover:bg-[#0e3070] disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold text-white transition min-h-[44px]">
            ${nextN ? `Chapter ${nextN}` : 'Done'} →
          </button>
        </div>
      </div>
    </section>
  `;

  let cheatOpen = false;
  const toggleCheat = () => {
    cheatOpen = !cheatOpen;
    const ct = document.getElementById('divine-cheat-text');
    const btn = document.getElementById('divine-btn-cheat');
    if (ct) ct.textContent = cheatOpen ? data.cheat : 'Tap to reveal the 1-line memory cheat!';
    if (btn) btn.textContent = cheatOpen ? 'Hide Memory Cheat' : 'Reveal 1-Line Memory Cheat';
    if (cheatOpen && typeof playChime === 'function') playChime(659.25);
  };
  const cheatBtn = document.getElementById('divine-btn-cheat');
  const cheatBox = document.getElementById('divine-cheat-box');
  if (cheatBtn) cheatBtn.addEventListener('click', toggleCheat);
  if (cheatBox) cheatBox.addEventListener('click', toggleCheat);

  document.getElementById('divine-toggle-done').addEventListener('click', () => toggleDivineMastered(data.chapter));
  document.getElementById('divine-prev-btn').addEventListener('click', () => { if (prevN) openDivineChapter(prevN); });
  document.getElementById('divine-next-btn').addEventListener('click', () => { if (nextN) openDivineChapter(nextN); });
  document.getElementById('divine-all-btn').addEventListener('click', () => openSubject('divine'));
  stage.querySelectorAll('.divine-jump').forEach(btn => {
    btn.addEventListener('click', () => openDivineChapter(Number(btn.dataset.jumpDivine)));
  });

  const fb = document.getElementById('divine-quiz-feedback');
  stage.querySelectorAll('.divine-quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.opt);
      const correct = data.quiz.answer;
      stage.querySelectorAll('.divine-quiz-opt').forEach((b, i) => {
        b.classList.remove('bg-slate-50', 'border-slate-200', 'bg-emerald-50', 'border-emerald-400', 'text-emerald-900', 'bg-rose-50', 'border-rose-300', 'text-rose-900', 'opacity-60');
        if (i === correct) b.classList.add('bg-emerald-50', 'border-emerald-400', 'text-emerald-900');
        else if (i === picked) b.classList.add('bg-rose-50', 'border-rose-300', 'text-rose-900');
        else b.classList.add('bg-slate-50', 'border-slate-200', 'opacity-60');
      });
      fb.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-200', 'text-emerald-900', 'bg-amber-50', 'border-amber-200', 'text-amber-900');
      if (picked === correct) {
        fb.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-900');
        fb.innerHTML = `<strong>Spot on!</strong> ${data.quiz.explain}`;
        if (!divineState.done.has(data.chapter)) {
          divineState.done.add(data.chapter);
          saveDivineDone();
          const doneBtn = document.getElementById('divine-toggle-done');
          if (doneBtn) {
            doneBtn.textContent = '✓ Mastered';
            doneBtn.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition border shrink-0 min-h-[44px] bg-emerald-600 text-white border-emerald-600';
          }
        }
        if (typeof playChime === 'function') playChime(587.33);
      } else {
        fb.classList.add('bg-amber-50', 'border-amber-200', 'text-amber-900');
        fb.innerHTML = `<strong>Almost!</strong> ${data.quiz.explain}`;
      }
    });
  });

  mountDivineVisual(data.visualType, document.getElementById('divine-visual-mount'), document.getElementById('divine-lab-title'));
}

// =========================================================================
// 16 INTERACTIVE VISUAL LABS — one unique lab per chapter, touch-first.
// =========================================================================
function divineLabCaption(text) {
  return `<div class="rounded-2xl bg-blue-50/80 border border-blue-200/80 p-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed"><strong class="text-[#123c8c]">ELI10:</strong> ${text}</div>`;
}

function divineChoiceButtons(el, items, panelId, colsClass) {
  el.innerHTML = `
    <div class="grid grid-cols-1 ${colsClass || 'sm:grid-cols-3'} gap-2.5">
      ${items.map((item, i) => `
        <button data-divine-choice="${i}" class="divine-choice text-left rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#123c8c] hover:shadow-md transition p-4 min-h-[92px]">
          <div class="text-2xl mb-1">${item.emoji}</div>
          <div class="text-sm font-bold text-[#13223b] leading-snug">${item.label}</div>
          ${item.sub ? `<div class="text-xs text-slate-500 mt-1 leading-relaxed">${item.sub}</div>` : ''}
        </button>
      `).join('')}
    </div>
    <div id="${panelId}" class="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-slate-700 leading-relaxed">👆 Tap a card above and see what happens.</div>
  `;
  const panel = el.querySelector('#' + panelId);
  el.querySelectorAll('.divine-choice').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = items[Number(btn.dataset.divineChoice)];
      el.querySelectorAll('.divine-choice').forEach(b => b.classList.remove('ring-2', 'ring-[#123c8c]', 'bg-white', 'shadow-md'));
      btn.classList.add('ring-2', 'ring-[#123c8c]', 'bg-white', 'shadow-md');
      panel.innerHTML = item.verdict;
      panel.className = `rounded-2xl border p-4 text-sm leading-relaxed ${item.good ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`;
      if (typeof playChime === 'function') playChime(item.good ? 587.33 : 330);
    });
  });
  return panel;
}

function mountDivineVisual(type, el, titleEl) {
  if (!el) return;
  const map = {
    'claim-sorter': renderDivineVisClaimSorter,
    'four-lamps': renderDivineVisFourLamps,
    'blindfold-tester': renderDivineVisBlindfold,
    'fitrah-compass': renderDivineVisFitrah,
    'three-doors': renderDivineVisThreeDoors,
    'domino-chain': renderDivineVisDomino,
    'red-experience': renderDivineVisRed,
    'fine-tuning-dials': renderDivineVisDials,
    'morality-compass': renderDivineVisMorality,
    'one-source': renderDivineVisOneSource,
    'pixel-picture': renderDivineVisPixel,
    'science-toolbox': renderDivineVisToolbox,
    'testimony-layers': renderDivineVisTestimony,
    'prophet-cards': renderDivineVisProphet,
    'free-slave': renderDivineVisFreeSlave,
    'heart-journey': renderDivineVisHeart,
  };
  if (map[type]) map[type](el, titleEl);
  else el.innerHTML = divineLabCaption('Visual lab coming soon for this chapter.');
}

// Ch 1 — sort the three meanings of atheism
function renderDivineVisClaimSorter(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Claim Sorter: Which Sign Are They Holding?';
  const wrap = document.createElement('div');
  wrap.className = 'space-y-4';
  el.appendChild(wrap);
  divineChoiceButtons(wrap, [
    { emoji: '🪧', label: '“God definitely does not exist.”', sub: 'A strong, certain claim', good: false,
      verdict: '<strong>Strong claim.</strong> This person owes evidence — certainty without proof is just a loud opinion. The rest of the book tests whether that evidence exists.' },
    { emoji: '🤔', label: '“I am not convinced yet.”', sub: 'Unsure, still looking', good: true,
      verdict: '<strong>Honest uncertainty.</strong> This is closer to agnosticism. A fair listener must accept a good argument if one arrives — so let us examine the arguments.' },
    { emoji: '🚶', label: '“I just live without thinking about God.”', sub: 'No claim, just habit', good: false,
      verdict: '<strong>No argument yet.</strong> Living as if something is false does not make it false. The mirage feels real until you walk closer.' },
  ], 'divine-claim-panel');
  el.insertAdjacentHTML('beforeend', divineLabCaption('Before debating, sort the claim. Certain, unsure, or unbothered — each needs a different answer.'));
}

// Ch 2 — four lamps with / without God
function renderDivineVisFourLamps(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Four Lamps: Plugged In or Unplugged?';
  const lamps = [
    { emoji: '🌅', name: 'Hope', on: 'Final justice is coming; wrongs will be made right.', off: 'No final justice — hope is only a wish.' },
    { emoji: '💎', name: 'Value', on: 'Humans have God-given worth that cannot be voted away.', off: 'Value becomes preference: matter that happens to feel.' },
    { emoji: '🎯', name: 'Purpose', on: 'We were made to know and worship our Creator.', off: 'Purpose is invented for a while, then ends at death.' },
    { emoji: '😊', name: 'Happiness', on: 'Knowing why we exist gives deep, lasting peace.', off: 'Pleasure now, but it fades when deep questions return.' },
  ];
  el.innerHTML = `
    <div class="flex flex-wrap gap-2">
      <button id="divine-lamps-on" class="px-4 py-2.5 rounded-xl bg-[#123c8c] text-white text-sm font-bold min-h-[44px]">With God — plug in 🔌</button>
      <button id="divine-lamps-off" class="px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 text-sm font-bold min-h-[44px]">Without God — unplug</button>
    </div>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      ${lamps.map((l, i) => `
        <div class="divine-lamp rounded-2xl border p-4 text-center transition-all duration-500 bg-amber-50 border-amber-200" data-lamp="${i}">
          <div class="text-4xl divine-lamp-emoji">${l.emoji}</div>
          <div class="font-display text-xl font-bold text-[#13223b] mt-1">${l.name}</div>
          <p class="text-xs text-slate-600 leading-relaxed mt-1 divine-lamp-text">${l.on}</p>
        </div>
      `).join('')}
    </div>
    ${divineLabCaption('Feelings can glow on a dying battery. Tzortzis asks what the lamps are plugged into.')}
  `;
  const setLamps = (on) => {
    el.querySelectorAll('.divine-lamp').forEach((card, i) => {
      card.className = `divine-lamp rounded-2xl border p-4 text-center transition-all duration-500 ${on ? 'bg-amber-50 border-amber-200 shadow-[0_0_24px_rgba(245,197,66,0.35)]' : 'bg-slate-100 border-slate-200 opacity-60 grayscale'}`;
      card.querySelector('.divine-lamp-text').textContent = on ? lamps[i].on : lamps[i].off;
      card.querySelector('.divine-lamp-emoji').textContent = on ? lamps[i].emoji : '🕯️';
    });
    if (typeof playChime === 'function') playChime(on ? 659.25 : 262);
  };
  el.querySelector('#divine-lamps-on').addEventListener('click', () => setLamps(true));
  el.querySelector('#divine-lamps-off').addEventListener('click', () => setLamps(false));
  setLamps(true);
}

// Ch 3 — self-defeating statement tester
function renderDivineVisBlindfold(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Blindfold Tester: Does This Statement Defeat Itself?';
  const wrap = document.createElement('div');
  wrap.className = 'space-y-4';
  el.appendChild(wrap);
  divineChoiceButtons(wrap, [
    { emoji: '🚕', label: '“Blind matter made my reason, and my reason proves it.”', sub: 'Tap to test', good: false,
      verdict: '<strong>Blindfold on.</strong> If reason is a product of blind survival chemistry, why trust its conclusions about truth? The claim saws off the branch it sits on.' },
    { emoji: '👁️', label: '“A Wise Creator gave me reason to find truth.”', sub: 'Tap to test', good: true,
      verdict: '<strong>Eyes open.</strong> Reason has a rational source, so trusting reason makes sense. The driver can see the road.' },
    { emoji: '🗣️', label: '“No statement can ever be trusted.”', sub: 'Tap to test', good: false,
      verdict: '<strong>Self-defeating.</strong> If no statement can be trusted, neither can this one. Some claims destroy themselves the moment you believe them.' },
  ], 'divine-blindfold-panel');
  el.insertAdjacentHTML('beforeend', divineLabCaption('A worldview must explain the mind using it. Blind processes struggle to explain seeing reason.'));
}

// Ch 4 — fitrah compass with distraction slider
function renderDivineVisFitrah(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Fitrah Compass: Clear the Magnets, Find North';
  el.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
      <div class="flex justify-center">
        <svg viewBox="0 0 200 200" class="w-48 h-48 max-w-full" role="img" aria-label="Compass">
          <circle cx="100" cy="100" r="88" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
          <circle cx="100" cy="100" r="70" fill="white" stroke="#e2e8f0"/>
          <text x="100" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#123c8c">GOD</text>
          <text x="100" y="178" text-anchor="middle" font-size="11" fill="#94a3b8">distraction</text>
          <g id="divine-needle" style="transform-origin:100px 100px; transition:transform .6s cubic-bezier(.34,1.56,.64,1)">
            <polygon points="100,42 110,100 90,100" fill="#b88e28"/>
            <polygon points="100,158 110,100 90,100" fill="#94a3b8"/>
          </g>
          <circle cx="100" cy="100" r="9" fill="#123c8c"/>
        </svg>
      </div>
      <div class="space-y-3">
        <label class="block text-sm font-bold text-[#13223b]">Noise &amp; distraction around the compass
          <input id="divine-fitrah-slider" type="range" min="0" max="100" value="75" class="w-full mt-2 accent-[#123c8c] min-h-[44px]" />
        </label>
        <div id="divine-fitrah-readout" class="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-slate-700 leading-relaxed"></div>
        <button id="divine-fitrah-clear" class="px-4 py-2.5 rounded-xl bg-[#123c8c] text-white text-sm font-bold min-h-[44px]">Quiet the noise — reflect 🌙</button>
      </div>
    </div>
    ${divineLabCaption('Magnets can disturb a compass without deleting north. Fitrah points to God; distraction just makes it wobble.')}
  `;
  const slider = el.querySelector('#divine-fitrah-slider');
  const needle = el.querySelector('#divine-needle');
  const readout = el.querySelector('#divine-fitrah-readout');
  const update = () => {
    const noise = Number(slider.value);
    const angle = Math.round((noise / 100) * 140 - 20);
    needle.style.transform = `rotate(${angle}deg)`;
    readout.innerHTML = noise > 55
      ? '🧲 <strong>Too much noise:</strong> peer pressure, habits and hurry pull the needle away. The compass is disturbed — not destroyed.'
      : noise > 20
        ? '🌤️ <strong>Clearing:</strong> as noise falls, the needle swings back toward its natural direction.'
        : '🧭 <strong>Clear:</strong> in quiet reflection the fitrah points steadily to its Creator.';
  };
  slider.addEventListener('input', update);
  el.querySelector('#divine-fitrah-clear').addEventListener('click', () => {
    slider.value = '5';
    update();
    if (typeof playChime === 'function') playChime(659.25);
  });
  update();
}

// Ch 5 — three doors
function renderDivineVisThreeDoors(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Three Doors: How Did the Universe Begin?';
  const wrap = document.createElement('div');
  wrap.className = 'space-y-4';
  el.appendChild(wrap);
  divineChoiceButtons(wrap, [
    { emoji: '🚪', label: 'Door 1: From Nothing', sub: 'Absolutely nothing made everything', good: false,
      verdict: '<strong>Locked by logic.</strong> Nothing has no power, no energy, no potential to produce a universe. From nothing, nothing comes.' },
    { emoji: '🪞', label: 'Door 2: It Made Itself', sub: 'The universe created itself', good: false,
      verdict: '<strong>Locked by logic.</strong> To create itself it must exist before it exists — a contradiction, like being your own grandfather.' },
    { emoji: '✨', label: 'Door 3: The Uncreated Creator', sub: 'Eternal, powerful, knowing, willing', good: true,
      verdict: '<strong>Open.</strong> This is the Qur’an’s reasoning in 52:35–36 (paraphrased): not from nothing, not self-created — created by the Uncreated.' },
  ], 'divine-doors-panel');
  el.insertAdjacentHTML('beforeend', divineLabCaption('A desk in a sealed room needs a maker. A universe needs one far more.'));
}

// Ch 6 — domino chain animation
function renderDivineVisDomino(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Domino Chain: Who Pushed the First One?';
  const count = 9;
  el.innerHTML = `
    <div class="rounded-2xl bg-slate-50 border border-slate-200 p-4 overflow-hidden">
      <div class="flex items-end justify-between gap-1 sm:gap-2 min-h-[110px] px-1">
        <div class="text-center shrink-0">
          <div class="text-3xl">☀️</div>
          <div class="text-[10px] font-bold text-[#b88e28] leading-tight">Necessary<br/>Independent</div>
        </div>
        ${Array.from({ length: count }, (_, i) => `
          <div class="divine-domino shrink-0 w-4 sm:w-6 h-20 sm:h-24 rounded-md shadow-sm" data-domino="${i}"
               style="background:linear-gradient(180deg,#2563eb,#123c8c); transform-origin:bottom right; transition:transform .45s ease-in"></div>
        `).join('')}
        <div class="text-center shrink-0">
          <div class="text-3xl">🌍</div>
          <div class="text-[10px] font-bold text-slate-500 leading-tight">You &amp;<br/>the world</div>
        </div>
      </div>
      <div id="divine-domino-status" class="text-center text-sm text-slate-600 mt-3">Every domino is dependent — it falls only if pushed. Tap the button.</div>
    </div>
    <div class="flex flex-wrap gap-2">
      <button id="divine-domino-push" class="px-4 py-2.5 rounded-xl bg-[#123c8c] text-white text-sm font-bold min-h-[44px]">Push from the Source ▶</button>
      <button id="divine-domino-reset" class="px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 text-sm font-bold min-h-[44px]">Stand them up again</button>
      <button id="divine-domino-endless" class="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-sm font-bold min-h-[44px]">Try: endless chain, no source</button>
    </div>
    ${divineLabCaption('Borrowed existence needs a lender. Dependent things point to One who depends on nothing.')}
  `;
  const dominoes = Array.from(el.querySelectorAll('.divine-domino'));
  const status = el.querySelector('#divine-domino-status');
  const reset = () => {
    dominoes.forEach(d => { d.style.transform = 'rotate(0deg)'; });
    status.textContent = 'Every domino is dependent — it falls only if pushed. Tap the button.';
  };
  el.querySelector('#divine-domino-reset').addEventListener('click', reset);
  el.querySelector('#divine-domino-endless').addEventListener('click', () => {
    reset();
    status.innerHTML = '♾️ <strong>Nothing falls.</strong> An endless row of borrowers never supplies the first push — existence is never explained.';
    if (typeof playChime === 'function') playChime(262);
  });
  el.querySelector('#divine-domino-push').addEventListener('click', () => {
    reset();
    status.textContent = 'The Independent Source gives existence; each dependent thing passes it on…';
    dominoes.forEach((d, i) => {
      setTimeout(() => {
        if (!d.isConnected) return;
        d.style.transform = 'rotate(62deg)';
        if (typeof playChime === 'function') playChime(330 + i * 40);
        if (i === dominoes.length - 1) {
          status.innerHTML = '🌍 <strong>It reaches you.</strong> Your existence is received, moment by moment, from the Necessary Being.';
        }
      }, 220 * (i + 1));
    });
  });
}

// Ch 7 — camera pixels vs felt red
function renderDivineVisRed(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Camera vs Child: Recording Red ≠ Feeling Red';
  el.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center space-y-2">
        <div class="text-3xl">📷</div>
        <div class="font-bold text-[#13223b]">The Camera</div>
        <div id="divine-camera-box" class="h-24 rounded-xl border border-slate-300 flex items-center justify-center text-xs font-mono text-white shadow-inner" style="background:#dc2626">RGB(220, 38, 38)</div>
        <p class="text-xs text-slate-500 leading-relaxed">Stores numbers. Feels nothing. No inner movie.</p>
      </div>
      <div class="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-center space-y-2">
        <div class="text-3xl">🧒</div>
        <div class="font-bold text-[#13223b]">You</div>
        <div id="divine-feel-box" class="h-24 rounded-xl border border-rose-300 flex items-center justify-center text-4xl shadow-inner" style="background:#dc2626">🍎</div>
        <p id="divine-feel-text" class="text-xs text-slate-600 leading-relaxed">You <em>experience</em> redness, sweetness, joy — from the inside.</p>
      </div>
    </div>
    <label class="block text-sm font-bold text-[#13223b]">Slide the colour — watch both boxes
      <input id="divine-red-slider" type="range" min="0" max="100" value="0" class="w-full mt-2 accent-rose-600 min-h-[44px]" />
    </label>
    ${divineLabCaption('The camera updates its numbers; you update your experience. That inner “what it is like” is the mystery materialism struggles with.')}
  `;
  const slider = el.querySelector('#divine-red-slider');
  const cam = el.querySelector('#divine-camera-box');
  const feel = el.querySelector('#divine-feel-box');
  const feelText = el.querySelector('#divine-feel-text');
  const stops = [
    { rgb: [220, 38, 38], emoji: '🍎', feel: 'You <em>experience</em> redness, sweetness, joy — from the inside.' },
    { rgb: [234, 88, 12], emoji: '🍊', feel: 'Now orange floods your awareness — a new inner taste of colour.' },
    { rgb: [22, 163, 74], emoji: '🌿', feel: 'Green feels calm and fresh. No pixel ever felt calm.' },
    { rgb: [37, 99, 235], emoji: '🌊', feel: 'Blue feels deep and cool. The feeling is yours alone — that is consciousness.' },
  ];
  const update = () => {
    const idx = Math.min(stops.length - 1, Math.floor(Number(slider.value) / 26));
    const s = stops[idx];
    const css = `rgb(${s.rgb[0]},${s.rgb[1]},${s.rgb[2]})`;
    cam.style.background = css;
    cam.textContent = `RGB(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]})`;
    feel.style.background = css;
    feel.textContent = s.emoji;
    feelText.innerHTML = s.feel;
  };
  slider.addEventListener('input', update);
  update();
}

// Ch 8 — fine-tuning dials
function renderDivineVisDials(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Fine-Tuning Dials: Find the Life Zone';
  const dials = [
    { id: 'gravity', emoji: '🪐', name: 'Gravity', low: 'Too weak: stars never form', high: 'Too strong: universe collapses' },
    { id: 'force', emoji: '⚛️', name: 'Nuclear Force', low: 'Atoms fall apart', high: 'No hydrogen, no chemistry of life' },
    { id: 'expansion', emoji: '🎈', name: 'Expansion Rate', low: 'Crunch before life begins', high: 'Matter spreads too thin for galaxies' },
  ];
  el.innerHTML = `
    <div class="space-y-3">
      ${dials.map(d => `
        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
          <div class="flex items-center justify-between gap-2">
            <label for="divine-dial-${d.id}" class="text-sm font-bold text-[#13223b]">${d.emoji} ${d.name}</label>
            <span class="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">Life zone: middle</span>
          </div>
          <input id="divine-dial-${d.id}" data-dial="${d.id}" type="range" min="0" max="100" value="50" class="divine-dial w-full mt-1 accent-emerald-600 min-h-[44px]" />
          <div class="flex justify-between text-[10px] text-slate-400"><span>${d.low}</span><span class="text-right">${d.high}</span></div>
        </div>
      `).join('')}
    </div>
    <div id="divine-dials-status" class="rounded-2xl border p-4 text-sm leading-relaxed"></div>
    <button id="divine-dials-reset" class="px-4 py-2.5 rounded-xl bg-[#123c8c] text-white text-sm font-bold min-h-[44px]">Reset dials to the life zone ✨</button>
    ${divineLabCaption('Nudge any dial far from the middle and life vanishes. All dials in the tiny zone together looks designed, not stumbled upon.')}
  `;
  const status = el.querySelector('#divine-dials-status');
  const update = () => {
    const vals = Array.from(el.querySelectorAll('.divine-dial')).map(s => Number(s.value));
    const inZone = vals.filter(v => v >= 38 && v <= 62).length;
    if (inZone === 3) {
      status.className = 'rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-relaxed text-emerald-900';
      status.innerHTML = '🌍✨ <strong>Life zone!</strong> Stars shine, atoms hold, chemistry works — conscious life is possible. This precision is the signpost.';
    } else if (inZone === 2) {
      status.className = 'rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900';
      status.innerHTML = '⚠️ <strong>One dial out:</strong> the universe may exist, but complex life is already in danger. Precision is fragile.';
    } else {
      status.className = 'rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm leading-relaxed text-rose-900';
      status.innerHTML = '💥 <strong>No life:</strong> with dials this far off, there are no stable stars, atoms or living observers to ask questions.';
    }
  };
  el.querySelectorAll('.divine-dial').forEach(s => s.addEventListener('input', update));
  el.querySelector('#divine-dials-reset').addEventListener('click', () => {
    el.querySelectorAll('.divine-dial').forEach(s => { s.value = '50'; });
    update();
    if (typeof playChime === 'function') playChime(659.25);
  });
  update();
}

// Ch 9 — morality compass sorter
function renderDivineVisMorality(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Morality Compass: Taste or True North?';
  const wrap = document.createElement('div');
  wrap.className = 'space-y-4';
  el.appendChild(wrap);
  divineChoiceButtons(wrap, [
    { emoji: '🥭', label: '“Mango tastes better than banana.”', sub: 'Preference', good: true,
      verdict: '<strong>Taste.</strong> True for you, false for your friend — no one is morally wrong. Preferences need no foundation beyond liking.' },
    { emoji: '🛑', label: '“Hurting an innocent child for fun is wrong.”', sub: 'Even if a crowd cheered it', good: true,
      verdict: '<strong>Objective.</strong> This stays wrong whatever feelings or cultures say — like a compass pointing north. Tzortzis asks: what grounds that north? A perfectly good God.' },
    { emoji: '🗳️', label: '“It is right because most people vote for it.”', sub: 'Majority rule morality', good: false,
      verdict: '<strong>Not objective.</strong> Majorities have approved terrible things. If votes make right, then “wrong” only means “unpopular” — the compass is broken.' },
  ], 'divine-morality-panel');
  el.insertAdjacentHTML('beforeend', divineLabCaption('Taste changes with the tongue. Objective wrong does not change with the crowd — it needs a foundation.'));
}

// Ch 10 — two wills clash vs one source
function renderDivineVisOneSource(el, titleEl) {
  if (titleEl) titleEl.textContent = 'One Source: Two Wills Clash, One Will Rules';
  el.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        <div class="font-bold text-[#13223b]">👑 “God A” wills…</div>
        <input id="divine-will-a" type="range" min="0" max="100" value="80" class="w-full accent-blue-700 min-h-[44px]" aria-label="Will A" />
        <div class="flex justify-between text-[10px] text-slate-400"><span>Rain</span><span>Sunshine</span></div>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        <div class="font-bold text-[#13223b]">👑 “God B” wills…</div>
        <input id="divine-will-b" type="range" min="0" max="100" value="20" class="w-full accent-rose-600 min-h-[44px]" aria-label="Will B" />
        <div class="flex justify-between text-[10px] text-slate-400"><span>Rain</span><span>Sunshine</span></div>
      </div>
    </div>
    <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
      <div class="flex justify-between text-xs font-bold text-slate-600"><span>Harmony of the universe</span><span id="divine-harmony-pct">—</span></div>
      <div class="h-3 rounded-full bg-slate-100 overflow-hidden"><div id="divine-harmony-bar" class="h-full rounded-full transition-all duration-500" style="width:40%;background:linear-gradient(90deg,#e11d48,#f59e0b,#059669)"></div></div>
      <p id="divine-harmony-text" class="text-sm text-slate-700 leading-relaxed"></p>
    </div>
    <button id="divine-one-will" class="px-4 py-2.5 rounded-xl bg-[#123c8c] text-white text-sm font-bold min-h-[44px]">One God, One Will ☀️</button>
    ${divineLabCaption('Two all-powerful wills either clash (neither is all-powerful) or never differ (effectively one). Reason and revelation agree: God is One.')}
  `;
  const a = el.querySelector('#divine-will-a');
  const b = el.querySelector('#divine-will-b');
  const bar = el.querySelector('#divine-harmony-bar');
  const pct = el.querySelector('#divine-harmony-pct');
  const text = el.querySelector('#divine-harmony-text');
  const update = () => {
    const harmony = 100 - Math.abs(Number(a.value) - Number(b.value));
    bar.style.width = harmony + '%';
    pct.textContent = harmony + '%';
    text.innerHTML = harmony < 45
      ? '⚔️ <strong>Clash!</strong> A wills sunshine, B wills rain. One must lose — so at least one is not all-powerful, and not truly God.'
      : harmony < 92
        ? '🌦️ <strong>Tension:</strong> the closer the wills, the more they look like one rule with two names.'
        : '☀️ <strong>Perfect unity:</strong> wills that can never differ are effectively One Will — tawhid, the oneness of God.';
  };
  a.addEventListener('input', update);
  b.addEventListener('input', update);
  el.querySelector('#divine-one-will').addEventListener('click', () => {
    a.value = '65'; b.value = '65'; update();
    if (typeof playChime === 'function') playChime(659.25);
  });
  update();
}

// Ch 11 — pixel zoom to picture
function renderDivineVisPixel(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Pixel vs Picture: Zoom Out Before You Judge';
  el.innerHTML = `
    <div class="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-100 via-white to-amber-100 p-4 sm:p-6 text-center overflow-hidden">
      <div id="divine-pixel-scene" class="mx-auto transition-all duration-700 select-none" style="font-size:150px; line-height:1.1; filter:blur(14px) saturate(1.4); transform:scale(2.6)">🌅</div>
      <div id="divine-pixel-caption" class="text-sm font-bold text-[#13223b] mt-2">One dark pixel: “This makes no sense!”</div>
    </div>
    <label class="block text-sm font-bold text-[#13223b]">Zoom out — see more of the picture
      <input id="divine-pixel-slider" type="range" min="0" max="100" value="0" class="w-full mt-2 accent-teal-700 min-h-[44px]" />
    </label>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-semibold">
      <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5">🧪 Life is a test</div>
      <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5">🕊️ Free will</div>
      <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5">🌱 Greater good</div>
      <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5">🤲 Wider mercy</div>
    </div>
    ${divineLabCaption('We see one pixel; God sees the whole canvas. Humility about our view is not the same as having no answers.')}
  `;
  const slider = el.querySelector('#divine-pixel-slider');
  const scene = el.querySelector('#divine-pixel-scene');
  const caption = el.querySelector('#divine-pixel-caption');
  const update = () => {
    const v = Number(slider.value);
    const blur = Math.max(0, 14 - v * 0.14);
    const scale = 2.6 - v * 0.016;
    scene.style.filter = `blur(${blur.toFixed(1)}px) saturate(1.4)`;
    scene.style.transform = `scale(${scale.toFixed(2)})`;
    scene.style.fontSize = Math.round(150 - v * 0.55) + 'px';
    caption.textContent = v < 30
      ? 'One dark pixel: “This makes no sense!”'
      : v < 70
        ? 'Shapes appear: test, free will, growth, compassion…'
        : '🌅 The whole picture: wisdom and mercy wider than our snapshot.';
  };
  slider.addEventListener('input', update);
  update();
}

// Ch 12 — science toolbox sorter
function renderDivineVisToolbox(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Science Toolbox: What Can This Tool Actually Measure?';
  const wrap = document.createElement('div');
  wrap.className = 'space-y-4';
  el.appendChild(wrap);
  divineChoiceButtons(wrap, [
    { emoji: '🌡️', label: '“How hot is the sun’s surface?”', sub: 'Observable, measurable', good: true,
      verdict: '<strong>Science shines here.</strong> Observation, measurement and testing are exactly the right tools — and Islam honours seeking knowledge.' },
    { emoji: '⚖️', label: '“Ought we to be just to the weak?”', sub: 'A moral question', good: false,
      verdict: '<strong>Outside the toolbox.</strong> Science describes what is; it cannot by itself command what ought to be. Morality needs another foundation.' },
    { emoji: '♾️', label: '“Is there a Creator beyond the universe?”', sub: 'Beyond physical observation', good: false,
      verdict: '<strong>Not directly measurable.</strong> A metal detector cannot disprove love. Reason, testimony and revelation address what the lab cannot reach.' },
    { emoji: '🔢', label: '“Does 2 + 2 = 4?”', sub: 'A necessary truth', good: false,
      verdict: '<strong>Known another way.</strong> Logic and maths are real knowledge without a laboratory — proof that science is not the only road to truth.' },
  ], 'divine-toolbox-panel', 'sm:grid-cols-2');
  el.insertAdjacentHTML('beforeend', divineLabCaption('Science is a superb tool. Scientism is claiming the toolbox is the whole house.'));
}

// Ch 13 — testimony layers / seal strength
function renderDivineVisTestimony(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Layers of the Seal: Build the Case';
  const layers = [
    { emoji: '🤝', label: 'Trustworthy testimony', text: 'Knowledge through reliable witnesses is rational — history and daily life depend on it.' },
    { emoji: '✒️', label: 'Unmatched eloquence (i‘jaz)', text: 'Master poets of Arabia recognised a composition beyond human craft.' },
    { emoji: '🏆', label: 'The open challenge', text: 'The Qur’an challenges doubters to produce its like — a challenge the book argues remains unmet.' },
    { emoji: '🧩', label: 'Alternatives fail', text: 'Arab poet? Foreign teacher? Self-invention? Each explanation breaks on the evidence.' },
  ];
  el.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      ${layers.map((l, i) => `
        <button data-layer="${i}" class="divine-layer text-left rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#b88e28] transition p-4 min-h-[76px]">
          <div class="text-2xl">${l.emoji}</div>
          <div class="text-sm font-bold text-[#13223b] mt-1">${l.label}</div>
          <div class="text-[11px] font-semibold text-slate-400 divine-layer-state">Tap to add this layer</div>
        </button>
      `).join('')}
    </div>
    <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
      <div class="flex justify-between text-xs font-bold text-slate-600"><span>Strength of the case</span><span id="divine-seal-pct">0%</span></div>
      <div class="h-3 rounded-full bg-slate-100 overflow-hidden"><div id="divine-seal-bar" class="h-full rounded-full transition-all duration-500" style="width:0%;background:linear-gradient(90deg,#123c8c,#b88e28)"></div></div>
      <p id="divine-seal-text" class="text-sm text-slate-700 leading-relaxed">Tap each layer to stack the evidence, like layers of a royal seal.</p>
    </div>
    ${divineLabCaption('One layer helps; together they identify the Sender. That is inference to the best explanation.')}
  `;
  const active = new Set();
  const bar = el.querySelector('#divine-seal-bar');
  const pct = el.querySelector('#divine-seal-pct');
  const text = el.querySelector('#divine-seal-text');
  el.querySelectorAll('.divine-layer').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.layer);
      if (active.has(i)) active.delete(i); else active.add(i);
      const on = active.has(i);
      btn.classList.toggle('ring-2', on);
      btn.classList.toggle('ring-[#b88e28]', on);
      btn.classList.toggle('bg-amber-50', on);
      btn.querySelector('.divine-layer-state').textContent = on ? '✓ Layer added' : 'Tap to add this layer';
      const strength = active.size * 25;
      bar.style.width = strength + '%';
      pct.textContent = strength + '%';
      text.innerHTML = active.size === 0
        ? 'Tap each layer to stack the evidence, like layers of a royal seal.'
        : active.size < 4
          ? `<strong>${layers[i].label}:</strong> ${layers[i].text} <span class="text-slate-500">(${active.size}/4 layers — keep stacking.)</span>`
          : '📖 <strong>Full seal:</strong> testimony, eloquence, challenge and failed alternatives together point to God’s testimony — the Qur’an.';
      if (typeof playChime === 'function') playChime(on ? 440 + active.size * 60 : 330);
    });
  });
}

// Ch 14 — prophet evidence cards
function renderDivineVisProphet(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Evidence Cards: Character, Teaching, Impact';
  const wrap = document.createElement('div');
  wrap.className = 'space-y-4';
  el.appendChild(wrap);
  divineChoiceButtons(wrap, [
    { emoji: '🤲', label: 'Character: Al-Amin, the Trustworthy', sub: 'Known for honesty before revelation', good: true,
      verdict: '<strong>Character.</strong> A man trusted with people’s wealth and secrets, who refused wealth and power offered to silence his message, does not fit the profile of a fraud.' },
    { emoji: '💚', label: 'Teachings: mercy & justice', sub: 'Charity, family, environment, freedom of belief', good: true,
      verdict: '<strong>Teaching.</strong> Mercy to people and animals, care for the poor, contentment and community — a message that lifts the weak rather than flattering the strong.' },
    { emoji: '🌍', label: 'Impact: a civilisation of learning', sub: 'From Arabia to Baghdad, Cairo and beyond', good: true,
      verdict: '<strong>Impact.</strong> His followers built centres of science, medicine, mathematics and tolerance — fruit that matches the root.' },
    { emoji: '❓', label: 'Objection: “He wanted power”', sub: 'Test the claim', good: false,
      verdict: '<strong>Does not fit.</strong> Years of persecution, poverty, forgiving enemies at victory, and dying with little wealth contradict a power-seeking motive.' },
  ], 'divine-prophet-panel', 'sm:grid-cols-2');
  el.insertAdjacentHTML('beforeend', divineLabCaption('Message and messenger confirm each other: trustworthy man, merciful teaching, lasting impact.'));
}

// Ch 15 — many masters vs one master slider
function renderDivineVisFreeSlave(el, titleEl) {
  if (titleEl) titleEl.textContent = 'The Free Slave: Many Masters or One?';
  el.innerHTML = `
    <div class="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-amber-50 p-5 text-center space-y-3">
      <div id="divine-masters-row" class="text-3xl sm:text-4xl tracking-wide select-none">💰 👑 📱 😤 🪞</div>
      <div id="divine-freedom-label" class="font-display text-2xl font-bold text-[#13223b]">Pulled in five directions</div>
      <p id="divine-freedom-text" class="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">Money says earn, fame says perform, desires say indulge, ego says win. Many quarrelling masters, one exhausted heart.</p>
      <div class="max-w-md mx-auto">
        <div class="flex justify-between text-xs font-bold text-slate-600"><span>Inner freedom</span><span id="divine-freedom-pct">15%</span></div>
        <div class="h-3 rounded-full bg-slate-100 overflow-hidden mt-1"><div id="divine-freedom-bar" class="h-full rounded-full transition-all duration-500" style="width:15%;background:linear-gradient(90deg,#e11d48,#f59e0b,#059669)"></div></div>
      </div>
    </div>
    <label class="block text-sm font-bold text-[#13223b]">Slide from many masters → One Master
      <input id="divine-freedom-slider" type="range" min="0" max="100" value="0" class="w-full mt-2 accent-amber-600 min-h-[44px]" />
    </label>
    ${divineLabCaption('Everyone serves something. Serving the One Merciful Creator frees you from every little master.')}
  `;
  const slider = el.querySelector('#divine-freedom-slider');
  const row = el.querySelector('#divine-masters-row');
  const label = el.querySelector('#divine-freedom-label');
  const text = el.querySelector('#divine-freedom-text');
  const bar = el.querySelector('#divine-freedom-bar');
  const pct = el.querySelector('#divine-freedom-pct');
  const update = () => {
    const v = Number(slider.value);
    const freedom = Math.round(15 + v * 0.85);
    bar.style.width = freedom + '%';
    pct.textContent = freedom + '%';
    if (v < 35) {
      row.textContent = '💰 👑 📱 😤 🪞';
      label.textContent = 'Pulled in five directions';
      text.textContent = 'Money says earn, fame says perform, desires say indulge, ego says win. Many quarrelling masters, one exhausted heart.';
    } else if (v < 75) {
      row.textContent = '💰 📱 ☀️';
      label.textContent = 'Letting go, one by one';
      text.textContent = 'Gratitude reorders the heart: gifts are enjoyed, but only the Giver is worshipped.';
    } else {
      row.textContent = '🕊️ ☀️ 🤲';
      label.textContent = 'One Master — truly free';
      text.textContent = 'Loving worship of God alone: one prostration that liberates from a thousand others.';
    }
  };
  slider.addEventListener('input', update);
  update();
}

// Ch 16 — heart journey path
function renderDivineVisHeart(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Heart Journey: From Mirage to Standing Ovation';
  const stops = [
    { emoji: '🏜️', label: 'The Mirage', text: 'Atheism looked solid from far away — until we walked closer and named its claims.' },
    { emoji: '🧭', label: 'The Signs', text: 'Universe, dependency, consciousness and precision all pointed one way: to God.' },
    { emoji: '📖', label: 'The Revelation', text: 'The Qur’an and the Prophet ﷺ told us who God is and how to live.' },
    { emoji: '🕊️', label: 'The Freedom', text: 'Worshipping One Master freed the heart from every little master.' },
    { emoji: '💛', label: 'The Transformed Heart', text: 'Now invite others kindly: wisdom, beautiful words, no hatred — debate, do not hate.' },
  ];
  el.innerHTML = `
    <div class="flex items-center justify-between gap-1 sm:gap-2">
      ${stops.map((s, i) => `
        <button data-heart-stop="${i}" class="divine-heart-stop flex-1 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white transition p-2.5 sm:p-3 text-center min-h-[84px]">
          <div class="text-2xl sm:text-3xl">${s.emoji}</div>
          <div class="text-[10px] sm:text-[11px] font-bold text-[#13223b] leading-tight mt-1">${s.label}</div>
        </button>
        ${i < stops.length - 1 ? '<div class="text-slate-300 font-bold shrink-0">→</div>' : ''}
      `).join('')}
    </div>
    <div class="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-slate-700 leading-relaxed" id="divine-heart-panel">
      👆 Walk the path: tap each stop from mirage to transformed heart.
    </div>
    <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
      <div class="flex justify-between text-xs font-bold text-slate-600"><span>Journey walked</span><span id="divine-heart-pct">0%</span></div>
      <div class="h-3 rounded-full bg-slate-100 overflow-hidden"><div id="divine-heart-bar" class="h-full rounded-full transition-all duration-500" style="width:0%;background:linear-gradient(90deg,#123c8c,#059669,#b88e28)"></div></div>
    </div>
    ${divineLabCaption('Arguments open the door; wonder makes you stand. Let truth become gratitude, humility and kind dialogue.')}
  `;
  const visited = new Set();
  const panel = el.querySelector('#divine-heart-panel');
  const bar = el.querySelector('#divine-heart-bar');
  const pct = el.querySelector('#divine-heart-pct');
  el.querySelectorAll('.divine-heart-stop').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.heartStop);
      visited.add(i);
      btn.classList.add('ring-2', 'ring-[#b88e28]', 'bg-amber-50');
      panel.innerHTML = `<strong>${stops[i].emoji} ${stops[i].label}:</strong> ${stops[i].text}` +
        (visited.size === stops.length ? '<br/><strong>🎉 Journey complete.</strong> Now mark this chapter mastered — and share the truth with a gentle heart.' : '');
      const p = Math.round((visited.size / stops.length) * 100);
      bar.style.width = p + '%';
      pct.textContent = p + '%';
      if (typeof playChime === 'function') playChime(392 + visited.size * 55);
    });
  });
}
