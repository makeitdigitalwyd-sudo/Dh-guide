// =========================================================================
// DH GUIDE — THE DIVINE REALITY (INTERACTIVE LEARNING ENGINE)
// VISUAL-FIRST: animated lab on top, one ELI10 line, tap-open steps.
// 16 touch-first visual labs, one per chapter.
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

function divineRing(prog, size) {
  const r = 34, c = 2 * Math.PI * r;
  const off = c - (prog.pct / 100) * c;
  return `
    <div class="relative shrink-0" style="width:${size}px;height:${size}px">
      <svg class="divine-ring" width="${size}" height="${size}" viewBox="0 0 84 84">
        <circle cx="42" cy="42" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="8"/>
        <circle cx="42" cy="42" r="${r}" fill="none" stroke="#d9b44a" stroke-width="8" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
      </svg>
      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <span class="text-xl font-bold leading-none">${prog.count}/${prog.total}</span>
        <span class="text-[9px] uppercase tracking-widest text-blue-100 mt-1">mastered</span>
      </div>
    </div>`;
}

function renderDivineSubjectPage(subj) {
  const stage = document.getElementById('stage');
  const prog = getDivineProgress();
  const next = DIVINE_CHAPTERS.find(c => !divineState.done.has(c.chapter)) || DIVINE_CHAPTERS[0];

  stage.innerHTML = `
    <section class="station-enter space-y-5 max-w-5xl mx-auto">
      <div class="divine-hero p-6 sm:p-9">
        <div class="relative z-10 flex items-center justify-between gap-4">
          <div class="space-y-2 min-w-0">
            <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-amber-300">Subject ${subj.code} · Tzortzis</div>
            <h1 class="font-display text-[34px] sm:text-6xl font-bold leading-[0.95]">The Divine<br/><span class="divine-mirage-word text-amber-300">Reality</span></h1>
            <div dir="rtl" lang="ar" class="font-arabic text-2xl text-amber-200 text-left">${subj.nameAr}</div>
            <p class="text-sm text-blue-100">Mirage → reality. See it. Touch it. Get it.</p>
            <button id="divine-start-btn" class="mt-1 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-95 transition text-[#13223b] text-sm font-bold shadow-lg min-h-[48px]">
              ${prog.count ? `Continue · Chapter ${next.chapter}` : 'Start the journey'} →
            </button>
          </div>
          ${divineRing(prog, 88)}
        </div>
        <div class="relative z-10 flex gap-1.5 mt-6" aria-hidden="true">
          ${DIVINE_CHAPTERS.map(c => `<span class="h-1.5 flex-1 rounded-full ${divineState.done.has(c.chapter) ? 'bg-amber-300' : 'bg-white/25'}"></span>`).join('')}
        </div>
      </div>

      ${DIVINE_PARTS.map(part => {
        const chapters = DIVINE_CHAPTERS.filter(c => c.part === part.id);
        const partDone = chapters.filter(c => divineState.done.has(c.chapter)).length;
        return `
        <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6">
          <div class="flex items-center justify-between gap-3 px-1 pb-3">
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-[#13223b] leading-none">
              <span aria-hidden="true">${part.icon}</span> ${part.title}
            </h2>
            <span class="text-[11px] font-bold px-2.5 py-1 rounded-full text-white shrink-0" style="background:${part.color}">${partDone}/${chapters.length}</span>
          </div>
          <p class="text-xs text-slate-500 px-1 pb-4">${part.blurb}</p>
          <div class="divine-path grid grid-cols-1 sm:grid-cols-2 gap-3" style="--divine-part:${part.color}">
            ${chapters.map((c, i) => {
              const done = divineState.done.has(c.chapter);
              return `
              <button data-divine-chapter="${c.chapter}" style="--i:${i}"
                class="divine-node text-left rounded-3xl border p-4 pl-[76px] sm:pl-4 min-h-[88px] hover:shadow-lg ${done ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50/80 border-slate-200 hover:bg-white'}">
                <span class="absolute left-3 sm:left-auto sm:right-4 top-4 w-11 h-11 rounded-2xl flex items-center justify-center text-[22px] shadow-sm border ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200'}">${done ? '✓' : c.emoji}</span>
                <span class="text-[10px] font-bold uppercase tracking-widest" style="color:${c.accent}">Chapter ${c.chapter}</span>
                <span class="block font-display text-[20px] font-bold text-[#13223b] leading-tight mt-0.5">${c.title}</span>
                <span class="block text-xs text-slate-500 mt-1 leading-snug">${c.bigQuestion}</span>
                <span class="block text-xs font-bold mt-1.5" style="color:${c.accent}">⚡ ${c.cheat}</span>
              </button>`;
            }).join('')}
          </div>
        </div>`;
      }).join('')}

      <p class="text-center text-[11px] text-slate-400 px-4 pb-2">
        Short paraphrases from the reference book. Each chapter shows its book pages — check the source yourself.
      </p>
    </section>`;

  document.getElementById('divine-start-btn').addEventListener('click', () => openDivineChapter(next.chapter));
  stage.querySelectorAll('[data-divine-chapter]').forEach(btn => {
    btn.addEventListener('click', () => openDivineChapter(Number(btn.dataset.divineChapter)));
  });
}

// ONE LOOK — the whole chapter in one exam picture: key visual + 4 anchors
// (flow, left→right) + the 1-line cheat. Anchors come only from the
// chapter's own steps/terms in divine-data.js; no new claims or numbers.
function divineOneLookHTML(data) {
  const anchors = (data.look && data.look.length ? data.look : data.steps.map(s => s[0])).slice(0, 5);
  return `
    <div class="dv-look" style="--dv:${data.accent}" aria-label="One look exam summary for chapter ${data.chapter}">
      <div class="dv-look-head">
        <span>⚡ One look · exam picture</span>
        <span class="dv-look-ref">${data.ref}</span>
      </div>
      <div class="dv-look-body">
        <div class="dv-look-pic" aria-hidden="true">
          <span class="dv-look-pic-main">${data.lookPic || data.emoji}</span>
          <span class="dv-look-pic-q">${data.bigQuestion}</span>
        </div>
        <ol class="dv-look-anchors">
          ${anchors.map((a, i) => `<li><span class="dv-look-num">${i + 1}</span><span>${a}</span>${i % 2 === 0 && i < anchors.length - 1 ? '<span class="dv-look-arrow" aria-hidden="true">➜</span>' : ''}</li>`).join('')}
        </ol>
      </div>
      <div class="dv-look-line">💛 ${data.cheat}${anchors.some(a => a.includes('*')) ? ' <span class="dv-look-note">*as cited in the book, tentatively</span>' : ''}</div>
    </div>`;
}

function renderDivineChapter(data) {
  const stage = document.getElementById('stage');
  const prog = getDivineProgress();
  const isDone = divineState.done.has(data.chapter);
  const part = DIVINE_PARTS.find(p => p.id === data.part);
  const prevN = data.chapter > 1 ? data.chapter - 1 : null;
  const nextN = data.chapter < DIVINE_CHAPTERS.length ? data.chapter + 1 : null;

  stage.innerHTML = `
    <section class="station-enter space-y-4 max-w-5xl mx-auto">
      <div class="flex flex-wrap items-end justify-between gap-3 px-1">
        <div class="min-w-0">
          <div class="text-[10px] uppercase tracking-[0.2em] font-bold" style="color:${data.accent}">
            ${part ? part.title : ''} · ${data.chapter}/16
          </div>
          <h1 class="font-display text-[32px] sm:text-5xl font-bold text-[#13223b] leading-[1.02] mt-1">${data.emoji} ${data.title}</h1>
          <div class="text-xs text-slate-500 mt-1.5">📖 ${data.ref} · Hamza Andreas Tzortzis</div>
        </div>
        <button id="divine-toggle-done" class="px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition border shrink-0 min-h-[48px] active:scale-95 ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-[#123c8c] border-blue-200'}">
          ${isDone ? '✓ Mastered' : 'Mark mastered'}
        </button>
      </div>

      ${divineOneLookHTML(data)}

      <div class="divine-stage p-4 sm:p-6" style="--divine-glow:${data.accent}2e">
        <div class="relative z-10 flex items-center justify-between gap-3 pb-3">
          <h2 class="font-display text-[26px] sm:text-3xl font-bold text-[#13223b] leading-tight" id="divine-lab-title">See it</h2>
          <span class="text-[11px] font-bold px-3 py-1.5 rounded-full bg-[#123c8c] text-white shrink-0">👆 ${data.instruction}</span>
        </div>
        <div id="divine-visual-mount" class="divine-lab-enter relative z-10 space-y-4"></div>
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

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        ${data.steps.map((step, idx) => `
          <div class="divine-step open text-left rounded-3xl border border-slate-200 bg-white p-4 shadow-sm min-h-[92px]" data-step="${idx}">
            <span class="w-9 h-9 rounded-full text-white text-sm font-bold flex items-center justify-center shadow-sm" style="background:${data.accent}">${idx + 1}</span>
            <span class="block font-display text-xl font-bold text-[#13223b] leading-tight mt-2">${step[0]}</span>
            <span class="divine-step-detail"><span class="block text-sm text-slate-600 leading-snug pt-1.5">${step[1]}</span></span>
          </div>`).join('')}
      </div>

      <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap gap-2">
          ${data.terms.map((item, i) => `
            <button class="divine-chip px-4 py-2.5 rounded-full border border-blue-200 bg-blue-50 text-sm font-bold text-[#123c8c] min-h-[44px] active:scale-95" data-term="${i}">${item[0]}</button>`).join('')}
          <button id="divine-cheat-chip" class="px-4 py-2.5 rounded-full border border-amber-300 bg-amber-50 text-sm font-bold text-amber-900 min-h-[44px] active:scale-95">⚡ 1-line cheat</button>
        </div>
        <p id="divine-chip-panel" class="hidden rounded-2xl bg-slate-50 border border-slate-200 p-3.5 text-sm text-slate-700 leading-snug"></p>
      </div>

      <div class="rounded-[28px] bg-white border border-slate-200/90 shadow-sm p-4 sm:p-6 space-y-3">
        <div class="text-[10px] uppercase tracking-[0.22em] font-bold text-emerald-700">Did it click?</div>
        <p class="font-display text-2xl font-bold text-[#13223b] leading-tight">${data.quiz.q}</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          ${data.quiz.options.map((opt, idx) => `
            <button data-opt="${idx}" class="divine-quiz-opt text-left px-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50 hover:border-[#123c8c] text-sm font-semibold text-slate-700 min-h-[56px]">
              ${String.fromCharCode(65 + idx)}. ${opt}
            </button>`).join('')}
        </div>
        <div id="divine-quiz-feedback" class="hidden rounded-2xl p-4 text-sm leading-snug border"></div>
      </div>

      <div class="rounded-[28px] bg-white border border-slate-200 shadow-sm p-3 space-y-3">
        <div class="divine-scrubber flex items-center gap-1.5 overflow-x-auto pb-1">
          ${DIVINE_CHAPTERS.map(c => {
            const active = c.chapter === data.chapter;
            const done = divineState.done.has(c.chapter);
            const p = DIVINE_PARTS.find(x => x.id === c.part);
            return `<button data-jump-divine="${c.chapter}" title="Chapter ${c.chapter}: ${c.title}"
              class="divine-jump shrink-0 w-11 h-11 rounded-full text-xs font-bold transition border active:scale-90"
              style="${active ? `background:${p.color};color:#fff;border-color:${p.color}` : done ? 'background:#ecfdf5;color:#047857;border-color:#a7f3d0' : `background:#fff;color:${p.color};border-color:${p.color}55`}">${done && !active ? '✓' : c.chapter}</button>`;
          }).join('')}
        </div>
        <div class="flex items-center justify-between gap-2">
          <button id="divine-prev-btn" ${prevN ? '' : 'disabled'} class="px-4 py-3 rounded-2xl bg-slate-100 disabled:opacity-40 border border-slate-200 text-sm font-bold text-slate-700 min-h-[48px] active:scale-95">← ${prevN || ''}</button>
          <button id="divine-all-btn" class="px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 text-sm font-bold text-amber-900 min-h-[48px] active:scale-95">🗺️ Journey map · ${prog.count}/16</button>
          <button id="divine-next-btn" ${nextN ? '' : 'disabled'} class="px-5 py-3 rounded-2xl bg-[#123c8c] disabled:opacity-40 text-sm font-bold text-white min-h-[48px] active:scale-95">${nextN ? `Chapter ${nextN}` : 'Done'} →</button>
        </div>
      </div>
    </section>`;

  const panel = document.getElementById('divine-chip-panel');
  const showPanel = (html) => {
    panel.innerHTML = html;
    panel.classList.remove('hidden');
    panel.classList.remove('divine-verdict');
    void panel.offsetWidth;
    panel.classList.add('divine-verdict');
  };
  stage.querySelectorAll('.divine-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = data.terms[Number(btn.dataset.term)];
      stage.querySelectorAll('.divine-chip').forEach(b => b.classList.remove('open'));
      btn.classList.add('open');
      showPanel(`<strong class="text-[#123c8c]">${item[0]}:</strong> ${item[1]}`);
    });
  });
  document.getElementById('divine-cheat-chip').addEventListener('click', () => {
    showPanel(`<strong class="text-amber-800">⚡ ${data.cheat}</strong>`);
    if (typeof playChime === 'function') playChime(659.25);
  });

  document.getElementById('divine-toggle-done').addEventListener('click', () => toggleDivineMastered(data.chapter));
  document.getElementById('divine-prev-btn').addEventListener('click', () => { if (prevN) openDivineChapter(prevN); });
  document.getElementById('divine-next-btn').addEventListener('click', () => { if (nextN) openDivineChapter(nextN); });
  document.getElementById('divine-all-btn').addEventListener('click', () => openSubject('divine'));
  stage.querySelectorAll('.divine-jump').forEach(btn => {
    btn.addEventListener('click', () => openDivineChapter(Number(btn.dataset.jumpDivine)));
  });
  const activeJump = stage.querySelector('.divine-jump[title^="Chapter ' + data.chapter + ':"]');
  if (activeJump && activeJump.scrollIntoView) activeJump.scrollIntoView({ block: 'nearest', inline: 'center' });

  const fb = document.getElementById('divine-quiz-feedback');
  stage.querySelectorAll('.divine-quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const picked = Number(btn.dataset.opt);
      const correct = data.quiz.answer;
      stage.querySelectorAll('.divine-quiz-opt').forEach((b, i) => {
        b.classList.remove('bg-slate-50', 'border-slate-200', 'bg-emerald-50', 'border-emerald-400', 'text-emerald-900', 'bg-rose-50', 'border-rose-300', 'text-rose-900', 'opacity-60', 'divine-shake', 'divine-celebrate');
        if (i === correct) b.classList.add('bg-emerald-50', 'border-emerald-400', 'text-emerald-900');
        else if (i === picked) b.classList.add('bg-rose-50', 'border-rose-300', 'text-rose-900', 'divine-shake');
        else b.classList.add('bg-slate-50', 'border-slate-200', 'opacity-60');
      });
      if (picked === correct) btn.classList.add('divine-celebrate');
      fb.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-200', 'text-emerald-900', 'bg-amber-50', 'border-amber-200', 'text-amber-900', 'divine-verdict');
      void fb.offsetWidth;
      fb.classList.add('divine-verdict');
      if (picked === correct) {
        fb.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-900');
        fb.innerHTML = `<strong>🎉 Spot on!</strong> ${data.quiz.explain}`;
        if (!divineState.done.has(data.chapter)) {
          divineState.done.add(data.chapter);
          saveDivineDone();
          const doneBtn = document.getElementById('divine-toggle-done');
          if (doneBtn) {
            doneBtn.textContent = '✓ Mastered';
            doneBtn.className = 'px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition border shrink-0 min-h-[48px] active:scale-95 bg-emerald-600 text-white border-emerald-600 divine-celebrate';
          }
        }
        if (typeof playChime === 'function') playChime(587.33);
      } else {
        fb.classList.add('bg-amber-50', 'border-amber-200', 'text-amber-900');
        fb.innerHTML = `<strong>Almost!</strong> ${data.quiz.explain}`;
      }
    });
  });

  mountDivineVisual(data, document.getElementById('divine-visual-mount'), document.getElementById('divine-lab-title'));
}


