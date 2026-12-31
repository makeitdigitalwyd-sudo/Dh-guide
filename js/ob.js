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

const OB_LAB_TITLES = {}; // world names come from OB_WORLDS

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
  .obw-scene{position:relative;border-radius:24px;overflow:hidden;min-height:210px;color:#fff}
  .obw-hero{font-size:76px;line-height:1;filter:drop-shadow(0 10px 14px rgba(0,0,0,.35));animation:obwBob 2.6s ease-in-out infinite}
  .obw-cast{font-size:34px;animation:obwBob 3.2s ease-in-out infinite}
  .obw-cast:nth-child(2){animation-delay:.5s}.obw-cast:nth-child(3){animation-delay:1s}
  @keyframes obwBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
  .obw-opt{min-height:64px;border-radius:18px;border:2px solid #e2e8f0;background:#f8fafc;padding:12px;text-align:left;font-weight:700;color:#1e293b;cursor:pointer;touch-action:manipulation;transition:transform .15s ease,border-color .15s ease,background .15s ease}
  .obw-opt:active{transform:scale(.97)}
  .obw-opt.obw-good{background:#ecfdf5;border-color:#10b981;color:#065f46}
  .obw-opt.obw-bad{background:#fff1f2;border-color:#f43f5e;color:#881337;opacity:.75}
  .obw-opt.obw-picked{background:#eff6ff;border-color:#123c8c}
  .obw-star{transition:transform .4s cubic-bezier(.34,1.6,.5,1),opacity .3s}
  .obw-pop{animation:obwPop .45s cubic-bezier(.34,1.6,.5,1)}
  @keyframes obwPop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}
  .obw-shake{animation:obwShake .4s ease}
  @keyframes obwShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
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
    ${typeof OB_WORLDS !== 'undefined' && OB_WORLDS[data.week] ? `<div class="mt-4 rounded-2xl bg-black/25 border border-white/20 p-3.5">
      <div class="text-[11px] uppercase tracking-widest font-bold text-amber-300 mb-2">✍️ Exam answer skeleton — write in this order</div>
      <ol class="space-y-1.5 text-sm leading-snug">${OB_WORLDS[data.week].skeleton.map((sk,i)=>`<li class="flex gap-2"><span class="shrink-0 w-5 h-5 rounded-full bg-amber-400 text-[#13223b] text-xs font-black flex items-center justify-center">${i+1}</span><span>${sk}</span></li>`).join('')}</ol>
    </div>` : ''}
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
            ${nextWeek ? `<button id="ob-continue" class="ob-btn mt-2 px-5 rounded-xl bg-[#123c8c] hover:bg-[#0e3070] text-white text-sm font-semibold">${prog.count ? 'Continue' : 'Enter Week 1 world'} · Week ${nextWeek.week} →</button>` : '<p class="pt-2 text-sm font-semibold text-emerald-700">All 16 weeks mastered. Well done!</p>'}
          </div>
        </div>
      </div>

      <!-- Journey map: 4 part stops, tap any week dot -->
      <nav aria-label="OB journey map" class="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
        <div class="text-xs uppercase tracking-widest font-semibold text-[#123c8c] mb-4">🗺️ 16 worlds to explore — play each week, earn ⭐⭐⭐</div>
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
                      <div class="text-xs text-slate-500 mt-1 line-clamp-2">${(typeof OB_WORLDS!=='undefined'&&OB_WORLDS[w.week])?('🎮 '+OB_WORLDS[w.week].world+' · '+OB_WORLDS[w.week].intro):(e?e.tag:w.topics.slice(0,2).join(' · '))}</div>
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
            <div class="text-xs uppercase tracking-widest font-semibold text-[#123c8c]">🎮 Explore the world · play to learn</div>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b]" id="ob-lab-title">${(typeof OB_WORLDS !== 'undefined' && OB_WORLDS[data.week]) ? OB_WORLDS[data.week].world : 'Explore'}</h2>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#123c8c] font-medium shrink-0">3 missions ⭐</span>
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
            <details class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5">
              <summary class="text-sm font-bold text-[#13223b] cursor-pointer min-h-[32px]">🔑 ${item.term} <span class="text-[#123c8c] font-semibold">· tap</span></summary>
              <p class="text-sm text-slate-600 leading-relaxed pt-1.5">${item.def}</p>
            </details>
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

// ---- 16 explorable OB worlds (v23 rework) ----
const WORLDS_A = {
  1: {
    world: 'The Invisible Iceberg',
    place: 'A ship-office sailing over what people hide below the surface',
    hero: '🧭',
    cast: ['🧑‍✈️ Captain Noor', '🧑‍💼 Manager Ravi', '🧕 Teammate Sara'],
    sky: 'linear-gradient(180deg,#7dd3fc 0%,#e0f2fe 55%,#0ea5e9 100%)',
    ground: '🌊 🧊 🌊 🧊 🌊 🧊 🌊',
    intro: 'Dive below the office surface. Find what really moves people.',
    missions: [
      {
        type: 'collect',
        title: 'Dive Below',
        prompt: 'Collect only what hides under the iceberg.',
        options: [
          { e: '💭', t: 'Attitudes', ok: true, fb: 'Caught! Attitudes hide below, yet steer behaviour above.' },
          { e: '🤝', t: 'Trust', ok: true, fb: 'Caught! Trust is invisible, but the whole ship feels it.' },
          { e: '👥', t: 'Group norms', ok: true, fb: 'Caught! Unwritten norms quietly rule the crew.' },
          { e: '🪑', t: 'Office chairs', ok: false, fb: 'Splash! Chairs sit above the surface. Look deeper.' },
          { e: '🖥️', t: 'Computers', ok: false, fb: 'Splash! Visible tools are not the hidden iceberg.' }
        ],
        teach: 'OB iceberg: visible behaviour above; attitudes, trust and norms below.'
      },
      {
        type: 'choice',
        title: 'Two Captains',
        prompt: 'Ravi wants results, not just promotion. Where does he spend most time?',
        options: [
          { e: '🗣️', t: 'Communication', ok: true, fb: 'Right! Luthans: effective managers spend 44% on communication. Successful managers spend 48% networking.' },
          { e: '🥂', t: 'Networking only', ok: false, fb: 'That wins promotion, not results. Successful managers network 48%; effective managers communicate 44%.' },
          { e: '🔮', t: 'Gut feeling', ok: false, fb: 'Ship drifts. OB uses systematic study and evidence, not gut feeling.' }
        ],
        teach: 'Effective = 44% communication. Successful = 48% networking. Evidence beats gut feeling.'
      },
      {
        type: 'order',
        title: 'Steer the Ship',
        prompt: 'Put POLC in sailing order. Then name Mintzberg roles: interpersonal, informational, decisional.',
        options: [
          { e: '🗺️', t: 'Plan', ok: true, fb: 'First, chart the course: goals and how to reach them.' },
          { e: '🧩', t: 'Organise', ok: true, fb: 'Next, arrange people and work to fit the plan.' },
          { e: '📣', t: 'Lead', ok: true, fb: 'Then motivate and guide people. Interpersonal skills live here.' },
          { e: '🎛️', t: 'Control', ok: true, fb: 'Finally check progress and correct course.' }
        ],
        teach: 'POLC: Plan, Organise, Lead, Control. Mintzberg: interpersonal, informational, decisional roles.'
      }
    ],
    skeleton: [
      'Define: OB studies how individuals, groups and structure affect behaviour in organisations.',
      'Model: Iceberg, POLC and Mintzberg interpersonal, informational and decisional roles.',
      'Explain: Effective managers communicate 44%; successful managers network 48%; use systematic evidence, not gut feeling.',
      'Example/Conclude: A manager who listens and builds trust uses interpersonal skills to lift performance.'
    ]
  },
  2: {
    world: 'The Four-Lens Lab',
    place: 'A detective lab where every case needs a different lens',
    hero: '🔍',
    cast: ['🕵️ Detective Asha', '🧑‍🔬 Lab Lead Ben', '🧕 Analyst Mira'],
    sky: 'linear-gradient(180deg,#312e81 0%,#7c3aed 60%,#f59e0b 100%)',
    ground: '🔬 🧪 🔭 🧬 🔬 🧪 🔭',
    intro: 'Swap lenses. Solve the case at the right level.',
    missions: [
      {
        type: 'match',
        title: 'Pick the Lens',
        prompt: 'A whole culture shapes how a team greets elders. Which science fits?',
        options: [
          { e: '🏺', t: 'Anthropology', ok: true, fb: 'Lens fits! Anthropology studies cultures. The four: Psychology, Social Psychology, Sociology, Anthropology.' },
          { e: '🧠', t: 'Psychology', ok: false, fb: 'Too zoomed in. Psychology focuses on the individual mind.' },
          { e: '🏙️', t: 'Sociology', ok: false, fb: 'Close. Sociology studies groups and society, not culture itself.' },
          { e: '👀', t: 'Social Psychology', ok: false, fb: 'Not quite. It studies how people influence each other.' }
        ],
        teach: 'Four sciences: Psychology, Social Psychology, Sociology, Anthropology.'
      },
      {
        type: 'order',
        title: 'Build the Machine',
        prompt: 'Feed the I-P-O machine in order: nouns in, verbs through, results out.',
        options: [
          { e: '🧺', t: 'Inputs: people, structure, culture', ok: true, fb: 'Inputs are nouns: what you start with.' },
          { e: '⚙️', t: 'Processes: leading, communicating, deciding', ok: true, fb: 'Processes are verbs: what people do.' },
          { e: '🏆', t: 'Outcomes: performance, satisfaction', ok: true, fb: 'Outcomes are results: what comes out.' }
        ],
        teach: 'I-P-O: Inputs (nouns) to Processes (verbs) to Outcomes (results).'
      },
      {
        type: 'clues',
        title: 'It Depends!',
        prompt: 'Tap every clue showing there is no single best way. Verdict: contingency.',
        options: [
          { e: '🌦️', t: 'Same rule fails in a new situation', ok: true, fb: 'Clue! Context changed, so the answer changed.' },
          { e: '👤', t: 'Works for one person, not another', ok: true, fb: 'Clue! Individual level differs from group and organisation levels.' },
          { e: '🏢', t: 'Small team and big firm need different fixes', ok: true, fb: 'Clue! Level matters: individual, group, organisation.' },
          { e: '📏', t: 'One rule fits every workplace', ok: false, fb: 'False clue. Contingency says: it depends.' }
        ],
        teach: 'Contingency: it depends. Analyse at individual, group and organisation levels.'
      }
    ],
    skeleton: [
      'Define: OB draws on Psychology, Social Psychology, Sociology and Anthropology.',
      'Model: I-P-O: inputs (nouns), processes (verbs), outcomes (results), across individual, group and organisation levels.',
      'Explain: Contingency means it depends; no universal best practice fits every situation.',
      'Example/Conclude: Strict control may help one team and harm another, so match the fix to the context.'
    ]
  },
  3: {
    world: 'Personality Island',
    place: 'An island where travellers carry trait backpacks and value compasses',
    hero: '🏝️',
    cast: ['🧭 Guide Tara', '🎒 Traveller Omar', '🕵️ Ranger Leena'],
    sky: 'linear-gradient(180deg,#fde68a 0%,#fca5a5 55%,#38bdf8 100%)',
    ground: '🌴 🐚 🌊 🌴 🐚 🌊 🌴',
    intro: 'Read the backpack. Follow the compass. Spot the shadows.',
    missions: [
      {
        type: 'match',
        title: 'The Best Backpack',
        prompt: 'Omar is organised, dependable and finishes every trek. Which OCEAN trait predicts job performance best?',
        options: [
          { e: '✅', t: 'Conscientiousness', ok: true, fb: 'Yes! In OCEAN, conscientiousness is the number one predictor of job performance.' },
          { e: '🎉', t: 'Extraversion', ok: false, fb: 'Fun, but not the top predictor. Dependable beats sociable here.' },
          { e: '🎨', t: 'Openness', ok: false, fb: 'Creative, yes. Still not the strongest performance predictor.' },
          { e: '😰', t: 'Neuroticism', ok: false, fb: 'No. Emotional instability does not predict strong performance.' }
        ],
        teach: 'OCEAN Big Five: conscientiousness is the strongest job performance predictor.'
      },
      {
        type: 'clues',
        title: 'Shadow Spotting',
        prompt: 'Tap every Dark Triad shadow hiding on the island.',
        options: [
          { e: '♟️', t: 'Machiavellianism: manipulates others', ok: true, fb: 'Shadow found! Manipulation for personal gain.' },
          { e: '🪞', t: 'Narcissism: craves admiration', ok: true, fb: 'Shadow found! Grand self-importance, hungry for praise.' },
          { e: '🧊', t: 'Psychopathy: cold, no remorse', ok: true, fb: 'Shadow found! Callous and impulsive, little empathy.' },
          { e: '🤲', t: 'Agreeableness: kind and cooperative', ok: false, fb: 'No shadow. That is a bright OCEAN trait.' }
        ],
        teach: 'Dark Triad: Machiavellianism, Narcissism, Psychopathy.'
      },
      {
        type: 'choice',
        title: 'Destination or Road?',
        prompt: 'Tara values freedom as her life goal, and honesty as how she travels. Pick the true map.',
        options: [
          { e: '🎯', t: 'Freedom terminal, honesty instrumental', ok: true, fb: 'Map read! Terminal values are the destination; instrumental values are the road.' },
          { e: '🛣️', t: 'Freedom instrumental, honesty terminal', ok: false, fb: 'Road and destination swapped. Goals are terminal; behaviours are instrumental.' },
          { e: '🏷️', t: 'Just label her MBTI type', ok: false, fb: 'Weak map. Big Five traits predict behaviour better than MBTI types.' }
        ],
        teach: 'Terminal = destination goals. Instrumental = road behaviours. Big Five beats MBTI for prediction.'
      }
    ],
    skeleton: [
      'Define: Personality is enduring traits; values are enduring beliefs about right goals and conduct.',
      'Model: OCEAN Big Five, Dark Triad, and terminal versus instrumental values.',
      'Explain: Conscientiousness best predicts job performance; MBTI types predict less well than Big Five traits.',
      'Example/Conclude: Hire the dependable traveller, watch Dark Triad shadows, and align values with the destination.'
    ]
  },
  4: {
    world: 'The Perception Courtroom',
    place: 'A courtroom where eyes, not facts, seem to give evidence',
    hero: '⚖️',
    cast: ['🕵️ Detective Zoya', '🧑‍⚖️ Judge Imran', '🧑‍💼 Clerk Dev'],
    sky: 'linear-gradient(180deg,#1e293b 0%,#475569 60%,#fbbf24 100%)',
    ground: '🏛️ 📜 ⚖️ 📜 🏛️ 📜 ⚖️',
    intro: 'Cross-examine your eyes. Judge the cause, not the person.',
    missions: [
      {
        type: 'clues',
        title: 'Person or Situation?',
        prompt: 'Dev missed a deadline once, like everyone, only on a broken system. Tap clues pointing to situation.',
        options: [
          { e: '🎯', t: 'Distinctiveness: only this task failed', ok: true, fb: 'Clue! High distinctiveness points to the situation.' },
          { e: '👥', t: 'Consensus: everyone failed too', ok: true, fb: 'Clue! High consensus points to the situation.' },
          { e: '🔁', t: 'Consistency: he rarely fails', ok: true, fb: 'Clue! Low consistency points to the situation. Remember D-C-C.' },
          { e: '😠', t: 'He must be lazy', ok: false, fb: 'Trap! Blaming the person ignores the situation: fundamental attribution error.' }
        ],
        teach: 'D-C-C: distinctiveness, consensus, consistency decide person versus situation.'
      },
      {
        type: 'choice',
        title: 'Halo or Horns?',
        prompt: 'Zoya is a brilliant speaker, so the judge assumes she is also honest and organised. What happened?',
        options: [
          { e: '😇', t: 'Halo effect', ok: true, fb: 'Yes! One good trait colours everything. People act on perceived reality, not reality itself.' },
          { e: '😈', t: 'Horns effect', ok: false, fb: 'Reverse. Horns is one bad trait colouring everything.' },
          { e: '🔬', t: 'Perfect evidence', ok: false, fb: 'No evidence checked. Perception filled the gaps.' }
        ],
        teach: 'We act on perceived reality. Halo: one good trait lifts all. Horns: one bad trait sinks all.'
      },
      {
        type: 'collect',
        title: 'Good Enough Gavel',
        prompt: 'Collect bounded rationality moves: deciding with limits, satisficing.',
        options: [
          { e: '⏰', t: 'Limited time, so shortlist fast', ok: true, fb: 'Collected! Bounded rationality accepts limits.' },
          { e: '👍', t: 'Pick first option that is good enough', ok: true, fb: 'Collected! That is satisficing.' },
          { e: '🧠', t: 'Use simple rules of thumb', ok: true, fb: 'Collected! The mind simplifies to decide.' },
          { e: '♾️', t: 'Check every option forever', ok: false, fb: 'Rejected. That ignores time and information limits.' },
          { e: '🎯', t: 'Find the perfect option always', ok: false, fb: 'Rejected. Satisficing means good enough, not perfect.' }
        ],
        teach: 'Bounded rationality: limited mind and time, so satisfice with a good enough option.'
      }
    ],
    skeleton: [
      'Define: Perception is interpreting the environment; people act on perceived reality.',
      'Model: Attribution uses distinctiveness, consensus and consistency; decisions use bounded rationality.',
      'Explain: Halo, horns and fundamental attribution error distort judgement; satisficing picks good enough.',
      'Example/Conclude: Before blaming Dev, check D-C-C and the broken system first.'
    ]
  },
  5: {
    world: 'Emotion Weather Station',
    place: 'A kitchen-studio where feelings flash, moods linger, and pressure cooks',
    hero: '🌦️',
    cast: ['🧑‍🍳 Chef Sana', '🎭 Actor Kabir', '🧕 Host Maryam'],
    sky: 'linear-gradient(180deg,#fda4af 0%,#fde68a 50%,#93c5fd 100%)',
    ground: '🍳 🌡️ 🎭 🌡️ 🍳 🌡️ 🎭',
    intro: 'Read the weather inside. Keep the pressure just right.',
    missions: [
      {
        type: 'collect',
        title: 'Flash or Weather?',
        prompt: 'Collect the ABC parts of attitude. Emotions flash; moods are weather.',
        options: [
          { e: '❤️', t: 'Affect: I feel proud of this job', ok: true, fb: 'Collected! Affect is the feeling part of ABC.' },
          { e: '🚶', t: 'Behaviour: I stay late to help', ok: true, fb: 'Collected! Behaviour is the action part of ABC.' },
          { e: '💡', t: 'Cognition: I believe work is fair', ok: true, fb: 'Collected! Cognition is the belief part of ABC.' },
          { e: '⚡', t: 'Emotion flash: sudden anger', ok: false, fb: 'Not ABC. Emotion is a brief flash at a target.' },
          { e: '☁️', t: 'Mood weather: grey all day', ok: false, fb: 'Not ABC. Mood is longer, vaguer weather.' }
        ],
        teach: 'Attitude ABC: affect, behaviour, cognition. Emotion = flash. Mood = weather.'
      },
      {
        type: 'order',
        title: 'Pressure Cooker',
        prompt: 'Turn the stress dial in order, low to overload.',
        options: [
          { e: '😴', t: 'Too little: bored, sleepy', ok: true, fb: 'Low pressure. Performance idles.' },
          { e: '🔥', t: 'Middle: eustress, sharp and alive', ok: true, fb: 'Sweet spot! Moderate stress boosts performance.' },
          { e: '💥', t: 'Overload: distress, performance crashes', ok: true, fb: 'Too much pressure. The cooker bursts.' }
        ],
        teach: 'Stress curve: too little bores, middle eustress performs, overload distress crashes.'
      },
      {
        type: 'choice',
        title: 'Mask or Real Smile?',
        prompt: 'Kabir is annoyed but must welcome guests. Best move for health and service?',
        options: [
          { e: '🎭', t: 'Surface acting: fake the smile', ok: false, fb: 'Mask on, strain inside. Surface acting fakes display only.' },
          { e: '🌱', t: 'Deep acting: reframe and truly feel calm', ok: true, fb: 'Yes! Deep acting changes inner feeling. That is emotional intelligence at work.' },
          { e: '🚪', t: 'Exit: quit on the spot', ok: false, fb: 'EVLN exit is one response to dissatisfaction, beside voice, loyalty and neglect. Not the acting answer.' }
        ],
        teach: 'Surface acting fakes it; deep acting feels it. EI manages emotions. EVLN: exit, voice, loyalty, neglect.'
      }
    ],
    skeleton: [
      'Define: Emotions are brief flashes; moods are longer weather; attitudes have affect, behaviour and cognition.',
      'Model: ABC, surface versus deep acting, emotional intelligence, stress curve and EVLN.',
      'Explain: Middle eustress lifts performance; overload distress harms it; dissatisfaction leads to exit, voice, loyalty or neglect.',
      'Example/Conclude: A host who deep acts stays genuine, while voice can fix problems before exit.'
    ]
  },
  6: {
    world: 'Motivation Mountain Kitchen',
    place: 'A mountain kitchen where hungry climbers chase different fires',
    hero: '⛰️',
    cast: ['🧗 Climber Aisha', '🧑‍🍳 Chef Bruno', '🏅 Coach Farah'],
    sky: 'linear-gradient(180deg,#0f766e 0%,#5eead4 55%,#fef3c7 100%)',
    ground: '⛰️ 🍲 🔥 🍲 ⛰️ 🍲 🔥',
    intro: 'Climb the needs. Light the right fire for each climber.',
    missions: [
      {
        type: 'order',
        title: 'Climb Maslow',
        prompt: 'Climb the five steps in order, base to peak.',
        options: [
          { e: '🍞', t: 'Physiological: food, rest', ok: true, fb: 'Base camp. Body needs come first.' },
          { e: '🛡️', t: 'Safety: secure job, shelter', ok: true, fb: 'Next, safety from harm and uncertainty.' },
          { e: '👨‍👩‍👧', t: 'Social: belonging, friendship', ok: true, fb: 'Then love and belonging with the team.' },
          { e: '🏅', t: 'Esteem: respect, recognition', ok: true, fb: 'Higher, esteem and achievement.' },
          { e: '🌟', t: 'Self-actualisation: become your best', ok: true, fb: 'Peak! Fulfilling your full potential.' }
        ],
        teach: 'Maslow: physiological, safety, social, esteem, self-actualisation.'
      },
      {
        type: 'collect',
        title: 'Two Fires',
        prompt: 'Collect Herzberg motivators that create satisfaction. Hygiene only stops dissatisfaction.',
        options: [
          { e: '🏆', t: 'Achievement', ok: true, fb: 'Motivator! Achievement creates satisfaction.' },
          { e: '📈', t: 'Growth and advancement', ok: true, fb: 'Motivator! Growth lights the fire.' },
          { e: '🎖️', t: 'Recognition', ok: true, fb: 'Motivator! Recognition fuels effort.' },
          { e: '💰', t: 'Pay and conditions', ok: false, fb: 'Hygiene. Fair pay stops dissatisfaction, but alone creates no satisfaction.' },
          { e: '🏢', t: 'Company policy', ok: false, fb: 'Hygiene. Bad policy dissatisfies; good policy merely prevents it.' }
        ],
        teach: 'Herzberg: hygiene stops dissatisfaction; motivators create satisfaction.'
      },
      {
        type: 'match',
        title: 'Name the Hunger',
        prompt: 'Farah craves challenging goals and feedback on her score. Which McClelland need?',
        options: [
          { e: '🎯', t: 'nAch: need for achievement', ok: true, fb: 'Matched! nAch loves challenge and feedback.' },
          { e: '👑', t: 'nPow: need for power', ok: false, fb: 'That craves influence over others.' },
          { e: '🤗', t: 'nAff: need for affiliation', ok: false, fb: 'That craves friendly relationships.' }
        ],
        teach: 'McClelland: nAch achievement, nPow power, nAff affiliation. Motivation needs intensity, direction, persistence.'
      }
    ],
    skeleton: [
      'Define: Motivation is intensity, direction and persistence of effort toward a goal.',
      'Model: Maslow five needs, Herzberg two factors and McClelland nAch, nPow, nAff.',
      'Explain: Hygiene prevents dissatisfaction; motivators, esteem and achievement create drive.',
      'Example/Conclude: Feed, secure and recognise climbers, then give nAch staff a challenging peak.'
    ]
  },
  7: {
    world: 'The Motivation Game Engine',
    place: 'A video-game engine where one zero breaks the whole combo',
    hero: '🎮',
    cast: ['🕹️ Player Nina', '🧑‍💻 Designer Leo', '🏆 Referee Hana'],
    sky: 'linear-gradient(180deg,#111827 0%,#6d28d9 60%,#22d3ee 100%)',
    ground: '🎮 ⭐ 🕹️ ⭐ 🎮 ⭐ 🕹️',
    intro: 'Charge every multiplier. Design a level worth replaying.',
    missions: [
      {
        type: 'choice',
        title: 'Zero Breaks the Combo',
        prompt: 'Nina loves the prize and trusts the reward, but believes effort will never work. Motivation?',
        options: [
          { e: '0️⃣', t: 'Zero: expectancy is zero', ok: true, fb: 'Combo broken! Vroom: Expectancy times Instrumentality times Valence. Any zero makes motivation zero.' },
          { e: '🔥', t: 'High: prize is loved', ok: false, fb: 'Valence alone cannot save a zero multiplier.' },
          { e: '➕', t: 'Add them up instead', ok: false, fb: 'No adding. Vroom multiplies E, I and V.' }
        ],
        teach: 'Vroom: Motivation = E x I x V. Any zero equals zero motivation.'
      },
      {
        type: 'match',
        title: 'Fair Play Call',
        prompt: 'Hana explains the decision respectfully and listens. Which justice is this?',
        options: [
          { e: '💬', t: 'Interactional justice', ok: true, fb: 'Correct call! Respectful treatment and explanation.' },
          { e: '🎁', t: 'Distributive justice', ok: false, fb: 'That is fairness of outcomes received.' },
          { e: '📋', t: 'Procedural justice', ok: false, fb: 'That is fairness of the process used.' }
        ],
        teach: 'Three justices: distributive outcomes, procedural process, interactional treatment.'
      },
      {
        type: 'collect',
        title: 'Design the Level',
        prompt: 'Collect ingredients that raise MPS and goal power.',
        options: [
          { e: '🎨', t: 'Skill variety, identity, significance', ok: true, fb: 'Collected! Their average starts the MPS formula.' },
          { e: '🕊️', t: 'Autonomy plus feedback', ok: true, fb: 'Collected! MPS multiplies by autonomy and feedback. A zero kills it.' },
          { e: '🎯', t: 'Specific challenging goal with feedback', ok: true, fb: 'Collected! Specific challenging goals plus feedback lift performance and self-efficacy.' },
          { e: '😶', t: 'Vague goal: do your best', ok: false, fb: 'Weak level. Vague goals guide poorly.' },
          { e: '🔒', t: 'No freedom, no feedback', ok: false, fb: 'Engine stalls. Autonomy or feedback at zero crushes MPS.' }
        ],
        teach: 'MPS = average(variety, identity, significance) x autonomy x feedback. Goals: specific, challenging, feedback.'
      }
    ],
    skeleton: [
      'Define: Motivation depends on expectancy, fairness, job design, goals and self-efficacy.',
      'Model: Vroom E x I x V, MPS formula and distributive, procedural, interactional justice.',
      'Explain: Any zero in E x I x V or MPS multipliers collapses motivation; specific challenging goals with feedback raise it.',
      'Example/Conclude: Give Nina belief, fair process and feedback, and her self-efficacy powers the next level.'
    ]
  },
  8: {
    world: 'Cricket Team Dressing Room',
    place: 'A cricket dressing room turning strangers into a match-winning team',
    hero: '🏏',
    cast: ['🏏 Captain Arjun', '🧤 Keeper Priya', '🎳 Bowler Sam'],
    sky: 'linear-gradient(180deg,#065f46 0%,#34d399 55%,#fef9c3 100%)',
    ground: '🏏 🌱 🏆 🌱 🏏 🌱 🏆',
    intro: 'Build synergy. Beat loafing and groupthink before the final.',
    missions: [
      {
        type: 'choice',
        title: 'Sum or Synergy?',
        prompt: 'Arjun wants more than adding individual scores. What must the side become?',
        options: [
          { e: '✨', t: 'A team with synergy', ok: true, fb: 'Yes! A group sums parts; a team creates synergy, more than the sum.' },
          { e: '➕', t: 'A group sharing a room', ok: false, fb: 'Just a sum. No shared performance lift yet.' },
          { e: '🛋️', t: 'Stars hiding in the team', ok: false, fb: 'That invites social loafing: less effort when individual work hides.' }
        ],
        teach: 'Group = sum of parts. Team = synergy beyond the sum. Watch social loafing.'
      },
      {
        type: 'order',
        title: 'Season Journey',
        prompt: 'Order Tuckman stages. Halfway alarm rings at 50% time: punctuated equilibrium.',
        options: [
          { e: '👋', t: 'Forming: polite, uncertain', ok: true, fb: 'First meeting. Roles and norms are unclear.' },
          { e: '⛈️', t: 'Storming: conflict over roles', ok: true, fb: 'Storm hits. Status and leadership get contested.' },
          { e: '🤝', t: 'Norming: shared norms settle', ok: true, fb: 'Norms form. Cohesion grows.' },
          { e: '🏆', t: 'Performing: team delivers', ok: true, fb: 'Full flow. Structure supports performance.' },
          { e: '👋', t: 'Adjourning: wrap up, say goodbye', ok: true, fb: 'Season ends. Reflect and disband.' }
        ],
        teach: 'Tuckman: forming, storming, norming, performing, adjourning. Punctuated equilibrium: halfway alarm at 50% time.'
      },
      {
        type: 'clues',
        title: 'Dressing Room Danger',
        prompt: 'Tap every groupthink clue before the final selection.',
        options: [
          { e: '🙊', t: 'Nobody dares disagree with captain', ok: true, fb: 'Clue! Pressure for unanimity silences doubt.' },
          { e: '🪞', t: 'We are always right, no need to check', ok: true, fb: 'Clue! Illusion of invulnerability.' },
          { e: '🚫', t: 'Outside advice is mocked away', ok: true, fb: 'Clue! Dismissing outsiders protects a bad plan.' },
          { e: '🗣️', t: 'Priya challenges the plan openly', ok: false, fb: 'Healthy sign. Open dissent fights groupthink; clear roles, norms and status help too.' }
        ],
        teach: 'Groupthink: harmony pressure kills critical thinking. Roles, norms and status shape behaviour.'
      }
    ],
    skeleton: [
      'Define: A group interacts and shares identity; a team adds synergy and mutual accountability.',
      'Model: Tuckman forming, storming, norming, performing, adjourning; punctuated equilibrium at 50% time.',
      'Explain: Roles, norms and status guide behaviour; social loafing and groupthink weaken teams.',
      'Example/Conclude: A captain who invites dissent and names roles turns a squad into a synergistic team.'
    ]
  }
};

const WORLDS_B = {
  9: {
    world: 'Signal Island Relay',
    place: 'A lighthouse island where every message must cross stormy water',
    hero: '📡',
    cast: ['🧑‍✈️ Captain Sender', '📻 Radio Ravi', '🧕 Receiver Ruma'],
    sky: 'linear-gradient(180deg,#0b3b5e 0%,#1a7f8e 55%,#f7c873 100%)',
    ground: '🌊🏝️🗼🌊⛵🌊🏝️🌊',
    intro: 'Get the captain’s message across the island — clear, complete, confirmed.',
    missions: [
      {
        type: 'order',
        title: 'Light the Relay',
        prompt: 'Tap the signal path in the order a message truly travels.',
        options: [
          { e: '🧑‍✈️', t: 'Sender has the idea', ok: true, fb: 'It starts with the sender, who holds the meaning to share.' },
          { e: '🔐', t: 'Encode into words/signs', ok: true, fb: 'Encoding turns the idea into words, symbols or gestures.' },
          { e: '📻', t: 'Channel carries it', ok: true, fb: 'The channel is the medium — speech, writing, phone or video.' },
          { e: '🔓', t: 'Decode the meaning', ok: true, fb: 'The receiver decodes, interpreting what the symbols mean.' },
          { e: '🧕', t: 'Receiver understands', ok: true, fb: 'The receiver is the person the meaning must reach.' },
          { e: '↩️', t: 'Feedback returns', ok: true, fb: 'Feedback confirms understanding and closes the loop.' }
        ],
        teach: 'Loop: sender → encode → channel → decode → receiver → feedback.'
      },
      {
        type: 'collect',
        title: 'Clear the Static',
        prompt: 'Collect the noise gremlins wrecking the island signal.',
        options: [
          { e: '🧹', t: 'Filtering — hiding bad news', ok: true, fb: 'Filtering distorts the message as it passes upward.' },
          { e: '📬', t: 'Overload — too many messages', ok: true, fb: 'Overload buries the important signal under volume.' },
          { e: '😡', t: 'Emotion — anger twists hearing', ok: true, fb: 'Strong emotion colours how a message is received.' },
          { e: '✅', t: 'Feedback — checking meaning', ok: false, fb: 'Feedback is not noise; it repairs the loop.' },
          { e: '🎯', t: 'Clear, simple words', ok: false, fb: 'Clarity fights noise — jargon is the gremlin here.' }
        ],
        teach: 'Noise: filtering, overload, emotion and jargon distort meaning.'
      },
      {
        type: 'choice',
        title: 'The Hard News Crossing',
        prompt: 'Ruma is upset about a rota change. Which crossing carries feelings best?',
        options: [
          { e: '📄', t: 'Pin a printed report', ok: false, fb: 'Reports are the leanest medium — no tone, no instant reply.' },
          { e: '📧', t: 'Send a long email', ok: false, fb: 'Email sits between lean and rich; feelings still get misread.' },
          { e: '🤝', t: 'Meet face-to-face', ok: true, fb: 'Face-to-face is richest: words, tone, expression and instant feedback.' },
          { e: '🍇', t: 'Let the grapevine carry it', ok: false, fb: 'The grapevine is fast and informal, but rumours bend the truth.' }
        ],
        teach: 'Richness: reports leanest; email, phone, video between; face-to-face richest. Grapevine = fast, informal.'
      }
    ],
    skeleton: [
      'Define: Communication is transferring meaning so it is understood, not merely sent.',
      'Model: Sender encodes → channel → receiver decodes → feedback; noise (filtering, overload, emotion, jargon) distorts each step.',
      'Explain: Richness rises from reports (leanest) through email, phone and video to face-to-face (richest); flow runs downward, upward and lateral, while the grapevine spreads fast and informally.',
      'Example/Conclude: Sensitive news suits face-to-face with feedback; routine facts suit lean reports — match medium to message.'
    ]
  },
  10: {
    world: 'Captain’s Crew Voyage',
    place: 'A sailing ship where the crew changes with every island',
    hero: '⛵',
    cast: ['🧭 Captain Asha', '🌱 New Sailor', '⭐ Expert Mate'],
    sky: 'linear-gradient(180deg,#1d2a6b 0%,#3a7bd5 55%,#ffd9a0 100%)',
    ground: '🌊⛵🌊🏝️🌊🧭🌊⛵',
    intro: 'Sail the crew home — lead each sailor the way they need.',
    missions: [
      {
        type: 'match',
        title: 'Match the Sailor',
        prompt: 'A brand-new sailor, keen but unable to tie knots. SLII says…',
        options: [
          { e: '🧭', t: 'D1 Directing — show each step', ok: true, fb: 'Low competence needs directing: clear tasks, close guidance.' },
          { e: '🗣️', t: 'D2 Coaching — explain and persuade', ok: false, fb: 'Coaching fits some skill but shaky commitment — not a total beginner.' },
          { e: '🤲', t: 'D3 Supporting — listen, share decisions', ok: false, fb: 'Supporting fits capable but insecure followers.' },
          { e: '🕊️', t: 'D4 Delegating — hand it over', ok: false, fb: 'Delegating an untrained sailor invites a shipwreck.' }
        ],
        teach: 'SLII: D1 directing, D2 coaching, D3 supporting, D4 delegating — match follower readiness.'
      },
      {
        type: 'choice',
        title: 'Storm at the Wheel',
        prompt: 'Deadline storm ahead, crew exhausted. The 9,9 captain…',
        options: [
          { e: '⚙️', t: 'Task only — push harder', ok: false, fb: 'High task, low people burns the crew out.' },
          { e: '🍰', t: 'People only — cancel the work', ok: false, fb: 'High people, low task misses the harbour.' },
          { e: '🌟', t: 'Both high — plan with crew, protect rest', ok: true, fb: 'Blake & Mouton’s 9,9 team style: high task and high people together.' },
          { e: '😴', t: 'Neither — drift and hope', ok: false, fb: 'Low task, low people leads nowhere.' }
        ],
        teach: 'Leadership balances task focus and people focus; 9,9 team = both high.'
      },
      {
        type: 'clues',
        title: 'Spot the Transformational Captain',
        prompt: 'Tap every clue that shows transformational, not transactional, leading.',
        options: [
          { e: '🔥', t: 'Inspires a shared vision', ok: true, fb: 'Inspirational motivation lifts crew beyond self-interest.' },
          { e: '💡', t: 'Invites wild new ideas', ok: true, fb: 'Intellectual stimulation challenges old ways of thinking.' },
          { e: '🎁', t: 'Pays a bonus per knot tied', ok: false, fb: 'Reward-for-effort exchange is transactional leadership.' },
          { e: '🌱', t: 'Coaches each sailor personally', ok: true, fb: 'Individualised consideration grows each follower.' }
        ],
        teach: 'Transformational four I’s: idealised influence, inspirational motivation, intellectual stimulation, individualised consideration — vs transactional rewards.'
      }
    ],
    skeleton: [
      'Define: Leadership influences others toward goals, balancing task focus with people focus.',
      'Model: Blake & Mouton 9,9 team (both high); SLII matches style to readiness — D1 directing, D2 coaching, D3 supporting, D4 delegating.',
      'Explain: Transformational leaders use the four I’s (idealised influence, inspirational motivation, intellectual stimulation, individualised consideration); transactional leaders exchange rewards. Servant, authentic and ethical leadership put followers, genuineness and right conduct first.',
      'Example/Conclude: Direct a beginner, delegate to an expert — the best style fits the follower and situation.'
    ]
  },
  11: {
    world: 'Throne & Torch Court',
    place: 'A palace where some rule by crown, others by wisdom',
    hero: '👑',
    cast: ['👑 Queen Zara', '🧙 Sage Noor', '🛡️ Guard Captain'],
    sky: 'linear-gradient(180deg,#2b1055 0%,#7597de 60%,#f6d365 100%)',
    ground: '🏰🕯️👑🕯️🏰⚔️🏰🕯️',
    intro: 'Win the court’s loyalty — choose power that lasts.',
    missions: [
      {
        type: 'collect',
        title: 'Brew Dependence',
        prompt: 'Collect what makes the court depend on Sage Noor.',
        options: [
          { e: '⭐', t: 'Important — her advice matters', ok: true, fb: 'Dependence grows when what you control is important.' },
          { e: '💎', t: 'Scarce — few hold her knowledge', ok: true, fb: 'Scarcity raises dependence on the holder.' },
          { e: '🔒', t: 'Non-substitutable — no replacement', ok: true, fb: 'No substitute means the court must come to her.' },
          { e: '🪑', t: 'A tall chair in court', ok: false, fb: 'Furniture creates no dependence.' },
          { e: '📢', t: 'Shouting the loudest', ok: false, fb: 'Volume is not a valued, scarce resource.' }
        ],
        teach: 'Dependence = important + scarce + non-substitutable resources.'
      },
      {
        type: 'choice',
        title: 'The Stubborn Council',
        prompt: 'Councillors resist the new tax plan. Strongest move?',
        options: [
          { e: '⚔️', t: 'Threaten punishment', ok: false, fb: 'Hard pressure wins compliance at best — and breeds resistance.' },
          { e: '🗣️', t: 'Persuade with reasons and listening', ok: true, fb: 'Soft persuasion tactics beat hard pressure for real support.' },
          { e: '🎁', t: 'Promise rewards only', ok: false, fb: 'Rewards buy compliance, not commitment.' },
          { e: '👑', t: 'Wave the crown silently', ok: false, fb: 'Formal authority alone rarely changes minds.' }
        ],
        teach: 'Soft tactics (persuasion) beat hard tactics (pressure) for commitment.'
      },
      {
        type: 'match',
        title: 'Crown or Torch?',
        prompt: 'Courtiers follow Sage Noor willingly, even unseen. That power is…',
        options: [
          { e: '👑', t: 'Legitimate — formal chair', ok: false, fb: 'Legitimate power comes from the formal position, not the person.' },
          { e: '🔥', t: 'Expert + referent — personal power', ok: true, fb: 'Expertise and admiration create commitment, not mere compliance.' },
          { e: '💰', t: 'Reward — control of prizes', ok: false, fb: 'Reward power is formal and buys compliance.' },
          { e: '⛓️', t: 'Coercive — fear of punishment', ok: false, fb: 'Coercive power forces compliance while fear lasts.' }
        ],
        teach: 'Formal (legitimate/reward/coercive) → compliance; personal (expert/referent) → commitment.'
      }
    ],
    skeleton: [
      'Define: Power is the capacity to influence others’ behaviour; politics is using that influence.',
      'Model: Formal bases — legitimate, reward, coercive — yield compliance; personal bases — expert, referent — yield commitment.',
      'Explain: Dependence on important, scarce, non-substitutable resources creates power; soft persuasion beats hard pressure; impression management shapes how others see you.',
      'Example/Conclude: A respected expert moves people willingly — personal power outlasts the chair.'
    ]
  },
  12: {
    world: 'Orange Grove Treaty',
    place: 'Two villages, one grove, and a single prized orange',
    hero: '🍊',
    cast: ['🧑‍🌾 Farmer Fathima', '🧑‍🍳 Baker Bilal', '🕊️ Elder Mediator'],
    sky: 'linear-gradient(180deg,#7b2d8b 0%,#e0653a 55%,#ffd166 100%)',
    ground: '🌳🍊🌳🏡🌳🍊🌳🏡',
    intro: 'Settle the orange dispute so both villages feast.',
    missions: [
      {
        type: 'clues',
        title: 'The Orange Mystery',
        prompt: 'Both demand the whole orange. Tap clues to their real interests.',
        options: [
          { e: '🧃', t: 'Fathima needs juice for her stall', ok: true, fb: 'Her interest is the juice — not the peel.' },
          { e: '🍰', t: 'Bilal needs peel for his cake', ok: true, fb: 'His interest is the peel — not the juice.' },
          { e: '📣', t: 'Both shouted loudest', ok: false, fb: 'Volume reveals positions, not interests.' },
          { e: '🤔', t: 'Asking WHY each wants it', ok: true, fb: 'Asking why uncovers interests behind positions.' }
        ],
        teach: 'Negotiate interests (WHY), not positions (WHAT) — the orange story.'
      },
      {
        type: 'collect',
        title: 'Grow the Pie',
        prompt: 'Collect moves that make a bigger pie for both villages.',
        options: [
          { e: '❓', t: 'Ask why — find interests', ok: true, fb: 'Interests reveal trades where both can win.' },
          { e: '🤝', t: 'Collaborate on a joint solution', ok: true, fb: 'Collaborating seeks a win for both sides.' },
          { e: '🥧', t: 'Add value — juice stall + bakery deal', ok: true, fb: 'Integrative bargaining grows the pie before dividing it.' },
          { e: '⚔️', t: 'Compete — winner takes all', ok: false, fb: 'Competing splits a fixed pie; one side loses.' },
          { e: '🙈', t: 'Avoid — let the orange rot', ok: false, fb: 'Avoiding settles nothing.' }
        ],
        teach: 'Distributive = fixed pie, win–lose; integrative = bigger pie, win–win.'
      },
      {
        type: 'match',
        title: 'The Backup Basket',
        prompt: 'Bilal can buy peel from the next town if talks fail. That is his…',
        options: [
          { e: '🧺', t: 'BATNA — best backup if no deal', ok: true, fb: 'BATNA is the best alternative to a negotiated agreement.' },
          { e: '🍊', t: 'Position — the whole orange', ok: false, fb: 'A position is what he demands, not his backup.' },
          { e: '😡', t: 'Relationship conflict', ok: false, fb: 'Anger at a person is relationship conflict, and it hurts.' },
          { e: '💬', t: 'Task conflict', ok: false, fb: 'Debating the work itself is task conflict, which can help.' }
        ],
        teach: 'BATNA = your best backup; a strong BATNA strengthens your hand.'
      }
    ],
    skeleton: [
      'Define: Conflict is perceived incompatibility; negotiation settles it by exchanging offers.',
      'Model: Five styles — compete, collaborate, compromise, avoid, accommodate; ask WHY (interests), not WHAT (positions), as in the orange story.',
      'Explain: Task debate can help decisions, relationship anger hurts; distributive bargaining splits a fixed pie, integrative bargaining grows a bigger pie; BATNA is your best backup.',
      'Example/Conclude: Juice to one, peel to the other — interests turn a fight into a feast.'
    ]
  },
  13: {
    world: 'Blueprint City',
    place: 'A growing city where every street needs a designer',
    hero: '🏙️',
    cast: ['🏗️ Mayor Maryam', '🗺️ Planner Dev', '🧑‍🤝‍🧑 City Crew'],
    sky: 'linear-gradient(180deg,#0f2027 0%,#2c5364 55%,#a8e063 100%)',
    ground: '🏢🏗️🏠🌉🏢🏭🏠🏢',
    intro: 'Design the city so work flows without chaos.',
    missions: [
      {
        type: 'collect',
        title: 'Gather the Building Blocks',
        prompt: 'Collect true elements of organisational structure.',
        options: [
          { e: '🔧', t: 'Specialisation — divided tasks', ok: true, fb: 'Specialisation splits work into defined jobs.' },
          { e: '🗂️', t: 'Departmentalisation — grouped jobs', ok: true, fb: 'Departmentalisation groups jobs into units.' },
          { e: '👥', t: 'Span of control — reports per boss', ok: true, fb: 'Span of control sets how many report to one manager.' },
          { e: '🎨', t: 'Office wall colour', ok: false, fb: 'Décor is not a structural element.' },
          { e: '☕', t: 'Tea-break timing', ok: false, fb: 'Breaks do not design the structure.' }
        ],
        teach: 'Seven elements: specialisation, departmentalisation, chain of command, span of control, centralisation, formalisation, boundary spanning.'
      },
      {
        type: 'match',
        title: 'Two Bosses, One Builder',
        prompt: 'A builder reports to both the roads chief and the bridges chief. This is…',
        options: [
          { e: '🔀', t: 'Matrix — breaks unity of command', ok: true, fb: 'Matrix gives two bosses, breaking unity of command.' },
          { e: '🪜', t: 'Simple structure — one boss', ok: false, fb: 'Simple structure keeps authority with one person.' },
          { e: '📜', t: 'Bureaucracy — strict rules', ok: false, fb: 'Bureaucracy runs on rules and hierarchy, not dual bosses.' },
          { e: '🌐', t: 'Virtual — outsourced network', ok: false, fb: 'Virtual structures outsource core functions to a network.' }
        ],
        teach: 'Matrix = dual command; simple, bureaucracy and virtual are other designs.'
      },
      {
        type: 'choice',
        title: 'The Tall Tower Problem',
        prompt: 'City crew grew huge; approvals crawl through many layers. Smarter span?',
        options: [
          { e: '🪜', t: 'Narrow span — more managers, taller tower', ok: false, fb: 'Span of 4 for 4096 workers needs 1365 managers — tall and slow.' },
          { e: '🌉', t: 'Wider span — fewer layers, flatter city', ok: true, fb: 'Span of 8 for 4096 workers needs 585 managers — flatter, faster.' },
          { e: '🔒', t: 'Centralise every decision at the top', ok: false, fb: 'Centralisation bottlenecks decisions with the mayor.' },
          { e: '📏', t: 'Formalise every tiny step', ok: false, fb: 'Heavy formalisation stiffens the city into a mechanistic design.' }
        ],
        teach: '4096 workers: span 4 = 1365 managers; span 8 = 585. Mechanistic = strict, tall; organic = flat, loose.'
      }
    ],
    skeleton: [
      'Define: Structure is how tasks are divided, grouped and coordinated.',
      'Model: Seven elements — specialisation, departmentalisation, chain of command, span of control, centralisation, formalisation, boundary spanning.',
      'Explain: Matrix gives two bosses and breaks unity of command; 4096 workers need 1365 managers at span 4 but 585 at span 8; mechanistic designs are strict and tall, organic designs flat and loose; forms include simple, bureaucracy, matrix and virtual.',
      'Example/Conclude: Stable work suits mechanistic order; changing work suits organic flexibility.'
    ]
  },
  14: {
    world: 'Hidden Temple Village',
    place: 'A village whose real rules are carved where visitors cannot see',
    hero: '🏯',
    cast: ['🧓 Elder Uma', '🌱 Newcomer Nia', '🎭 Storyteller Sam'],
    sky: 'linear-gradient(180deg,#134e5e 0%,#71b280 60%,#f9e79f 100%)',
    ground: '🌴🏯🌴🛖🌴🎋🌴🏯',
    intro: 'Learn the village way — deeper than what eyes can see.',
    missions: [
      {
        type: 'clues',
        title: 'Dig Below the Temple',
        prompt: 'Tap clues pointing to basic assumptions — the deepest layer.',
        options: [
          { e: '🪨', t: '“Elders are always right” — never questioned', ok: true, fb: 'Unquestioned beliefs are basic assumptions, hardest to change.' },
          { e: '👘', t: 'Festival clothes on display', ok: false, fb: 'Visible artefacts are the surface layer of culture.' },
          { e: '📜', t: '“We value honesty” on the wall', ok: false, fb: 'Stated beliefs are espoused values, not assumptions.' },
          { e: '🤫', t: 'Newcomers silently copy the old ways', ok: true, fb: 'Taken-for-granted ways reveal basic assumptions at work.' }
        ],
        teach: 'Schein: artefacts (seen) → espoused values (stated) → basic assumptions (deepest, hardest to change).'
      },
      {
        type: 'order',
        title: 'Nia Becomes a Villager',
        prompt: 'Tap Nia’s socialisation journey in order.',
        options: [
          { e: '🎒', t: 'Pre-arrival — learns before joining', ok: true, fb: 'Pre-arrival brings expectations formed before entry.' },
          { e: '👀', t: 'Encounter — reality meets expectations', ok: true, fb: 'Encounter tests expectations against real village life.' },
          { e: '🦋', t: 'Metamorphosis — truly one of us', ok: true, fb: 'Metamorphosis means the newcomer has internalised the culture.' }
        ],
        teach: 'Socialisation: pre-arrival → encounter → metamorphosis.'
      },
      {
        type: 'collect',
        title: 'How the Village Teaches',
        prompt: 'Collect ways newcomers learn the culture.',
        options: [
          { e: '📖', t: 'Stories of village heroes', ok: true, fb: 'Stories carry values in memorable form.' },
          { e: '🎉', t: 'Rituals and festivals', ok: true, fb: 'Rituals repeat and reinforce what matters.' },
          { e: '🗿', t: 'Symbols — the temple carving', ok: true, fb: 'Symbols stand for deeper shared meanings.' },
          { e: '🌧️', t: 'The weather forecast', ok: false, fb: 'Weather teaches climate of the sky, not culture.' },
          { e: '🧾', t: 'A price list', ok: false, fb: 'Prices alone do not transmit shared values.' }
        ],
        teach: 'Culture is learned via stories, rituals, symbols and language.'
      }
    ],
    skeleton: [
      'Define: Culture is shared values and assumptions guiding behaviour; climate is how it feels day to day.',
      'Model: Schein’s layers — artefacts, espoused values, basic assumptions (hardest to change); types include clan, adhocracy, hierarchy and market.',
      'Explain: Socialisation runs pre-arrival → encounter → metamorphosis; culture is learned through stories, rituals, symbols and language.',
      'Example/Conclude: Change the poster and little moves — change basic assumptions and culture truly shifts.'
    ]
  },
  15: {
    world: 'River Dam Shift',
    place: 'A valley town moving its river to a new course',
    hero: '🌊',
    cast: ['🧑‍🔧 Engineer Esha', '🧑‍🌾 Farmer Faris', '🏘️ Town Council'],
    sky: 'linear-gradient(180deg,#355c7d 0%,#6c9b8f 55%,#f8b195 100%)',
    ground: '🏔️🌊🏘️🌾🌊🏗️🌾🏔️',
    intro: 'Move the river without flooding the town’s trust.',
    missions: [
      {
        type: 'order',
        title: 'Lewin’s River Steps',
        prompt: 'Tap the change journey in Lewin’s order.',
        options: [
          { e: '🧊', t: 'Unfreeze — loosen old habits', ok: true, fb: 'Unfreezing breaks attachment to the old way.' },
          { e: '🌊', t: 'Move — shift to the new course', ok: true, fb: 'Movement installs the new behaviour.' },
          { e: '❄️', t: 'Refreeze — lock in the new way', ok: true, fb: 'Refreezing stabilises change so it lasts.' }
        ],
        teach: 'Lewin: unfreeze → move → refreeze.'
      },
      {
        type: 'collect',
        title: 'Scan the Horizon',
        prompt: 'Collect PESTEL forces pushing the town to change.',
        options: [
          { e: '🏛️', t: 'Political — new water policy', ok: true, fb: 'Political forces reshape what towns must do.' },
          { e: '💻', t: 'Technological — smart sensors', ok: true, fb: 'Technology opens new ways of working.' },
          { e: '⚖️', t: 'Legal — new safety law', ok: true, fb: 'Legal change compels new practices.' },
          { e: '🎲', t: 'Luck of the dice', ok: false, fb: 'Chance is not a PESTEL force.' },
          { e: '🍰', t: 'Town bake-off results', ok: false, fb: 'A bake-off does not drive organisational change.' }
        ],
        teach: 'PESTEL: political, economic, social, technological, environmental, legal.'
      },
      {
        type: 'clues',
        title: 'Farmers at the Gate',
        prompt: 'Farmers fear losing water. Tap every move that melts resistance.',
        options: [
          { e: '📚', t: 'Educate — show the water plan clearly', ok: true, fb: 'Education replaces fearful rumour with facts.' },
          { e: '🤝', t: 'Involve — farmers help design channels', ok: true, fb: 'Involvement turns resisters into co-owners.' },
          { e: '🛟', t: 'Support — help during the switch', ok: true, fb: 'Support eases the pain of adjusting.' },
          { e: '⛓️', t: 'Coerce — force them first', ok: false, fb: 'Coercion is the last resort; it breeds lasting resistance.' }
        ],
        teach: 'Beat resistance: educate, involve, support — coercion last.'
      }
    ],
    skeleton: [
      'Define: Change is moving from a current state to a desired future state.',
      'Model: Lewin — unfreeze, move, refreeze; force-field analysis weighs driving forces against restraining forces; PESTEL scans political, economic, social, technological, environmental and legal forces.',
      'Explain: Resistance falls through education, involvement and support, with coercion last; appreciative inquiry builds on strengths through the 4Ds — discovery, dreaming, design, destiny.',
      'Example/Conclude: Strengthen driving forces and soften restraining ones, then refreeze the new way.'
    ]
  },
  16: {
    world: 'Future Campus',
    place: 'A campus where every kind of mind builds tomorrow together',
    hero: '🌍',
    cast: ['🧕 Student Sana', '🧑‍🦽 Designer Dan', '🌱 Green Club'],
    sky: 'linear-gradient(180deg,#0f3460 0%,#533483 55%,#e94560 100%)',
    ground: '🏫🌳🧑‍🤝‍🧑🌍♻️🌳🏫🌳',
    intro: 'Build a campus that is fair to people and planet.',
    missions: [
      {
        type: 'match',
        title: 'Surface or Deep?',
        prompt: 'Sana’s values and way of thinking differ from Dan’s. That diversity is…',
        options: [
          { e: '🧠', t: 'Deep-level — values and thinking', ok: true, fb: 'Deep-level diversity is values, beliefs and thinking styles.' },
          { e: '👀', t: 'Surface-level — visible traits', ok: false, fb: 'Surface-level diversity is what eyes see first.' },
          { e: '🎭', t: 'Stereotype threat', ok: false, fb: 'Stereotype threat is fear of confirming a negative stereotype.' },
          { e: '🔥', t: 'Burnout', ok: false, fb: 'Burnout is exhaustion from chronic overload.' }
        ],
        teach: 'Diversity: surface = visible; deep = values and thinking.'
      },
      {
        type: 'clues',
        title: 'The Triple Bottom Line',
        prompt: 'Tap every clue the campus truly serves people, planet and profit.',
        options: [
          { e: '🧑‍🤝‍🧑', t: 'Fair pay and safe work — people', ok: true, fb: 'People is one leg of the triple bottom line.' },
          { e: '🌱', t: 'Solar roofs, less waste — planet', ok: true, fb: 'Planet is the environmental leg.' },
          { e: '💰', t: 'Sustainable surplus — profit', ok: true, fb: 'Profit keeps the mission alive.' },
          { e: '📜', t: 'Only obeying the law', ok: false, fb: 'CSR goes beyond law; mere compliance is not enough.' }
        ],
        teach: 'Triple bottom line: people, planet, profit. CSR = responsibility beyond law.'
      },
      {
        type: 'choice',
        title: 'Always-On Alert',
        prompt: 'Club chats ping all night; members are exhausted. Healthiest fix?',
        options: [
          { e: '📱', t: 'Stay always-on, reply instantly', ok: false, fb: 'Always-on culture erodes rest and feeds burnout.' },
          { e: '🌙', t: 'Set boundaries — quiet hours', ok: true, fb: 'Work–life boundaries protect recovery and performance.' },
          { e: '☕', t: 'More coffee, less sleep', ok: false, fb: 'Caffeine masks exhaustion; it does not cure it.' },
          { e: '🏃', t: 'Add more tasks to forget stress', ok: false, fb: 'More load deepens burnout.' }
        ],
        teach: 'Boundaries beat always-on; unchecked overload leads to burnout.'
      }
    ],
    skeleton: [
      'Define: Contemporary issues include diversity, well-being, ethics and social responsibility.',
      'Model: Diversity is surface-level (visible) or deep-level (values and thinking); stereotype threat can depress performance; ethics weighs utilitarian outcomes, rights and justice.',
      'Explain: Work–life boundaries guard against always-on burnout; the triple bottom line balances people, planet and profit; CSR acts beyond what law requires.',
      'Example/Conclude: A campus fair to people and planet, within the law and beyond it, wins lasting trust.'
    ]
  }
};

const OB_WORLDS = Object.assign({}, WORLDS_A, WORLDS_B);
// =========================================================================
// OB WORLDS ENGINE — every week is an explorable place, not a slide.
// Story + characters + choices with consequences. 3 missions per world:
// choice / collect / order / match / clues. Earn ⭐⭐⭐, then exam line.
// =========================================================================
function mountObVisual(type, el, titleEl) {
  const data = OB_WEEKS.find(w => w.visualType === type) || OB_WEEKS[obState.week - 1];
  const world = (typeof OB_WORLDS !== 'undefined' && OB_WORLDS[data.week]) || null;
  if (!world) { el.innerHTML = '<p class="text-sm text-slate-600">World loading…</p>'; return; }
  let mission = 0, stars = 0;
  const total = world.missions.length;

  function sceneHTML() {
    return `
    <div class="obw-scene" style="background:${world.sky}" role="img" aria-label="${world.world}: ${world.place}">
      <div class="absolute inset-x-0 top-0 p-4 sm:p-5 flex items-start justify-between gap-3">
        <div>
          <div class="text-[11px] uppercase tracking-widest font-black text-white/85">Week ${data.week} world</div>
          <div class="font-display text-2xl sm:text-3xl font-bold drop-shadow">${world.world}</div>
          <div class="text-sm text-white/90">${world.place}</div>
        </div>
        <div class="text-2xl shrink-0" aria-label="${stars} of ${total} stars earned">${'⭐'.repeat(stars)}<span class="opacity-35">${'⭐'.repeat(total - stars)}</span></div>
      </div>
      <div class="absolute inset-x-0 bottom-9 flex items-end justify-center gap-4 sm:gap-8 px-4">
        <div class="text-center"><div class="obw-cast">${(world.cast[0] || '').split(' ')[0]}</div><div class="text-[11px] font-bold bg-black/35 rounded-full px-2 py-0.5">${(world.cast[0] || '').split(' ').slice(1).join(' ')}</div></div>
        <div class="text-center"><div class="obw-hero">${world.hero}</div></div>
        <div class="text-center"><div class="obw-cast">${(world.cast[1] || '').split(' ')[0]}</div><div class="text-[11px] font-bold bg-black/35 rounded-full px-2 py-0.5">${(world.cast[1] || '').split(' ').slice(1).join(' ')}</div></div>
        <div class="text-center hidden sm:block"><div class="obw-cast">${(world.cast[2] || '').split(' ')[0]}</div><div class="text-[11px] font-bold bg-black/35 rounded-full px-2 py-0.5">${(world.cast[2] || '').split(' ').slice(1).join(' ')}</div></div>
      </div>
      <div class="absolute inset-x-0 bottom-0 text-center text-xl tracking-[.35em] bg-black/25 py-1" aria-hidden="true">${world.ground}</div>
    </div>
    <p class="text-base font-semibold text-[#13223b]">🎯 ${world.intro}</p>
    <div class="flex items-center gap-1.5" aria-hidden="true">
      ${world.missions.map((m, i) => `<span class="h-2 flex-1 rounded-full ${i < mission ? 'bg-emerald-500' : i === mission ? 'bg-amber-400' : 'bg-slate-200'}"></span>`).join('')}
    </div>`;
  }

  function shuffled(arr, seed) {
    const a = arr.map((v, i) => ({ v, i }));
    let s = seed * 7919 + 13;
    for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function renderMission() {
    const m = world.missions[mission];
    const kindLabel = { choice: 'Choose wisely', collect: 'Collect the right ones', order: 'Tap in the right order', match: 'Match it', clues: 'Read the clues, give the verdict' }[m.type] || 'Mission';
    el.innerHTML = sceneHTML() + `
      <div class="rounded-3xl border-2 border-amber-200 bg-amber-50/60 p-4 sm:p-5 space-y-3 obw-pop">
        <div class="flex items-center justify-between gap-2">
          <div class="font-display text-xl sm:text-2xl font-bold text-[#13223b]">Mission ${mission + 1}: ${m.title}</div>
          <span class="text-[11px] font-black uppercase tracking-wider bg-white border border-amber-300 text-amber-800 rounded-full px-2.5 py-1 shrink-0">${kindLabel}</span>
        </div>
        <p class="text-[15px] leading-relaxed text-slate-800">${m.prompt}</p>
        <div id="obw-opts" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>
        <div id="obw-fb" aria-live="polite"></div>
      </div>`;
    const optsEl = el.querySelector('#obw-opts');
    const fbEl = el.querySelector('#obw-fb');
    const order = m.type === 'order' ? shuffled(m.options, data.week * 10 + mission) : m.options.map((v, i) => ({ v, i }));
    let found = 0, picked = new Set(), nextOrder = 0, done = false;
    const need = m.type === 'collect' || m.type === 'clues' ? m.options.filter(o => o.ok).length : m.type === 'order' ? m.options.length : 1;

    function feedback(html, good) {
      fbEl.innerHTML = `<div class="obw-pop rounded-2xl p-3.5 text-sm leading-relaxed border ${good ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}">${html}</div>`;
    }
    function complete() {
      if (done) return; done = true; stars++;
      const last = mission === total - 1;
      fbEl.innerHTML = `
        <div class="obw-pop rounded-2xl p-4 border bg-emerald-50 border-emerald-300 text-emerald-900 space-y-2">
          <div class="text-lg font-black">⭐ Mission complete!</div>
          <p class="text-sm leading-relaxed"><strong>Exam line:</strong> ${m.teach}</p>
          <button id="obw-next" class="ob-btn px-5 rounded-xl bg-[#123c8c] text-white text-sm font-bold min-h-[48px]">${last ? '🏆 Finish the world' : `Mission ${mission + 2} →`}</button>
        </div>`;
      if (typeof playChime === 'function') playChime(659.25);
      el.querySelector('#obw-next').addEventListener('click', () => { mission++; last ? renderFinish() : renderMission(); });
    }

    order.forEach(({ v: opt, i: idx }) => {
      const b = document.createElement('button');
      b.className = 'obw-opt';
      b.innerHTML = `<span class="text-2xl mr-2" aria-hidden="true">${opt.e}</span>${opt.t}`;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        if (done || picked.has(idx)) return;
        if (m.type === 'order') {
          if (idx === nextOrder) {
            picked.add(idx); nextOrder++; b.classList.add('obw-good'); b.setAttribute('aria-pressed', 'true');
            b.innerHTML = `<span class="inline-flex w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-black items-center justify-center mr-2">${nextOrder}</span>${opt.e} ${opt.t}`;
            feedback(`✅ ${opt.fb}`, true);
            if (nextOrder === need) complete();
          } else { b.classList.add('obw-shake'); setTimeout(() => b.classList.remove('obw-shake'), 450); feedback(`🤔 Not yet — think what comes ${nextOrder === 0 ? 'first' : 'next'}.`, false); }
          return;
        }
        if (m.type === 'collect' || m.type === 'clues') {
          if (opt.ok) {
            picked.add(idx); found++; b.classList.add('obw-good'); b.setAttribute('aria-pressed', 'true');
            feedback(`✅ ${opt.fb} <strong>(${found}/${need})</strong>`, true);
            if (found === need) complete();
          } else { b.classList.add('obw-bad'); feedback(`❌ ${opt.fb}`, false); }
          return;
        }
        // choice / match: one right answer, wrong teaches and retries
        if (opt.ok) {
          picked.add(idx); b.classList.add('obw-good'); b.setAttribute('aria-pressed', 'true');
          feedback(`✅ ${opt.fb}`, true); complete();
        } else { b.classList.add('obw-bad', 'obw-shake'); setTimeout(() => b.classList.remove('obw-shake'), 450); feedback(`❌ ${opt.fb} <strong>Try again.</strong>`, false); }
      });
      optsEl.appendChild(b);
    });
  }

  function renderFinish() {
    el.innerHTML = sceneHTML() + `
      <div class="obw-pop rounded-3xl p-5 sm:p-6 text-center text-white shadow-md" style="background:linear-gradient(135deg,${data.accent},#0c2963)">
        <div class="text-6xl" aria-hidden="true">🏆</div>
        <div class="font-display text-3xl font-bold mt-2">World complete — ⭐⭐⭐</div>
        <p class="text-blue-100 text-sm mt-1">You explored ${world.world}. Now lock it in:</p>
        <p class="font-display text-xl leading-snug mt-3">★ ${data.memoryHook}</p>
        <div class="flex flex-wrap justify-center gap-2 mt-4">
          <button id="obw-replay" class="ob-btn px-5 rounded-xl bg-white text-[#123c8c] text-sm font-bold min-h-[48px]">↻ Play again</button>
          <button id="obw-quizjump" class="ob-btn px-5 rounded-xl bg-amber-400 text-[#13223b] text-sm font-bold min-h-[48px]">Did it click? Quiz ↓</button>
        </div>
      </div>`;
    if (typeof playChime === 'function') playChime(783.99);
    el.querySelector('#obw-replay').addEventListener('click', () => { mission = 0; stars = 0; renderMission(); });
    el.querySelector('#obw-quizjump').addEventListener('click', () => {
      const q = document.querySelector('[aria-label="Week quiz"]');
      if (q) q.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  renderMission();
}
