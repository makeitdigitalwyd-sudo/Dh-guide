// =========================================================================
// DH GUIDE — ORGANISATIONAL BEHAVIOUR (INTERACTIVE LEARNING ENGINE)
// One-look "Explain Like I'm 10" storyboards + live charts & SVG labs
// =========================================================================
const obState = {
  week: 1,
  done: new Set(),
};

try {
  const savedOb = localStorage.getItem('dh_guide_ob_done');
  if (savedOb) JSON.parse(savedOb).forEach(w => obState.done.add(w));
} catch (e) {}

function saveObDone() {
  try {
    localStorage.setItem('dh_guide_ob_done', JSON.stringify(Array.from(obState.done)));
  } catch (e) {}
}

function getObProgress() {
  const count = obState.done.size;
  return { count, total: OB_WEEKS.length, pct: Math.round((count / OB_WEEKS.length) * 100) };
}

function openObWeek(weekNum) {
  const w = Number(weekNum);
  const data = OB_WEEKS.find(item => item.week === w);
  if (!data) return;
  stopAutoTour();
  cleanupActiveVisual();
  state.view = 'ob';
  state.activeSubjectId = 'ob';
  state.activeChapterId = `ob-p${data.part}`;
  obState.week = w;
  playChime(280 + w * 18);
  updateHeader();
  renderObWeek(data);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openObPart(partNum) {
  const part = OB_PARTS.find(p => p.id === Number(partNum));
  const firstWeek = part && part.weeks[0] ? part.weeks[0] : 1;
  openObWeek(firstWeek);
}

function toggleObMastered(weekNum) {
  const w = Number(weekNum);
  if (obState.done.has(w)) {
    obState.done.delete(w);
    showToast(`Week ${w} unmarked`);
  } else {
    obState.done.add(w);
    playChime(587.33);
    showToast(`Week ${w} mastered! Keep going`);
  }
  saveObDone();
  const data = OB_WEEKS.find(item => item.week === w);
  if (data && state.view === 'ob') renderObWeek(data);
}

const OB_LAB_TITLES = {
  luthans: 'Iceberg', ipo: 'I → P → O', ocean: 'OCEAN sliders',
  attribution: 'D-C-C detective', stress: 'Stress curve', maslow: 'Needs pyramid',
  mps: 'Motivation maths', equilibrium: 'Team stages', comm: 'Noise test',
  leadership: 'Match the leader', power: 'Chair or you?', conflict: 'Two pies',
  span: 'Team blueprints', schein: 'Culture onion', lewin: 'Ice cube',
  triple: 'People · Planet · Profit',
};

function obCleanText(t) {
  return String(t || '').replace(/\*\*/g, '').replace(/\*/g, '');
}

function renderObSubjectPage(subj) {
  const stage = document.getElementById('stage');
  const prog = getObProgress();
  const circ = 2 * Math.PI * 34;
  const nextWeek = OB_WEEKS.find(w => !obState.done.has(w.week));

  stage.innerHTML = `
    <section class="station-enter space-y-6 max-w-5xl mx-auto">
      <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg shadow-blue-950/[0.04] relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#123c8c] via-sky-500 to-[#b88e28]"></div>
        <div class="flex flex-col sm:flex-row sm:items-center gap-5">
          <div class="relative shrink-0 mx-auto sm:mx-0" role="img" aria-label="${prog.count} of ${prog.total} weeks mastered">
            <svg width="88" height="88" viewBox="0 0 88 88">
              <circle cx="44" cy="44" r="34" fill="none" stroke="#e2e8f0" stroke-width="9"/>
              <circle cx="44" cy="44" r="34" fill="none" stroke="#123c8c" stroke-width="9" stroke-linecap="round"
                stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - prog.count / prog.total)}"
                transform="rotate(-90 44 44)"/>
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-xl font-bold text-[#123c8c]">${prog.count}/${prog.total}</span>
              <span class="text-xs text-slate-500">mastered</span>
            </div>
          </div>
          <div class="space-y-1.5 text-center sm:text-left">
            <div class="text-xs uppercase tracking-widest text-[#123c8c] font-semibold">Subject · ${subj.code} · DHIU Postgraduate Syllabus</div>
            <h1 class="font-display text-3xl sm:text-5xl font-bold gold-gradient-text leading-none">${subj.name}</h1>
            <p class="text-sm text-slate-600 max-w-2xl leading-relaxed">${subj.description}</p>
            <div class="flex flex-wrap justify-center sm:justify-start gap-2 pt-1 text-xs text-slate-500">
              <span class="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">16 Weeks · 4 Parts</span>
              <span class="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">48 Contact Hours</span>
              <span class="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800">30% Presentation · 70% Final Exam</span>
            </div>
            ${nextWeek ? `<button id="ob-continue" class="ob-btn mt-2 px-5 rounded-xl bg-[#123c8c] hover:bg-[#0e3070] text-white text-sm font-semibold">${prog.count ? 'Continue' : 'Start the journey'} · Week ${nextWeek.week} →</button>` : '<p class="pt-2 text-sm font-semibold text-emerald-700">All 16 weeks mastered. Well done!</p>'}
          </div>
        </div>
      </div>

      <!-- Journey map: 4 part stops, tap any week dot -->
      <nav aria-label="OB journey map" class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
        <div class="text-xs uppercase tracking-widest font-semibold text-[#123c8c] mb-4">Your journey</div>
        <div class="space-y-5">
          ${OB_PARTS.map(part => {
            const weeks = OB_WEEKS.filter(w => w.part === part.id);
            return `
            <div>
              <div class="flex items-center gap-2.5 mb-2">
                <span class="w-3 h-3 rounded-full shrink-0" style="background:${part.color}"></span>
                <span class="font-display text-xl font-bold text-[#13223b]">${part.title}</span>
                <span class="text-xs text-slate-500">${weeks.filter(w => obState.done.has(w.week)).length}/${weeks.length}</span>
              </div>
              <div class="flex flex-wrap items-center gap-y-2 ml-1">
                ${weeks.map((w, i) => {
                  const done = obState.done.has(w.week);
                  return `${i ? '<span class="w-4 sm:w-8 h-0.5 bg-slate-200" aria-hidden="true"></span>' : ''}
                  <button data-ob-week="${w.week}" aria-label="Week ${w.week}: ${w.title}${done ? ' (mastered)' : ''}"
                    class="ob-week-card ob-dot rounded-full text-sm font-bold border-2 transition ${done ? 'text-white' : 'bg-white text-[#13223b]'}"
                    style="border-color:${part.color};${done ? `background:${part.color}` : ''}">${done ? '✓' : w.week}</button>`;
                }).join('')}
              </div>
            </div>`;
          }).join('')}
        </div>
      </nav>

      <div class="space-y-5">
        ${OB_PARTS.map(part => {
          const weeks = OB_WEEKS.filter(w => w.part === part.id);
          const partDone = weeks.filter(w => obState.done.has(w.week)).length;
          return `
            <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div class="flex items-center gap-2.5">
                  <span class="w-3 h-3 rounded-full" style="background:${part.color}"></span>
                  <h2 class="font-display text-2xl font-bold text-[#13223b]">${part.title}</h2>
                </div>
                <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-600">${partDone} / ${weeks.length} mastered</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${weeks.map(w => {
                  const done = obState.done.has(w.week);
                  const e = typeof OB_ELI10 !== 'undefined' ? OB_ELI10[String(w.week)] : null;
                  return `
                    <button data-ob-week="${w.week}" class="ob-week-card text-left rounded-2xl p-4 border transition hover:shadow-md ${done ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-400' : 'bg-slate-50/70 border-slate-200 hover:bg-white hover:border-[#123c8c]'}">
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <span class="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full text-white" style="background:${w.accent}">Week ${w.week}</span>
                        <span class="text-xs font-medium ${done ? 'text-emerald-700' : 'text-slate-400'}">${done ? '✓ Mastered' : 'Open →'}</span>
                      </div>
                      <div class="font-display text-xl font-bold text-[#13223b] leading-snug">${e ? `${e.emoji} ` : ''}${w.title}</div>
                      <div class="text-xs text-slate-500 mt-1 line-clamp-2">${e ? e.tag : w.topics.slice(0, 2).join(' · ')}</div>
                      <div class="text-xs text-slate-400 mt-2">${w.ref}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;

  stage.querySelectorAll('.ob-week-card').forEach(btn => {
    btn.addEventListener('click', () => openObWeek(Number(btn.dataset.obWeek)));
  });
  const cont = document.getElementById('ob-continue');
  if (cont && nextWeek) cont.addEventListener('click', () => openObWeek(nextWeek.week));
}

// Build 3 quiz questions: the week's own question (options rotated so the
// answer position varies) + 2 from the week's key terms.
function obBuildQuiz(data) {
  const rotate = (options, answer, target) => {
    const correct = options[answer];
    const rest = options.filter((_, i) => i !== answer);
    const out = [];
    let r = 0;
    for (let i = 0; i < options.length; i++) out.push(i === target ? correct : rest[r++]);
    return { options: out, answer: target };
  };
  const qs = [];
  const first = rotate(data.quiz.options, data.quiz.answer, data.week % data.quiz.options.length);
  qs.push({ q: data.quiz.q, options: first.options, answer: first.answer, explain: data.quiz.explain });
  [0, 2].forEach((offset, qi) => {
    const idx = (data.week + offset) % data.terms.length;
    const term = data.terms[idx];
    const others = data.terms.filter((_, i) => i !== idx).slice(0, 2).map(t => t.term);
    const built = rotate([term.term, ...others], 0, (data.week + qi + 1) % 3);
    qs.push({
      q: `Which term means this? “${term.def}”`,
      options: built.options, answer: built.answer,
      explain: `That is ${term.term}.`,
    });
  });
  return qs;
}

function renderObWeek(data) {
  const stage = document.getElementById('stage');
  const prog = getObProgress();
  const isDone = obState.done.has(data.week);
  const part = OB_PARTS.find(p => p.id === data.part);
  const prevW = data.week > 1 ? data.week - 1 : null;
  const nextW = data.week < OB_WEEKS.length ? data.week + 1 : null;
  const eli = typeof OB_ELI10 !== 'undefined' ? OB_ELI10[String(data.week)] : null;
  const cheat = eli ? eli.cheat : data.memoryHook;

  stage.innerHTML = `
    <section class="station-enter space-y-5 max-w-5xl mx-auto">
      <!-- Compact header: no topic-chip clutter -->
      <div class="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-md shadow-blue-950/[0.04] relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-1" style="background:linear-gradient(90deg, ${data.accent}, #b88e28)"></div>
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest font-semibold" style="color:${data.accent}">
              <span>${part ? part.title : ''}</span>
              <span class="text-slate-300">•</span>
              <span>Week ${data.week} of 16</span>
              <span class="text-slate-300">•</span>
              <span class="text-slate-500">${data.ref}</span>
            </div>
            <h1 class="font-display text-3xl sm:text-5xl font-bold text-[#13223b] leading-tight">${eli ? `${eli.emoji} ` : ''}${data.title}</h1>
            ${eli ? `<p class="text-base sm:text-lg font-medium text-slate-600">${eli.tag}</p>` : ''}
          </div>
          <button id="ob-toggle-done" aria-pressed="${isDone}" class="ob-btn px-4 rounded-xl text-sm font-semibold transition border shrink-0 ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white hover:bg-blue-50 text-[#123c8c] border-blue-200'}">
            ${isDone ? '✓ Mastered' : 'Mark Mastered'}
          </button>
        </div>
      </div>

      <!-- 1. Tap-first lab at the top -->
      <div class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-md shadow-blue-950/[0.04] space-y-4">
        <div class="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <div class="text-xs uppercase tracking-widest font-semibold text-[#123c8c]">Touch it first</div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b]" id="ob-lab-title">${OB_LAB_TITLES[data.visualType] || 'Visual lab'}</h2>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#123c8c] font-medium shrink-0">Interactive</span>
        </div>
        <div id="ob-visual-mount" class="ob-lab space-y-4"></div>
      </div>

      <!-- 2. Picture it (the analogy, now actually shown) -->
      <section class="rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-amber-50/90 via-white to-blue-50/70 border border-amber-200/90 shadow-sm space-y-3">
        <div class="text-xs uppercase tracking-widest font-bold text-amber-800">Picture it</div>
        <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b] leading-tight">${obCleanText(data.analogyTitle)}</h2>
        <p class="text-sm sm:text-base text-slate-700 leading-relaxed">${obCleanText(data.analogy)}</p>
        ${eli ? `<p class="text-sm sm:text-base text-slate-700 leading-relaxed"><strong class="text-[#123c8c]">🏢 Real life:</strong> ${eli.office}</p>` : ''}
      </section>

      <!-- 3. Steps 1-2-3, always visible -->
      ${eli ? `
      <section class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
        <div class="text-xs uppercase tracking-widest font-semibold text-[#123c8c]">In 3 steps</div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${eli.steps.map((st, idx) => `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col gap-1.5">
              <div class="flex items-center justify-between">
                <span class="text-2xl" aria-hidden="true">${st[0]}</span>
                <span class="px-2 py-0.5 rounded-full bg-blue-50 text-[#123c8c] text-xs font-bold">${idx + 1}</span>
              </div>
              <div class="font-bold text-base text-[#13223b]">${st[1]}</div>
              <p class="text-sm text-slate-600 leading-relaxed">${st[2]}</p>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      <!-- 4. Key terms -->
      <section class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-3">
        <div class="text-xs uppercase tracking-widest font-semibold text-[#123c8c]">Key words</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${data.terms.map(item => `
            <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1">
              <div class="text-sm font-bold text-[#13223b]">${item.term}</div>
              <p class="text-sm text-slate-600 leading-relaxed">${item.def}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 5. ONE visible cheat line -->
      <section class="bg-gradient-to-br from-[#123c8c] to-[#0c2963] rounded-3xl p-5 sm:p-6 text-white shadow-md">
        <div class="text-xs uppercase tracking-widest font-semibold text-amber-300 mb-1.5">★ Remember this</div>
        <p class="font-display text-2xl leading-snug">${cheat}</p>
        <p class="text-sm text-blue-100 mt-2">${data.memoryHook}</p>
      </section>

      <!-- 6. Quiz: 3 questions, retry until right -->
      <section class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4" aria-label="Week quiz">
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="text-xs uppercase tracking-widest font-semibold text-emerald-700">Quick check</div>
            <h3 class="font-display text-2xl font-bold text-[#13223b]">Did it click?</h3>
          </div>
          <span id="ob-quiz-progress" class="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800">Question 1 of 3</span>
        </div>
        <div id="ob-quiz-body"></div>
        <div id="ob-quiz-feedback" aria-live="polite" class="hidden rounded-2xl p-4 text-sm leading-relaxed border"></div>
      </section>

      <!-- Week scrubber & prev/next -->
      <div class="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-sm flex flex-col gap-3">
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1" role="navigation" aria-label="Jump to week">
          ${OB_WEEKS.map(w => {
            const active = w.week === data.week;
            const done = obState.done.has(w.week);
            return `<button data-jump-w="${w.week}" aria-label="Go to week ${w.week}" ${active ? 'aria-current="true"' : ''} class="ob-jump-w shrink-0 px-3.5 rounded-full text-xs font-semibold transition border ${active ? 'bg-[#123c8c] text-white border-[#123c8c]' : (done ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100')}">W${w.week}</button>`;
          }).join('')}
        </div>
        <div class="flex items-center justify-between gap-2">
          <button id="ob-prev-btn" ${prevW ? '' : 'disabled'} class="ob-btn px-4 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-200 text-sm font-semibold text-slate-700 transition">
            ← ${prevW ? `Week ${prevW}` : 'Start'}
          </button>
          <button id="ob-all-weeks-btn" class="ob-btn px-4 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-sm font-semibold text-amber-900 transition">
            All 16 Weeks
          </button>
          <button id="ob-next-btn" ${nextW ? '' : 'disabled'} class="ob-btn px-4 rounded-xl bg-[#123c8c] hover:bg-[#0e3070] disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold text-white transition">
            ${nextW ? `Week ${nextW}` : 'Done'} →
          </button>
        </div>
      </div>
    </section>
  `;

  document.getElementById('ob-toggle-done').addEventListener('click', () => toggleObMastered(data.week));
  document.getElementById('ob-prev-btn').addEventListener('click', () => { if (prevW) openObWeek(prevW); });
  document.getElementById('ob-next-btn').addEventListener('click', () => { if (nextW) openObWeek(nextW); });
  document.getElementById('ob-all-weeks-btn').addEventListener('click', () => openSubject('ob'));
  stage.querySelectorAll('.ob-jump-w').forEach(btn => {
    btn.addEventListener('click', () => openObWeek(Number(btn.dataset.jumpW)));
  });

  // Quiz engine: wrong answer explains + retry; mastered after all 3.
  const questions = obBuildQuiz(data);
  let qi = 0;
  const body = document.getElementById('ob-quiz-body');
  const fb = document.getElementById('ob-quiz-feedback');
  const progEl = document.getElementById('ob-quiz-progress');

  function showQuestion() {
    const q = questions[qi];
    progEl.textContent = `Question ${qi + 1} of ${questions.length}`;
    fb.classList.add('hidden');
    body.innerHTML = `
      <p class="text-base font-medium text-slate-800 mb-3">${q.q}</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${q.options.map((opt, idx) => `
          <button data-opt="${idx}" class="ob-quiz-opt text-left px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-[#123c8c] text-sm font-medium text-slate-700 transition">
            ${String.fromCharCode(65 + idx)}. ${opt}
          </button>`).join('')}
      </div>`;
    body.querySelectorAll('.ob-quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.opt);
        fb.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-200', 'text-emerald-900', 'bg-amber-50', 'border-amber-200', 'text-amber-900');
        if (picked === q.answer) {
          btn.classList.add('bg-emerald-50', 'border-emerald-400', 'text-emerald-900');
          body.querySelectorAll('.ob-quiz-opt').forEach(b => { b.disabled = true; });
          fb.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-900');
          if (qi < questions.length - 1) {
            fb.innerHTML = `<strong>Spot on!</strong> ${q.explain} <button id="ob-quiz-next" class="ob-btn ml-2 px-4 rounded-xl bg-emerald-600 text-white text-sm font-semibold">Next question →</button>`;
            document.getElementById('ob-quiz-next').addEventListener('click', () => { qi++; showQuestion(); });
          } else {
            fb.innerHTML = `<strong>All 3 correct — Week ${data.week} mastered!</strong> ${q.explain}`;
            progEl.textContent = 'Done ✓';
            if (!obState.done.has(data.week)) {
              obState.done.add(data.week);
              saveObDone();
              const doneBtn = document.getElementById('ob-toggle-done');
              if (doneBtn) {
                doneBtn.textContent = '✓ Mastered';
                doneBtn.setAttribute('aria-pressed', 'true');
                doneBtn.className = 'ob-btn px-4 rounded-xl text-sm font-semibold transition border shrink-0 bg-emerald-600 text-white border-emerald-600';
              }
            }
            playChime(587.33);
          }
        } else {
          btn.disabled = true;
          btn.classList.add('bg-rose-50', 'border-rose-300', 'text-rose-900', 'opacity-60');
          fb.classList.add('bg-amber-50', 'border-amber-200', 'text-amber-900');
          fb.innerHTML = `<strong>Almost — try again.</strong> ${q.explain}`;
        }
      });
    });
  }
  showQuestion();

  // Mount interactive visual lab (short title wins over each lab's own title)
  mountObVisual(data.visualType, document.getElementById('ob-visual-mount'), null);
  // Aria labels for sliders from their visible label text
  stage.querySelectorAll('.ob-lab input[type="range"]').forEach(r => {
    if (!r.getAttribute('aria-label')) {
      const lbl = r.closest('label');
      const txt = lbl ? lbl.textContent.trim().split(':')[0] : 'Adjust value';
      r.setAttribute('aria-label', txt);
    }
  });
}
function mountObVisual(type, el, titleEl) {
  const map = {
    luthans: renderVisLuthans,
    ipo: renderVisIpo,
    ocean: renderVisOcean,
    attribution: renderVisAttribution,
    stress: renderVisStress,
    maslow: renderVisMaslow,
    mps: renderVisMps,
    equilibrium: renderVisEquilibrium,
    comm: renderVisComm,
    leadership: renderVisLeadership,
    power: renderVisPower,
    conflict: renderVisConflict,
    span: renderVisSpan,
    schein: renderVisSchein,
    lewin: renderVisLewin,
    triple: renderVisTriple,
  };
  if (map[type]) map[type](el, titleEl);
}

// W1: OB Iceberg SVG + Luthans Manager Comparison
function renderVisLuthans(el, titleEl) {
  if (titleEl) titleEl.textContent = 'The OB Iceberg & Effective vs. Successful Managers';
  const profiles = {
    average: { label: 'Average Manager', note: 'Spends most time on routine traditional paperwork.', vals: [32, 29, 20, 19] },
    successful: { label: 'Successful (Promoted Fast)', note: 'Spends 48% networking to get promoted faster!', vals: [13, 28, 11, 48] },
    effective: { label: 'Effective (Best Team)', note: 'Spends 44% communicating & 26% developing people—happiest, strongest teams!', vals: [19, 44, 26, 11] },
  };
  const labels = ['Traditional (Paperwork)', 'Communication', 'HRM (People Care)', 'Networking'];
  const colors = ['#64748b', '#123c8c', '#059669', '#b88e28'];
  let mode = 'effective';

  el.innerHTML = `
    <div>
      <div class="rounded-2xl overflow-hidden border border-sky-200 bg-gradient-to-b from-sky-50 via-sky-100 to-[#0c2963] p-4 text-center">
        <svg viewBox="0 0 360 155" class="w-full max-w-sm mx-auto mb-2" aria-label="OB Iceberg Illustration">
          <rect x="0" y="0" width="360" height="68" fill="#e0f2fe" rx="10"/>
          <polygon points="180,10 132,68 228,68" fill="#ffffff" stroke="#93c5fd" stroke-width="2"/>
          <text x="180" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#123c8c">SMALL PART VISIBLE</text>
          <path d="M0,68 Q45,60 90,68 T180,68 T270,68 T360,68 L360,155 L0,155 Z" fill="#0c2963"/>
          <polygon points="132,68 228,68 286,142 180,150 74,142" fill="#1e4fae" opacity="0.9" stroke="#60a5fa" stroke-width="1.5"/>
          <text x="180" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#f1d27a">MOST IS HIDDEN</text>
          <text x="180" y="128" text-anchor="middle" font-size="12" fill="#dbeafe">Attitudes · Feelings · Norms</text>
        </svg>
        <div class="flex flex-wrap justify-center gap-1.5 pb-3 border-b border-dashed border-sky-300/60">
          <span class="px-2.5 py-0.5 rounded-full bg-white text-[#123c8c] text-xs font-semibold">Org Chart</span>
          <span class="px-2.5 py-0.5 rounded-full bg-white text-[#123c8c] text-xs font-semibold">Rules</span>
          <span class="px-2.5 py-0.5 rounded-full bg-white text-[#123c8c] text-xs font-semibold">Job Titles</span>
        </div>
        <div class="flex flex-wrap justify-center gap-1.5 pt-3">
          <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/25 text-xs">Trust</span>
          <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/25 text-xs">Stress</span>
          <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/25 text-xs">Habits</span>
          <span class="px-2.5 py-0.5 rounded-full bg-white/15 text-white border border-white/25 text-xs">Politics</span>
        </div>
      </div>
      <details class="ob-more mt-4"><summary>Also: effective vs. successful managers</summary>
      <div class="space-y-3 pt-3">
        <div class="flex flex-wrap gap-1.5">
          ${Object.entries(profiles).map(([k, v]) => `<button data-lmode="${k}" class="luth-btn px-3 py-1.5 rounded-xl text-xs font-semibold border transition">${v.label}</button>`).join('')}
        </div>
        <div id="luth-note" class="text-xs sm:text-sm text-slate-700 bg-blue-50/70 border border-blue-200/70 rounded-xl px-3.5 py-2"></div>
        <div id="luth-bars" class="space-y-2.5"></div>
        <p class="text-xs text-slate-400">Textbook data — Luthans’ study of 450+ managers (Robbins Exhibit 1.2)</p>
      </div></details>
    </div>
  `;

  function update() {
    const p = profiles[mode];
    el.querySelectorAll('.luth-btn').forEach(b => {
      const active = b.dataset.lmode === mode;
      b.className = `luth-btn px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${active ? 'bg-[#123c8c] text-white border-[#123c8c]' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}`;
    });
    document.getElementById('luth-note').textContent = p.note;
    document.getElementById('luth-bars').innerHTML = labels.map((lbl, i) => `
      <div class="space-y-1">
        <div class="flex justify-between text-xs font-medium text-slate-700"><span>${lbl}</span><span class="font-bold">${p.vals[i]}%</span></div>
        <div class="h-3.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full rounded-full transition-all duration-500" style="width:${p.vals[i]}%; background:${colors[i]}"></div></div>
      </div>
    `).join('');
  }
  el.querySelectorAll('.luth-btn').forEach(b => b.addEventListener('click', () => { mode = b.dataset.lmode; update(); }));
  update();
}

// W2: 4 Contributing Sciences + I → P → O Flow
function renderVisIpo(el, titleEl) {
  if (titleEl) titleEl.textContent = '4 Sciences Behind OB & The I → P → O Model';
  const levels = {
    individual: { title: 'Individual', i: 'Personality · Values', p: 'Motivation · Perception', o: 'Performance · Attitudes' },
    group: { title: 'Group', i: 'Roles · Structure', p: 'Leadership · Conflict', o: 'Cohesion · Synergy' },
    org: { title: 'Organisation', i: 'Structure · Culture', p: 'HR · Change', o: 'Productivity · Survival' },
  };
  let cur = 'individual';
  el.innerHTML = `
    <div class="flex flex-wrap gap-2 pt-1">
      ${Object.entries(levels).map(([k, v]) => `<button data-lv="${k}" class="ipo-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition">${v.title} Level</button>`).join('')}
    </div>
    <div id="ipo-flow" class="grid grid-cols-1 md:grid-cols-3 gap-3"></div>
    <details class="ob-more"><summary>Also: the 4 sciences behind OB</summary><div class="pt-3"><div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-200"><div class="text-xs font-bold text-blue-700 uppercase">1 Person</div><div class="font-bold text-sm text-[#13223b]">Psychology</div><div class="text-slate-600 mt-0.5">Mind, stress, learning</div></div>
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-xs font-bold text-emerald-700 uppercase">Pairs</div><div class="font-bold text-sm text-[#13223b]">Social Psych</div><div class="text-slate-600 mt-0.5">Influence &amp; trust</div></div>
      <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-xs font-bold text-amber-700 uppercase">Groups</div><div class="font-bold text-sm text-[#13223b]">Sociology</div><div class="text-slate-600 mt-0.5">Teams &amp; structure</div></div>
      <div class="p-3 rounded-xl bg-purple-50 border border-purple-200"><div class="text-xs font-bold text-purple-700 uppercase">Culture</div><div class="font-bold text-sm text-[#13223b]">Anthropology</div><div class="text-slate-600 mt-0.5">Values &amp; rituals</div></div>
    </div></div></details>
  `;
  function update() {
    const d = levels[cur];
    el.querySelectorAll('.ipo-btn').forEach(b => {
      const a = b.dataset.lv === cur;
      b.className = `ipo-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${a ? 'bg-[#123c8c] text-white border-[#123c8c]' : 'bg-slate-50 text-slate-700 border-slate-200'}`;
    });
    document.getElementById('ipo-flow').innerHTML = `
      <div class="rounded-2xl p-4 bg-blue-50 border border-blue-200"><div class="text-xs uppercase font-bold text-[#123c8c]">1. Inputs (Nouns)</div><div class="text-sm font-semibold text-[#13223b] mt-1">${d.i}</div></div>
      <div class="rounded-2xl p-4 bg-amber-50 border border-amber-200"><div class="text-xs uppercase font-bold text-amber-800">2. Processes (Verbs →)</div><div class="text-sm font-semibold text-[#13223b] mt-1">${d.p}</div></div>
      <div class="rounded-2xl p-4 bg-emerald-50 border border-emerald-200"><div class="text-xs uppercase font-bold text-emerald-800">3. Outcomes (Results →)</div><div class="text-sm font-semibold text-[#13223b] mt-1">${d.o}</div></div>
    `;
  }
  el.querySelectorAll('.ipo-btn').forEach(b => b.addEventListener('click', () => { cur = b.dataset.lv; update(); }));
  update();
}

// W3: Big Five (OCEAN) Sliders + Live Radar Chart
function renderVisOcean(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Build Your Big Five (OCEAN) Radar Chart';
  const vals = [78, 86, 62, 74, 34];
  const labels = ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism'];
  el.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
      <div class="space-y-2.5">
        ${labels.map((l, i) => `
          <div>
            <div class="flex justify-between text-xs font-semibold mb-1"><span>${l}${i === 1 ? ' (#1 Job Predictor)' : ''}</span><span id="ov-${i}" class="text-[#123c8c]">${vals[i]}%</span></div>
            <input type="range" min="0" max="100" value="${vals[i]}" data-oi="${i}" class="ocean-rng w-full accent-[#123c8c]" />
          </div>
        `).join('')}
        <div id="ocean-tip" class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-700"></div>
      </div>
      <div class="relative h-64 sm:h-72"><canvas id="ob-ocean-chart"></canvas></div>
    </div>
  `;
  const chart = typeof Chart !== 'undefined' ? new Chart(document.getElementById('ob-ocean-chart'), {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        data: [...vals],
        backgroundColor: 'rgba(18, 60, 140, 0.16)',
        borderColor: '#123c8c',
        pointBackgroundColor: '#b88e28',
        borderWidth: 2,
      }],
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { r: { min: 0, max: 100, ticks: { display: false } } }, plugins: { legend: { display: false } } },
  }) : null;
  if (chart) state.activeChart = chart;

  function tip() {
    const c = vals[1];
    document.getElementById('ocean-tip').innerHTML = c >= 75
      ? '<strong>Strong Delivery Profile:</strong> High Conscientiousness = organised, reliable, and top overall job performance!'
      : '<strong>Idea Builder:</strong> Pair your strengths with clear checklists and deadlines to hit peak output.';
  }
  tip();
  el.querySelectorAll('.ocean-rng').forEach(r => r.addEventListener('input', () => {
    const i = Number(r.dataset.oi);
    vals[i] = Number(r.value);
    document.getElementById(`ov-${i}`).textContent = `${vals[i]}%`;
    if (chart) { chart.data.datasets[0].data = [...vals]; chart.update(); }
    tip();
  }));
}

// W4: D-C-C Attribution Detective + Bias Traps
function renderVisAttribution(el, titleEl) {
  if (titleEl) titleEl.textContent = 'D-C-C Detective Test & Shortcut Traps';
  const s = { d: true, c: true, k: false };
  el.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div class="space-y-2.5">
        <div class="text-xs font-bold uppercase tracking-wider text-slate-500">Tap the 3 clues for a late teammate:</div>
        <button id="att-d" class="w-full p-3 rounded-xl border text-left transition"></button>
        <button id="att-c" class="w-full p-3 rounded-xl border text-left transition"></button>
        <button id="att-k" class="w-full p-3 rounded-xl border text-left transition"></button>
        <div id="att-result" class="p-3.5 rounded-2xl border text-xs sm:text-sm font-medium"></div>
      </div>
      <details class="ob-more"><summary>Also: 4 shortcut traps</summary><div class="grid grid-cols-2 gap-2.5 text-xs pt-3">
        <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><strong class="text-amber-900">Halo Effect</strong><p class="text-slate-600 mt-1">One good trait makes you assume everything about them is great.</p></div>
        <div class="p-3 rounded-xl bg-blue-50 border border-blue-200"><strong class="text-[#123c8c]">Selective Perception</strong><p class="text-slate-600 mt-1">Seeing only what fits your own interests or habits.</p></div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><strong class="text-emerald-900">Contrast Effect</strong><p class="text-slate-600 mt-1">Judging someone by comparing to the last person you saw.</p></div>
        <div class="p-3 rounded-xl bg-purple-50 border border-purple-200"><strong class="text-purple-900">Stereotyping</strong><p class="text-slate-600 mt-1">Judging one person using a label for their whole group.</p></div>
      </div></details>
    </div>
  `;
  function render() {
    document.getElementById('att-d').className = `w-full p-3 rounded-xl border text-left transition ${s.d ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`;
    document.getElementById('att-d').innerHTML = `<strong class="text-xs">1. Distinctiveness: ${s.d ? 'HIGH (Unusual)' : 'LOW (Always)'}</strong>`;
    document.getElementById('att-c').className = `w-full p-3 rounded-xl border text-left transition ${s.c ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`;
    document.getElementById('att-c').innerHTML = `<strong class="text-xs">2. Consensus: ${s.c ? 'HIGH (Everyone too)' : 'LOW (Only them)'}</strong>`;
    document.getElementById('att-k').className = `w-full p-3 rounded-xl border text-left transition ${!s.k ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'}`;
    document.getElementById('att-k').innerHTML = `<strong class="text-xs">3. Consistency: ${s.k ? 'HIGH (Happens often)' : 'LOW (Rare today)'}</strong>`;
    const ext = (s.d ? 1 : 0) + (s.c ? 1 : 0) + (!s.k ? 1 : 0) >= 2;
    const res = document.getElementById('att-result');
    res.className = `p-3.5 rounded-2xl border text-xs sm:text-sm ${ext ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-amber-50 border-amber-300 text-amber-950'}`;
    res.innerHTML = ext
      ? '<strong>EXTERNAL (The Situation):</strong> Probably the bus/traffic—not their character!'
      : '<strong>INTERNAL (The Person):</strong> Looks like a repeated personal habit.';
  }
  ['d', 'c', 'k'].forEach(k => document.getElementById(`att-${k}`).addEventListener('click', () => { s[k] = !s[k]; render(); }));
  render();
}

// W5: Stress Inverted-U Chart (Chart.js) + ABC Attitudes
function renderVisStress(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Stress–Performance Inverted-U Curve';
  el.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
      <div class="space-y-3">
        <div class="relative h-56"><canvas id="ob-stress-chart"></canvas></div>
        <div>
          <div class="flex justify-between text-xs font-semibold mb-1"><span>Stress Level (illustrative curve)</span><span id="st-lbl" class="text-[#123c8c]">Middle (Sweet Spot)</span></div>
          <input id="st-rng" type="range" min="0" max="100" step="5" value="50" class="w-full accent-[#123c8c]" />
        </div>
      </div>
      <details class="ob-more"><summary>Also: ABC of any attitude</summary><div class="space-y-3 text-xs pt-3">
        <div class="font-bold uppercase tracking-wider text-slate-500">ABC of Any Attitude</div>
        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><strong>A · Affect</strong><div class="text-slate-600 mt-1">How you FEEL</div></div>
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><strong>B · Behaviour</strong><div class="text-slate-600 mt-1">How you ACT</div></div>
          <div class="p-3 rounded-xl bg-blue-50 border border-blue-200"><strong>C · Cognition</strong><div class="text-slate-600 mt-1">What you THINK</div></div>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <strong class="text-[#123c8c]">Guitar String Rule:</strong> Too loose = flat boredom. Just right = peak focus (Eustress). Too tight = snap! (Burnout / Distress).
        </div>
      </div></details>
    </div>
  `;
  const xs = Array.from({ length: 21 }, (_, i) => i * 5);
  const ys = xs.map(x => Math.max(10, Math.round(98 - Math.pow((x - 50) / 5.4, 2))));
  const chart = typeof Chart !== 'undefined' ? new Chart(document.getElementById('ob-stress-chart'), {
    type: 'line',
    data: {
      labels: xs.map(x => `${x}%`),
      datasets: [
        { data: ys, borderColor: '#123c8c', backgroundColor: 'rgba(18,60,140,0.1)', fill: true, tension: 0.4, pointRadius: 0 },
        { data: xs.map((x, i) => x === 50 ? ys[i] : null), pointRadius: 8, pointBackgroundColor: '#b88e28', borderColor: '#b88e28', showLine: false },
      ],
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 110 } } },
  }) : null;
  if (chart) state.activeChart = chart;
  document.getElementById('st-rng').addEventListener('input', e => {
    const v = Number(e.target.value);
    const zone = v < 30 ? 'Boredom' : v <= 65 ? 'Sweet Spot (Eustress)' : 'Burnout (Distress)';
    document.getElementById('st-lbl').textContent = `${zone}`;
    if (chart) { chart.data.datasets[1].data = xs.map((x, i) => x === v ? ys[i] : null); chart.update(); }
  });
}

// W6: Maslow Pyramid + Herzberg Split
function renderVisMaslow(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Maslow’s Needs Pyramid & Herzberg’s Two-Factor Split';
  const tiers = [
    { name: '5. Self-Actualisation', w: '40%', c: '#123c8c', h: 'Motivator (Growth)', ex: 'Becoming your best self & creative mastery.' },
    { name: '4. Esteem', w: '56%', c: '#1d4ed8', h: 'Motivator (Praise)', ex: 'Respect, achievement & confidence.' },
    { name: '3. Social (Belonging)', w: '72%', c: '#0284c7', h: 'Bridge Need', ex: 'Friends, teamwork & feeling included.' },
    { name: '2. Safety & Security', w: '86%', c: '#0d9488', h: 'Hygiene Factor', ex: 'Safe campus, job security & clear rules.' },
    { name: '1. Physiological', w: '100%', c: '#b88e28', h: 'Hygiene Factor', ex: 'Food, water, rest & basic pay.' },
  ];
  el.innerHTML = `
    <div>
      <div class="flex flex-col items-center gap-1.5 max-w-xl mx-auto">
        ${tiers.map((t, i) => `<button data-mt="${i}" style="width:${t.w}; background:${t.c}" class="mas-b text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-sm hover:brightness-110 transition">${t.name}</button>`).join('')}
        <div id="mas-d" class="w-full mt-2 p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-slate-700 text-center">Tap any level. Pyramid widths are illustrative, not measured data.</div>
      </div>
      <details class="ob-more mt-4"><summary>Also: Herzberg — hygiene vs. motivators</summary>
      <div class="space-y-2.5 text-xs pt-3">
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Hygiene Factors (Fix the AC):</strong> Pay, safety, rules. Fixing them stops complaints — moves you to <em>Neutral</em>.</div>
        <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200"><strong class="text-emerald-900">Motivators (Earn the Trophy):</strong> Praise, growth, ownership. These spark real passion &amp; joy!</div>
      </div></details>
    </div>
  `;
  el.querySelectorAll('.mas-b').forEach(b => b.addEventListener('click', () => {
    const t = tiers[Number(b.dataset.mt)];
    document.getElementById('mas-d').innerHTML = `<strong>${t.name}</strong> · <span class="text-[#123c8c] font-semibold">${t.h}</span> — ${t.ex}`;
  }));
}

// W7: Live Vroom E × I × V & MPS Calculator
function renderVisMps(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Live Motivation Calculators (MPS & Vroom E×I×V)';
  el.innerHTML = `
    <div>
      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
        <div class="font-bold text-[#123c8c] uppercase tracking-wider">1. Job Characteristics (MPS)</div>
        <label class="block">Variety + Identity + Significance avg: <strong id="m-avg">7</strong>/10<input id="m-a" type="range" min="0" max="10" value="7" class="w-full accent-[#123c8c]"></label>
        <label class="block">Autonomy (×): <strong id="m-au">7</strong>/10<input id="m-b" type="range" min="0" max="10" value="7" class="w-full accent-[#b88e28]"></label>
        <label class="block">Feedback (×): <strong id="m-fb">7</strong>/10<input id="m-c" type="range" min="0" max="10" value="7" class="w-full accent-[#059669]"></label>
        <div id="m-res" class="text-center p-2.5 rounded-xl bg-white border border-blue-200 font-bold text-lg text-[#123c8c]">MPS = 343 / 1000</div>
      </div>
      <details class="ob-more mt-4"><summary>Also: Vroom — E × I × V</summary>
      <div class="p-4 rounded-2xl bg-gradient-to-br from-[#0c2963] to-[#123c8c] text-white space-y-2.5 text-xs mt-3">
        <div class="font-bold text-amber-300 uppercase tracking-wider">2. Vroom Expectancy (E × I × V)</div>
        <label class="block">Expectancy (Effort → Win): <strong id="v-e">0.8</strong><input id="ve" type="range" min="0" max="10" value="8" class="w-full accent-amber-400"></label>
        <label class="block">Instrumentality (Win → Prize): <strong id="v-i">0.8</strong><input id="vi" type="range" min="0" max="10" value="8" class="w-full accent-amber-400"></label>
        <label class="block">Valence (Want the Prize?): <strong id="v-v">0.9</strong><input id="vv" type="range" min="0" max="10" value="9" class="w-full accent-amber-400"></label>
        <div id="v-res" class="text-center p-2.5 rounded-xl bg-white/15 font-bold text-lg text-amber-300">Motivation = 58%</div>
      </div></details>
    </div>
  `;
  function updateMps() {
    const a = Number(document.getElementById('m-a').value);
    const b = Number(document.getElementById('m-b').value);
    const c = Number(document.getElementById('m-c').value);
    document.getElementById('m-avg').textContent = a;
    document.getElementById('m-au').textContent = b;
    document.getElementById('m-fb').textContent = c;
    document.getElementById('m-res').textContent = `MPS = ${a * b * c} / 1000${(b === 0 || c === 0) ? ' (ZERO!)' : ''}`;
  }
  function updateV() {
    const e = Number(document.getElementById('ve').value) / 10;
    const i = Number(document.getElementById('vi').value) / 10;
    const v = Number(document.getElementById('vv').value) / 10;
    document.getElementById('v-e').textContent = e.toFixed(1);
    document.getElementById('v-i').textContent = i.toFixed(1);
    document.getElementById('v-v').textContent = v.toFixed(1);
    document.getElementById('v-res').textContent = `Motivation = ${Math.round(e * i * v * 100)}%`;
  }
  ['m-a', 'm-b', 'm-c'].forEach(id => document.getElementById(id).addEventListener('input', updateMps));
  ['ve', 'vi', 'vv'].forEach(id => document.getElementById(id).addEventListener('input', updateV));
}

// W8: Tuckman 5-Stage Chart + Halfway Clock
function renderVisEquilibrium(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Tuckman’s 5 Stages & The Halfway Alarm Clock';
  el.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
      <div class="lg:col-span-7"><div class="relative h-56"><canvas id="ob-tuck-chart"></canvas></div><p class="text-xs text-slate-400 mt-1">Curve shape is illustrative, not measured data.</p></div>
      <div class="lg:col-span-5 space-y-2 text-xs">
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong class="text-[#123c8c]">1. Forming:</strong> Polite start, getting to know roles.</div>
        <div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200"><strong class="text-rose-800">2. Storming:</strong> Healthy debate over who leads!</div>
        <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200"><strong class="text-amber-800">3. Norming:</strong> Shared rules &amp; trust click in.</div>
        <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200"><strong class="text-emerald-800">4. Performing:</strong> Peak synergy — beats solo work!</div>
        <div class="p-2.5 rounded-xl bg-blue-50 border border-blue-200"><strong class="text-[#123c8c]">5. Adjourning:</strong> Wrap up &amp; celebrate results.</div>
      </div>
    </div>
  `;
  const chart = typeof Chart !== 'undefined' ? new Chart(document.getElementById('ob-tuck-chart'), {
    type: 'line',
    data: {
      labels: ['Forming', 'Storming', 'Norming', 'Performing', 'Adjourning'],
      datasets: [{ data: [42, 26, 66, 95, 58], borderColor: '#123c8c', backgroundColor: 'rgba(184,142,40,0.14)', fill: true, tension: 0.35, pointRadius: 6, pointBackgroundColor: '#b88e28' }],
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 105 } } },
  }) : null;
  if (chart) state.activeChart = chart;
}