// =========================================================================
// 16 CHAPTER-SPECIFIC VISUAL LABS — one unique mechanism per chapter.
// Standard (from Treasures): the picture IS the argument. Labels live
// inside the scene, the verdict stamps inside the scene, and the student
// taps / drags / plays the mechanism itself — never generic quiz buttons.
// Content: only the chapter's existing steps, terms and lab verdicts.
// No invented data, percentages or claims. Mobile: touch-action pan-y
// (vertical scroll always wins), 48px targets, reduced-motion respected.
// =========================================================================
const dvReducedMotion = () => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
};
function dvChime(freq) { if (typeof playChime === 'function') playChime(freq); }

// Scene shell: illustrated stage + verdict banner INSIDE the scene.
function dvScene(el, data, bg, inner, verdict) {
  el.innerHTML = `
    <div class="dv-scene" style="--dv:${data.accent};background:${bg}">
      <div class="dv-scene-inner">${inner}</div>
      <div class="dv-verdict" data-dv-verdict aria-live="polite">${verdict}</div>
    </div>
    <div class="dv-controls" data-dv-controls></div>`;
  return el.querySelector('.dv-scene');
}
function dvSay(scene, html, good) {
  const v = scene.querySelector('[data-dv-verdict]');
  v.innerHTML = html;
  v.classList.toggle('dv-verdict-good', good === true);
  v.classList.toggle('dv-verdict-bad', good === false);
  v.classList.remove('dv-stamp-in'); void v.offsetWidth; v.classList.add('dv-stamp-in');
}
// Explored tracker: dots + final stamp when every node has been touched.
function dvTracker(scene, total, finalHTML) {
  const seen = new Set();
  const dots = document.createElement('div');
  dots.className = 'dv-dots';
  dots.setAttribute('aria-hidden', 'true');
  dots.innerHTML = Array.from({ length: total }, () => '<span class="dv-dot"></span>').join('');
  scene.appendChild(dots);
  return (i) => {
    seen.add(i);
    dots.querySelectorAll('.dv-dot').forEach((d, j) => d.classList.toggle('dv-dot-on', j < seen.size));
    if (seen.size === total && finalHTML) {
      scene.classList.add('dv-complete');
      setTimeout(() => { if (scene.isConnected) dvSay(scene, finalHTML, true); }, dvReducedMotion() ? 0 : 900);
    }
    return seen.size;
  };
}
function dvNode(i, icon, label, sub, cls) {
  return `<button type="button" class="dv-node ${cls || ''}" data-dv-node="${i}" aria-label="${label}">
    <span class="dv-node-icon" aria-hidden="true">${icon}</span>
    <span class="dv-node-label">${label}</span>
    ${sub ? `<span class="dv-node-sub">${sub}</span>` : ''}
    <span class="dv-node-stamp" data-dv-stamp aria-hidden="true"></span>
  </button>`;
}
function dvWireNodes(scene, items, onPick) {
  const track = dvTracker(scene, items.length, items.final || null);
  scene.querySelectorAll('[data-dv-node]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.dvNode);
      const item = items[i];
      scene.querySelectorAll('[data-dv-node]').forEach(b => b.classList.remove('dv-node-active'));
      btn.classList.add('dv-node-active', 'dv-node-seen');
      const stamp = btn.querySelector('[data-dv-stamp]');
      if (stamp && item.stamp) {
        stamp.textContent = item.stamp;
        stamp.className = 'dv-node-stamp dv-stamp-show ' + (item.good ? 'dv-stamp-good' : 'dv-stamp-bad');
      }
      dvSay(scene, item.verdict, item.good);
      dvChime(item.good ? 587.33 : 330);
      track(i);
      if (onPick) onPick(i, item, btn);
    });
  });
  return track;
}
function dvPlayButton(el, label, steps, interval) {
  const controls = el.querySelector('[data-dv-controls]');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'dv-play';
  btn.textContent = '▶ ' + label;
  controls.appendChild(btn);
  let timer = null;
  const stop = () => { if (timer) clearInterval(timer); timer = null; btn.textContent = '▶ ' + label; };
  btn.addEventListener('click', () => {
    if (timer) { stop(); return; }
    let i = 0;
    if (dvReducedMotion()) { steps.forEach(s => s()); return; }
    btn.textContent = '⏸ Pause';
    steps[i++]();
    timer = setInterval(() => {
      if (!btn.isConnected || i >= steps.length) { stop(); return; }
      steps[i++]();
      if (i >= steps.length) stop();
    }, interval || 1300);
  });
  return btn;
}
function dvSlider(el, label, left, right, value) {
  const controls = el.querySelector('[data-dv-controls]');
  const wrap = document.createElement('label');
  wrap.className = 'dv-slider-wrap';
  wrap.innerHTML = `<span class="dv-slider-label">${label}</span>
    <input type="range" min="0" max="100" value="${value}" class="divine-range dv-slider" aria-label="${label}" />
    <span class="dv-slider-ends"><span>${left}</span><span>${right}</span></span>`;
  controls.appendChild(wrap);
  return wrap.querySelector('input');
}

