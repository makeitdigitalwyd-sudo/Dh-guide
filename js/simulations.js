// =========================================================================
// SIMULATION 1: The Seven Earths (Interactive Depth Cutaway)
// =========================================================================
function initSimSevenEarths(canvas, controls, overlay) {
  const layers = [
    { name: '1st Earth · Upper Crust', depth: '0–80 km', state: 'Solid Rock', detail: '5–8 km oceans · 60–80 km continents · 2.7–3 g/cm³', color: '#3b82f6', r: 1.0 },
    { name: '2nd Earth · Lower Crust (Lithosphere)', depth: '80–120 km', state: 'Rigid Rock', detail: '40–60 km thick · Moho Discontinuity above', color: '#64748b', r: 0.90 },
    { name: '3rd Earth · Upper Mantle (Asthenosphere)', depth: '120–400 km', state: 'Semi-molten (~1%)', detail: '335–380 km thick · Zone of weakness', color: '#d97706', r: 0.78 },
    { name: '4th Earth · Middle Mantle', depth: '400–670 km', state: 'Solid', detail: '~270 km thick · Bounded by seismic discontinuities', color: '#b45309', r: 0.65 },
    { name: '5th Earth · Lower Mantle', depth: '670–2,885 km', state: 'Solid', detail: '~2,215 km thick · High-density mantle', color: '#991b1b', r: 0.50 },
    { name: '6th Earth · Liquid Outer Core', depth: '2,885–5,160 km', state: 'Molten Metal', detail: '~2,275 km thick + 450 km transition zone', color: '#f97316', r: 0.34 },
    { name: '7th Earth · Solid Inner Core', depth: '5,160–6,371 km', state: 'Solid Iron-Nickel', detail: '~2,402 km dia · 90% Fe, 9% Ni · 10–13.5 g/cm³', color: '#fde68a', r: 0.17 },
  ];
  let selected = 6;
  let t = 0;

  controls.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <label class="text-xs text-slate-300">Dive Depth: <strong id="h1-depth-lbl" class="text-amber-300">Solid Inner Core (6,371 km)</strong></label>
      <span class="text-[11px] text-slate-400">Drag slider or tap a stratum</span>
    </div>
    <input id="h1-slider" type="range" min="0" max="6" step="1" value="6" class="w-full cosmic-slider" />
    <div class="flex flex-wrap gap-1.5" id="h1-pills">
      ${layers.map((l, i) => `<button data-i="${i}" class="px-2 py-1 rounded-lg text-[10px] font-medium border transition ${i===selected?'bg-amber-400 text-slate-950 border-amber-300':'bg-white/5 text-slate-300 border-white/10 hover:bg-white/15'}">E${i+1}</button>`).join('')}
    </div>
  `;

  function syncUI() {
    const l = layers[selected];
    document.getElementById('h1-depth-lbl').textContent = `${l.name} (${l.depth})`;
    document.getElementById('h1-slider').value = selected;
    controls.querySelectorAll('#h1-pills button').forEach((b, i) => {
      b.className = `px-2 py-1 rounded-lg text-[10px] font-medium border transition ${i===selected?'bg-amber-400 text-slate-950 border-amber-300':'bg-white/5 text-slate-300 border-white/10 hover:bg-white/15'}`;
    });
    overlay.innerHTML = `
      <div class="glass-strong px-3 py-2 rounded-xl text-xs max-w-[260px]">
        <div class="font-semibold text-amber-200">${l.name}</div>
        <div class="text-slate-300 mt-0.5">${l.state} · ${l.depth}</div>
        <div class="text-[11px] text-slate-400 mt-0.5">${l.detail}</div>
      </div>`;
  }

  document.getElementById('h1-slider').addEventListener('input', e => { selected = Number(e.target.value); syncUI(); });
  controls.querySelectorAll('#h1-pills button').forEach(b => b.addEventListener('click', () => { selected = Number(b.dataset.i); syncUI(); }));
  syncUI();

  function draw() {
    t += 0.02;
    const { ctx, w, h } = fitCanvas(canvas);
    const cx = w * 0.52, cy = h * 0.54;
    const maxR = Math.min(w, h) * 0.42;

    // Atmospheric glow
    const halo = ctx.createRadialGradient(cx, cy, maxR * 0.9, cx, cy, maxR * 1.25);
    halo.addColorStop(0, 'rgba(56,189,248,0.28)');
    halo.addColorStop(1, 'transparent');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy, maxR * 1.25, 0, Math.PI * 2); ctx.fill();

    // Draw 7 concentric shells with highlight pulse on selected
    layers.forEach((l, i) => {
      const r = maxR * l.r;
      const isSel = i === selected;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = l.color;
      ctx.globalAlpha = isSel ? 0.98 : 0.72;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.lineWidth = isSel ? 3 : 1;
      ctx.strokeStyle = isSel ? '#fff5cc' : 'rgba(0,0,0,0.45)';
      ctx.stroke();

      if (i === 5) { // Swirling molten currents in outer core
        ctx.save();
        ctx.strokeStyle = 'rgba(255,245,190,0.35)';
        ctx.lineWidth = 1.5;
        for (let k = 0; k < 4; k++) {
          const a = t * 0.8 + k * (Math.PI / 2);
          ctx.beginPath();
          ctx.arc(cx, cy, r * 0.78, a, a + 0.7);
          ctx.stroke();
        }
        ctx.restore();
      }
      if (i === 6) { // Radiant inner core shimmer
        const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, r * 1.4);
        coreGlow.addColorStop(0, 'rgba(255,255,230,0.95)');
        coreGlow.addColorStop(0.6, 'rgba(251,191,36,0.45)');
        coreGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = coreGlow;
        ctx.beginPath(); ctx.arc(cx, cy, r * 1.4, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Subtle cutaway shadow wedge top-right for 3D feel
    const shade = ctx.createRadialGradient(cx - maxR * 0.35, cy - maxR * 0.35, maxR * 0.1, cx, cy, maxR);
    shade.addColorStop(0, 'rgba(255,255,255,0.14)');
    shade.addColorStop(0.7, 'rgba(0,0,0,0.0)');
    shade.addColorStop(1, 'rgba(0,0,0,0.42)');
    ctx.fillStyle = shade;
    ctx.beginPath(); ctx.arc(cx, cy, maxR, 0, Math.PI * 2); ctx.fill();

    // Depth pointer
    const selR = maxR * layers[selected].r;
    const pulse = 4 + Math.sin(t * 3) * 2;
    ctx.beginPath();
    ctx.arc(cx + selR * 0.7, cy - selR * 0.15, pulse, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();

    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 2: Rolling Up the Heavens (Big Bang <-> Big Crunch Scroll)
// =========================================================================
function initSimRollingHeavens(canvas, controls, overlay) {
  let progress = 0.52; // 0 = singularity, 0.5 = expanded cosmos, 1 = scrolled crunch
  let autoPlay = true;
  let dir = 1;

  const galaxies = Array.from({ length: 160 }, (_, i) => ({
    angle: (i / 160) * Math.PI * 2 + Math.random() * 0.5,
    dist: 0.12 + Math.pow(Math.random(), 0.7) * 0.88,
    size: 1.4 + Math.random() * 3.0,
    hue: i % 3 === 0 ? 42 : (i % 2 === 0 ? 198 : 265),
    spiral: Math.random() * Math.PI * 2,
  }));

  controls.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs text-slate-300">Cosmic Timeline: <strong id="h2-phase" class="text-purple-300">Expanding Universe</strong></span>
      <button id="h2-toggle" class="px-3 py-1 rounded-lg bg-purple-500/20 border border-purple-400/40 text-purple-100 text-xs font-medium">Pause</button>
    </div>
    <input id="h2-slider" type="range" min="0" max="100" value="52" class="w-full cosmic-slider" />
    <div class="flex justify-between text-[10px] text-slate-400">
      <span>Singularity (Big Bang)</span><span>Current Expansion (~300,000 km/s)</span><span>Rolled Scroll (Big Crunch)</span>
    </div>
  `;

  const slider = document.getElementById('h2-slider');
  const phaseEl = document.getElementById('h2-phase');
  const toggleBtn = document.getElementById('h2-toggle');

  slider.addEventListener('input', e => { autoPlay = false; toggleBtn.textContent = 'Play'; progress = Number(e.target.value) / 100; });
  toggleBtn.addEventListener('click', () => { autoPlay = !autoPlay; toggleBtn.textContent = autoPlay ? 'Pause' : 'Play'; });

  function draw() {
    if (autoPlay) {
      progress += 0.0022 * dir;
      if (progress >= 0.99) { progress = 0.99; dir = -1; }
      if (progress <= 0.01) { progress = 0.01; dir = 1; }
      slider.value = Math.round(progress * 100);
    }
    const { ctx, w, h } = fitCanvas(canvas);
    const cx = w / 2, cy = h / 2;
    const maxR = Math.min(w, h) * 0.44;
    // bell curve expansion factor
    const spread = Math.sin(progress * Math.PI);
    const isCrunch = progress > 0.62;

    if (progress < 0.12) phaseEl.textContent = 'Initial Singularity (Al-Anbiyā’: 30)';
    else if (progress < 0.55) phaseEl.textContent = 'Expanding Cosmos';
    else if (progress < 0.88) phaseEl.textContent = 'Rolling Up Like a Scroll';
    else phaseEl.textContent = 'Return to Singularity (Big Crunch)';

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-purple-100">Visual spread: <strong>${Math.round(spread * 100)}%</strong> (picture scale, not a measured value)</div>`;

    // Luminous scroll ribbons when rolling up
    if (isCrunch) {
      const curl = (progress - 0.62) / 0.38;
      ctx.save();
      ctx.strokeStyle = `rgba(217,180,74,${0.18 + curl * 0.5})`;
      ctx.lineWidth = 1.5;
      for (let r = 0; r < 6; r++) {
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 3.2; a += 0.15) {
          const rad = (maxR * (0.15 + r * 0.13)) * (1 - a / 13) * (1 - curl * 0.55);
          const px = cx + Math.cos(a + curl * 4) * rad;
          const py = cy + Math.sin(a + curl * 4) * rad * (1 - curl * 0.35);
          if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Core singularity flash
    const coreR = 14 + (1 - spread) * 32;
    const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, coreR * 2.2);
    cg.addColorStop(0, `rgba(255,248,220,${0.9 - spread * 0.5})`);
    cg.addColorStop(0.4, `rgba(167,139,250,${0.55 - spread * 0.3})`);
    cg.addColorStop(1, 'transparent');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(cx, cy, coreR * 2.2, 0, Math.PI * 2); ctx.fill();

    // Galaxies
    galaxies.forEach(g => {
      const twist = progress * 3.2;
      const r = g.dist * maxR * (0.04 + spread * 0.96);
      const x = cx + Math.cos(g.angle + twist * (0.4 + g.dist * 0.3)) * r;
      const y = cy + Math.sin(g.angle + twist * (0.4 + g.dist * 0.3)) * r * (0.72 + spread * 0.25);
      ctx.beginPath();
      ctx.arc(x, y, g.size * (0.7 + spread * 0.4), 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${g.hue}, 88%, 74%, ${0.45 + 0.5 * spread})`;
      ctx.fill();
    });

    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 3: Stars Secure the Sky (Gravity & Supernova)
// =========================================================================
function initSimStarsSecure(canvas, controls, overlay) {
  let lifecycle = 35; // 0-20 birth, 20-82 main sequence (90%), 82-100 supernova
  let t = 0;

  const orbiters = Array.from({ length: 14 }, (_, i) => ({
    orbit: 0.26 + (i / 14) * 0.65,
    speed: 0.018 / (0.6 + i * 0.16),
    angle: Math.random() * Math.PI * 2,
    size: 2.2 + (i % 4) * 1.4,
    color: i % 3 === 0 ? '#38bdf8' : (i % 2 === 0 ? '#f5dca0' : '#94a3b8'),
    drift: { x: (Math.random() - 0.5) * 2.2, y: (Math.random() - 0.5) * 2.2 },
  }));

  controls.innerHTML = `
    <div class="flex items-center justify-between">
      <span class="text-xs text-slate-300">Star Stage: <strong id="h3-stage" class="text-sky-300">Main Sequence (90% of life)</strong></span>
      <button id="h3-reset" class="px-2.5 py-1 rounded-lg bg-sky-500/20 border border-sky-400/35 text-sky-100 text-xs">Restore Star</button>
    </div>
    <input id="h3-slider" type="range" min="0" max="100" value="35" class="w-full cosmic-slider" />
    <div class="flex justify-between text-[10px] text-slate-400">
      <span>Nebula Birth</span><span>Nuclear Fusion Anchor (90%)</span><span>Supernova Collapse</span>
    </div>
    <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
      <span class="font-semibold text-slate-500">4 forces holding it:</span>
      ${['Gravity', 'Strong nuclear', 'Weak nuclear', 'Electromagnetic'].map(f => `<span class="px-2.5 py-1 rounded-full bg-white border border-sky-200 text-sky-900 font-medium">${f}</span>`).join('')}
    </div>
  `;

  const slider = document.getElementById('h3-slider');
  const stageEl = document.getElementById('h3-stage');
  slider.addEventListener('input', e => lifecycle = Number(e.target.value));
  document.getElementById('h3-reset').addEventListener('click', () => { lifecycle = 35; slider.value = 35; });

  function draw() {
    t += 1;
    const { ctx, w, h } = fitCanvas(canvas);
    const cx = w / 2, cy = h / 2;
    const maxR = Math.min(w, h) * 0.44;
    const isBoom = lifecycle >= 82;
    const boomF = isBoom ? (lifecycle - 82) / 18 : 0;

    if (lifecycle < 20) stageEl.textContent = 'Birth · Gas Contracting';
    else if (lifecycle < 82) stageEl.textContent = 'Main Sequence (90% · Stable Fusion)';
    else stageEl.textContent = 'Supernova · Cloud of Smoke';

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-sky-100">${isBoom ? '⚠️ Gravity anchor collapsed' : '4 Forces holding orbits intact'}</div>`;

    // Central star or supernova cloud
    if (!isBoom) {
      const sr = 20 + (lifecycle / 82) * 14 + Math.sin(t * 0.08) * 2;
      const sg = ctx.createRadialGradient(cx, cy, 2, cx, cy, sr * 3.1);
      sg.addColorStop(0, '#fffce0');
      sg.addColorStop(0.25, '#fbbf24');
      sg.addColorStop(0.55, 'rgba(249,115,22,0.4)');
      sg.addColorStop(1, 'transparent');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(cx, cy, sr * 3.1, 0, Math.PI * 2); ctx.fill();
    } else {
      // Expanding smoke / nebula blast
      for (let k = 0; k < 28; k++) {
        const a = (k / 28) * Math.PI * 2 + t * 0.002;
        const d = maxR * (0.2 + boomF * 0.85) * (0.65 + (k % 5) * 0.1);
        const rx = cx + Math.cos(a) * d;
        const ry = cy + Math.sin(a) * d;
        const rg = ctx.createRadialGradient(rx, ry, 2, rx, ry, 28 + boomF * 28);
        rg.addColorStop(0, k % 2 === 0 ? `rgba(56,189,248,${0.32 * (1 - boomF * 0.4)})` : `rgba(249,115,22,${0.32 * (1 - boomF * 0.4)})`);
        rg.addColorStop(1, 'transparent');
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(rx, ry, 28 + boomF * 28, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Orbiting bodies & gravitational tether lines
    orbiters.forEach(o => {
      o.angle += o.speed * (isBoom ? 0.4 : 1);
      const baseX = cx + Math.cos(o.angle) * maxR * o.orbit;
      const baseY = cy + Math.sin(o.angle) * maxR * o.orbit * 0.72;
      const x = baseX + o.drift.x * boomF * 75;
      const y = baseY + o.drift.y * boomF * 75;

      if (!isBoom) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, maxR * o.orbit, maxR * o.orbit * 0.72, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148,163,184,0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = 'rgba(217,180,74,0.18)';
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(x, y, o.size, 0, Math.PI * 2);
      ctx.fillStyle = o.color;
      ctx.fill();
    });

    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 4: Sun Rises from the West (Earth Rotation & Braking Chart)
// =========================================================================
function initSimSunWest(canvas, controls, overlay, extra) {
  let era = 50; // 0 = Early Earth (>2000 days/yr), 50 = Present (365), 100 = Reversed
  let spin = 0;

  controls.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs text-slate-300">Era: <strong id="h4-era" class="text-amber-300">Present Day (365 days/yr · 24h)</strong></span>
      <span id="h4-dir" class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/20 text-sky-200 border border-sky-400/30">Sunrise: EAST</span>
    </div>
    <input id="h4-slider" type="range" min="0" max="100" value="50" class="w-full cosmic-slider" />
    <div class="flex justify-between text-[10px] text-slate-400">
      <span>Early Earth (&gt;2,000 d/yr)</span><span>Present (365 d/yr)</span><span>Spin Reversal</span>
    </div>
  `;

  extra.classList.remove('hidden');
  extra.innerHTML = `
    <div class="text-xs font-semibold text-amber-200 mb-2">PDF Figure: Days per Year Over Geological Time (Coral &amp; Tree-Ring Evidence)</div>
    <div class="relative h-44"><canvas id="h4-chart"></canvas></div>
  `;
  state.activeChart = new Chart(document.getElementById('h4-chart'), {
    type: 'line',
    data: {
      labels: ['Early Earth', 'Deep Geologic Past', 'Present Era', 'Slowing Future', 'Reversal'],
      datasets: [{
        label: 'Days per Year (conceptual from PDF)',
        data: [2000, 900, 365, 120, 0],
        borderColor: '#fb923c',
        backgroundColor: 'rgba(251,146,60,0.18)',
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#fde68a',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#94a3b8', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { ticks: { color: '#94a3b8', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.06)' } },
      },
    },
  });

  const eraEl = document.getElementById('h4-era');
  const dirEl = document.getElementById('h4-dir');
  document.getElementById('h4-slider').addEventListener('input', e => era = Number(e.target.value));

  function draw() {
    const { ctx, w, h } = fitCanvas(canvas);
    const vel = (75 - era) * 0.0012; // positive -> forward, negative -> reversed
    spin += vel;
    const reversed = era > 78;

    if (era < 25) eraEl.textContent = 'Early Earth (>2,000 days/yr · <4h day)';
    else if (era < 65) eraEl.textContent = 'Present Day (365 days/yr · 24h)';
    else if (!reversed) eraEl.textContent = 'Braking by Tidal Friction & Winds';
    else eraEl.textContent = 'Opposite Rotation (Prophetic Sign)';

    dirEl.textContent = reversed ? 'Sunrise: WEST' : 'Sunrise: EAST';
    dirEl.className = reversed
      ? 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/25 text-amber-200 border border-amber-400/50'
      : 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/20 text-sky-200 border border-sky-400/30';

    // Sun rays from left or right to reinforce reversal feel
    const sunX = w * 0.14, sunY = h * 0.5;
    const sg = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 120);
    sg.addColorStop(0, '#fff7cc');
    sg.addColorStop(0.3, '#f59e0b');
    sg.addColorStop(1, 'transparent');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(sunX, sunY, 120, 0, Math.PI * 2); ctx.fill();

    // Earth sphere
    const ex = w * 0.58, ey = h * 0.5, er = Math.min(w, h) * 0.30;
    const eg = ctx.createRadialGradient(ex - er * 0.5, ey - er * 0.25, er * 0.1, ex, ey, er);
    eg.addColorStop(0, '#38bdf8');
    eg.addColorStop(0.55, '#1d4ed8');
    eg.addColorStop(1, '#091026');
    ctx.fillStyle = eg;
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();

    // Rotating meridian lines
    ctx.save();
    ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      const ang = spin + (i * Math.PI) / 3;
      const xScale = Math.cos(ang);
      ctx.beginPath();
      ctx.ellipse(ex, ey, Math.abs(er * xScale), er, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Night terminator shading
    ctx.fillStyle = 'rgba(2,6,23,0.62)';
    ctx.fillRect(ex + er * 0.08, ey - er, er, er * 2);
    ctx.restore();

    // Direction arc arrow
    ctx.strokeStyle = reversed ? '#fbbf24' : '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(ex, ey, er + 18, Math.PI * 0.85, Math.PI * 0.15, reversed);
    ctx.stroke();

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-amber-100">Direction: <strong>${reversed ? 'East → West (Reversed)' : 'West → East'}</strong></div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 5: Eclipse (Solar & Lunar Alignment + Umbra/Penumbra)
// =========================================================================
function initSimEclipse(canvas, controls, overlay) {
  let mode = 'solar'; // 'solar' | 'lunar'
  let align = 50; // 0..100, 50 = exact totality

  controls.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex gap-1.5">
        <button id="h5-solar" class="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950">Solar Eclipse</button>
        <button id="h5-lunar" class="px-3 py-1 rounded-lg text-xs font-medium bg-white/10 text-slate-200 border border-white/15">Lunar Eclipse</button>
      </div>
      <span id="h5-temp" class="text-[11px] text-sky-200">Totality: Sky darkens · Stars visible</span>
    </div>
    <input id="h5-slider" type="range" min="0" max="100" value="50" class="w-full cosmic-slider" />
    <div class="flex justify-between text-[10px] text-slate-400">
      <span>Approaching</span><span>Conjunction / Totality</span><span>Passing</span>
    </div>
  `;

  const bSolar = document.getElementById('h5-solar');
  const bLunar = document.getElementById('h5-lunar');
  const tempEl = document.getElementById('h5-temp');

  bSolar.addEventListener('click', () => {
    mode = 'solar';
    bSolar.className = 'px-3 py-1 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950';
    bLunar.className = 'px-3 py-1 rounded-lg text-xs font-medium bg-white/10 text-slate-200 border border-white/15';
  });
  bLunar.addEventListener('click', () => {
    mode = 'lunar';
    bLunar.className = 'px-3 py-1 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950';
    bSolar.className = 'px-3 py-1 rounded-lg text-xs font-medium bg-white/10 text-slate-200 border border-white/15';
  });
  document.getElementById('h5-slider').addEventListener('input', e => align = Number(e.target.value));

  function draw() {
    const { ctx, w, h } = fitCanvas(canvas);
    const offset = (align - 50) * 1.9;
    const closeness = Math.max(0, 1 - Math.abs(align - 50) / 28);

    // Background dims during solar totality
    if (mode === 'solar' && closeness > 0.3) {
      ctx.fillStyle = `rgba(0,0,0,${closeness * 0.45})`;
      ctx.fillRect(0, 0, w, h);
    }

    const sunX = w * 0.13, midY = h * 0.5;
    // Sun glow
    const sg = ctx.createRadialGradient(sunX, midY, 10, sunX, midY, 85);
    sg.addColorStop(0, '#fffce6');
    sg.addColorStop(0.45, '#f59e0b');
    sg.addColorStop(1, 'transparent');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(sunX, midY, 85, 0, Math.PI * 2); ctx.fill();

    if (mode === 'solar') {
      const moonX = w * 0.48, moonY = midY + offset;
      const earthX = w * 0.80, earthY = midY;

      // Conical Umbra shadow behind Moon
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.beginPath();
      ctx.moveTo(moonX, moonY - 14);
      ctx.lineTo(earthX + 20, moonY - 2);
      ctx.lineTo(earthX + 20, moonY + 2);
      ctx.lineTo(moonX, moonY + 14);
      ctx.closePath(); ctx.fill();

      // Penumbra
      ctx.fillStyle = 'rgba(15,23,42,0.35)';
      ctx.beginPath();
      ctx.moveTo(moonX, moonY - 14);
      ctx.lineTo(earthX + 20, moonY - 46);
      ctx.lineTo(earthX + 20, moonY + 46);
      ctx.lineTo(moonX, moonY + 14);
      ctx.closePath(); ctx.fill();

      // Earth
      ctx.fillStyle = '#2563eb';
      ctx.beginPath(); ctx.arc(earthX, earthY, 34, 0, Math.PI * 2); ctx.fill();
      // Moon
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.arc(moonX, moonY, 14, 0, Math.PI * 2); ctx.fill();
      // Name the picture parts so one look teaches the words (Batch D)
      ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = '#fde68a'; ctx.fillText('SUN', sunX, midY + 52);
      ctx.fillStyle = '#e2e8f0'; ctx.fillText('MOON', moonX, moonY + 34);
      ctx.fillStyle = '#bae6fd'; ctx.fillText('EARTH', earthX, earthY + 54);
      ctx.fillStyle = '#f8fafc'; ctx.fillText('UMBRA', (moonX + earthX) / 2, moonY - 8);
      ctx.fillStyle = 'rgba(203,213,225,0.9)'; ctx.fillText('penumbra', (moonX + earthX) / 2, moonY - 34);

      // Totality mini-inset top-right showing Corona & Baily's beads
      if (closeness > 0.5) {
        const ix = w - 66, iy = 62;
        const cg = ctx.createRadialGradient(ix, iy, 16, ix, iy, 36);
        cg.addColorStop(0, 'rgba(255,248,220,0.9)');
        cg.addColorStop(0.5, 'rgba(245,158,11,0.35)');
        cg.addColorStop(1, 'transparent');
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(ix, iy, 36, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#030612';
        ctx.beginPath(); ctx.arc(ix, iy, 17, 0, Math.PI * 2); ctx.fill();
        if (closeness < 0.92) {
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(ix + 16, iy - 4, 3, 0, Math.PI * 2); ctx.fill();
        }
      }
      tempEl.textContent = closeness > 0.7 ? 'Totality: Corona & Baily’s beads · Temp drops' : 'Solar Conjunction View';
    } else {
      const earthX = w * 0.48, earthY = midY;
      const moonX = w * 0.80, moonY = midY + offset;

      // Earth Umbra cone
      ctx.fillStyle = 'rgba(0,0,0,0.68)';
      ctx.beginPath();
      ctx.moveTo(earthX, earthY - 32);
      ctx.lineTo(w, earthY - 12);
      ctx.lineTo(w, earthY + 12);
      ctx.lineTo(earthX, earthY + 32);
      ctx.closePath(); ctx.fill();

      // Earth
      ctx.fillStyle = '#2563eb';
      ctx.beginPath(); ctx.arc(earthX, earthY, 32, 0, Math.PI * 2); ctx.fill();
      // Moon turns deep copper-red inside umbra
      ctx.fillStyle = closeness > 0.45 ? '#991b1b' : '#cbd5e1';
      ctx.beginPath(); ctx.arc(moonX, moonY, 15, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = '#fde68a'; ctx.fillText('SUN', sunX, midY + 52);
      ctx.fillStyle = '#bae6fd'; ctx.fillText('EARTH', earthX, earthY + 54);
      ctx.fillStyle = '#e2e8f0'; ctx.fillText('MOON', moonX, moonY + 36);
      ctx.fillStyle = '#f8fafc'; ctx.fillText('Earth’s UMBRA', (earthX + moonX) / 2, earthY - 20);
      tempEl.textContent = closeness > 0.65 ? 'Lunar Totality: Moon enters Earth’s umbra' : 'Lunar Alignment View';
    }

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-amber-100"><strong>${mode === 'solar' ? 'Solar Eclipse' : 'Lunar Eclipse'}</strong> · ${Math.round(closeness * 100)}% Aligned</div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 6: The Moon Cleft Asunder (Mount Hira' Night Scene)
// =========================================================================
function initSimMoonSplit(canvas, controls, overlay) {
  let split = 0; // 0 = whole, 1 = parted
  let target = 0;

  controls.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="text-xs text-slate-300">Separation: <strong id="h6-lbl" class="text-slate-100">Whole Moon</strong></span>
      <button id="h6-btn" class="px-3.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-semibold">Part the Moon</button>
    </div>
    <input id="h6-slider" type="range" min="0" max="100" value="0" class="w-full cosmic-slider" />
  `;

  const slider = document.getElementById('h6-slider');
  const btn = document.getElementById('h6-btn');
  const lbl = document.getElementById('h6-lbl');

  btn.addEventListener('click', () => {
    target = target < 0.5 ? 1 : 0;
    btn.textContent = target > 0.5 ? 'Rejoin Moon' : 'Part the Moon';
  });
  slider.addEventListener('input', e => {
    target = split = Number(e.target.value) / 100;
    btn.textContent = target > 0.5 ? 'Rejoin Moon' : 'Part the Moon';
  });

  function draw() {
    split += (target - split) * 0.08;
    if (Math.abs(target - split) > 0.004) slider.value = Math.round(split * 100);
    lbl.textContent = split < 0.08 ? 'Whole Moon' : (split > 0.85 ? 'Two Distinct Parts (Mt. Ḥirā’ Between)' : 'Parting...');

    const { ctx, w, h } = fitCanvas(canvas);
    const cx = w / 2, cy = h * 0.42, r = Math.min(w, h) * 0.23;
    const gap = split * r * 1.15;

    // Luminous rift glow when parted
    if (split > 0.04) {
      const rg = ctx.createRadialGradient(cx, cy, 4, cx, cy, r * 1.5);
      rg.addColorStop(0, `rgba(255,248,220,${split * 0.45})`);
      rg.addColorStop(1, 'transparent');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(cx, cy, r * 1.5, 0, Math.PI * 2); ctx.fill();
    }

    // Left half of Moon
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx - gap, cy, r, Math.PI * 0.5, Math.PI * 1.5);
    ctx.closePath();
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.strokeStyle = '#fff9db'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();

    // Right half of Moon
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + gap, cy, r, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.fillStyle = '#cbd5e1';
    ctx.fill();
    ctx.strokeStyle = '#fff9db'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();

    // Mount Hira' silhouette rising between the halves
    ctx.fillStyle = '#060a18';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.78);
    ctx.lineTo(w * 0.26, h * 0.66);
    ctx.lineTo(w * 0.38, h * 0.74);
    ctx.lineTo(w * 0.50, h * 0.48 - split * 12); // Central peak of Hira'
    ctx.lineTo(w * 0.63, h * 0.73);
    ctx.lineTo(w * 0.78, h * 0.62);
    ctx.lineTo(w, h * 0.76);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(217,180,74,0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-slate-200">Night sky over <strong>Mount Ḥirā’</strong>, Makkah</div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 7: Rain by Allah's Mercy (Microphysics + Water Distribution)
// =========================================================================
function initSimMercyRain(canvas, controls, overlay, extra) {
  let intensity = 65;
  let drops = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), s: 0.008 + Math.random() * 0.012, sz: 2 + Math.random() * 3 }));
  let vapors = Array.from({ length: 30 }, () => ({ x: Math.random() * 0.45, y: 0.5 + Math.random() * 0.35, s: 0.003 + Math.random() * 0.004 }));

  controls.innerHTML = `
    <div class="flex items-center justify-between">
      <span class="text-xs text-slate-300">Condensation &amp; Rainfall Intensity: <strong id="h7-lbl" class="text-sky-300">65%</strong></span>
      <span class="text-[11px] text-slate-400">Dust nuclei → 4–8 mm drops</span>
    </div>
    <input id="h7-slider" type="range" min="10" max="100" value="65" class="w-full cosmic-slider" />
    <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
      <span class="px-2.5 py-1 rounded-full bg-white border border-sky-200 text-sky-900 font-medium">💨 Vapour rises</span>
      <span class="text-sky-600 font-bold">→</span>
      <span class="px-2.5 py-1 rounded-full bg-white border border-sky-200 text-sky-900 font-medium">🟤 Dust nucleus</span>
      <span class="text-sky-600 font-bold">→</span>
      <span class="px-2.5 py-1 rounded-full bg-white border border-sky-200 text-sky-900 font-medium">💧 Drop ~1 µm → 4–8 mm</span>
      <span class="text-slate-500">Clouds hold ≤2% of atmospheric water</span>
    </div>
  `;
  document.getElementById('h7-slider').addEventListener('input', e => {
    intensity = Number(e.target.value);
    document.getElementById('h7-lbl').textContent = `${intensity}%`;
  });

  extra.classList.remove('hidden');
  extra.innerHTML = `
    <div class="text-xs font-semibold text-sky-200 mb-2">PDF Earth Water Distribution (~1.4 Billion km³)</div>
    <div class="relative h-44"><canvas id="h7-chart"></canvas></div>
  `;
  state.activeChart = new Chart(document.getElementById('h7-chart'), {
    type: 'bar',
    data: {
      labels: ['Oceans (97.2%)', 'Ice/Poles (2.1%)', 'Lakes (0.33%)', 'Crust (0.27%)', 'Soil (0.18%)', 'Atmos (0.036%)', 'Rivers (0.0047%)'],
      datasets: [{
        data: [97.2, 2.1, 0.33, 0.27, 0.18, 0.036, 0.0047],
        backgroundColor: ['#0284c7', '#bae6fd', '#38bdf8', '#94a3b8', '#d97706', '#a78bfa', '#22d3ee'],
        borderRadius: 6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { type: 'logarithmic', ticks: { color: '#94a3b8', font: { size: 9 } }, grid: { color: 'rgba(255,255,255,0.06)' } },
        x: { ticks: { color: '#cbd5e1', font: { size: 9 } }, grid: { display: false } },
      },
    },
  });

  function draw() {
    const { ctx, w, h } = fitCanvas(canvas);
    // Ocean
    const og = ctx.createLinearGradient(0, h * 0.78, 0, h);
    og.addColorStop(0, '#0284c7'); og.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = og; ctx.fillRect(0, h * 0.78, w * 0.55, h * 0.22);
    // Land
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.moveTo(w * 0.52, h); ctx.lineTo(w * 0.56, h * 0.75); ctx.lineTo(w * 0.78, h * 0.68); ctx.lineTo(w, h * 0.72); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();

    // Rising vapor from ocean
    vapors.forEach(v => {
      v.y -= v.s * (intensity / 65);
      if (v.y < 0.25) { v.y = 0.78; v.x = Math.random() * 0.45; }
      ctx.fillStyle = 'rgba(186,230,253,0.45)';
      ctx.beginPath(); ctx.arc(v.x * w, v.y * h, 2.5, 0, Math.PI * 2); ctx.fill();
    });

    // Cloud canopy
    ctx.fillStyle = 'rgba(148,163,184,0.85)';
    [[0.46,0.22,52],[0.56,0.19,62],[0.68,0.22,54],[0.78,0.25,44]].forEach(([px,py,r]) => {
      ctx.beginPath(); ctx.arc(w*px, h*py, r, 0, Math.PI*2); ctx.fill();
    });

    // Falling raindrops over land
    const activeDrops = Math.floor((intensity / 100) * drops.length);
    for (let i = 0; i < activeDrops; i++) {
      const d = drops[i];
      d.y += d.s * (0.6 + intensity / 100);
      if (d.y > 0.74) { d.y = 0.22; d.x = 0.42 + Math.random() * 0.45; }
      ctx.strokeStyle = 'rgba(56,189,248,0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(d.x * w, d.y * h);
      ctx.lineTo(d.x * w - 2, d.y * h + d.sz * 3.5);
      ctx.stroke();
    }

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-sky-100">Evaporation → Dust Condensation → Pure Rain</div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 8: Closed Annual Water Cycle (380,000 km³/yr)
// =========================================================================
function initSimWaterCycle(canvas, controls, overlay) {
  let region = 'avg';
  const regions = {
    desert: { name: 'Arid Desert', val: '0 cm / year', desc: 'Dry zone receiving virtually no precipitation' },
    avg: { name: 'Global Average', val: '85.7 cm / year', desc: 'Balanced planetary average across Earth’s surface' },
    hawaii: { name: 'Hawaiian Islands', val: '11.45 m / year', desc: 'Peak rainfall example cited on book p. 53' },
  };
  let t = 0;

  controls.innerHTML = `
    <div class="flex flex-wrap gap-1.5 items-center justify-between">
      <div class="flex gap-1.5">
        <button data-r="desert" class="r-btn px-2.5 py-1 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15">Desert (0)</button>
        <button data-r="avg" class="r-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-400 text-slate-950">Global Avg (85.7 cm)</button>
        <button data-r="hawaii" class="r-btn px-2.5 py-1 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15">Hawaii (11.45 m)</button>
      </div>
      <span class="text-[11px] text-cyan-200 font-medium" id="h8-readout">85.7 cm / year</span>
    </div>
  `;
  controls.querySelectorAll('.r-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      region = btn.dataset.r;
      document.getElementById('h8-readout').textContent = regions[region].val;
      controls.querySelectorAll('.r-btn').forEach(b => {
        b.className = b.dataset.r === region
          ? 'r-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-400 text-slate-950'
          : 'r-btn px-2.5 py-1 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15';
      });
    });
  });

  function drawFlow(ctx, x1, y1, x2, y2, color, count, speed) {
    ctx.strokeStyle = color; ctx.globalAlpha = 0.25; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.globalAlpha = 1;
    for (let i = 0; i < count; i++) {
      const f = ((t * speed + i / count) % 1);
      const x = x1 + (x2 - x1) * f;
      const y = y1 + (y2 - y1) * f;
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
    }
  }

  function draw() {
    t += 0.008;
    const { ctx, w, h } = fitCanvas(canvas);
    const nodes = [
      { x: w*0.22, y: h*0.72, title: 'OCEAN', sub: '71% surface' },
      { x: w*0.50, y: h*0.22, title: 'ATMOSPHERE', sub: '380,000 km³/yr' },
      { x: w*0.78, y: h*0.72, title: 'LAND', sub: 'Runoff: 36,000 km³' },
    ];

    drawFlow(ctx, nodes[0].x, nodes[0].y, nodes[1].x - 16, nodes[1].y, '#38bdf8', 7, 0.9);
    drawFlow(ctx, nodes[1].x - 16, nodes[1].y, nodes[0].x + 18, nodes[0].y, '#a78bfa', 6, 0.7);
    drawFlow(ctx, nodes[1].x + 16, nodes[1].y, nodes[2].x, nodes[2].y, '#22d3ee', 5, 0.8);
    drawFlow(ctx, nodes[2].x, nodes[2].y, nodes[1].x + 16, nodes[1].y, '#fcd34d', 3, 0.6);
    drawFlow(ctx, nodes[2].x, nodes[2].y + 12, nodes[0].x, nodes[0].y + 12, '#34d399', 4, 0.55);

    ctx.font = '600 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#bae6fd'; ctx.fillText('320k Evap ↑', w*0.26, h*0.44);
    ctx.fillStyle = '#c4b5fd'; ctx.fillText('284k Rain ↓', w*0.40, h*0.52);
    ctx.fillStyle = '#67e8f9'; ctx.fillText('96k Rain ↓', w*0.72, h*0.44);
    ctx.fillStyle = '#fde68a'; ctx.fillText('60k Evap ↑', w*0.60, h*0.52);
    ctx.fillStyle = '#6ee7b7'; ctx.fillText('36,000 km³ River Runoff ←', w*0.50, h*0.81);

    nodes.forEach(n => {
      ctx.fillStyle = 'rgba(15,23,42,0.92)';
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(n.x - 58, n.y - 24, 116, 48, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '700 12px Inter, sans-serif'; ctx.fillText(n.title, n.x, n.y - 2);
      ctx.fillStyle = '#94a3b8'; ctx.font = '500 10px Inter, sans-serif'; ctx.fillText(n.sub, n.x, n.y + 14);
    });

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-cyan-100">${regions[region].name}: <strong>${regions[region].val}</strong></div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 9: Iron Sent Down from Heaven (Supernova -> Meteor -> Shield)
// =========================================================================
function initSimIronHeaven(canvas, controls, overlay) {
  let step = 0; // 0 = Supernova Forge, 1 = Meteor Bombardment, 2 = Core & Magnetic Field
  let t = 0;
  const meteors = Array.from({ length: 18 }, () => ({ x: Math.random(), y: Math.random(), s: 0.015 + Math.random() * 0.015 }));

  controls.innerHTML = `
    <div class="flex flex-wrap gap-1.5">
      <button data-s="0" class="h9-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-400 text-slate-950">1. Supernova Forge</button>
      <button data-s="1" class="h9-btn px-3 py-1.5 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15">2. Iron Meteorites</button>
      <button data-s="2" class="h9-btn px-3 py-1.5 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15">3. Magnetic Shield</button>
    </div>
  `;
  controls.querySelectorAll('.h9-btn').forEach(b => b.addEventListener('click', () => {
    step = Number(b.dataset.s);
    controls.querySelectorAll('.h9-btn').forEach(x => {
      x.className = Number(x.dataset.s) === step
        ? 'h9-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-400 text-slate-950'
        : 'h9-btn px-3 py-1.5 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15';
    });
  }));

  function draw() {
    t += 0.03;
    const { ctx, w, h } = fitCanvas(canvas);
    const cx = w / 2, cy = h / 2;

    if (step === 0) {
      const r = 65 + Math.sin(t * 2) * 8;
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r * 2);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.25, '#fde047');
      g.addColorStop(0.55, '#f97316');
      g.addColorStop(0.8, 'rgba(220,38,38,0.35)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r * 2, 0, Math.PI * 2); ctx.fill();
      overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-orange-100">Supernova Core: <strong>Billions °C</strong> → Forges Iron (Sun core is only 15M °C)</div>`;
    } else if (step === 1) {
      // Early ash Earth
      const er = Math.min(w, h) * 0.25;
      ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.arc(cx, h * 0.78, er * 1.4, 0, Math.PI * 2); ctx.fill();
      meteors.forEach(m => {
        m.y += m.s; m.x -= m.s * 0.35;
        if (m.y > 0.72 || m.x < 0) { m.y = -0.05; m.x = 0.2 + Math.random() * 0.9; }
        ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(m.x*w, m.y*h); ctx.lineTo(m.x*w+18, m.y*h-24); ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(m.x*w, m.y*h, 4, 0, Math.PI * 2); ctx.fill();
      });
      overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-orange-100">Dense iron meteorites descend &amp; sink to Earth’s center</div>`;
    } else {
      const er = Math.min(w, h) * 0.22;
      // Magnetic field loops
      ctx.strokeStyle = 'rgba(56,189,248,0.65)'; ctx.lineWidth = 2;
      for (let k = 1; k <= 3; k++) {
        const rx = er * (1.2 + k * 0.55);
        ctx.beginPath(); ctx.ellipse(cx - rx * 0.45, cy, rx * 0.65, rx * 0.9, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + rx * 0.45, cy, rx * 0.65, rx * 0.9, 0, 0, Math.PI * 2); ctx.stroke();
      }
      // Earth + glowing iron core
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath(); ctx.arc(cx, cy, er, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(cx, cy, er * 0.42 + Math.sin(t * 2) * 2, 0, Math.PI * 2); ctx.fill();
      overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-sky-100">Iron core (&gt;1/3 Earth mass) sustains our Magnetic Shield</div>`;
    }
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 10: Mountains to Stabilize the Earth (Plate Collision)
// =========================================================================
function initSimMountains(canvas, controls, overlay, extra) {
  let col = 65; // 0 = separate, 100 = Himalayas locked with deep roots
  let t = 0;

  controls.innerHTML = `
    <div class="flex items-center justify-between">
      <span class="text-xs text-slate-300">Continental Collision: <strong id="h10-lbl" class="text-emerald-300">Himalayas Formed · Peg Roots Locked</strong></span>
    </div>
    <input id="h10-slider" type="range" min="0" max="100" value="65" class="w-full cosmic-slider" />
    <div class="flex justify-between text-[10px] text-slate-400">
      <span>Drifting Plates</span><span>Collision</span><span>Locked Roots (10–15× depth)</span>
    </div>
  `;
  document.getElementById('h10-slider').addEventListener('input', e => col = Number(e.target.value));

  extra.classList.remove('hidden');
  extra.innerHTML = `
    <div class="text-xs font-semibold text-emerald-200 mb-2">Hadīth’s Ascending Chain of Strength</div>
    <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
      ${['Mountains','Iron','Fire','Water','Wind','Secret Charity'].map((w,i) => `
        <span class="px-2.5 py-1 rounded-full ${i===5?'bg-amber-400/25 border border-amber-300 text-amber-100 font-semibold':'bg-white/5 border border-white/10 text-slate-300'}">${w}</span>
        ${i<5?'<span class="text-emerald-400">→</span>':''}
      `).join('')}
    </div>
  `;

  function draw() {
    t += 0.04;
    const { ctx, w, h } = fitCanvas(canvas);
    const f = col / 100;
    const wobble = (1 - f) * Math.sin(t * 5) * 6;
    const cy = h * 0.48 + wobble;

    // Asthenosphere (molten below)
    const ag = ctx.createLinearGradient(0, cy + 20, 0, h);
    ag.addColorStop(0, '#b45309'); ag.addColorStop(1, '#450a0a');
    ctx.fillStyle = ag; ctx.fillRect(0, cy + 16, w, h - cy);

    // Two colliding continental plates
    const gap = (1 - f) * 50;
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, cy - 12, w * 0.5 - gap, 32);
    ctx.fillRect(w * 0.5 + gap, cy - 12, w * 0.5 - gap, 32);

    // Mountain peaks & deep peg roots (10-15x conceptual visualization)
    if (f > 0.1) {
      const peakH = f * 78;
      const rootH = f * 125;
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(w * 0.34, cy - 10);
      ctx.lineTo(w * 0.43, cy - peakH * 0.72);
      ctx.lineTo(w * 0.50, cy - peakH);
      ctx.lineTo(w * 0.58, cy - peakH * 0.65);
      ctx.lineTo(w * 0.66, cy - 10);
      ctx.closePath(); ctx.fill();

      // Snow caps
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(w * 0.47, cy - peakH * 0.62);
      ctx.lineTo(w * 0.50, cy - peakH);
      ctx.lineTo(w * 0.53, cy - peakH * 0.62);
      ctx.closePath(); ctx.fill();

      // Deep root penetrating downward
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w * 0.38, cy + 16);
      ctx.lineTo(w * 0.50, cy + 16 + rootH);
      ctx.lineTo(w * 0.62, cy + 16);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#6ee7b7'; ctx.font = '600 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Deep Root (10–15×)', w * 0.50, cy + 16 + rootH * 0.52);
    }

    document.getElementById('h10-lbl').textContent = f < 0.2 ? 'Unstable Shaking Plates' : (f > 0.75 ? 'Stabilized · Everest 8,848 m' : 'Plates Compressing & Rising');
    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-emerald-100">Collision progress: <strong>${Math.round(f * 100)}%</strong> (slider position, not a measured value)</div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 11: Fire Under the Sea (Deep-Sea Rift Descent)
// =========================================================================
function initSimSeaFire(canvas, controls, overlay) {
  let depth = 75;
  const plumes = Array.from({ length: 40 }, () => ({ x: 0.42 + Math.random() * 0.16, y: Math.random(), s: 0.008 + Math.random() * 0.012, r: 4 + Math.random() * 12 }));

  controls.innerHTML = `
    <div class="flex items-center justify-between">
      <span class="text-xs text-slate-300">Ocean Descent: <strong id="h11-lbl" class="text-red-300">Red Sea Rift (&gt;1,000 °C magma)</strong></span>
    </div>
    <input id="h11-slider" type="range" min="0" max="100" value="75" class="w-full cosmic-slider" />
    <div class="flex justify-between text-[10px] text-slate-400">
      <span>Surface</span><span>Mid-Ocean Ridge</span><span>Magma Rift (&gt;1,000 °C)</span>
    </div>
  `;
  document.getElementById('h11-slider').addEventListener('input', e => depth = Number(e.target.value));

  function draw() {
    const { ctx, w, h } = fitCanvas(canvas);
    const f = depth / 100;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, f > 0.4 ? '#020617' : '#0369a1');
    bg.addColorStop(0.75, '#0f172a');
    bg.addColorStop(1, '#450a0a');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    // Glowing rift crack at seabed
    const riftY = h * 0.80;
    const lg = ctx.createRadialGradient(w/2, riftY + 18, 10, w/2, riftY + 18, 140 + f * 60);
    lg.addColorStop(0, '#fef08a');
    lg.addColorStop(0.3, '#ef4444');
    lg.addColorStop(1, 'transparent');
    ctx.fillStyle = lg;
    ctx.fillRect(0, riftY - 90, w, h - riftY + 90);

    // Seabed ridges
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, riftY - 12); ctx.lineTo(w * 0.38, riftY - 6); ctx.lineTo(w * 0.43, h); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w, h); ctx.lineTo(w, riftY - 18); ctx.lineTo(w * 0.62, riftY - 4); ctx.lineTo(w * 0.57, h); ctx.closePath(); ctx.fill();

    // Rising superheated hydrothermal plumes (>300°C)
    plumes.forEach(p => {
      p.y -= p.s;
      if (p.y < 0.15) { p.y = 0.82; p.x = 0.44 + Math.random() * 0.12; }
      const alpha = Math.max(0, (p.y - 0.12) * 0.75) * (0.35 + f * 0.85);
      ctx.fillStyle = p.y > 0.62 ? `rgba(249,115,22,${alpha})` : `rgba(251,191,36,${alpha * 0.4})`;
      ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
    });

    // Descent marker: the slider now visibly travels surface -> rift (Batch D)
    const markY = h * (0.10 + f * 0.70);
    ctx.strokeStyle = 'rgba(254,240,138,0.85)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.moveTo(14, markY); ctx.lineTo(w - 14, markY); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(w - 22, markY, 6, 0, Math.PI * 2); ctx.fill();
    ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#fef9c3';
    ctx.fillText(f < 0.3 ? '▼ you: surface' : (f < 0.7 ? '▼ you: plumes >300 °C' : '▼ you: rift >1,000 °C'), 18, markY - 8);
    ctx.textAlign = 'center'; ctx.fillStyle = '#fca5a5';
    ctx.fillText('seabed rift', w / 2, riftY + 34);

    document.getElementById('h11-lbl').textContent = f < 0.3 ? 'Open Ocean Surface' : (f < 0.7 ? 'Hydrothermal Plumes (>300 °C)' : 'Red Sea Rift (>1,000 °C magma)');
    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-red-100">Fault Network: <strong>&gt;64,000 km</strong> · Depth <strong>~65 km</strong></div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 12: The Miraculous Coccyx (Primary Strand -> Rain Germination)
// =========================================================================
function initSimCoccyx(canvas, controls, overlay) {
  let phase = 0; // 0 = Day 15 Strand, 1 = Enduring Seed, 2 = Resurrection Rain
  let t = 0;

  controls.innerHTML = `
    <div class="flex flex-wrap gap-1.5">
      <button data-p="0" class="h12-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950">1. Primary Strand (Day 15)</button>
      <button data-p="1" class="h12-btn px-3 py-1.5 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15">2. Enduring Remnant</button>
      <button data-p="2" class="h12-btn px-3 py-1.5 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15">3. Rain Germination</button>
    </div>
  `;
  controls.querySelectorAll('.h12-btn').forEach(b => b.addEventListener('click', () => {
    phase = Number(b.dataset.p);
    controls.querySelectorAll('.h12-btn').forEach(x => {
      x.className = Number(x.dataset.p) === phase
        ? 'h12-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950'
        : 'h12-btn px-3 py-1.5 rounded-lg text-xs bg-white/10 text-slate-200 border border-white/15';
    });
  }));

  function draw() {
    t += 0.03;
    const { ctx, w, h } = fitCanvas(canvas);
    const cx = w / 2, cy = h * 0.56;

    if (phase === 0) {
      // Delicate glowing primary strand with branching embryonic axis
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy - 75); ctx.lineTo(cx, cy + 55); ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const yy = cy - 55 + i * 18;
        const len = 28 + Math.sin(t * 2 + i) * 14;
        ctx.strokeStyle = 'rgba(253,224,71,0.55)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - len, yy); ctx.lineTo(cx + len, yy); ctx.stroke();
      }
      overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-amber-100">Embryonic Primary Strand · Day 15 (cited)</div>`;
    } else if (phase === 1) {
      // Earth soil & glowing enduring mustard-seed coccyx
      ctx.fillStyle = '#1c1917'; ctx.fillRect(0, h * 0.62, w, h * 0.38);
      const glow = ctx.createRadialGradient(cx, h * 0.72, 3, cx, h * 0.72, 52 + Math.sin(t * 3) * 8);
      glow.addColorStop(0, '#fef9c3'); glow.addColorStop(0.4, 'rgba(234,179,8,0.5)'); glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, h * 0.72, 60, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(cx, h * 0.72, 9, 0, Math.PI * 2); ctx.fill();
      overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-amber-100">‘Ajbu adh-Dhanab · Unperishing Seed</div>`;
    } else {
      // Rain falling & glowing sprout rising
      ctx.fillStyle = '#1c1917'; ctx.fillRect(0, h * 0.70, w, h * 0.30);
      for (let i = 0; i < 36; i++) {
        const rx = ((i * 53) % w);
        const ry = ((t * 140 + i * 37) % (h * 0.70));
        ctx.strokeStyle = 'rgba(56,189,248,0.55)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 2, ry + 14); ctx.stroke();
      }
      const sh = 65 + Math.sin(t * 1.5) * 18;
      ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, h * 0.72); ctx.quadraticCurveTo(cx - 12, h * 0.72 - sh * 0.5, cx, h * 0.72 - sh); ctx.stroke();
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(cx, h * 0.72, 9, 0, Math.PI * 2); ctx.fill();
      overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-emerald-100">Germinating anew beneath Resurrection rain</div>`;
    }
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// SIMULATION 13: Man's Creation (Morphing Embryology Stages)
// =========================================================================
function initSimManCreation(canvas, controls, overlay) {
  let stageIdx = 0;
  const stages = [
    { name: '1. Union · Nuṭfah Amshāj', sub: 'Mixed drop (sperm + ovum = zygote)' },
    { name: '2. ‘Alaqah', sub: 'Leech-like clinging structure' },
    { name: '3. Muḍghah', sub: 'Chewed-lump stage' },
    { name: '4. Bones Clothed in Flesh', sub: 'Skeletal structure wrapped in muscle' },
    { name: '5. Another Creation', sub: 'Formed infant in a safe lodging' },
  ];
  let t = 0;

  controls.innerHTML = `
    <div class="flex items-center justify-between">
      <span class="text-xs text-slate-300">Stage: <strong id="h13-lbl" class="text-pink-300">${stages[0].name}</strong></span>
      <span class="text-[11px] text-slate-400">Al-Mu’minūn: 12–14</span>
    </div>
    <input id="h13-slider" type="range" min="0" max="4" step="1" value="0" class="w-full cosmic-slider" />
    <div class="flex justify-between text-[10px] text-slate-400">
      <span>Nuṭfah</span><span>‘Alaqah</span><span>Muḍghah</span><span>Bones+Flesh</span><span>Infant</span>
    </div>
  `;
  document.getElementById('h13-slider').addEventListener('input', e => {
    stageIdx = Number(e.target.value);
    document.getElementById('h13-lbl').textContent = stages[stageIdx].name;
  });

  function draw() {
    t += 0.03;
    const { ctx, w, h } = fitCanvas(canvas);
    const cx = w / 2, cy = h / 2;

    // Warm sanctuary glow
    const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.min(w, h) * 0.45);
    bg.addColorStop(0, 'rgba(236,72,153,0.22)');
    bg.addColorStop(1, 'transparent');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, Math.min(w, h) * 0.45, 0, Math.PI * 2); ctx.fill();

    if (stageIdx === 0) {
      // Ovum + swimming sperm merging
      ctx.fillStyle = 'rgba(244,114,182,0.85)';
      ctx.beginPath(); ctx.arc(cx, cy, 42 + Math.sin(t * 2) * 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fdf2f8'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 6; i++) {
        const a = t + i * 1.05;
        const d = 75 + Math.sin(t * 3 + i) * 14;
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath(); ctx.arc(cx + Math.cos(a)*d, cy + Math.sin(a)*d, 4.5, 0, Math.PI*2); ctx.fill();
      }
    } else if (stageIdx === 1) {
      // Stylized curved 'Alaqah clinging shape
      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 62, 26, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fbcfe8'; ctx.lineWidth = 2; ctx.stroke();
    } else if (stageIdx === 2) {
      // Segmented somite Muḍghah shape
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = '#db2777';
        ctx.beginPath();
        ctx.arc(cx - 48 + i * 16, cy + Math.sin(i * 0.8 + t) * 8, 22 - Math.abs(i - 3) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (stageIdx === 3) {
      // Glowing bone core wrapped in soft translucent flesh
      ctx.strokeStyle = 'rgba(244,114,182,0.55)'; ctx.lineWidth = 28; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx, cy, 48, 0.2, Math.PI * 1.5); ctx.stroke();
      ctx.strokeStyle = '#fffbeb'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(cx, cy, 48, 0.2, Math.PI * 1.5); ctx.stroke();
    } else {
      // Serene curled radiant silhouette
      ctx.fillStyle = 'rgba(251,207,232,0.88)';
      ctx.beginPath(); ctx.arc(cx - 10, cy - 36, 30, 0, Math.PI * 2); ctx.fill(); // head
      ctx.beginPath(); ctx.ellipse(cx + 6, cy + 20, 42, 52, -0.25, 0, Math.PI * 2); ctx.fill(); // torso
      ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 88 + Math.sin(t)*3, 0, Math.PI*2); ctx.stroke();
    }

    overlay.innerHTML = `<div class="glass-strong px-3 py-1.5 rounded-xl text-[11px] text-pink-100">${stages[stageIdx].sub}</div>`;
    state.activeRaf = requestAnimationFrame(draw);
  }
  draw();
}