// W9: Communication Noise Toggle Loop
function renderVisComm(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Interactive Communication Loop & Noise Barriers';
  const b = { filtering: false, overload: false, emotion: false, jargon: false };
  el.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        <span class="px-3 py-2 rounded-xl bg-[#123c8c] text-white">Sender</span>
        <span>→</span>
        <span id="cm-ch" class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900">Channel (Clear)</span>
        <span>→</span>
        <span id="cm-rx" class="px-3 py-2 rounded-xl bg-emerald-600 text-white">Receiver (100%)</span>
      </div>
      <div class="flex flex-wrap justify-center gap-2">
        ${[['filtering', 'Filtering'], ['overload', 'Info Overload'], ['emotion', 'Strong Emotion'], ['jargon', 'Jargon']].map(([k, lbl]) => `<button data-bk="${k}" class="cm-tog px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 bg-white transition">+ ${lbl}</button>`).join('')}
      </div>
      <div id="cm-msg" class="p-3 rounded-xl border text-xs sm:text-sm text-center"></div>
    </div>
  `;
  function paint() {
    const n = Object.values(b).filter(Boolean).length;
    const clarity = Math.max(12, 100 - n * 22);
    document.getElementById('cm-rx').textContent = `Receiver (${clarity}%)`;
    document.getElementById('cm-rx').className = `px-3 py-2 rounded-xl text-white ${clarity >= 80 ? 'bg-emerald-600' : clarity >= 50 ? 'bg-amber-600' : 'bg-rose-600'}`;
    document.getElementById('cm-ch').textContent = n ? `Channel (${n} Noise)` : 'Channel (Clear)';
    const msg = document.getElementById('cm-msg');
    msg.className = `p-3 rounded-xl border text-xs sm:text-sm text-center ${n === 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'}`;
    msg.textContent = n === 0
      ? 'Crystal clear! Original meaning reached the receiver accurately.'
      : `${n} barrier(s) dropped message clarity to ~${clarity}%. Ask for feedback to verify!`;
    el.querySelectorAll('.cm-tog').forEach(btn => {
      const on = b[btn.dataset.bk];
      btn.className = `cm-tog px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${on ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-700 border-slate-200'}`;
    });
  }
  el.querySelectorAll('.cm-tog').forEach(btn => btn.addEventListener('click', () => { b[btn.dataset.bk] = !b[btn.dataset.bk]; paint(); }));
  paint();
}