function mountDivineVisual(data, el, titleEl) {
  if (!el) return;
  const map = {
    'claim-sorter': dvLab1Signposts,
    'four-lamps': dvLab2Lamps,
    'blindfold-tester': dvLab3Taxi,
    'fitrah-compass': dvLab4Compass,
    'three-doors': dvLab5Doors,
    'domino-chain': dvLab6Dominoes,
    'red-experience': dvLab7Camera,
    'fine-tuning-dials': dvLab8Dials,
    'morality-compass': dvLab9Sort,
    'one-source': dvLab10Kings,
    'pixel-picture': dvLab11Pixel,
    'science-toolbox': dvLab12Toolbox,
    'testimony-layers': dvLab13Layers,
    'prophet-cards': dvLab14Journey,
    'free-slave': dvLab15Ropes,
    'heart-journey': dvLab16Path,
  };
  if (map[data.visualType]) map[data.visualType](el, titleEl, data);
  else el.innerHTML = '<p class="text-sm text-slate-500">Visual lab coming soon for this chapter.</p>';
}

// Ch 1 — MIRAGE SIGNPOSTS: three claims stand in the desert; tap a sign,
// the mirage-water either holds or vanishes and the burden stamps on it.
function dvLab1Signposts(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Which sign are they holding?';
  const items = [
    { icon: '🪧', label: '“God definitely does not exist.”', sub: 'certain claim', stamp: '⚖️ EVIDENCE OWED', good: false,
      verdict: '<strong>Strong claim, strong proof owed.</strong> Certainty without evidence is just a loud opinion — the book tests whether that evidence exists.' },
    { icon: '🤔', label: '“I am not convinced yet.”', sub: 'unsure, still looking', stamp: '👂 LISTEN FAIRLY', good: true,
      verdict: '<strong>Honest uncertainty</strong> — closer to agnosticism. A fair listener accepts a good argument if one arrives. So examine the arguments.' },
    { icon: '🚶', label: '“I just live without thinking about God.”', sub: 'habit, no claim', stamp: '🌫️ NO ARGUMENT', good: false,
      verdict: '<strong>No argument yet.</strong> Living as if something is false does not make it false. A mirage feels real until you walk closer.' },
  ];
  items.final = '🏜️ <strong>All three signs named.</strong> Certain, unsure, or unbothered — each needs a different answer. Name the claim first.';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#bae6fd 0%,#fef3c7 55%,#fde68a 78%,#f59e0b33 100%)',
    `<div class="dv-scene-tag">🏜️ The mirage · tap each signpost</div>
     <div class="dv-grid3 dv-signposts">${items.map((it, i) => dvNode(i, it.icon, it.label, it.sub, 'dv-signpost')).join('')}</div>
     <div class="dv-mirage" aria-hidden="true"><span>💧 looks like water…</span></div>`,
    '👆 Tap a signpost. Which claim is this person really making?');
  dvWireNodes(scene, items, (i) => {
    scene.querySelector('.dv-mirage span').textContent =
      i === 1 ? '🚶 walking closer — let us look properly' : '🌫️ walk closer… the “water” was never tested';
  });
}

// Ch 2 — FOUR LAMPS ON ONE SOCKET: unplug the source and every lamp dies
// together; tap a lamp to read what it loses. Play = unplug → plug back.
function dvLab2Lamps(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Four lamps, one source';
  const lamps = [
    { icon: '🌅', label: 'Hope', on: 'Final justice is coming; wrongs will be made right.', off: 'No final justice — hope is only a wish.' },
    { icon: '💎', label: 'Value', on: 'God-given worth that cannot be voted away.', off: 'Value becomes preference: matter that happens to feel.' },
    { icon: '🎯', label: 'Purpose', on: 'Made to know and worship our Creator.', off: 'Purpose is invented for a while, then ends at death.' },
    { icon: '😊', label: 'Happiness', on: 'Knowing why we exist gives lasting peace.', off: 'Pleasure now, fading when deep questions return.' },
  ];
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#1e293b 0%,#334155 70%,#0f172a 100%)',
    `<div class="dv-scene-tag dv-tag-dark">🔌 One socket feeds all four · tap a lamp</div>
     <div class="dv-cord" aria-hidden="true"></div>
     <div class="dv-grid4">${lamps.map((l, i) => dvNode(i, '💡', l.label, l.icon, 'dv-lamp-node')).join('')}</div>
     <button type="button" class="dv-socket" data-dv-socket aria-label="Toggle the source">🔌 <span>With God — plugged in</span></button>`,
    '💡 All four glow. The book asks: what are they plugged into? Tap the socket to unplug.');
  let plugged = true;
  const socket = scene.querySelector('[data-dv-socket]');
  const setPower = (on) => {
    plugged = on;
    scene.classList.toggle('dv-power-off', !on);
    socket.innerHTML = on ? '🔌 <span>With God — plugged in</span>' : '🔌 <span>Without God — unplugged</span>';
    scene.querySelectorAll('.dv-lamp-node .dv-node-icon').forEach(n => { n.textContent = on ? '💡' : '🕯️'; });
    dvSay(scene, on
      ? '✨ <strong>Plugged in:</strong> hope, value, purpose and happiness have a source that does not die.'
      : '🌑 <strong>Unplugged:</strong> the lamps may glow a while on a dying battery — bright now is not the same as grounded.', on);
    dvChime(on ? 659.25 : 262);
  };
  socket.addEventListener('click', () => setPower(!plugged));
  const track = dvTracker(scene, lamps.length,
    '🔌 <strong>Four lamps, one source.</strong> Feelings can glow on a dying battery — the chapter asks what grounds them.');
  scene.querySelectorAll('[data-dv-node]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.dvNode);
      scene.querySelectorAll('[data-dv-node]').forEach(b => b.classList.remove('dv-node-active'));
      btn.classList.add('dv-node-active', 'dv-node-seen');
      dvSay(scene, `${lamps[i].icon} <strong>${lamps[i].label}:</strong> ${plugged ? lamps[i].on : lamps[i].off}`, plugged);
      dvChime(plugged ? 587.33 : 330);
      track(i);
    });
  });
  dvPlayButton(el, 'Unplug → plug in', [() => setPower(false), () => setPower(true)], 1600);
}

