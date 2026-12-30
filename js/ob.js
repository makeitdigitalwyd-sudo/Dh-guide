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

// ---- One-look exam card + shared lab styles (injected once) ----
// Anchors below restate ONLY this week's existing terms / memory hook /
// ELI10 cheat line in ob-data.js. No new facts, no new numbers.
const OB_ONE_LOOK = {
  1: [['🧊', 'Iceberg', 'Hidden attitudes, trust & norms beat visible rules'], ['👔', 'Effective managers', '44% communication (Luthans, textbook)'], ['🤝', 'Successful managers', '48% networking — promoted fastest'], ['🔁', 'POLC', 'Plan · Organise · Lead · Control']],
  2: [['🧠', '4 sciences', 'Psychology · Social Psych · Sociology · Anthropology'], ['📥', 'Inputs = nouns', 'Personality, roles, structure, culture'], ['⚙️', 'Processes = verbs', 'Motivation, communication, leadership'], ['🎯', 'Outcomes = results', 'Performance, cohesion, survival'], ['🤷', 'Contingency', '“It depends” — no absolutes']],
  3: [['🌊', 'OCEAN', 'Openness · Conscientiousness · Extraversion · Agreeableness · Neuroticism'], ['🎯', '#1 predictor', 'Conscientiousness → job performance'], ['🎭', 'Dark Triad', 'Machiavellianism · Narcissism · Psychopathy'], ['🧭', 'Values', 'Terminal = destination · Instrumental = road']],
  4: [['🕶️', 'Perception', 'We act on what we think is real'], ['🔍', 'D-C-C test', 'Distinctiveness · Consensus · Consistency'], ['👼', 'Halo / horns', 'One trait colours the whole person'], ['🛑', 'Satisficing', 'Bounded rationality picks “good enough”']],
  5: [['⚡', 'Emotion vs mood', 'Flash of lightning vs day’s weather'], ['🔤', 'ABC attitude', 'Affect feel · Behaviour act · Cognition think'], ['🎸', 'Stress curve', 'Middle = eustress · overload = distress'], ['🚪', 'EVLN', 'Exit · Voice · Loyalty · Neglect']],
  6: [['🪜', 'Maslow 5', 'Physiological → Safety → Social → Esteem → Self-actualisation'], ['🧹', 'Hygiene', 'Pay & safety stop dissatisfaction only'], ['🏆', 'Motivators', 'Praise & growth create satisfaction'], ['3️⃣', 'McClelland', 'nAch excel · nPow influence · nAff friends']],
  7: [['⛓️', 'Vroom E×I×V', 'Any link zero → motivation zero'], ['🧮', 'MPS', 'Avg(Variety, Identity, Significance) × Autonomy × Feedback'], ['⚖️', '3 justices', 'Distributive · Procedural · Interactional'], ['🎯', 'Goals', 'Specific + challenging + feedback']],
  8: [['👥', 'Group vs team', 'Group = sum · Team = synergy, more than the sum'], ['🌊', 'Tuckman 5', 'Forming → Storming → Norming → Performing → Adjourning'], ['⏰', 'Halfway alarm', 'Temporary groups wake up at 50% of time'], ['🐌', 'Watch out', 'Social loafing & groupthink']],
  9: [['🔁', 'The loop', 'Sender → Encode → Channel → Decode → Receiver → Feedback'], ['📢', 'Noise', 'Filtering, overload, emotion, jargon twist meaning'], ['📶', 'Richness ladder', 'Reports leanest → face-to-face richest'], ['🍇', 'Grapevine', 'Fast, informal rumour network']],
  10: [['🎛️', 'Two concerns', 'Task focus vs people focus'], ['9️⃣', 'Blake & Mouton', '(9,9) team management = both high'], ['🧭', 'SLII match', 'D1 Directing → D2 Coaching → D3 Supporting → D4 Delegating'], ['✨', 'Transformational', 'The 4 I’s inspire beyond rewards']],
  11: [['🪑', 'Formal = chair', 'Legitimate · Reward · Coercive → compliance'], ['🧠', 'Personal = you', 'Expert · Referent → commitment'], ['💧', 'Dependence', 'Important · Scarce · Non-substitutable'], ['🕊️', 'Tactics', 'Soft persuasion beats hard pressure']],
  12: [['🍊', 'Orange story', 'Ask WHY (interests), not WHAT (positions)'], ['📐', 'Two conflicts', 'Task debate can help · relationship anger hurts'], ['✋', '5 styles', 'Compete · Collaborate · Compromise · Avoid · Accommodate'], ['🛟', 'BATNA', 'Your best backup if you walk away']],
  13: [['🦴', '7 elements', 'Specialisation to boundary spanning'], ['👑', 'Matrix', 'Two bosses — breaks unity of command'], ['↔️', 'Span of control', '4,096 workers: span 4 → 1,365 managers · span 8 → 585'], ['🏦', 'Two models', 'Mechanistic strict & tall · Organic flat & loose']],
  14: [['🧅', 'Schein 3 layers', 'Artefacts → Espoused values → Basic assumptions (hardest to change)'], ['🎭', '4 culture types', 'Clan · Adhocracy · Hierarchy · Market'], ['🌱', 'Socialisation', 'Pre-arrival → Encounter → Metamorphosis'], ['📖', 'Learn it via', 'Stories · Rituals · Symbols · Language']],
  15: [['🧊', 'Lewin 3 steps', 'Unfreeze → Move → Refreeze'], ['🌍', 'PESTEL', 'Political · Economic · Social · Tech · Environmental · Legal'], ['⚖️', 'Force field', 'Driving forces push · restraining forces pull back'], ['🤝', 'Beat resistance', 'Educate, involve, support — coercion last']],
  16: [['🎨', 'Diversity iceberg', 'Surface visible traits · deep values & thinking'], ['⚖️', 'Work–life balance', 'Boundaries against always-on burnout'], ['🔭', '3 ethical lenses', 'Utilitarian · Rights · Justice'], ['🌍', 'Triple bottom line', 'People · Planet · Profit']],
};

function obEnsureStyles() {
  if (document.getElementById('obx-styles')) return;
  const s = document.createElement('style');
  s.id = 'obx-styles';
  s.textContent = `
  .obx-chip{min-height:44px;padding:8px 14px;border-radius:14px;border:1px solid #cbd5e1;background:#fff;font-size:13px;font-weight:700;color:#334155;cursor:pointer;touch-action:manipulation}
  .obx-chip[aria-pressed="true"],.obx-chip.obx-on{background:#123c8c;color:#fff;border-color:#123c8c}
  .obx-out{border-radius:16px;padding:12px 14px;font-size:14px;line-height:1.5;border:1px solid #bfdbfe;background:#eff6ff;color:#1e3a5f}
  .obx-scene{position:relative;border-radius:20px;overflow:hidden;border:1px solid #e2e8f0}
  .obx-actor{transition:left .7s cubic-bezier(.34,1.3,.5,1),transform .7s ease,opacity .5s ease}
  .obx-fade{transition:opacity .5s ease,filter .5s ease,transform .5s ease}
  .obx-anchor{display:flex;gap:10px;align-items:flex-start;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:10px 12px}
  .obx-range{width:100%;height:36px;accent-color:#123c8c;touch-action:pan-y}
  @media (prefers-reduced-motion:reduce){.obx-actor,.obx-fade,.obx-scene *{transition:none!important;animation:none!important}}`;
  document.head.appendChild(s);
}