// W10: SLII Matcher + Blake & Mouton (9,9)
function renderVisLeadership(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Situational Leadership (SLII) & Team Management (9,9)';
  const stages = [
    { d: 'D1 · Beginner', style: 'S1 · Directing', how: 'Give clear step-by-step instructions.' },
    { d: 'D2 · Learner', style: 'S2 · Coaching', how: 'Guide the task AND encourage why it matters.' },
    { d: 'D3 · Capable', style: 'S3 · Supporting', how: 'Listen, praise, and decide together.' },
    { d: 'D4 · Expert', style: 'S4 · Delegating', how: 'Step back, trust them, let them own it.' },
  ];
  el.innerHTML = `
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
      ${stages.map((s, i) => `<button data-si="${i}" class="sl-btn p-3 rounded-xl border text-xs font-bold transition">${s.d}</button>`).join('')}
    </div>
    <div id="sl-out" class="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs sm:text-sm"></div>
  `;
  function show(i) {
    const s = stages[i];
    el.querySelectorAll('.sl-btn').forEach((b, idx) => {
      b.className = `sl-btn p-3 rounded-xl border text-xs font-bold transition ${idx === i ? 'bg-[#047857] text-white border-[#047857]' : 'bg-slate-50 text-[#13223b] border-slate-200'}`;
    });
    document.getElementById('sl-out').innerHTML = `<div class="font-display text-2xl font-bold text-[#13223b]">Use → ${s.style}</div><p class="text-slate-700 mt-1">${s.how} Best overall leaders balance <strong>9 Tasks + 9 People</strong>!</p><details class="ob-more mt-3"><summary>Also: Blake &amp; Mouton (9,9)</summary><p class="pt-2">High concern for <strong>tasks (9)</strong> + high concern for <strong>people (9)</strong> = team management, the strongest style on their grid.</p></details>`;
  }
  el.querySelectorAll('.sl-btn').forEach(b => b.addEventListener('click', () => show(Number(b.dataset.si))));
  show(0);
}