// Ch 3 — BLINDFOLD TAXI: the road is premises → conclusion; choose the
// driver and watch the taxi drive straight, veer, or loop on itself.
function dvLab3Taxi(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Would you ride with this driver?';
  const items = [
    { icon: '🙈', label: '“Blind matter made my reason — and my reason proves it.”', stamp: '🌀 SELF-DEFEATING', good: false,
      verdict: '<strong>Blindfold on.</strong> Survival chemistry aims to survive, not to find truth — so why trust its conclusions? The claim saws off the branch it sits on.' },
    { icon: '👁️', label: '“A Wise Creator gave me reason to find truth.”', stamp: '✅ EYES OPEN', good: true,
      verdict: '<strong>Eyes open.</strong> Reason has a rational source, so trusting reason makes sense. The driver can see the road home.' },
    { icon: '🗣️', label: '“No statement can ever be trusted.”', stamp: '🌀 DESTROYS ITSELF', good: false,
      verdict: '<strong>Self-defeating.</strong> If no statement can be trusted, neither can this one.' },
  ];
  items.final = '🚕 <strong>Blind matter, seeing mind?</strong> A worldview must explain the mind using it.';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#dbeafe 0%,#eff6ff 55%,#cbd5e1 100%)',
    `<div class="dv-scene-tag">🛣️ Premises ➜ conclusion · choose the driver</div>
     <div class="dv-road" aria-hidden="true">
       <span class="dv-road-label dv-road-start">premises</span>
       <span class="dv-taxi" data-dv-taxi>🚕</span>
       <span class="dv-road-label dv-road-end">🏠 conclusion</span>
     </div>
     <div class="dv-grid3">${items.map((it, i) => dvNode(i, it.icon, it.label, '', 'dv-driver')).join('')}</div>`,
    '👆 Tap a driver. Can this taxi be trusted to reach home?');
  const taxi = scene.querySelector('[data-dv-taxi]');
  dvWireNodes(scene, items, (i) => {
    taxi.className = 'dv-taxi ' + (i === 1 ? 'dv-taxi-home' : i === 0 ? 'dv-taxi-veer' : 'dv-taxi-loop');
    taxi.textContent = i === 1 ? '🚕' : '🚕💨';
  });
}

// Ch 4 — FITRAH COMPASS: drag the noise away; magnets labelled with the
// distractions pull the needle, north never moves. Basic-truth chips ring it.
function dvLab4Compass(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Slide the noise away';
  const scene = dvScene(el, data,
    'radial-gradient(90% 90% at 50% 0%,#e0f2fe 0%,#f0f9ff 55%,#fef9c3 100%)',
    `<div class="dv-scene-tag">🧭 Built-in compass · north never moves</div>
     <div class="dv-compass-wrap">
       <span class="dv-magnet dv-magnet-a" aria-hidden="true">🧲 hurry</span>
       <span class="dv-magnet dv-magnet-b" aria-hidden="true">🧲 peer pressure</span>
       <svg viewBox="0 0 200 200" class="dv-compass" role="img" aria-label="Fitrah compass pointing to God">
         <circle cx="100" cy="100" r="88" fill="#fff" stroke="#bae6fd" stroke-width="3"/>
         <circle cx="100" cy="100" r="68" fill="#f8fafc" stroke="#e2e8f0"/>
         <text x="100" y="32" text-anchor="middle" font-size="16" font-weight="800" fill="#0369a1">GOD</text>
         <text x="100" y="180" text-anchor="middle" font-size="11" fill="#94a3b8">distraction</text>
         <g data-dv-needle style="transform-origin:100px 100px">
           <polygon points="100,40 111,100 89,100" fill="#b88e28"/>
           <polygon points="100,160 111,100 89,100" fill="#94a3b8"/>
         </g>
         <circle cx="100" cy="100" r="9" fill="#0369a1"/>
       </svg>
       <span class="dv-magnet dv-magnet-c" aria-hidden="true">🧲 habit</span>
     </div>
     <div class="dv-chip-row">
       ${['⏳ yesterday is real', '🧠 other minds exist', '🌍 outer world is real', '🧒 children lean to a Maker*']
         .map((c, i) => `<button type="button" class="dv-chip" data-dv-chip="${i}">${c}</button>`).join('')}
     </div>`,
    '🧲 Drag the noise down. Magnets disturb a compass — they do not delete north.');
  const needle = scene.querySelector('[data-dv-needle]');
  const slider = dvSlider(el, 'Noise & distraction around the compass', 'quiet reflection 🌙', 'loud noise 🧲', 75);
  const update = () => {
    const noise = Number(slider.value);
    needle.style.transform = `rotate(${Math.round((noise / 100) * 140 - 20)}deg)`;
    scene.classList.toggle('dv-quiet', noise <= 20);
    dvSay(scene, noise > 55
      ? '🧲 <strong>Too much noise:</strong> hurry, habits and peer pressure pull the needle away. Disturbed — not destroyed.'
      : noise > 20
        ? '🌤️ <strong>Clearing:</strong> as noise falls, the needle swings back toward its natural direction.'
        : '🧭 <strong>Clear:</strong> in quiet reflection the fitrah points steadily to its Creator. Who must prove the compass broken? The doubter.',
      noise <= 20);
  };
  slider.addEventListener('input', update);
  const chipText = [
    '⏳ <strong>Basic truth:</strong> you do not prove yesterday before believing it.',
    '🧠 <strong>Basic truth:</strong> you trust other minds exist without proof first.',
    '🌍 <strong>Basic truth:</strong> the outer world is clear without proof first.',
    '🧒 <strong>As the book cites, tentatively:</strong> child studies lean toward a Maker. Islam names this disposition <em>fitrah</em>.',
  ];
  scene.querySelectorAll('[data-dv-chip]').forEach(chip => {
    chip.addEventListener('click', () => {
      scene.querySelectorAll('[data-dv-chip]').forEach(c => c.classList.remove('dv-chip-on'));
      chip.classList.add('dv-chip-on');
      dvSay(scene, chipText[Number(chip.dataset.dvChip)], true);
      dvChime(587.33);
    });
  });
  update();
}

// Ch 5 — THREE DOORS in a sealed room: tap a door and it swings open on
// its verdict — logic lock or light. The desk waits behind the question.
function dvLab5Doors(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Open each door';
  const items = [
    { icon: '🌌', label: 'Door 1 · From Nothing', sub: 'nothing made everything', stamp: '🔒 LOGIC LOCK', good: false,
      verdict: '<strong>Locked by logic.</strong> Nothing has no power, no energy, no potential. From nothing, nothing comes.' },
    { icon: '🪞', label: 'Door 2 · It Made Itself', sub: 'self-created', stamp: '🔒 LOGIC LOCK', good: false,
      verdict: '<strong>Locked by logic.</strong> To create itself it must exist before it exists — a contradiction.' },
    { icon: '✨', label: 'Door 3 · Uncreated Creator', sub: 'eternal, knowing, willing', stamp: '✅ OPEN', good: true,
      verdict: '<strong>Open.</strong> Qur’an 52:35–36 (paraphrased): not from nothing, not self-created — created by the Uncreated.' },
  ];
  items.final = '🚪 <strong>Not nothing. Not itself. Created.</strong> A desk in a sealed room needs a maker — a universe far more.';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#0c2963 0%,#123c8c 60%,#1e4fae 100%)',
    `<div class="dv-scene-tag dv-tag-dark">🪑 A desk in a sealed room… who placed it?</div>
     <div class="dv-grid3 dv-doors">${items.map((it, i) => `
       <button type="button" class="dv-door" data-dv-node="${i}" aria-label="${it.label}">
         <span class="dv-door-behind" aria-hidden="true">${it.good ? '✨☀️' : '🚫'}</span>
         <span class="dv-door-face">
           <span class="dv-node-icon" aria-hidden="true">${it.icon}</span>
           <span class="dv-node-label">${it.label}</span>
           <span class="dv-node-sub">${it.sub}</span>
           <span class="dv-door-knob" aria-hidden="true">●</span>
         </span>
         <span class="dv-node-stamp" data-dv-stamp aria-hidden="true"></span>
       </button>`).join('')}
     </div>`,
    '👆 Tap each door. Only one does not break logic.');
  dvWireNodes(scene, items, (i, item, btn) => btn.classList.add('dv-door-open'));
}

