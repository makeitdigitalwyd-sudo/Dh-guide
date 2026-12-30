// DH GUIDE — INTERACTIVE VISUAL LAB (shared storyboard engine)
// Video-like visual lab for lessons whose lab was choice-buttons only
// (Al-Hikam 16 + Man's Creation 5). Frames come ONLY from each lesson's
// existing 3 steps + picture line + lab-choice emojis: no new content,
// no invented data or percentages. Tap scene / drag scrubber / press Play.
function visualLabHTML(data, uid) {
  const frames = (data.steps || []).slice(0, 3);
  const props = (data.lab && data.lab.choices ? data.lab.choices : []).slice(0, 3);
  return `
  <div class="vlab relative z-10 mb-4" data-vlab="${uid}" style="--vlab-accent:${data.accent || '#123c8c'}">
    <div class="flex items-center justify-between gap-3 pb-2">
      <span class="text-[11px] font-bold uppercase tracking-[0.18em]" style="color:${data.accent || '#123c8c'}">🎬 Interactive Visual Lab</span>
      <span class="text-[11px] font-bold px-3 py-1.5 rounded-full text-white shrink-0" style="background:${data.accent || '#123c8c'}">▶ Play · tap · drag</span>
    </div>
    <button type="button" class="vlab-scene" data-vlab-scene aria-label="Visual lab scene. Tap to go to next frame.">
      <span class="vlab-sky" aria-hidden="true"></span>
      <span class="vlab-ground" aria-hidden="true"></span>
      ${props.map((c, i) => `<span class="vlab-prop" data-vlab-prop="${i}" aria-hidden="true">${c.emoji}</span>`).join('')}
      <span class="vlab-actor" data-vlab-actor aria-hidden="true">${data.emoji}</span>
      <span class="vlab-frame-badge" data-vlab-badge>1/${frames.length}</span>
    </button>
    <div class="vlab-caption" aria-live="polite">
      <strong data-vlab-title></strong>
      <span data-vlab-desc></span>
    </div>
    <div class="flex items-center gap-3 pt-2">
      <button type="button" data-vlab-play class="shrink-0 px-4 rounded-2xl text-sm font-bold text-white min-h-[48px] active:scale-95" style="background:${data.accent || '#123c8c'}" aria-label="Play visual lab">▶ Play</button>
      <input type="range" data-vlab-scrub min="0" max="${frames.length - 1}" step="1" value="0" class="vlab-scrub flex-1" aria-label="Scrub visual lab frames" />
      <span class="flex gap-1.5 shrink-0" data-vlab-dots>${frames.map((_, i) => `<span class="vlab-dot" data-vlab-dot="${i}"></span>`).join('')}</span>
    </div>
  </div>`;
}

function mountVisualLab(data, uid) {
  const root = document.querySelector(`[data-vlab="${uid}"]`);
  if (!root) return;
  const frames = (data.steps || []).slice(0, 3);
  if (!frames.length) { root.remove(); return; }
  const actor = root.querySelector('[data-vlab-actor]');
  const props = [...root.querySelectorAll('[data-vlab-prop]')];
  const title = root.querySelector('[data-vlab-title]');
  const desc = root.querySelector('[data-vlab-desc]');
  const badge = root.querySelector('[data-vlab-badge]');
  const scrub = root.querySelector('[data-vlab-scrub]');
  const dots = [...root.querySelectorAll('[data-vlab-dot]')];
  const playBtn = root.querySelector('[data-vlab-play]');
  const scene = root.querySelector('[data-vlab-scene]');
  let frame = 0, timer = null;
  const positions = [16, 50, 82]; // actor journey across the scene (%)
  function show(i) {
    frame = Math.max(0, Math.min(frames.length - 1, i));
    actor.style.left = positions[frame] + '%';
    actor.style.transform = `translate(-50%,-50%) scale(${1 + frame * 0.22})`;
    props.forEach((p, j) => p.classList.toggle('vlab-prop-on', j === frame));
    title.textContent = `${frame + 1}. ${frames[frame][0]}`;
    desc.textContent = frames[frame][1];
    badge.textContent = `${frame + 1}/${frames.length}`;
    scrub.value = frame;
    dots.forEach((d, j) => d.classList.toggle('vlab-dot-on', j === frame));
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
    playBtn.textContent = '▶ Play';
    playBtn.setAttribute('aria-label', 'Play visual lab');
  }
  playBtn.addEventListener('click', () => {
    if (timer) { stop(); return; }
    if (frame >= frames.length - 1) show(0);
    playBtn.textContent = '⏸ Pause';
    playBtn.setAttribute('aria-label', 'Pause visual lab');
    timer = setInterval(() => {
      if (frame >= frames.length - 1) { stop(); return; }
      show(frame + 1);
      if (frame >= frames.length - 1) stop();
    }, 1700);
  });
  scene.addEventListener('click', () => { stop(); show(frame >= frames.length - 1 ? 0 : frame + 1); });
  scrub.addEventListener('input', () => { stop(); show(Number(scrub.value)); });
  show(0);
}