// W11: 5 Bases of Power Cards
function renderVisPower(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Formal vs. Personal Power (Chair vs. You)';
  const bases = [
    { type: 'Formal (Chair)', n: 'Legitimate', r: 'Compliance', d: 'From your official title.' },
    { type: 'Formal (Chair)', n: 'Reward', r: 'Compliance', d: 'Control over bonuses/perks.' },
    { type: 'Formal (Chair)', n: 'Coercive', r: 'Resistance', d: 'Fear & punishment.' },
    { type: 'Personal (You)', n: 'Expert', r: 'Commitment', d: 'Rare skill & knowledge.' },
    { type: 'Personal (You)', n: 'Referent', r: 'Commitment', d: 'Trust, respect & admiration.' },
  ];
  el.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
    ${bases.map(b => `
      <div class="p-3.5 rounded-2xl border ${b.type.startsWith('Personal') ? 'bg-blue-50 border-blue-200' : 'bg-slate-50 border-slate-200'} flex flex-col justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase ${b.type.startsWith('Personal') ? 'text-[#123c8c]' : 'text-slate-500'}">${b.type}</span>
          <div class="font-bold text-sm text-[#13223b] mt-0.5">${b.n}</div>
          <p class="text-xs text-slate-600 mt-1">${b.d}</p>
        </div>
        <div class="pt-2 border-t border-slate-200/70 text-xs font-bold ${b.r === 'Commitment' ? 'text-emerald-700' : b.r === 'Resistance' ? 'text-rose-600' : 'text-amber-700'}">→ ${b.r}</div>
      </div>
    `).join('')}
  </div>`;
}

// W12: Fixed Pie vs Bigger Pie SVG + Orange Story
function renderVisConflict(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Fixed Pie vs. Bigger Pie (Win–Win Negotiation)';
  el.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      <svg viewBox="0 0 360 118" class="w-full max-w-md mx-auto">
        <g transform="translate(82,54)">
          <circle r="38" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <path d="M0,0 L38,0 A38,38 0 0,1 -19,33 Z" fill="#f97316"/>
          <line x1="0" y1="0" x2="0" y2="-38" stroke="#b45309" stroke-width="2"/>
          <text x="0" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Fixed Pie (Fight)</text>
        </g>
        <text x="180" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#123c8c">VS</text>
        <g transform="translate(278,54)">
          <circle r="44" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
          <circle r="28" fill="#6ee7b7" stroke="#059669" stroke-width="1.5" stroke-dasharray="4 3"/>
          <text x="0" y="4" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">WIN–WIN</text>
          <text x="0" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Bigger Pie (Collaborate)</text>
        </g>
      </svg>
      <div class="space-y-2.5 text-xs sm:text-sm">
        <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><strong class="text-amber-900">Distributive (Fixed Pie):</strong> One person’s gain is the other’s loss.</div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><strong class="text-emerald-900">Integrative (Bigger Pie):</strong> Ask <em>WHY</em> — one sister gets 100% of the orange juice, the other gets 100% of the peel!</div>
      </div>
    </div>
  `;
}