// Ch 6 — DOMINO DEPENDENCY: labelled dependent dominoes fall only from
// the Independent Source; try the endless chain and nothing moves.
function dvLab6Dominoes(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Push the dominoes';
  const count = 6;
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#e0f2fe 0%,#f8fafc 65%,#e2e8f0 100%)',
    `<div class="dv-scene-tag">🁢 Every domino = dependent · it falls only if pushed</div>
     <div class="dv-domino-row" aria-hidden="true">
       <span class="dv-domino-end"><span class="dv-domino-end-icon">☀️</span><span>Necessary<br/>Independent</span></span>
       ${Array.from({ length: count }, (_, i) => `<span class="dv-domino" data-dv-domino="${i}"><span>depends</span></span>`).join('')}
       <span class="dv-domino-end"><span class="dv-domino-end-icon">🌍</span><span>You &amp;<br/>the world</span></span>
     </div>`,
    '👆 Press Play: existence is passed hand to hand. Or try the endless chain with no source.');
  const dominoes = [...scene.querySelectorAll('[data-dv-domino]')];
  const reset = () => dominoes.forEach(d => d.classList.remove('dv-domino-fall', 'dv-domino-grey'));
  const push = () => {
    reset();
    dvSay(scene, '☀️ The Independent Source gives existence; each dependent thing passes it on…', true);
    dominoes.forEach((d, i) => {
      setTimeout(() => {
        if (!d.isConnected) return;
        d.classList.add('dv-domino-fall');
        dvChime(330 + i * 40);
        if (i === dominoes.length - 1) {
          scene.classList.add('dv-complete');
          dvSay(scene, '🌍 <strong>It reaches you.</strong> Borrowed existence needs a lender who depends on nothing — the Necessary Being.', true);
        }
      }, dvReducedMotion() ? 0 : 240 * (i + 1));
    });
  };
  dvPlayButton(el, 'Push from the Source', [push], 100);
  const controls = el.querySelector('[data-dv-controls]');
  const endless = document.createElement('button');
  endless.type = 'button';
  endless.className = 'dv-play dv-play-alt';
  endless.textContent = '♾️ Try: endless chain, no source';
  endless.addEventListener('click', () => {
    reset();
    dominoes.forEach(d => d.classList.add('dv-domino-grey'));
    dvSay(scene, '♾️ <strong>Nothing falls.</strong> An endless row of borrowers never supplies the first push — existence is never explained.', false);
    dvChime(262);
  });
  controls.appendChild(endless);
  const stand = document.createElement('button');
  stand.type = 'button';
  stand.className = 'dv-play dv-play-alt';
  stand.textContent = '↺ Stand them up';
  stand.addEventListener('click', () => { reset(); scene.classList.remove('dv-complete'); dvSay(scene, '🁢 Standing again — every domino still dependent, still waiting for a push.', null); });
  controls.appendChild(stand);
}

// Ch 7 — CAMERA vs YOU: one slider recolours both panels; the camera's
// numbers change, your inner glow changes. That gap is the hard problem.
function dvLab7Camera(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Camera vs you';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#fff1f2 0%,#fff 60%,#f0fdfa 100%)',
    `<div class="dv-scene-tag">🎨 Slide the colour — watch both sides</div>
     <div class="dv-split">
       <div class="dv-split-side">
         <div class="dv-split-head">📷 Camera · records</div>
         <div class="dv-colour-box" data-dv-cam style="background:#dc2626"><span data-dv-rgb>RGB(220, 38, 38)</span></div>
         <div class="dv-split-foot">stores numbers · feels nothing</div>
       </div>
       <div class="dv-split-vs" aria-hidden="true">≠</div>
       <div class="dv-split-side">
         <div class="dv-split-head">🧒 You · experience</div>
         <div class="dv-colour-box dv-feel-box" data-dv-feel style="background:#dc2626"><span data-dv-feel-icon>🍎</span></div>
         <div class="dv-split-foot" data-dv-feel-text>redness, sweetness, joy — from inside</div>
       </div>
     </div>
     <div class="dv-chip-row">
       <button type="button" class="dv-chip" data-dv-chip="0">🧠 brain map = feeling?</button>
       <button type="button" class="dv-chip" data-dv-chip="1">💓 “what it is like” to be you</button>
       <button type="button" class="dv-chip" data-dv-chip="2">✨ book’s conclusion</button>
     </div>`,
    '🎨 Drag the slider. Both boxes change — only one of them feels it.');
  const cam = scene.querySelector('[data-dv-cam]');
  const rgb = scene.querySelector('[data-dv-rgb]');
  const feel = scene.querySelector('[data-dv-feel]');
  const feelIcon = scene.querySelector('[data-dv-feel-icon]');
  const feelText = scene.querySelector('[data-dv-feel-text]');
  const stops = [
    { rgb: [220, 38, 38], icon: '🍎', feel: 'redness, sweetness, joy — from inside' },
    { rgb: [234, 88, 12], icon: '🍊', feel: 'orange floods your awareness' },
    { rgb: [22, 163, 74], icon: '🌿', feel: 'green feels calm and fresh' },
    { rgb: [37, 99, 235], icon: '🌊', feel: 'blue feels deep and cool' },
  ];
  const slider = dvSlider(el, 'Slide the colour', '🔴 red', '🔵 blue', 0);
  slider.addEventListener('input', () => {
    const s = stops[Math.min(stops.length - 1, Math.floor(Number(slider.value) / 26))];
    const css = `rgb(${s.rgb[0]},${s.rgb[1]},${s.rgb[2]})`;
    cam.style.background = css;
    rgb.textContent = `RGB(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]})`;
    feel.style.background = css;
    feelIcon.textContent = s.icon;
    feelText.textContent = s.feel;
    dvSay(scene, `📷 Camera updated its <strong>numbers</strong>. 🧒 You updated your <strong>experience</strong>. Pixels ≠ experience.`, true);
  });
  const chipText = [
    '🧠 <strong>Correlation is not explanation.</strong> A brain map shows where, not why it feels like anything — the hard problem.',
    '💓 <strong>Experience is real:</strong> there is something it is like to be you. No pixel ever felt calm.',
    '✨ <strong>The book’s conclusion:</strong> an All-Aware Creator explains the inner “I” (rooh — see Qur’an 17:85).',
  ];
  scene.querySelectorAll('[data-dv-chip]').forEach(chip => {
    chip.addEventListener('click', () => {
      scene.querySelectorAll('[data-dv-chip]').forEach(c => c.classList.remove('dv-chip-on'));
      chip.classList.add('dv-chip-on');
      dvSay(scene, chipText[Number(chip.dataset.dvChip)], true);
      dvChime(587.33);
    });
  });
}