// ONE LOOK before the exam: key picture + 4 anchors + one line.
function obOneLookHTML(data, eli) {
  const anchors = OB_ONE_LOOK[data.week] || [];
  const line = eli ? eli.cheat : data.memoryHook;
  return `
  <section aria-label="One-look exam summary" class="rounded-3xl p-5 sm:p-6 text-white shadow-md relative overflow-hidden" style="background:linear-gradient(135deg,${data.accent},#0c2963)">
    <div class="flex items-center gap-4">
      <div class="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/15 border border-white/30 flex items-center justify-center text-5xl sm:text-6xl" aria-hidden="true">${eli ? eli.emoji : '🎯'}</div>
      <div class="min-w-0">
        <div class="text-xs uppercase tracking-widest font-bold text-amber-300">👁 One look · whole week</div>
        <div class="font-display text-2xl sm:text-3xl font-bold leading-tight">${eli ? eli.tag : data.title}</div>
        <p class="text-sm text-blue-100 mt-1">${data.memoryHook}</p>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
      ${anchors.map(a => `<div class="obx-anchor"><span class="text-2xl shrink-0" aria-hidden="true">${a[0]}</span><span class="text-sm leading-snug"><strong class="block text-[15px]">${a[1]}</strong><span class="text-blue-100">${a[2]}</span></span></div>`).join('')}
    </div>
    <p class="font-display text-xl sm:text-2xl leading-snug mt-4 pt-3 border-t border-white/25">★ ${line}</p>
  </section>`;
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
  obEnsureStyles();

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

      ${obOneLookHTML(data, eli)}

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

// W2: I → P → O conveyor — packet travels Inputs → Processes → Outcomes
function renderVisIpo(el, titleEl) {
  if (titleEl) titleEl.textContent = '4 Sciences Behind OB & The I → P → O Model';
  const levels = {
    individual: { title: 'Individual', i: 'Personality · Values', p: 'Motivation · Perception', o: 'Performance · Attitudes' },
    group: { title: 'Group', i: 'Roles · Structure', p: 'Leadership · Conflict', o: 'Cohesion · Synergy' },
    org: { title: 'Organisation', i: 'Structure · Culture', p: 'HR · Change', o: 'Productivity · Survival' },
  };
  let cur = 'individual', step = 0, timer = null;
  el.innerHTML = `
    <div class="flex flex-wrap gap-2">${Object.entries(levels).map(([k, v]) => `<button data-lv="${k}" class="ipo-btn obx-chip" aria-pressed="${k === cur}">${v.title} level</button>`).join('')}
      <button id="ipo-play" class="obx-chip obx-on">▶ Send it through</button></div>
    <div class="relative pt-7">
      <div id="ipo-packet" class="obx-actor absolute top-0 text-2xl" style="left:8%" aria-hidden="true">📦</div>
      <div id="ipo-flow" class="grid grid-cols-3 gap-2 sm:gap-3"></div>
    </div>
    <div id="ipo-out" class="obx-out" aria-live="polite"></div>
    <details class="ob-more"><summary>Also: the 4 sciences behind OB</summary><div class="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
      <div class="p-3 rounded-xl bg-blue-50 border border-blue-200"><div class="font-bold text-blue-700 uppercase">1 person</div><div class="font-bold text-sm">Psychology</div><div class="text-slate-600">Mind, stress, learning</div></div>
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="font-bold text-emerald-700 uppercase">Pairs</div><div class="font-bold text-sm">Social Psych</div><div class="text-slate-600">Influence &amp; trust</div></div>
      <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="font-bold text-amber-700 uppercase">Groups</div><div class="font-bold text-sm">Sociology</div><div class="text-slate-600">Teams &amp; structure</div></div>
      <div class="p-3 rounded-xl bg-purple-50 border border-purple-200"><div class="font-bold text-purple-700 uppercase">Culture</div><div class="font-bold text-sm">Anthropology</div><div class="text-slate-600">Values &amp; rituals</div></div>
    </div></details>`;
  const boxes = () => {
    const d = levels[cur];
    const cols = [['1 · INPUTS', 'nouns — what you start with', d.i, '#eff6ff', '#123c8c'], ['2 · PROCESSES', 'verbs — what people do', d.p, '#fffbeb', '#92400e'], ['3 · OUTCOMES', 'results — what you get', d.o, '#ecfdf5', '#065f46']];
    document.getElementById('ipo-flow').innerHTML = cols.map((c, i) => `
      <button data-ipo-step="${i}" aria-pressed="${i === step}" class="obx-fade text-left rounded-2xl p-3 sm:p-4 border-2" style="background:${c[3]};border-color:${i === step ? c[4] : '#e2e8f0'};opacity:${i === step ? 1 : .62}">
        <div class="text-[11px] sm:text-xs uppercase font-bold" style="color:${c[4]}">${c[0]}</div>
        <div class="text-[11px] text-slate-500">${c[1]}</div>
        <div class="text-sm sm:text-base font-bold text-[#13223b] mt-1">${c[2]}</div>
      </button>`).join('');
    el.querySelectorAll('[data-ipo-step]').forEach(b => b.addEventListener('click', () => show(Number(b.dataset.ipoStep))));
    const names = ['Inputs are the NOUNS you start with.', 'Processes are the VERBS — actions that transform inputs.', 'Outcomes are the RESULTS. Change a process, change the result!'];
    document.getElementById('ipo-out').innerHTML = `<strong>${levels[cur].title} level:</strong> ${names[step]} <span class="text-slate-500">Remember contingency: X leads to Y only under situation Z.</span>`;
    document.getElementById('ipo-packet').style.left = ['8%', '46%', '84%'][step];
    el.querySelectorAll('.ipo-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lv === cur)));
  };
  function show(i) { step = i; boxes(); }
  el.querySelectorAll('.ipo-btn').forEach(b => b.addEventListener('click', () => { cur = b.dataset.lv; show(0); }));
  document.getElementById('ipo-play').addEventListener('click', e => {
    if (timer) { clearInterval(timer); timer = null; e.target.textContent = '▶ Send it through'; return; }
    show(0); e.target.textContent = '⏸ Pause';
    timer = setInterval(() => { if (step >= 2) { clearInterval(timer); timer = null; e.target.textContent = '▶ Send it through'; } else show(step + 1); }, 1100);
  });
  boxes();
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
        <details class="ob-more"><summary>Also: values compass &amp; Dark Triad</summary>
          <div class="pt-3 space-y-2 text-xs">
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">🧭 <strong>Terminal values</strong> = destination (peace, success) · <strong>Instrumental</strong> = road (kindness, discipline)</div>
            <div class="p-3 rounded-xl bg-slate-800 text-white">🎭 <strong>Dark Triad:</strong> Machiavellianism (manipulative) · Narcissism (arrogant) · Psychopathy (no remorse)</div>
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">MBTI = 16 boxes, popular for self-awareness · Big Five = stronger science</div>
          </div></details>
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
    const score = (s.d ? 1 : 0) + (s.c ? 1 : 0) + (!s.k ? 1 : 0);
    const scale = `<div class="mt-2.5"><div class="flex justify-between text-[11px] font-bold"><span>🧍 PERSON</span><span>${score}/3 clues → situation</span><span>SITUATION 🚌</span></div><div class="relative h-3 rounded-full mt-1" style="background:linear-gradient(90deg,#f59e0b,#e2e8f0,#059669)"><div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-[3px] border-[#13223b] obx-actor" style="left:${[8,38,68,94][score]}%"></div></div></div>`;
    res.innerHTML = (ext
      ? '<strong>EXTERNAL (The Situation):</strong> Probably the bus/traffic—not their character!'
      : '<strong>INTERNAL (The Person):</strong> Looks like a repeated personal habit.') + scale;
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
          <div class="flex justify-between text-[11px] font-bold"><span class="text-slate-500">🎸 too loose<br>Boredom</span><span class="text-emerald-700 text-center">🎵 just right<br>Eustress = peak</span><span class="text-rose-600 text-right">💥 too tight<br>Distress / burnout</span></div>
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
        <button id="mas-lock" class="obx-chip mt-2" aria-pressed="false">🍽 Take away food &amp; safety…</button>
      </div>
      <details class="ob-more mt-4"><summary>Also: Herzberg — hygiene vs. motivators</summary>
      <div class="space-y-2.5 text-xs pt-3">
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200"><strong>Hygiene Factors (Fix the AC):</strong> Pay, safety, rules. Fixing them stops complaints — moves you to <em>Neutral</em>.</div>
        <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200"><strong class="text-emerald-900">Motivators (Earn the Trophy):</strong> Praise, growth, ownership. These spark real passion &amp; joy!</div>
      </div></details>
    </div>
  `;
  document.getElementById('mas-lock').addEventListener('click', e => {
    const locked = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', String(locked));
    e.currentTarget.textContent = locked ? '🍽 Give food & safety back' : '🍽 Take away food & safety…';
    el.querySelectorAll('.mas-b').forEach((b, i) => { b.style.opacity = locked && i < 3 ? .3 : 1; b.style.filter = locked && i < 3 ? 'grayscale(1)' : 'none'; });
    document.getElementById('mas-d').innerHTML = locked
      ? '🔒 <strong>Base unmet:</strong> hungry or unsafe, nobody chases trophies — lower needs unlock the floors above.'
      : '✅ Base secure again — esteem and growth switch back on.';
  });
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
    const zero = e === 0 ? 'Expectancy' : i === 0 ? 'Instrumentality' : v === 0 ? 'Valence' : null;
    document.getElementById('v-res').textContent = zero ? `⛓️‍💥 ${zero} = 0 → Motivation = 0%` : `Motivation = ${Math.round(e * i * v * 100)}%`;
  }
  ['m-a', 'm-b', 'm-c'].forEach(id => document.getElementById(id).addEventListener('input', updateMps));
  ['ve', 'vi', 'vv'].forEach(id => document.getElementById(id).addEventListener('input', updateV));
}

// W8: Tuckman journey scrubber + halfway alarm + group-vs-team synergy
function renderVisEquilibrium(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Tuckman’s 5 Stages & The Halfway Alarm Clock';
  const stages = [
    ['1 · Forming', '🛗', 'Polite start — strangers in an elevator, learning roles.', 42],
    ['2 · Storming', '🌊', 'Healthy debate over who steers. Conflict here is normal!', 26],
    ['3 · Norming', '🤝', 'Shared rules & trust click in. Roles settle.', 66],
    ['4 · Performing', '🚣', 'Peak synergy — one rowing team beats five solo rowers.', 95],
    ['5 · Adjourning', '🎉', 'Wrap up, celebrate results, say goodbye.', 58],
  ];
  let cur = 0, team = true, timer = null;
  el.innerHTML = `
    <div class="obx-scene bg-gradient-to-b from-sky-50 to-emerald-50 p-4">
      <svg viewBox="0 0 360 120" class="w-full" role="img" aria-label="Team performance curve across the five stages (illustrative shape)">
        <path d="M20,86 L105,104 L190,58 L275,24 L340,68" fill="none" stroke="#123c8c" stroke-width="3" stroke-linecap="round"/>
        ${stages.map((s, i) => `<circle data-tuck-dot="${i}" cx="${[20, 105, 190, 275, 340][i]}" cy="${[86, 104, 58, 24, 68][i]}" r="7" fill="#fff" stroke="#b88e28" stroke-width="3"/>`).join('')}
        <text x="20" y="118" font-size="11" fill="#475569">Forming</text><text x="82" y="118" font-size="11" fill="#475569">Storming</text>
        <text x="168" y="118" font-size="11" fill="#475569">Norming</text><text x="248" y="118" font-size="11" fill="#475569">Performing</text><text x="312" y="118" font-size="11" fill="#475569">Adjourning</text>
      </svg>
      <div class="text-center text-5xl py-1" id="tuck-emoji" aria-hidden="true">🛗</div>
      <div id="tuck-out" class="obx-out text-center" aria-live="polite"></div>
      <p class="text-[11px] text-slate-400 mt-1 text-center">Curve shape is illustrative, not measured data.</p>
    </div>
    <div class="flex items-center gap-3">
      <button id="tuck-play" class="obx-chip obx-on shrink-0">▶ Play journey</button>
      <input id="tuck-range" type="range" min="0" max="4" step="1" value="0" class="obx-range flex-1" aria-label="Scrub team stages">
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <button id="tuck-half" class="text-left p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-sm" aria-pressed="false">⏰ <strong>Halfway alarm:</strong> tap to see the temporary-group wake-up</button>
      <button id="tuck-syn" class="text-left p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-sm" aria-pressed="true"></button>
    </div>`;
  function show(i) {
    cur = i;
    document.getElementById('tuck-range').value = i;
    document.getElementById('tuck-emoji').textContent = stages[i][1];
    document.getElementById('tuck-out').innerHTML = `<strong class="text-base">${stages[i][0]}</strong><br>${stages[i][2]}`;
    el.querySelectorAll('[data-tuck-dot]').forEach((d, j) => { d.setAttribute('fill', j === i ? '#b88e28' : '#fff'); d.setAttribute('r', j === i ? 10 : 7); });
  }
  function synergy() {
    const b = document.getElementById('tuck-syn');
    b.setAttribute('aria-pressed', String(team));
    b.innerHTML = team
      ? '🚣 <strong>Work TEAM:</strong> 1+1+1+1 = <strong>6</strong> — synergy, more than the sum <span class="text-slate-500">(tap for group)</span>'
      : '🛗 <strong>Work GROUP:</strong> 1+1+1+1 = <strong>4</strong> — just solo scores added <span class="text-slate-500">(tap for team)</span>';
  }
  document.getElementById('tuck-range').addEventListener('input', e => show(Number(e.target.value)));
  document.getElementById('tuck-syn').addEventListener('click', () => { team = !team; synergy(); });
  document.getElementById('tuck-half').addEventListener('click', e => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', String(on));
    e.currentTarget.innerHTML = on
      ? '⏰ <strong>50% of time gone → ALARM!</strong> Punctuated equilibrium: cruise, wake up exactly halfway, change strategy, sprint to finish.'
      : '⏰ <strong>Halfway alarm:</strong> tap to see the temporary-group wake-up';
    if (on) show(2);
  });
  document.getElementById('tuck-play').addEventListener('click', e => {
    if (timer) { clearInterval(timer); timer = null; e.target.textContent = '▶ Play journey'; return; }
    show(0); e.target.textContent = '⏸ Pause';
    timer = setInterval(() => { if (cur >= 4) { clearInterval(timer); timer = null; e.target.textContent = '▶ Play journey'; } else show(cur + 1); }, 1300);
  });
  show(0); synergy();
}


// W9: Whisper game — barriers garble the actual message; feedback repairs it
function renderVisComm(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Interactive Communication Loop & Noise Barriers';
  const barriers = [['filtering', 'Filtering', 'only good news travels up'], ['overload', 'Info overload', 'too much at once'], ['emotion', 'Strong emotion', 'feelings colour words'], ['jargon', 'Jargon', 'insider words confuse']];
  const on = new Set();
  let feedback = false;
  const garbled = [
    '“Meet at 4 PM with two blue markers.”',
    '“Meet at 4 PM with blue markers.” (a detail dropped)',
    '“Meet at 5 PM with a blue box?”',
    '“Eat five pies with hens.” — the whisper game gone wrong!',
    '“??? …” — meaning lost. Sender ≠ receiver.',
  ];
  el.innerHTML = `
    <div class="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
      <span class="px-3 py-2 rounded-xl bg-[#123c8c] text-white">🗣 Sender</span><span>→ encode →</span>
      <span id="cm-ch" class="px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900">Channel · clear</span><span>→ decode →</span>
      <span id="cm-rx" class="px-3 py-2 rounded-xl bg-emerald-600 text-white">👂 Receiver</span>
    </div>
    <div class="obx-scene bg-slate-50 p-4 text-center">
      <div class="text-xs uppercase tracking-wider font-bold text-slate-500">Sent</div>
      <div class="font-semibold">“Meet at 4 PM with two blue markers.”</div>
      <div class="text-2xl my-1" aria-hidden="true">⬇ 📡 ⬇</div>
      <div class="text-xs uppercase tracking-wider font-bold text-slate-500">Received</div>
      <div id="cm-got" class="font-display text-xl font-bold text-[#13223b]" aria-live="polite"></div>
    </div>
    <div class="flex flex-wrap justify-center gap-2">
      ${barriers.map(b => `<button data-bk="${b[0]}" class="cm-tog obx-chip" aria-pressed="false" title="${b[2]}">+ ${b[1]}</button>`).join('')}
      <button id="cm-fb" class="obx-chip" aria-pressed="false">↩ Add feedback loop</button>
    </div>
    <div id="cm-msg" class="obx-out text-center" aria-live="polite"></div>
    <details class="ob-more"><summary>Also: richness ladder — pick the channel</summary>
      <div class="pt-3 flex flex-wrap items-center gap-1.5 text-xs font-bold">
        <span class="px-2.5 py-2 rounded-lg bg-slate-100 border">📄 Reports · leanest</span>→
        <span class="px-2.5 py-2 rounded-lg bg-slate-100 border">✉️ Email</span>→
        <span class="px-2.5 py-2 rounded-lg bg-blue-50 border border-blue-200">📞 Phone</span>→
        <span class="px-2.5 py-2 rounded-lg bg-blue-100 border border-blue-300">📹 Video</span>→
        <span class="px-2.5 py-2 rounded-lg bg-[#123c8c] text-white">🤝 Face-to-face · richest</span>
      </div>
      <p class="text-sm text-slate-600 pt-2">Sensitive or tricky news needs a <strong>rich</strong> channel: tone, gestures and instant feedback keep meaning clear. Networks: Chain = rigid order · Wheel = central boss · All-Channel = everyone talks, highest satisfaction.</p>
    </details>`;
  function paint() {
    const n = on.size;
    document.getElementById('cm-got').textContent = feedback && n ? garbled[0] + ' ✓ checked!' : garbled[n];
    document.getElementById('cm-ch').textContent = n ? `Channel · ${n} noise barrier${n > 1 ? 's' : ''}` : 'Channel · clear';
    const rx = document.getElementById('cm-rx');
    rx.className = `px-3 py-2 rounded-xl text-white ${feedback || n === 0 ? 'bg-emerald-600' : n <= 2 ? 'bg-amber-600' : 'bg-rose-600'}`;
    document.getElementById('cm-msg').innerHTML = feedback
      ? '<strong>Feedback saves it:</strong> “Did you say 4 PM, two blue markers?” — receiver checks, sender confirms. Message sent = message received.'
      : n === 0 ? '<strong>Crystal clear.</strong> Now add barriers and watch the message twist.'
      : `<strong>${[...on].map(k => barriers.find(b => b[0] === k)[1]).join(' + ')}</strong> twisted the meaning. Real fix: ask for feedback.`;
    el.querySelectorAll('.cm-tog').forEach(b => b.setAttribute('aria-pressed', String(on.has(b.dataset.bk))));
    document.getElementById('cm-fb').setAttribute('aria-pressed', String(feedback));
  }
  el.querySelectorAll('.cm-tog').forEach(b => b.addEventListener('click', () => { on.has(b.dataset.bk) ? on.delete(b.dataset.bk) : on.add(b.dataset.bk); paint(); }));
  document.getElementById('cm-fb').addEventListener('click', () => { feedback = !feedback; paint(); });
  paint();
}


// W10: SLII readiness slider + Blake & Mouton 9×9 grid you can move in
function renderVisLeadership(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Situational Leadership (SLII) & Team Management (9,9)';
  const stages = [
    ['D1 · Enthusiastic beginner', 'S1 · Directing', 'High commitment, low skill → clear step-by-step instructions.'],
    ['D2 · Learner', 'S2 · Coaching', 'Guide the task AND encourage why it matters.'],
    ['D3 · Capable', 'S3 · Supporting', 'Listen, praise, and decide together.'],
    ['D4 · Expert', 'S4 · Delegating', 'Step back, trust them, let them own it.'],
  ];
  let task = 9, people = 9;
  el.innerHTML = `
    <div>
      <div class="flex justify-between text-xs font-bold"><span>🧭 Follower readiness</span><span id="sl-d" class="text-[#047857]"></span></div>
      <input id="sl-range" type="range" min="0" max="3" step="1" value="0" class="obx-range" aria-label="Follower readiness from beginner to expert">
      <div class="flex justify-between text-[11px] text-slate-500"><span>D1 beginner</span><span>D2</span><span>D3</span><span>D4 expert</span></div>
      <div id="sl-out" class="obx-out mt-2" aria-live="polite"></div>
    </div>
    <details class="ob-more" open><summary>Blake &amp; Mouton grid — move the leader</summary>
      <div class="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 200 200" class="w-full max-w-[230px] mx-auto" role="img" aria-label="Leadership grid: concern for people vertical, concern for tasks horizontal">
          <rect x="30" y="10" width="160" height="160" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="110" y="10" width="80" height="80" fill="#d1fae5"/>
          <text x="150" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">(9,9) TEAM</text>
          <text x="70" y="30" text-anchor="middle" font-size="11" fill="#64748b">(1,9) snacks only</text>
          <text x="150" y="160" text-anchor="middle" font-size="11" fill="#64748b">(9,1) yelling coach</text>
          <circle id="bm-dot" r="10" fill="#b88e28" stroke="#fff" stroke-width="3"/>
          <text x="110" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Concern for TASKS →</text>
          <text x="14" y="95" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 14 95)" text-anchor="middle">Concern for PEOPLE →</text>
        </svg>
        <div class="space-y-3 text-xs font-bold">
          <label class="block">📋 Tasks <span id="bm-t">9</span>/9<input id="bm-task" type="range" min="1" max="9" value="9" class="obx-range" aria-label="Concern for tasks"></label>
          <label class="block">🧸 People <span id="bm-p">9</span>/9<input id="bm-people" type="range" min="1" max="9" value="9" class="obx-range" aria-label="Concern for people"></label>
          <div id="bm-out" class="obx-out" aria-live="polite"></div>
        </div>
      </div>
    </details>`;
  function showSl(i) {
    document.getElementById('sl-d').textContent = stages[i][0];
    document.getElementById('sl-out').innerHTML = `<strong class="text-base">Match it → ${stages[i][1]}</strong><br>${stages[i][2]}`;
  }
  function showBm() {
    document.getElementById('bm-t').textContent = task;
    document.getElementById('bm-p').textContent = people;
    const dot = document.getElementById('bm-dot');
    dot.setAttribute('cx', 30 + (task - 1) / 8 * 160);
    dot.setAttribute('cy', 170 - (people - 1) / 8 * 160);
    const label = task >= 8 && people >= 8 ? '🏆 <strong>(9,9) Team management</strong> — high tasks AND high people. The strongest style on the grid.'
      : task >= 8 && people <= 3 ? '📋 <strong>Task-only (9,1):</strong> strict coach yells nonstop — kids score, then quit in tears.'
      : people >= 8 && task <= 3 ? '🧸 <strong>People-only (1,9):</strong> super sweet coach, everyone smiles — loses every match.'
      : `You are at <strong>(${task},${people})</strong>. Slide both concerns up toward (9,9).`;
    document.getElementById('bm-out').innerHTML = label;
  }
  document.getElementById('sl-range').addEventListener('input', e => showSl(Number(e.target.value)));
  document.getElementById('bm-task').addEventListener('input', e => { task = Number(e.target.value); showBm(); });
  document.getElementById('bm-people').addEventListener('input', e => { people = Number(e.target.value); showBm(); });
  showSl(0); showBm();
}


// W11: Leave-the-chair simulation + dependence I·S·N switches
function renderVisPower(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Formal vs. Personal Power (Chair vs. You)';
  const bases = [
    ['Formal', '🪑 Legitimate', 'Compliance', 'From your official title.'],
    ['Formal', '🎁 Reward', 'Compliance', 'Control over bonuses & perks.'],
    ['Formal', '⚠️ Coercive', 'Resistance', 'Fear & punishment.'],
    ['Personal', '🧠 Expert', 'Commitment', 'Rare skill & knowledge.'],
    ['Personal', '❤️ Referent', 'Commitment', 'Trust, respect & admiration.'],
  ];
  let left = false;
  const dep = { i: true, s: true, n: false };
  el.innerHTML = `
    <div class="flex flex-wrap items-center gap-3">
      <button id="pw-leave" class="obx-chip obx-on" aria-pressed="false">🚶 Leave the chair (change jobs)</button>
      <span id="pw-who" class="text-sm font-bold text-[#13223b]">You are sitting in the manager’s chair 🪑</span>
    </div>
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-2.5">
      ${bases.map((b, i) => `<div data-pw="${i}" class="obx-fade p-3.5 rounded-2xl border ${b[0] === 'Personal' ? 'bg-blue-50 border-blue-300' : 'bg-slate-50 border-slate-300'}">
        <div class="text-[11px] font-bold uppercase ${b[0] === 'Personal' ? 'text-[#123c8c]' : 'text-slate-500'}">${b[0]}${b[0] === 'Formal' ? ' · chair' : ' · you'}</div>
        <div class="font-bold text-sm mt-0.5">${b[1]}</div><p class="text-xs text-slate-600 mt-1">${b[3]}</p>
        <div class="pt-2 mt-2 border-t border-slate-200 text-xs font-bold ${b[2] === 'Commitment' ? 'text-emerald-700' : b[2] === 'Resistance' ? 'text-rose-600' : 'text-amber-700'}">→ ${b[2]}</div>
      </div>`).join('')}
    </div>
    <div id="pw-out" class="obx-out" aria-live="polite"></div>
    <details class="ob-more"><summary>Also: why people depend on you — I · S · N</summary>
      <div class="pt-3 space-y-3">
        <p class="text-sm text-slate-600">Only water bottle in a desert 💧 — power grows when what you control is:</p>
        <div class="flex flex-wrap gap-2">
          ${[['i', 'Important'], ['s', 'Scarce'], ['n', 'Non-substitutable']].map(([k, l]) => `<button data-dep="${k}" class="obx-chip" aria-pressed="${dep[k]}">${l}</button>`).join('')}
        </div>
        <div class="h-4 rounded-full bg-slate-100 overflow-hidden"><div id="dep-bar" class="h-full rounded-full obx-fade" style="background:#123c8c"></div></div>
        <div id="dep-out" class="text-sm font-semibold text-[#13223b]" aria-live="polite"></div>
        <p class="text-[11px] text-slate-400">Bar is a qualitative picture of the textbook rule, not measured data. Soft tactics (rational persuasion, consultation) beat hard pressure.</p>
      </div>
    </details>`;
  function paint() {
    el.querySelectorAll('[data-pw]').forEach((card, i) => {
      const formal = bases[i][0] === 'Formal';
      card.style.opacity = left && formal ? .28 : 1;
      card.style.filter = left && formal ? 'grayscale(1)' : 'none';
      card.style.transform = left && !formal ? 'translateY(-4px)' : 'none';
    });
    document.getElementById('pw-leave').textContent = left ? '🪑 Sit back in the chair' : '🚶 Leave the chair (change jobs)';
    document.getElementById('pw-leave').setAttribute('aria-pressed', String(left));
    document.getElementById('pw-who').textContent = left ? 'You left. The chair stayed behind 🪑' : 'You are sitting in the manager’s chair 🪑';
    document.getElementById('pw-out').innerHTML = left
      ? '<strong>Formal power stayed with the chair</strong> — title, rewards and punishment belong to the seat. <strong>Expert + Referent travelled with YOU</strong> — and they earn commitment, the strongest response.'
      : 'Tap <strong>Leave the chair</strong> and watch which powers follow you out the door.';
    const n = Object.values(dep).filter(Boolean).length;
    document.getElementById('dep-bar').style.width = [8, 38, 68, 100][n] + '%';
    document.getElementById('dep-out').textContent = ['No dependence — no power over anyone.', 'A little dependence.', 'Strong dependence — real power growing.', 'Maximum dependence: important + scarce + no substitute = power!'][n];
    el.querySelectorAll('[data-dep]').forEach(b => b.setAttribute('aria-pressed', String(dep[b.dataset.dep])));
  }
  document.getElementById('pw-leave').addEventListener('click', () => { left = !left; paint(); });
  el.querySelectorAll('[data-dep]').forEach(b => b.addEventListener('click', () => { dep[b.dataset.dep] = !dep[b.dataset.dep]; paint(); }));
  paint();
}


// W12: Orange negotiation simulator + Thomas–Kilmann style map
function renderVisConflict(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Fixed Pie vs. Bigger Pie (Win–Win Negotiation)';
  const modes = {
    compete: ['😤 Compete (fixed pie)', 100, 0, 'One sister grabs the whole orange. Winner + loser — relationship pays.'],
    compromise: ['✂️ Compromise (split it)', 50, 50, 'Half each. Fair-looking… but juice sister loses half her juice, peel sister half her peel.'],
    collaborate: ['🍊 Collaborate (ask WHY)', 100, 100, 'One wants juice, other wants peel for cake → 100% juice + 100% peel. Bigger pie, true win–win!'],
  };
  let cur = 'compromise';
  const styles = [['Competing', 88, 14, 'High assert · low cooperate'], ['Collaborating', 88, 86, 'High assert · high cooperate = win–win'], ['Compromising', 50, 50, 'Middle · middle — split the difference'], ['Avoiding', 14, 14, 'Low · low — walk away'], ['Accommodating', 14, 86, 'Low assert · high cooperate — give in']];
  el.innerHTML = `
    <div class="flex flex-wrap gap-2">${Object.entries(modes).map(([k, v]) => `<button data-cf="${k}" class="obx-chip" aria-pressed="${k === cur}">${v[0]}</button>`).join('')}</div>
    <div class="grid grid-cols-1 sm:grid-cols-[auto,1fr] gap-4 items-center">
      <div class="text-center text-7xl" id="cf-orange" aria-hidden="true">🍊</div>
      <div class="space-y-2.5 text-xs font-bold">
        <div>🧃 Sister A · juice <span id="cf-ja"></span><div class="h-4 rounded-full bg-slate-100 overflow-hidden mt-1"><div id="cf-jbar" class="h-full obx-fade" style="background:#f97316"></div></div></div>
        <div>🍰 Sister B · peel <span id="cf-pb"></span><div class="h-4 rounded-full bg-slate-100 overflow-hidden mt-1"><div id="cf-pbar" class="h-full obx-fade" style="background:#059669"></div></div></div>
      </div>
    </div>
    <div id="cf-out" class="obx-out" aria-live="polite"></div>
    <details class="ob-more"><summary>Also: the 5 conflict styles map</summary>
      <div class="pt-3 grid grid-cols-1 sm:grid-cols-[auto,1fr] gap-4 items-center">
        <svg viewBox="0 0 200 200" class="w-full max-w-[220px] mx-auto" role="img" aria-label="Thomas Kilmann grid: assertiveness vertical, cooperativeness horizontal">
          <rect x="30" y="10" width="160" height="160" fill="#f8fafc" stroke="#cbd5e1"/>
          <rect x="110" y="10" width="80" height="80" fill="#d1fae5"/>
          ${styles.map((s, i) => `<g data-cf-style="${i}"><circle cx="${30 + s[2] / 100 * 160}" cy="${170 - s[1] / 100 * 160}" r="9" fill="#fff" stroke="#0f766e" stroke-width="3"/><text x="${30 + s[2] / 100 * 160}" y="${174 - s[1] / 100 * 160}" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">${i + 1}</text></g>`).join('')}
          <text x="110" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Cooperativeness →</text>
          <text x="14" y="95" font-size="11" font-weight="700" fill="#334155" transform="rotate(-90 14 95)" text-anchor="middle">Assertiveness →</text>
        </svg>
        <div class="space-y-1.5">${styles.map((s, i) => `<button data-cf-pick="${i}" class="obx-chip w-full text-left" aria-pressed="false">${i + 1} · ${s[0]}</button>`).join('')}
        <div id="cf-style-out" class="text-sm text-slate-700 pt-1" aria-live="polite">Tap a style. Moderate <strong>task</strong> conflict can boost ideas; <strong>relationship</strong> conflict almost always hurts. Know your <strong>BATNA</strong> — best backup if you walk away.</div></div>
      </div>
    </details>`;
  function paint() {
    const m = modes[cur];
    el.querySelectorAll('[data-cf]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cf === cur)));
    document.getElementById('cf-orange').textContent = cur === 'compete' ? '😤🍊' : cur === 'compromise' ? '🍊✂️' : '🍊🎉';
    document.getElementById('cf-ja').textContent = m[1] + '%';
    document.getElementById('cf-pb').textContent = m[2] + '%';
    document.getElementById('cf-jbar').style.width = m[1] + '%';
    document.getElementById('cf-pbar').style.width = m[2] + '%';
    document.getElementById('cf-out').innerHTML = `<strong>${m[0]}:</strong> ${m[3]}`;
  }
  el.querySelectorAll('[data-cf]').forEach(b => b.addEventListener('click', () => { cur = b.dataset.cf; paint(); }));
  el.querySelectorAll('[data-cf-pick]').forEach(b => b.addEventListener('click', () => {
    const s = styles[Number(b.dataset.cfPick)];
    el.querySelectorAll('[data-cf-pick]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    document.getElementById('cf-style-out').innerHTML = `<strong>${s[0]}:</strong> ${s[3]}.`;
  }));
  paint();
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
        <details class="ob-more" open><summary>Span of control — try it: 4,096 workers</summary>
          <div class="pt-3 space-y-2 text-xs font-bold">
            <label class="block">👥 Workers per manager (span) <span id="span-v">4</span>
              <input id="span-rng" type="range" min="2" max="12" step="1" value="4" class="obx-range" aria-label="Span of control"></label>
            <div id="span-out" class="obx-out" aria-live="polite"></div>
            <p class="text-[11px] text-slate-400 font-normal">Exact textbook maths: span 4 → 1,365 managers, span 8 → 585. Wider span = fewer layers = lower cost.</p>
          </div></details>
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
  document.getElementById('span-rng').addEventListener('input', e => {
    const span = Number(e.target.value);
    document.getElementById('span-v').textContent = span;
    let people = 4096, managers = 0, levels = 0;
    while (people > 1) { people = Math.ceil(people / span); managers += people; levels++; }
    document.getElementById('span-out').innerHTML = `Span <strong>${span}</strong> → <strong>${managers.toLocaleString('en-IN')} managers</strong> in <strong>${levels + 1} levels</strong> for 4,096 workers.`;
  });
  document.getElementById('span-rng').dispatchEvent(new Event('input'));
  show(2);
}

// W14: Peel the culture onion + socialisation journey
function renderVisSchein(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Schein’s 3-Layer Culture Onion';
  const layers = [
    ['1 · Artefacts', '👕', 'What you SEE on day one: dress, logos, office, cheers. Easiest to spot, easiest to change.', '#2563eb'],
    ['2 · Espoused values', '📜', 'What the poster SAYS: “Be kind & curious.” Stated strategy and goals.', '#d97706'],
    ['3 · Basic assumptions', '❤️', 'What everyone BELIEVES without saying: how we act when no boss watches. Deepest — hardest to change.', '#123c8c'],
  ];
  const journey = [['Pre-arrival', '🎒', 'Before joining: what you already believe and expect.'], ['Encounter', '😲', 'Reality check: “Oh, this place works differently!”'], ['Metamorphosis', '🦋', 'Settled in: the culture now feels like your own.']];
  let cur = 0, j = 0;
  el.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      <svg viewBox="0 0 280 170" class="w-full max-w-[280px] mx-auto" role="img" aria-label="Culture onion with three layers">
        <ellipse data-onion="0" cx="140" cy="85" rx="132" ry="76" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <ellipse data-onion="1" cx="140" cy="92" rx="96" ry="54" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <ellipse data-onion="2" cx="140" cy="100" rx="58" ry="32" fill="#123c8c"/>
        <text x="140" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">1 · ARTEFACTS (visible)</text>
        <text x="140" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2 · ESPOUSED VALUES</text>
        <text x="140" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#f1d27a">3 · ASSUMPTIONS</text>
      </svg>
      <div class="space-y-2.5">
        <div class="flex flex-wrap gap-2">${layers.map((l, i) => `<button data-layer="${i}" class="obx-chip" aria-pressed="${i === 0}">${l[1]} ${l[0]}</button>`).join('')}</div>
        <div id="onion-out" class="obx-out" aria-live="polite"></div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          ${[['📖 Stories', 'Founder legends & wins'], ['🎉 Rituals', 'Weekly traditions & awards'], ['👕 Symbols', 'Dress, desks & perks'], ['🗣 Language', 'Shared terms & slogans']].map(x => `<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><strong>${x[0]}</strong><div class="text-slate-600">${x[1]}</div></div>`).join('')}
        </div>
      </div>
    </div>
    <details class="ob-more"><summary>Also: joining a culture — 3 socialisation steps</summary>
      <div class="pt-3 space-y-3">
        <div class="flex flex-wrap gap-2">${journey.map((s, i) => `<button data-journey="${i}" class="obx-chip" aria-pressed="${i === 0}">${s[1]} ${i + 1} · ${s[0]}</button>`).join('')}</div>
        <div id="journey-out" class="obx-out" aria-live="polite"></div>
        <p class="text-sm text-slate-600">4 culture types: <strong>Clan</strong> family · <strong>Adhocracy</strong> creative · <strong>Hierarchy</strong> rules · <strong>Market</strong> results. Culture = deep personality; climate = today’s mood.</p>
      </div>
    </details>`;
  function paint() {
    el.querySelectorAll('[data-layer]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === cur)));
    el.querySelectorAll('[data-onion]').forEach((o, i) => o.setAttribute('stroke-width', i === cur ? 6 : 3));
    document.getElementById('onion-out').innerHTML = `<strong>${layers[cur][1]} ${layers[cur][0]}:</strong> ${layers[cur][2]}`;
    el.querySelectorAll('[data-journey]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === j)));
    document.getElementById('journey-out').innerHTML = `<strong>${journey[j][1]} ${journey[j][0]}:</strong> ${journey[j][2]}`;
  }
  el.querySelectorAll('[data-layer]').forEach(b => b.addEventListener('click', () => { cur = Number(b.dataset.layer); paint(); }));
  el.querySelectorAll('[data-journey]').forEach(b => b.addEventListener('click', () => { j = Number(b.dataset.journey); paint(); }));
  paint();
}


// W15: Reshape the ice cube + force-field balance you can tip
function renderVisLewin(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Lewin’s 3 Steps & Force Field Analysis';
  const steps = [
    ['1 · Unfreeze', '🧊', 'Show WHY change is needed. Hammering a frozen cube cracks it — melt old habits first.'],
    ['2 · Move', '💧', 'Pour into the new mould: train, coach, practise the new way.'],
    ['3 · Refreeze', '⭐', 'Lock the new shape: update norms, rewards and rules — or it snaps back like a rubber band.'],
  ];
  let cur = 0, drive = 2, restrain = 2;
  el.innerHTML = `
    <div class="obx-scene bg-gradient-to-b from-sky-50 to-white p-4 text-center">
      <div id="ice" class="text-7xl py-2 obx-fade" aria-hidden="true">🧊</div>
      <div class="flex justify-center gap-2 flex-wrap">${steps.map((s, i) => `<button data-ice="${i}" class="obx-chip" aria-pressed="${i === 0}">${s[1]} ${s[0]}</button>`).join('')}</div>
      <div id="ice-out" class="obx-out mt-3 text-left" aria-live="polite"></div>
    </div>
    <details class="ob-more" open><summary>Force field — tip the balance</summary>
      <div class="pt-3 space-y-3 text-xs font-bold">
        <label class="block">➡️ Driving forces (new tech · competition · vision) <span id="ff-d"></span>
          <input id="ff-drive" type="range" min="0" max="4" step="1" value="2" class="obx-range" aria-label="Driving forces strength"></label>
        <label class="block">⬅️ Restraining forces (habit · fear · insecurity) <span id="ff-r"></span>
          <input id="ff-restrain" type="range" min="0" max="4" step="1" value="2" class="obx-range" aria-label="Restraining forces strength"></label>
        <div class="relative h-8 rounded-full bg-slate-100 overflow-hidden">
          <div id="ff-bar" class="absolute top-0 bottom-0 obx-fade" style="background:#123c8c"></div>
          <div class="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#b88e28]"></div>
          <div id="ff-dot" class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-lg obx-actor" aria-hidden="true">🧊</div>
        </div>
        <div id="ff-out" class="obx-out" aria-live="polite"></div>
        <p class="text-[11px] text-slate-400 font-normal">Sliders are a qualitative picture of Lewin’s idea, not measured data. Smart change shrinks restraining forces (educate, involve, support) instead of only pushing harder — coercion last. External triggers: PESTEL.</p>
      </div>
    </details>`;
  function paint() {
    el.querySelectorAll('[data-ice]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === cur)));
    document.getElementById('ice').textContent = steps[cur][1];
    document.getElementById('ice-out').innerHTML = `<strong>${steps[cur][0]}:</strong> ${steps[cur][2]}`;
    document.getElementById('ff-d').textContent = '●'.repeat(drive) + '○'.repeat(4 - drive);
    document.getElementById('ff-r').textContent = '●'.repeat(restrain) + '○'.repeat(4 - restrain);
    const pos = 50 + (drive - restrain) * 11;
    document.getElementById('ff-dot').style.left = pos + '%';
    const bar = document.getElementById('ff-bar');
    bar.style.left = Math.min(50, pos) + '%'; bar.style.width = Math.abs(pos - 50) + '%';
    document.getElementById('ff-out').innerHTML = drive > restrain
      ? '<strong>Driving wins → change moves.</strong> Now refreeze it so it sticks.'
      : drive < restrain ? '<strong>Restraining wins → status quo.</strong> Pushing harder breeds fear; first reduce habit & insecurity.'
      : '<strong>Perfectly balanced → frozen status quo.</strong> Tip either side to move.';
  }
  el.querySelectorAll('[data-ice]').forEach(b => b.addEventListener('click', () => { cur = Number(b.dataset.ice); paint(); }));
  document.getElementById('ff-drive').addEventListener('input', e => { drive = Number(e.target.value); paint(); });
  document.getElementById('ff-restrain').addEventListener('input', e => { restrain = Number(e.target.value); paint(); });
  paint();
}


// W16: Triple-bottom-line pillars + diversity depth dive + CSR pyramid
function renderVisTriple(el, titleEl) {
  if (titleEl) titleEl.textContent = 'Modern OB Pillars & Carroll’s CSR Pyramid';
  const pillars = [
    ['👥 People', '#123c8c', 'Diversity & respect: surface traits you see + deep values and ideas you discover. Watch stereotype threat — worrying you’ll confirm a label drains focus.'],
    ['🌍 Planet', '#059669', 'Sustainability: clean energy, less waste, long-term care for the environment.'],
    ['💰 Profit', '#b45309', 'Honest financial strength & fair pay — earned ethically, not at any cost.'],
  ];
  const csr = [['Philanthropic', 'Help society — be a good citizen'], ['Ethical', 'Do what is right, beyond the law'], ['Legal', 'Obey the laws'], ['Economic', 'Stay profitable — the foundation']];
  const ethics = [['Utilitarian', 'Greatest good for the greatest number'], ['Rights', 'Protect privacy, free speech, whistle-blowers'], ['Justice', 'Fair rules, fairly applied']];
  let cur = 0, depth = 0;
  el.innerHTML = `
    <div class="grid grid-cols-3 gap-2.5">
      ${pillars.map((p, i) => `<button data-pillar="${i}" aria-pressed="${i === 0}" class="obx-fade rounded-2xl p-3 sm:p-4 text-white font-bold text-sm sm:text-base min-h-[76px]" style="background:${p[1]}">${p[0]}<span class="block text-[11px] font-semibold opacity-80 mt-1">${['include everyone', 'protect the earth', 'earn honestly'][i]}</span></button>`).join('')}
    </div>
    <div id="pillar-out" class="obx-out" aria-live="polite"></div>
    <div>
      <div class="flex justify-between text-xs font-bold"><span>🎨 Diversity iceberg — dive deeper</span><span id="depth-lbl" class="text-[#123c8c]">Surface</span></div>
      <input id="depth-range" type="range" min="0" max="2" step="1" value="0" class="obx-range" aria-label="Diversity depth from surface to deep">
      <div id="depth-out" class="text-sm text-slate-700" aria-live="polite"></div>
    </div>
    <details class="ob-more"><summary>Also: Carroll’s CSR pyramid & 3 ethical lenses</summary>
      <div class="pt-3 space-y-3">
        <div class="flex flex-col items-center gap-1.5 text-center text-xs font-bold max-w-xl mx-auto">
          ${csr.map((c, i) => `<button data-csr="${i}" aria-pressed="false" class="obx-fade py-2.5 px-2 rounded-xl text-white" style="width:${40 + i * 20}%;background:${['#b88e28', '#123c8c', '#0369a1', '#1e293b'][i]}">${c[0]}</button>`).join('')}
        </div>
        <div id="csr-out" class="obx-out" aria-live="polite">Tap a pyramid layer. CSR = voluntarily helping society & environment beyond what law forces.</div>
        <div class="flex flex-wrap gap-2">${ethics.map((e, i) => `<button data-ethic="${i}" class="obx-chip" aria-pressed="false">🔭 ${e[0]}</button>`).join('')}</div>
        <div id="ethic-out" class="text-sm text-slate-700" aria-live="polite">Three lenses for an ethical decision — tap one. Plus work–life balance: boundaries against always-on emails and burnout.</div>
      </div>
    </details>`;
  const depths = [['Surface', '👀 Age, gender, appearance — the tip of the iceberg, all you see at first.'], ['Getting to know', '💬 Habits, humour, working style start to show.'], ['Deep level', '❤️ Values, kindness, work ethic — this is what really predicts how well a team clicks.']];
  function paint() {
    el.querySelectorAll('[data-pillar]').forEach((b, i) => { b.setAttribute('aria-pressed', String(i === cur)); b.style.opacity = i === cur ? 1 : .55; b.style.transform = i === cur ? 'translateY(-3px)' : 'none'; });
    document.getElementById('pillar-out').innerHTML = `<strong>${pillars[cur][0]}:</strong> ${pillars[cur][2]}`;
    document.getElementById('depth-lbl').textContent = depths[depth][0];
    document.getElementById('depth-out').innerHTML = `<strong>${depths[depth][0]}:</strong> ${depths[depth][1]}`;
  }
  el.querySelectorAll('[data-pillar]').forEach(b => b.addEventListener('click', () => { cur = Number(b.dataset.pillar); paint(); }));
  document.getElementById('depth-range').addEventListener('input', e => { depth = Number(e.target.value); paint(); });
  el.querySelectorAll('[data-csr]').forEach(b => b.addEventListener('click', () => {
    const c = csr[Number(b.dataset.csr)];
    el.querySelectorAll('[data-csr]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    document.getElementById('csr-out').innerHTML = `<strong>${c[0]} responsibility:</strong> ${c[1]}.`;
  }));
  el.querySelectorAll('[data-ethic]').forEach(b => b.addEventListener('click', () => {
    const e = ethics[Number(b.dataset.ethic)];
    el.querySelectorAll('[data-ethic]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    document.getElementById('ethic-out').innerHTML = `<strong>${e[0]} lens:</strong> ${e[1]}.`;
  }));
  paint();
}