// W13: 4 Org Design SVGs + Span of Control Calculator
function renderVisSpan(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Org Structure Blueprints & Span of Control';
  const designs = [
    { n: 'Simple', d: 'One captain directs 5 friends — super fast, zero paperwork.', svg: `<svg viewBox="0 0 240 110" class="w-full max-w-[220px]"><rect x="85" y="8" width="70" height="24" rx="6" fill="#123c8c"/><text x="120" y="24" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">Owner</text><line x1="120" y1="32" x2="40" y2="70" stroke="#94a3b8" stroke-width="2"/><line x1="120" y1="32" x2="120" y2="70" stroke="#94a3b8" stroke-width="2"/><line x1="120" y1="32" x2="200" y2="70" stroke="#94a3b8" stroke-width="2"/><circle cx="40" cy="80" r="13" fill="#dbeafe" stroke="#123c8c"/><circle cx="120" cy="80" r="13" fill="#dbeafe" stroke="#123c8c"/><circle cx="200" cy="80" r="13" fill="#dbeafe" stroke="#123c8c"/></svg>` },
    { n: 'Bureaucracy', d: 'Clear rules, layers, and departments — reliable at big scale.', svg: `<svg viewBox="0 0 240 110" class="w-full max-w-[220px]"><rect x="85" y="6" width="70" height="20" rx="4" fill="#123c8c"/><text x="120" y="20" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">CEO</text><line x1="120" y1="26" x2="60" y2="46" stroke="#94a3b8"/><line x1="120" y1="26" x2="180" y2="46" stroke="#94a3b8"/><rect x="26" y="46" width="68" height="20" rx="4" fill="#b88e28"/><text x="60" y="60" text-anchor="middle" font-size="12" fill="#fff">Ops</text><rect x="146" y="46" width="68" height="20" rx="4" fill="#b88e28"/><text x="180" y="60" text-anchor="middle" font-size="12" fill="#fff">Finance</text><rect x="26" y="80" width="28" height="16" rx="3" fill="#e2e8f0"/><rect x="66" y="80" width="28" height="16" rx="3" fill="#e2e8f0"/><rect x="146" y="80" width="28" height="16" rx="3" fill="#e2e8f0"/><rect x="186" y="80" width="28" height="16" rx="3" fill="#e2e8f0"/></svg>` },
    { n: 'Matrix', d: 'Dual bosses (functional + project) — flexible teamwork.', svg: `<svg viewBox="0 0 240 110" class="w-full max-w-[220px]"><rect x="76" y="6" width="44" height="18" rx="4" fill="#123c8c"/><text x="98" y="19" text-anchor="middle" font-size="12" fill="#fff">Design</text><rect x="136" y="6" width="44" height="18" rx="4" fill="#123c8c"/><text x="158" y="19" text-anchor="middle" font-size="12" fill="#fff">Tech</text><rect x="12" y="42" width="44" height="18" rx="4" fill="#b88e28"/><text x="34" y="55" text-anchor="middle" font-size="12" fill="#fff">App A</text><rect x="12" y="76" width="44" height="18" rx="4" fill="#b88e28"/><text x="34" y="89" text-anchor="middle" font-size="12" fill="#fff">App B</text><line x1="98" y1="24" x2="98" y2="92" stroke="#123c8c" stroke-dasharray="3 2"/><line x1="158" y1="24" x2="158" y2="92" stroke="#123c8c" stroke-dasharray="3 2"/><line x1="56" y1="51" x2="188" y2="51" stroke="#b88e28" stroke-dasharray="3 2"/><line x1="56" y1="85" x2="188" y2="85" stroke="#b88e28" stroke-dasharray="3 2"/><circle cx="98" cy="51" r="7" fill="#059669"/><circle cx="158" cy="51" r="7" fill="#059669"/><circle cx="98" cy="85" r="7" fill="#059669"/><circle cx="158" cy="85" r="7" fill="#059669"/></svg>` },
    { n: 'Virtual', d: 'Tiny core team that outsources the rest through partners.', svg: `<svg viewBox="0 0 240 110" class="w-full max-w-[220px]"><circle cx="120" cy="55" r="22" fill="#123c8c"/><text x="120" y="59" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">CORE</text><line x1="98" y1="55" x2="40" y2="28" stroke="#b88e28" stroke-dasharray="4 3" stroke-width="2"/><line x1="142" y1="55" x2="200" y2="28" stroke="#b88e28" stroke-dasharray="4 3" stroke-width="2"/><line x1="98" y1="55" x2="40" y2="86" stroke="#b88e28" stroke-dasharray="4 3" stroke-width="2"/><line x1="142" y1="55" x2="200" y2="86" stroke="#b88e28" stroke-dasharray="4 3" stroke-width="2"/><circle cx="40" cy="28" r="14" fill="#fef3c7" stroke="#b88e28"/><circle cx="200" cy="28" r="14" fill="#fef3c7" stroke="#b88e28"/><circle cx="40" cy="86" r="14" fill="#fef3c7" stroke="#b88e28"/><circle cx="200" cy="86" r="14" fill="#fef3c7" stroke="#b88e28"/></svg>` },
  ];
  el.innerHTML = `
    <div class="flex flex-wrap gap-2">
      ${designs.map((d, i) => `<button data-od="${i}" class="od-btn px-3 py-1.5 rounded-xl text-xs font-bold border transition">${d.n}</button>`).join('')}
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      <div id="od-svg" class="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center min-h-[125px]"></div>
      <div class="space-y-2 text-xs sm:text-sm">
        <div id="od-desc" class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-slate-700"></div>
        <details class="ob-more"><summary>Also: span of control, in numbers</summary><div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs mt-3"><strong>Span of Control Proof:</strong> For 4,096 workers → Span 4 needs <strong>1,365 managers</strong> (7 levels), vs. Span 8 needs only <strong>585 managers</strong> (5 levels)!</div></details>
      </div>
    </div>
  `;
  function show(i) {
    el.querySelectorAll('.od-btn').forEach((b, idx) => {
      b.className = `od-btn px-3 py-1.5 rounded-xl text-xs font-bold border transition ${idx === i ? 'bg-[#123c8c] text-white border-[#123c8c]' : 'bg-white text-slate-700 border-slate-200'}`;
    });
    document.getElementById('od-svg').innerHTML = designs[i].svg;
    document.getElementById('od-desc').innerHTML = `<strong>${designs[i].n} Design:</strong> ${designs[i].d}`;
  }
  el.querySelectorAll('.od-btn').forEach(b => b.addEventListener('click', () => show(Number(b.dataset.od))));
  show(2);
}