// Ch 8 — LIFE-ZONE CONTROL PANEL: three labelled dials with the life-zone
// marked on each track; the universe window lives or dies with them.
function dvLab8Dials(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Turn the dials';
  const dials = [
    { icon: '🪐', name: 'Gravity', low: 'no stars or planets form', high: 'book: order for life is lost' },
    { icon: '⚛️', name: 'Strong Nuclear Force', low: 'nuclei fly apart', high: 'book: likely a giant black hole' },
    { icon: '🧲', name: 'Electromagnetic Force', low: 'atoms and bonding fail', high: 'chemistry is disrupted' },
  ];
  const replies = [
    { label: '🎲 “Just chance”', text: '🎲 <strong>Chance?</strong> The book argues this reply falls short — precision this narrow does not look stumbled upon.' },
    { label: '🔒 “It had to be so”', text: '🔒 <strong>Necessity?</strong> The book argues this reply falls short — the dials could have been otherwise.' },
    { label: '🫧 “Many universes”', text: '🫧 <strong>Multiverse?</strong> The book argues this reply falls short — it still leaves the precision unexplained.' },
    { label: '✨ “Designed”', text: '✨ <strong>Design fits best:</strong> many dials, one small life-zone — precision points to a purposeful Designer.' },
  ];
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#022c22 0%,#064e3b 60%,#065f46 100%)',
    `<div class="dv-scene-tag dv-tag-dark">🎛️ The universe window · keep every dial in the green life-zone</div>
     <div class="dv-window" data-dv-window aria-hidden="true"><span class="dv-window-stars">✦ ✧ ✦</span><span class="dv-window-planet">🌍</span><span class="dv-window-label" data-dv-window-label>stars shine · atoms hold · life possible</span></div>
     <div class="dv-dials">
       ${dials.map((d, i) => `
       <div class="dv-dial">
         <label for="dv-dial-${i}">${d.icon} ${d.name} <span class="dv-dial-zone">life-zone: middle</span></label>
         <input id="dv-dial-${i}" data-dv-dial="${i}" type="range" min="0" max="100" value="50" class="dv-dial-range" aria-label="${d.name}" />
         <span class="dv-dial-ends"><span>◀ ${d.low}</span><span>${d.high} ▶</span></span>
       </div>`).join('')}
     </div>
     <div class="dv-chip-row">${replies.map((r, i) => `<button type="button" class="dv-chip dv-chip-dark" data-dv-chip="${i}">${r.label}</button>`).join('')}</div>`,
    '🌍✨ <strong>Life zone!</strong> Nudge any dial far from the middle and watch the window.');
  const win = scene.querySelector('[data-dv-window]');
  const winLabel = scene.querySelector('[data-dv-window-label]');
  const update = () => {
    const vals = [...scene.querySelectorAll('[data-dv-dial]')].map(s => Number(s.value));
    const inZone = vals.filter(v => v >= 38 && v <= 62).length;
    win.className = 'dv-window ' + (inZone === 3 ? 'dv-window-live' : inZone === 2 ? 'dv-window-risk' : 'dv-window-dead');
    win.querySelector('.dv-window-planet').textContent = inZone === 3 ? '🌍' : inZone === 2 ? '🌑' : '💥';
    winLabel.textContent = inZone === 3 ? 'stars shine · atoms hold · life possible'
      : inZone === 2 ? 'one dial out — complex life in danger' : 'no stable stars, atoms or observers';
    dvSay(scene, inZone === 3
      ? '🌍✨ <strong>Life zone!</strong> All dials together in the tiny zone — the book asks who set them.'
      : inZone === 2
        ? '⚠️ <strong>One dial out:</strong> the universe may exist, but complex life is already in danger. Precision is fragile.'
        : '💥 <strong>No life:</strong> dials this far off leave no living observers to ask questions.', inZone === 3);
  };
  scene.querySelectorAll('[data-dv-dial]').forEach(s => s.addEventListener('input', update));
  scene.querySelectorAll('[data-dv-chip]').forEach(chip => {
    chip.addEventListener('click', () => {
      scene.querySelectorAll('[data-dv-chip]').forEach(c => c.classList.remove('dv-chip-on'));
      chip.classList.add('dv-chip-on');
      const i = Number(chip.dataset.dvChip);
      dvSay(scene, replies[i].text, i === 3);
      dvChime(i === 3 ? 659.25 : 330);
    });
  });
  const controls = el.querySelector('[data-dv-controls]');
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'dv-play';
  reset.textContent = '✨ Reset dials to the life-zone';
  reset.addEventListener('click', () => {
    scene.querySelectorAll('[data-dv-dial]').forEach(s => { s.value = '50'; });
    update(); dvChime(659.25);
  });
  controls.appendChild(reset);
  update();
}

// Ch 9 — TASTE vs NORTH sorting: tap a statement and it flies to its bin
// under the compass; only objective wrong needs a foundation.
function dvLab9Sort(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Taste or truth?';
  const items = [
    { icon: '🥭', label: '“Mango tastes better than banana.”', sub: 'preference', bin: 0, stamp: '👅 TASTE', good: true,
      verdict: '<strong>Taste.</strong> True for you, false for your friend — nobody is morally wrong. Preferences need no foundation beyond liking.' },
    { icon: '🛑', label: '“Hurting an innocent child for fun is wrong.”', sub: 'even if a crowd cheered', bin: 1, stamp: '🧭 OBJECTIVE', good: true,
      verdict: '<strong>Objective.</strong> Wrong whatever feelings or cultures say — like a compass pointing north. What grounds that north? A perfectly good God.' },
    { icon: '🗳️', label: '“It is right because most people vote for it.”', sub: 'majority rule', bin: 2, stamp: '🌀 BROKEN COMPASS', good: false,
      verdict: '<strong>Not objective.</strong> Majorities have approved terrible things. If votes make right, “wrong” only means “unpopular”.' },
  ];
  items.final = '🧭 <strong>Compass needs north.</strong> Taste changes with the tongue; objective wrong does not change with the crowd. God’s perfect nature — not arbitrary commands — grounds good.';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#ecfdf5 0%,#f0fdf4 55%,#fefce8 100%)',
    `<div class="dv-scene-tag">🧭 North = objective good · sort each statement</div>
     <div class="dv-grid3">${items.map((it, i) => dvNode(i, it.icon, it.label, it.sub, 'dv-statement')).join('')}</div>
     <div class="dv-bins" aria-hidden="true">
       <span class="dv-bin" data-dv-bin="0">👅 Taste<br/><small>changes with the tongue</small></span>
       <span class="dv-bin dv-bin-north" data-dv-bin="1">🧭 Objective<br/><small>points north always</small></span>
       <span class="dv-bin" data-dv-bin="2">🗳️ Votes<br/><small>changes with the crowd</small></span>
     </div>`,
    '👆 Tap a statement — watch which bin it belongs in.');
  dvWireNodes(scene, items, (i, item) => {
    scene.querySelectorAll('[data-dv-bin]').forEach(b =>
      b.classList.toggle('dv-bin-hit', Number(b.dataset.dvBin) === item.bin));
  });
}

// Ch 10 — TWO KINGS, ONE SKY: drag each king's will; opposite wills clash
// over the sun, identical wills merge into One. Clash or merge: One.
function dvLab10Kings(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Two wills?';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#fef3c7 0%,#fffbeb 55%,#ecfdf5 100%)',
    `<div class="dv-scene-tag">👑 Two all-powerful kings? Drag each will</div>
     <div class="dv-kings">
       <span class="dv-king" data-dv-king="a">👑<small>“God A”</small></span>
       <span class="dv-king-sky" data-dv-sky aria-hidden="true">⚔️</span>
       <span class="dv-king" data-dv-king="b">👑<small>“God B”</small></span>
     </div>
     <div class="dv-will-row">
       <label>👑 A wills <input type="range" min="0" max="100" value="85" class="divine-range dv-slider" data-dv-will="a" aria-label="Will A" />
         <span class="dv-slider-ends"><span>🌧️ rain</span><span>☀️ sunshine</span></span></label>
       <label>👑 B wills <input type="range" min="0" max="100" value="15" class="divine-range dv-slider" data-dv-will="b" aria-label="Will B" />
         <span class="dv-slider-ends"><span>🌧️ rain</span><span>☀️ sunshine</span></span></label>
     </div>`,
    '⚔️ A wills sunshine, B wills rain. Drag them together — or apart.');
  const a = scene.querySelector('[data-dv-will="a"]');
  const b = scene.querySelector('[data-dv-will="b"]');
  const sky = scene.querySelector('[data-dv-sky]');
  const update = () => {
    const gap = Math.abs(Number(a.value) - Number(b.value));
    if (gap > 55) {
      sky.textContent = '⚔️🌦️';
      scene.classList.remove('dv-merged');
      dvSay(scene, '⚔️ <strong>Clash!</strong> One will must lose — so at least one is not all-powerful, and not truly God.', false);
    } else if (gap > 8) {
      sky.textContent = '🌦️';
      scene.classList.remove('dv-merged');
      dvSay(scene, '🌦️ <strong>Tension:</strong> the closer the wills, the more they look like one rule with two names.', null);
    } else {
      sky.textContent = '☀️';
      scene.classList.add('dv-merged', 'dv-complete');
      dvSay(scene, '☀️ <strong>Perfect unity:</strong> wills that can never differ are effectively One Will — tawhid, the oneness of God. Clash or merge: One.', true);
    }
  };
  a.addEventListener('input', update);
  b.addEventListener('input', update);
  const controls = el.querySelector('[data-dv-controls]');
  const one = document.createElement('button');
  one.type = 'button';
  one.className = 'dv-play';
  one.textContent = '☀️ One God, One Will';
  one.addEventListener('click', () => { a.value = '65'; b.value = '65'; update(); dvChime(659.25); });
  controls.appendChild(one);
  update();
}

// Ch 11 — PIXEL MOSAIC: drag to zoom out; dark pixels resolve into the
// sunrise. Four lenses label what the wider picture contains.
function dvLab11Pixel(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Zoom out slowly';
  const lenses = [
    { label: '🧪 life is a test', text: '🧪 <strong>Test:</strong> this life is an examination, not the final home — hardship is part of the paper.' },
    { label: '🕊️ free will', text: '🕊️ <strong>Free will:</strong> real choices have real consequences; a world without them would have no real love or courage either.' },
    { label: '🌱 greater good', text: '🌱 <strong>Greater good:</strong> larger wisdom may run through hardship, unseen from our snapshot.' },
    { label: '🤲 wider mercy', text: '🤲 <strong>Wider mercy:</strong> God is Merciful — and also Wise. Mercy and power are not His only attributes.' },
  ];
  const cells = Array.from({ length: 40 }, (_, i) => {
    const hue = [210, 200, 35, 25, 45, 160][i % 6];
    return `<span style="background:hsl(${hue} 70% ${28 + (i * 7) % 38}%)"></span>`;
  }).join('');
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#e0f2fe 0%,#fff7ed 60%,#fef3c7 100%)',
    `<div class="dv-scene-tag">🖼️ One dark pixel ≠ the whole picture</div>
     <div class="dv-pixel-stage">
       <div class="dv-pixel-sunrise" data-dv-sunrise aria-hidden="true">🌅</div>
       <div class="dv-pixel-grid" data-dv-grid aria-hidden="true">${cells}</div>
       <span class="dv-pixel-caption" data-dv-pixel-caption>one dark pixel: “this makes no sense!”</span>
     </div>
     <div class="dv-chip-row">${lenses.map((l, i) => `<button type="button" class="dv-chip" data-dv-chip="${i}">${l.label}</button>`).join('')}</div>`,
    '🔍 Drag the zoom. We see a snapshot; do not judge the whole canvas by it.');
  const grid = scene.querySelector('[data-dv-grid]');
  const sunrise = scene.querySelector('[data-dv-sunrise]');
  const caption = scene.querySelector('[data-dv-pixel-caption]');
  const slider = dvSlider(el, 'Zoom out — see more of the picture', 'one pixel', 'whole picture 🌅', 0);
  slider.addEventListener('input', () => {
    const v = Number(slider.value);
    grid.style.opacity = String(1 - v / 100);
    grid.style.transform = `scale(${1 + v / 160})`;
    sunrise.style.opacity = String(0.15 + (v / 100) * 0.85);
    sunrise.style.filter = `blur(${Math.max(0, 8 - v * 0.08).toFixed(1)}px)`;
    caption.textContent = v < 30 ? 'one dark pixel: “this makes no sense!”'
      : v < 75 ? 'shapes appear: test, free will, growth, compassion…'
      : '🌅 the whole picture: wisdom and mercy wider than our snapshot';
    if (v >= 75) {
      scene.classList.add('dv-complete');
      dvSay(scene, '🌅 <strong>Pixel ≠ picture.</strong> Act with compassion; judge with humility. Tap the four lenses.', true);
    }
  });
  scene.querySelectorAll('[data-dv-chip]').forEach(chip => {
    chip.addEventListener('click', () => {
      scene.querySelectorAll('[data-dv-chip]').forEach(c => c.classList.remove('dv-chip-on'));
      chip.classList.add('dv-chip-on');
      dvSay(scene, lenses[Number(chip.dataset.dvChip)].text, true);
      dvChime(587.33);
    });
  });
}

// Ch 12 — TOOLBOX SORTING: tap a question; the metal detector sweeps it
// into “science can measure” or “other roads to truth”.
function dvLab12Toolbox(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Sort the questions';
  const items = [
    { icon: '🌡️', label: '“How hot is the sun’s surface?”', sub: 'observable, measurable', bin: 0, stamp: '🧰 IN THE TOOLBOX', good: true,
      verdict: '<strong>Science shines here.</strong> Observation, measurement and testing are exactly the right tools.' },
    { icon: '⚖️', label: '“Ought we to be just to the weak?”', sub: 'a moral question', bin: 1, stamp: '🧭 OTHER ROAD', good: false,
      verdict: '<strong>Outside the toolbox.</strong> Science describes what <em>is</em>; it cannot by itself command what <em>ought</em> to be.' },
    { icon: '♾️', label: '“Is there a Creator beyond the universe?”', sub: 'beyond physical observation', bin: 1, stamp: '🧭 OTHER ROAD', good: false,
      verdict: '<strong>Not directly measurable.</strong> A metal detector cannot disprove love. Reason, testimony and revelation address what the lab cannot reach.' },
    { icon: '🔢', label: '“Does 2 + 2 = 4?”', sub: 'a necessary truth', bin: 1, stamp: '🧭 OTHER ROAD', good: false,
      verdict: '<strong>Known another way.</strong> Logic and maths are real knowledge without a laboratory — science is not the only road to truth.' },
  ];
  items.final = '🧰 <strong>Toolbox ≠ whole house.</strong> The book honours science and rejects scientism — the extra claim that science is the only road.';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#f0fdf4 0%,#f8fafc 60%,#fefce8 100%)',
    `<div class="dv-scene-tag">🧰 Science is a superb tool · which questions fit it?</div>
     <div class="dv-grid2">${items.map((it, i) => dvNode(i, it.icon, it.label, it.sub, 'dv-statement')).join('')}</div>
     <div class="dv-bins dv-bins2" aria-hidden="true">
       <span class="dv-bin" data-dv-bin="0">🧰 Science can measure<br/><small>observe · test · repeat</small></span>
       <span class="dv-bin dv-bin-north" data-dv-bin="1">🧭 Other roads to truth<br/><small>logic · history · testimony</small></span>
     </div>`,
    '👆 Tap each question. A metal detector finds coins — never love, justice, or seven.');
  dvWireNodes(scene, items, (i, item) => {
    scene.querySelectorAll('[data-dv-bin]').forEach(b =>
      b.classList.toggle('dv-bin-hit', Number(b.dataset.dvBin) === item.bin));
  });
}

// Ch 13 — SEAL LAYERS: tap each evidence layer and it stacks as a
// transparent sheet over the Book; four layers press the full seal.
function dvLab13Layers(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Stack the layers';
  const layers = [
    { icon: '🤝', label: 'Trustworthy testimony', text: 'Knowledge through reliable witnesses is rational — history and daily life depend on it.' },
    { icon: '✒️', label: 'Unmatched eloquence (i‘jaz)', text: 'Its eloquence and composition are presented as beyond human craft.' },
    { icon: '🏆', label: 'The open challenge', text: 'Produce its like — a challenge the book argues remains unmet.' },
    { icon: '🧩', label: 'Alternatives fail', text: 'Poet? Foreign teacher? Self-invention? Each explanation breaks on the evidence.' },
  ];
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#fffbeb 0%,#fef3c7 55%,#fff 100%)',
    `<div class="dv-scene-tag">📖 One stamp copies easily · layers identify the Sender</div>
     <div class="dv-book-stack" aria-hidden="true">
       <span class="dv-book">📖</span>
       ${layers.map((l, i) => `<span class="dv-sheet" data-dv-sheet="${i}">${l.icon}</span>`).join('')}
       <span class="dv-seal" data-dv-seal>🔏</span>
     </div>
     <div class="dv-segments" data-dv-segments aria-hidden="true">${layers.map(() => '<span></span>').join('')}</div>
     <div class="dv-grid2">${layers.map((l, i) => dvNode(i, l.icon, l.label, 'tap to add this layer', 'dv-layer-node')).join('')}</div>`,
    '👆 Tap each layer to stack the evidence over the Book.');
  const active = new Set();
  const track = dvTracker(scene, layers.length, null);
  scene.querySelectorAll('[data-dv-node]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.dvNode);
      if (active.has(i)) active.delete(i); else active.add(i);
      const on = active.has(i);
      btn.classList.toggle('dv-node-active', on);
      btn.classList.toggle('dv-node-seen', on);
      btn.querySelector('.dv-node-sub').textContent = on ? '✓ layer added' : 'tap to add this layer';
      scene.querySelector(`[data-dv-sheet="${i}"]`).classList.toggle('dv-sheet-on', on);
      scene.querySelectorAll('[data-dv-segments] span').forEach((s, j) =>
        s.classList.toggle('dv-seg-on', j < active.size));
      scene.querySelector('[data-dv-seal]').classList.toggle('dv-seal-on', active.size === layers.length);
      if (active.size === layers.length) {
        scene.classList.add('dv-complete');
        dvSay(scene, '📖🔏 <strong>Full seal:</strong> testimony, eloquence, challenge and failed alternatives together point to God’s testimony — the Qur’an. Layers point to Sender.', true);
      } else {
        scene.classList.remove('dv-complete');
        dvSay(scene, `${layers[i].icon} <strong>${layers[i].label}:</strong> ${layers[i].text} <span class="dv-dim">(${active.size}/4 layers)</span>`, on);
      }
      dvChime(on ? 440 + active.size * 60 : 330);
      if (on) track(i);
    });
  });
}