// W14: Schein's Culture Onion SVG
function renderVisSchein(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Schein’s 3-Layer Culture Onion';
  el.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
      <svg viewBox="0 0 280 155" class="w-full max-w-[270px] mx-auto">
        <ellipse cx="140" cy="78" rx="132" ry="70" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="140" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">1. ARTIFACTS (Visible)</text>
        <ellipse cx="140" cy="84" rx="96" ry="50" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="140" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. ESPOUSED VALUES</text>
        <ellipse cx="140" cy="92" rx="58" ry="30" fill="#123c8c"/>
        <text x="140" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#f1d27a">3. ASSUMPTIONS</text>
        <text x="140" y="102" text-anchor="middle" font-size="12" fill="#dbeafe">(Deepest Core)</text>
      </svg>
      <div class="grid grid-cols-2 gap-2.5 text-xs">
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><strong class="text-[#123c8c]">Stories</strong><p class="text-slate-600 mt-1">Founder legends &amp; wins.</p></div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><strong class="text-[#123c8c]">Rituals</strong><p class="text-slate-600 mt-1">Weekly traditions &amp; awards.</p></div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><strong class="text-[#123c8c]">Symbols</strong><p class="text-slate-600 mt-1">Dress, desks &amp; office perks.</p></div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><strong class="text-[#123c8c]">Language</strong><p class="text-slate-600 mt-1">Shared terms &amp; slogans.</p></div>
      </div>
    </div>
  `;
}

// W15: Lewin's Ice Cube + Force Field Bar Chart (Chart.js)
function renderVisLewin(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Lewin’s 3 Steps & Force Field Analysis';
  el.innerHTML = `
    <div class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
        <div class="p-3.5 rounded-2xl bg-sky-50 border border-sky-200"><div class="text-lg">🔥</div><div class="font-display text-xl font-bold text-sky-900">1. Unfreeze</div><p class="text-xs text-slate-600">Melt old habits first.</p></div>
        <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-300"><div class="text-lg">💧</div><div class="font-display text-xl font-bold text-amber-900">2. Move</div><p class="text-xs text-slate-600">Shape the new workflow.</p></div>
        <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200"><div class="text-lg">❄️</div><div class="font-display text-xl font-bold text-emerald-900">3. Refreeze</div><p class="text-xs text-slate-600">Lock it in permanently.</p></div>
      </div>
      <details class="ob-more"><summary>Also: force field — push vs. pull</summary><div class="relative h-48 mt-3"><canvas id="ob-force-chart"></canvas></div><p class="text-xs text-slate-400">Bar lengths are illustrative examples, not measured data.</p></details>
    </div>
  `;
  const chart = typeof Chart !== 'undefined' ? new Chart(document.getElementById('ob-force-chart'), {
    type: 'bar',
    data: {
      labels: ['New Tech', 'Competition', 'Vision', 'Habit', 'Fear', 'Insecurity'],
      datasets: [{ data: [85, 72, 68, -60, -52, -45], backgroundColor: ['#123c8c', '#123c8c', '#123c8c', '#b88e28', '#b88e28', '#b88e28'], borderRadius: 6 }],
    },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { min: -100, max: 100 } } },
  }) : null;
  if (chart) state.activeChart = chart;
}

// W16: Triple Bottom Line + Carroll's CSR Pyramid
function renderVisTriple(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Modern OB Pillars & Carroll’s CSR Pyramid';
  el.innerHTML = `
    <div>
      <div class="space-y-2 text-xs">
        <div class="p-3 rounded-xl bg-blue-50 border border-blue-200"><strong class="text-[#123c8c]">People (Diversity &amp; Respect):</strong> Surface (age, gender) + Deep (values, ideas).</div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><strong class="text-emerald-900">Planet (Sustainability):</strong> Clean energy, less waste, long-term care.</div>
        <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><strong class="text-amber-900">Profit (Ethics):</strong> Honest financial strength &amp; fair pay.</div>
      </div>
      <details class="ob-more mt-4"><summary>Also: Carroll’s CSR pyramid</summary><div class="flex flex-col items-center gap-1.5 text-center text-xs font-bold pt-3 max-w-xl mx-auto">
        <div class="w-2/5 py-2 px-2 rounded-xl bg-[#b88e28] text-white">Philanthropic (Help society)</div>
        <div class="w-3/5 py-2 px-2 rounded-xl bg-[#123c8c] text-white">Ethical (Do what’s right)</div>
        <div class="w-4/5 py-2 px-2 rounded-xl bg-sky-700 text-white">Legal (Obey laws)</div>
        <div class="w-full py-2 px-2 rounded-xl bg-slate-800 text-white">Economic (Stay profitable)</div>
      </div></details>
    </div>
  `;
}