// Ch 14 — COURIER JOURNEY: walk the letter-and-courier path — character,
// teaching, impact — then flip the objection card and test it.
function dvLab14Journey(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Walk with the Messenger ﷺ';
  const items = [
    { icon: '🤲', label: 'Character', sub: 'known as Trustworthy', stamp: '✅ TRUSTWORTHY', good: true,
      verdict: '<strong>Character.</strong> Known even by opponents as Trustworthy, and persecuted for his message — the book argues this does not fit a liar.' },
    { icon: '💚', label: 'Teaching', sub: 'mercy & justice', stamp: '✅ MERCIFUL', good: true,
      verdict: '<strong>Teaching.</strong> Charity, family, environment, freedom of belief — a message that lifts the weak rather than flattering the strong.' },
    { icon: '🌍', label: 'Impact', sub: 'learning & community', stamp: '✅ LASTING', good: true,
      verdict: '<strong>Impact.</strong> The book points to later advances in mathematics, medicine, astronomy and chemistry.' },
    { icon: '❓', label: 'Objection: “He wanted power”', sub: 'tap to test it', stamp: '🌀 DOES NOT FIT', good: false,
      verdict: '<strong>Does not fit.</strong> Persecution, boycott and exile for the message contradict a simple power-seeking motive.' },
  ];
  items.final = '🌙 <strong>Man. Message. Impact.</strong> Message and messenger confirm each other, like letter and courier.';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#1c1917 0%,#44403c 55%,#fef3c7 130%)',
    `<div class="dv-scene-tag dv-tag-dark">✉️ Letter + courier · tap each stop on the path</div>
     <div class="dv-path-line" aria-hidden="true"><span>✉️</span><span class="dv-path-track"></span><span>🌙</span></div>
     <div class="dv-grid4">${items.map((it, i) => dvNode(i, it.icon, it.label, it.sub, 'dv-stop')).join('')}</div>`,
    '👆 Tap each stop. What does the Messenger’s life show?');
  dvWireNodes(scene, items);
  dvPlayButton(el, 'Walk the path', items.map((_, i) => () => {
    const btn = scene.querySelector(`[data-dv-node="${i}"]`);
    if (btn && btn.isConnected) btn.click();
  }), 1500);
}

// Ch 15 — ROPES TO FREEDOM: five little masters pull the heart by ropes;
// slide toward One Master and the ropes cut one by one.
function dvLab15Ropes(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Many masters, or One?';
  const masters = [
    { icon: '💰', label: 'money', says: 'earn' },
    { icon: '👑', label: 'fame', says: 'perform' },
    { icon: '📱', label: 'desires', says: 'indulge' },
    { icon: '😤', label: 'ego', says: 'win' },
    { icon: '🪞', label: 'image', says: 'impress' },
  ];
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#fff7ed 0%,#fffbeb 55%,#ecfdf5 100%)',
    `<div class="dv-scene-tag">⛓️ Everyone serves something · slide to One Master</div>
     <div class="dv-ropes">
       <div class="dv-masters">${masters.map((m, i) => `
         <span class="dv-master" data-dv-master="${i}"><span class="dv-master-icon">${m.icon}</span><small>${m.label}: “${m.says}!”</small><span class="dv-rope" aria-hidden="true"></span></span>`).join('')}
       </div>
       <div class="dv-heart-core"><span data-dv-heart>💔</span><small data-dv-heart-label>pulled in five directions</small></div>
       <div class="dv-one-master" data-dv-one aria-hidden="true">☀️<small>One Merciful Master</small></div>
     </div>`,
    '⛓️ Money says earn, fame says perform, ego says win. One exhausted heart. Drag the slider.');
  const heart = scene.querySelector('[data-dv-heart]');
  const heartLabel = scene.querySelector('[data-dv-heart-label]');
  const one = scene.querySelector('[data-dv-one]');
  const slider = dvSlider(el, 'Slide from many masters → One Master', '⛓️ many masters', '🕊️ One Master', 0);
  const update = () => {
    const v = Number(slider.value);
    const cut = Math.floor(v / 20); // ropes cut one by one as you slide
    scene.querySelectorAll('[data-dv-master]').forEach((m, i) =>
      m.classList.toggle('dv-master-cut', i < cut));
    one.style.opacity = String(0.25 + (v / 100) * 0.75);
    one.style.transform = `scale(${0.85 + (v / 100) * 0.35})`;
    if (v < 35) {
      heart.textContent = '💔';
      heartLabel.textContent = 'pulled in five directions';
      dvSay(scene, '⛓️ <strong>Many quarrelling masters</strong> (Qur’an 39:29 picture: partners at odds), one exhausted heart.', false);
    } else if (v < 85) {
      heart.textContent = '💛';
      heartLabel.textContent = 'letting go, one by one';
      dvSay(scene, '🌤️ <strong>Gratitude reorders the heart:</strong> life is a gift — gifts are enjoyed, only the Giver is worshipped.', null);
    } else {
      heart.textContent = '🕊️';
      heartLabel.textContent = 'One Master — truly free';
      scene.classList.add('dv-complete');
      dvSay(scene, '🕊️ <strong>The free slave:</strong> loving worship of God alone — one prostration that liberates from a thousand others. One Master. Truly free.', true);
    }
  };
  slider.addEventListener('input', update);
  update();
}

// Ch 16 — HEART PATH MAP: the whole book as one winding path; Play walks
// the heart from mirage to transformed heart, tap any stop to revisit.
function dvLab16Path(el, titleEl, data) {
  if (titleEl) titleEl.textContent = 'Walk the path';
  const items = [
    { icon: '🏜️', label: 'The Mirage', sub: 'Ch. 1–4', stamp: '🌫️ EXAMINED', good: true,
      verdict: '<strong>The Mirage:</strong> atheism looked solid from far away — until we walked closer and named its claims.' },
    { icon: '🧭', label: 'The Signs', sub: 'Ch. 5–8', stamp: '✨ POINTING', good: true,
      verdict: '<strong>The Signs:</strong> universe, dependency, consciousness and precision all pointed one way — to God.' },
    { icon: '☀️', label: 'One, Good, Merciful', sub: 'Ch. 9–12', stamp: '💛 KNOWN', good: true,
      verdict: '<strong>One, Good, Merciful:</strong> objective good, divine oneness, mercy in suffering, and science in its place.' },
    { icon: '📖', label: 'Revelation & Prophet', sub: 'Ch. 13–14', stamp: '🔏 TESTIMONY', good: true,
      verdict: '<strong>Revelation:</strong> the Qur’an and the Prophet ﷺ told us who God is and how to live.' },
    { icon: '🕊️', label: 'The Freedom', sub: 'Ch. 15', stamp: '⛓️‍💥 FREE', good: true,
      verdict: '<strong>The Freedom:</strong> worshipping One Master freed the heart from every little master.' },
    { icon: '💛', label: 'Transformed Heart', sub: 'Ch. 16', stamp: '🤲 INVITE KINDLY', good: true,
      verdict: '<strong>Transformed Heart:</strong> invite others with wisdom and beautiful words (Qur’an 16:125) — do not hate, debate.' },
  ];
  items.final = '💛 <strong>Journey complete.</strong> Arguments open the door; wonder makes the heart stand. Truth, with a gentle heart — now mark this chapter mastered.';
  const scene = dvScene(el, data,
    'linear-gradient(180deg,#dbeafe 0%,#fef9c3 60%,#fef3c7 100%)',
    `<div class="dv-scene-tag">🗺️ The whole book in one path · tap a stop or press Play</div>
     <div class="dv-path-grid">${items.map((it, i) => `
       ${dvNode(i, it.icon, it.label, it.sub, 'dv-path-stop')}
       ${i < items.length - 1 ? '<span class="dv-path-arrow" aria-hidden="true">➜</span>' : ''}`).join('')}
     </div>`,
    '👆 Walk the path: mirage → signs → revelation → freedom → transformed heart.');
  dvWireNodes(scene, items);
  dvPlayButton(el, 'Walk the whole path', items.map((_, i) => () => {
    const btn = scene.querySelector(`[data-dv-node="${i}"]`);
    if (btn && btn.isConnected) btn.click();
  }), 1500);
}
