// DH GUIDE — CHAPTER LABS (Man's Creation 5 + Al-Hikam 16)
// Replaces the generic emoji storyboard. Every chapter gets ONE mechanism
// chosen for its own content (womb timeline, joint counter, balance, seed
// depth, door of adab, lamp, heart monitor, house foundation, ...), with
// the labels/data INSIDE the picture, plus a ONE-LOOK exam card first:
// key picture (anchor chain) + 4 anchors + the chapter's one line.
// Content is strictly the existing lesson data: steps, points/sayings,
// terms, lab choices and cheat lines already in mans-data.js/hikam-data.js.
// No new claims, no invented numbers; views stay labelled as views
// (PDF / author / scholars / hikma number).
// API unchanged: visualLabHTML(data, uid) + mountVisualLab(data, uid),
// uid is 'mans' or 'hikam'. CSS is injected from here so integration is
// this single file (no styles.css / index.html / sw.js edit needed,
// apart from the parent's usual cache-version bump).
// Touch: taps + a real <input type=range> for drag (the app swipe handler
// already ignores inputs, so chapter swipe and vertical scroll are safe;
// scene/chips use touch-action:pan-y, nothing calls preventDefault).

const CLAB_CSS = `
.clab{--clab-accent:#123c8c;position:relative;z-index:10;margin-bottom:16px}
.clab-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:8px}
.clab-kicker{font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:var(--clab-accent)}
.clab-mech{font-size:11px;font-weight:800;padding:6px 12px;border-radius:999px;color:#fff;background:var(--clab-accent);white-space:nowrap}
.clab-look{background:linear-gradient(150deg,#13223b,#1d3357);color:#fff;border-radius:24px;padding:16px 16px 14px;box-shadow:0 14px 34px rgba(19,34,59,.28);margin-bottom:12px}
.clab-look-top{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.clab-look-emoji{font-size:34px;line-height:1;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}
.clab-look-title{font-size:11px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#f5c95c}
.clab-look-q{font-size:17px;font-weight:700;line-height:1.25}
.clab-chain{display:flex;align-items:stretch;gap:4px}
.clab-anchor{flex:1 1 0;min-width:0;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:9px 4px 8px;text-align:center}
.clab-anchor .ic{display:block;font-size:24px;line-height:1.15}
.clab-anchor .lb{display:block;font-size:11.5px;font-weight:800;line-height:1.2;margin-top:3px;overflow-wrap:break-word}
.clab-arrow{align-self:center;color:#f5c95c;font-weight:900;font-size:14px;flex:0 0 auto}
.clab-oneline{margin-top:12px;background:rgba(245,201,92,.14);border:1px solid rgba(245,201,92,.4);border-radius:14px;padding:10px 12px;font-size:15px;font-weight:700;line-height:1.4}
.clab-oneline b{color:#f5c95c}
.clab-scene{position:relative;width:100%;border-radius:24px;overflow:hidden;border:1px solid #e2e8f0;background:linear-gradient(180deg,#f4f8ff,#fdfaf0);cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent}
.clab-scene svg{display:block;width:100%;height:auto}
.clab-badge{position:absolute;top:10px;right:12px;background:rgba(19,34,59,.85);color:#fff;font-size:11px;font-weight:800;padding:4px 10px;border-radius:999px;z-index:2}
.clab-hint{position:absolute;left:12px;bottom:10px;background:rgba(255,255,255,.88);color:#334155;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;z-index:2}
.clab-caption{margin-top:10px;background:#fff;border:1px solid #e2e8f0;border-left:5px solid var(--clab-accent);border-radius:18px;padding:12px 14px;font-size:15px;line-height:1.5;color:#334155;min-height:70px}
.clab-caption strong{display:block;color:#13223b;font-size:17px;margin-bottom:2px}
.clab-nodes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.clab-node{flex:1 1 30%;min-width:96px;min-height:56px;border-radius:16px;border:2px solid #e2e8f0;background:#f8fafc;padding:8px 6px;text-align:center;cursor:pointer;touch-action:pan-y;transition:all .25s ease}
.clab-node .ic{display:block;font-size:21px;line-height:1.15}
.clab-node .lb{display:block;font-size:12.5px;font-weight:800;color:#13223b;line-height:1.2;margin-top:2px}
.clab-node .sb{display:block;font-size:11px;color:#64748b;line-height:1.2;margin-top:1px}
.clab-node.on{border-color:var(--clab-accent);background:#fff;box-shadow:0 8px 20px rgba(19,34,59,.14);transform:translateY(-2px)}
.clab-controls{display:flex;align-items:center;gap:12px;padding-top:10px}
.clab-play{flex:0 0 auto;padding:0 18px;min-height:48px;border-radius:16px;border:0;font-size:14px;font-weight:800;color:#fff;background:var(--clab-accent);cursor:pointer;touch-action:pan-y}
.clab-play:active{transform:scale(.95)}
.clab-range{flex:1;height:48px;accent-color:var(--clab-accent);touch-action:pan-x pan-y;min-width:0}
.clab-draglabel{font-size:11px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:.08em;white-space:nowrap}
.clab text{font-family:Inter,system-ui,sans-serif}
.clab .svg-lb{font-size:12px;font-weight:800;fill:#13223b}
.clab .svg-sb{font-size:10.5px;font-weight:600;fill:#64748b}
.clab .svg-big{font-size:30px;font-weight:800;fill:#13223b}
.clab .fade{transition:opacity .5s ease,transform .5s cubic-bezier(.34,1.3,.5,1)}
@media (prefers-reduced-motion:reduce){
  .clab *{transition:none!important;animation:none!important}
}
`;

function clabEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// SVG helpers (viewBox 360x215 for every scene; labels live in the picture)
function clabT(x, y, txt, cls, anchor) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor || 'middle'}" class="${cls || 'svg-lb'}">${clabEsc(txt)}</text>`;
}
function clabEmoji(x, y, e, size, opacity) {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size || 40}" opacity="${opacity == null ? 1 : opacity}">${e}</text>`;
}
function clabDot(x, y, r, fill, opacity) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${opacity == null ? 1 : opacity}"/>`;
}
function clabLine(x1, y1, x2, y2, stroke, w, dash, opacity) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w || 3}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''} opacity="${opacity == null ? 1 : opacity}"/>`;
}
function clabBox(x, y, w, h, fill, stroke, rx, opacity) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 14}" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="2"` : ''} opacity="${opacity == null ? 1 : opacity}"/>`;
}
function clabSvg(inner) {
  return `<svg viewBox="0 0 360 215" role="img" aria-label="Chapter visual lab diagram">${inner}</svg>`;
}

// ---------------------------------------------------------------- specs
// nodes: [icon, label, sub, caption detail] — detail is existing lesson
// content (steps / points / sayings / lab verdicts), attributed in-line.
const CLAB_SPECS = {
  // ================= MAN'S CREATION =================
  'mans-1': {
    mech: '🧬 Womb timeline', drag: 'Time', hint: 'Drag through time →',
    anchors: [['💧', 'Nutfah'], ['🪱', '‘Alaqah'], ['🧩', 'Mudghah'], ['👶', 'Human shape']],
    nodes: [
      ['💧', 'Nutfah', 'mixed drop', 'PDF: the fertilised ovum, or mixed drop — first of the three stages. Creation is gathered in the mother’s womb; the angel records provision, lifespan, deeds and final destiny.'],
      ['🪱', '‘Alaqah', 'clinging', 'PDF: a leech-like, clinging embryo — the second stage.'],
      ['🧩', 'Mudghah', 'chewed-like lump', 'PDF: a chewed-like lump, with somites — the third stage.'],
      ['🦴', 'Week 7', 'bones begin', 'PDF, later development: week 7 — bones begin to form.'],
      ['💪', 'Week 8', 'muscles', 'PDF, later development: week 8 — muscle formation.'],
      ['👶', 'Weeks 9–38', 'shape + growth', 'PDF: weeks 9 to 38 — human appearance and growth. Timing views differ: some scholars read 40 days per stage (120 total); the author holds all three stages fall within the first 40 days, citing the angel sent after 42 nights.'],
    ],
    art(i, a) {
      const em = ['💧', '🪱', '🧩', '🦴', '💪', '👶'], lb = ['Nutfah', '‘Alaqah', 'Mudghah', 'Wk 7 bones', 'Wk 8 muscle', 'Wk 9–38'];
      const xs = [38, 94, 150, 206, 262, 318];
      let s = clabBox(18, 18, 324, 118, '#fff', a + '55', 60, .65);
      s += clabEmoji(180, 98, em[i], 62 + i * 3);
      s += clabT(180, 128, lb[i], 'svg-lb');
      s += clabT(180, 34, 'angel records: provision · lifespan · deeds · destiny', 'svg-sb');
      s += clabLine(38, 168, 318, 168, '#cbd5e1', 5);
      s += clabLine(38, 168, xs[i], 168, a, 5);
      xs.forEach((x, j) => {
        s += clabDot(x, 168, j === i ? 13 : 8, j <= i ? a : '#e2e8f0');
        s += clabEmoji(x, 174, em[j], j === i ? 15 : 11, j <= i ? 1 : .45);
        s += clabT(x, 196, lb[j], j === i ? 'svg-lb' : 'svg-sb');
      });
      s += clabT(180, 210, 'Views: 120 total · author: within 40 (42 nights)', 'svg-sb');
      return clabSvg(s);
    },
  },
  'mans-2': {
    mech: '📏 Scale + sort the source', drag: 'Sort', hint: 'Tap: hadith or author?',
    anchors: [['📏', '60 cubits'], ['🕊️', 'Salam first'], ['🌴', 'Paradise: like Adam'], ['✍️', 'Author’s view']],
    nodes: [
      ['📏', '60 cubits', 'hadith point', 'Hadith point (PDF summary): Adam was created 60 cubits tall.'],
      ['🕊️', 'Salam', 'hadith point', 'Hadith point (PDF summary): Adam was taught the greeting of Salam — his first lesson is a greeting of peace.'],
      ['🌴', 'Resemble Adam', 'hadith point', 'Hadith point (PDF summary): the people of Paradise will resemble Adam.'],
      ['✍️', 'Author’s view', 'labelled view', 'Author’s view (PDF, not hadith wording): man created in a distinct form, stature has decreased since Adam, and he rejects organic evolution. He reads complexity as design: proteins/cells highly complex, 46 chromosomes, humans share about 99.9% of DNA (figures as cited in the PDF).'],
    ],
    art(i, a) {
      let s = '';
      // ruler
      s += clabBox(36, 22, 30, 160, '#fff', '#cbd5e1', 8);
      for (let k = 0; k <= 6; k++) { const y = 182 - k * 26.6; s += clabLine(36, y, k % 3 === 0 ? 58 : 50, y, '#94a3b8', 2); if (k % 3 === 0) s += clabT(28, y + 4, String(k * 10), 'svg-sb', 'end'); }
      s += clabT(51, 202, 'cubits', 'svg-sb');
      s += clabEmoji(118, 92, '🧍', i === 0 ? 104 : 84);
      s += clabT(118, 158, 'ADAM', 'svg-lb') + clabT(118, 174, '60 cubits', 'svg-sb');
      // speech bubble
      s += clabBox(168, 30, 112, 46, i === 1 ? '#ecfdf5' : '#fff', i === 1 ? '#059669' : '#cbd5e1', 18);
      s += clabT(224, 50, '🕊️ Salam', 'svg-lb') + clabT(224, 67, 'taught first', 'svg-sb');
      // paradise
      s += clabBox(168, 88, 112, 46, i === 2 ? '#ecfdf5' : '#fff', i === 2 ? '#059669' : '#cbd5e1', 18);
      s += clabT(224, 108, '🌴 Paradise', 'svg-lb') + clabT(224, 125, 'resemble Adam', 'svg-sb');
      // author column
      s += clabBox(168, 146, 168, 52, i === 3 ? '#fff7ed' : '#fff', i === 3 ? '#b45309' : '#cbd5e1', 18);
      s += clabT(252, 166, '✍️ AUTHOR’S VIEW', 'svg-lb') + clabT(252, 183, 'distinct form · design', 'svg-sb');
      s += clabT(224, 20, 'HADITH POINTS (PDF)', 'svg-sb');
      return clabSvg(s);
    },
  },
  'mans-3': {
    mech: '🐪 Family tree', drag: 'Generation', hint: 'Follow the hidden trait',
    anchors: [['❓', 'Son differs'], ['🐪', 'Red camels'], ['🐫', 'Grey appears'], ['👴', 'Earlier ancestor']],
    nodes: [
      ['❓', 'The question', 'why different?', 'Hadith (PDF summary): a man questioned why his son was born black — why can a child look different from both parents?'],
      ['🐪', 'Red camels', 'the example', 'The Prophet ﷺ gave the example of red camels (PDF summary).'],
      ['🐫', 'A grey one', 'trait appears', 'Among red camels, a grey one appears — the trait was hidden, then showed (PDF summary).'],
      ['👴', 'Earlier ancestor', 'the answer', 'The trait may come from an earlier ancestor. PDF link: traits can reappear after generations.'],
      ['🧬', 'Science timeline', 'as in PDF', 'PDF timeline: Mendel (1865) dominant & recessive traits → Morgan: genes carried on chromosomes → Watson & Crick (1953) DNA structure.'],
    ],
    art(i, a) {
      let s = '';
      // ancestors row
      s += clabEmoji(70, 52, '🐪', 44) + clabEmoji(150, 52, '🐪', 44) + clabEmoji(230, 52, '🐪', 44);
      s += clabT(150, 78, 'red camels', 'svg-sb');
      s += clabDot(230, 34, 7, '#64748b', i >= 3 ? 1 : .25);
      s += clabT(292, 40, 'hidden trait', 'svg-sb', 'start');
      s += clabLine(110, 86, 150, 112, '#94a3b8', 3) + clabLine(190, 86, 150, 112, '#94a3b8', 3);
      s += clabEmoji(150, 140, i >= 2 ? '🐫' : '🐪', 52);
      s += clabT(150, 168, i >= 2 ? 'a GREY one!' : 'offspring', 'svg-lb');
      if (i === 0) s += clabEmoji(52, 132, '❓', 40) + clabT(52, 160, 'son differs', 'svg-sb');
      if (i >= 3) { s += clabLine(230, 44, 168, 118, a, 3, '5 5'); s += clabT(262, 96, 'from an earlier', 'svg-lb') + clabT(262, 112, 'ancestor', 'svg-lb'); }
      // timeline strip
      s += clabBox(18, 182, 324, 26, i === 4 ? '#fff7ed' : '#fff', i === 4 ? a : '#e2e8f0', 13);
      s += clabT(180, 199, 'Mendel 1865 · Morgan · Watson & Crick 1953', 'svg-sb');
      return clabSvg(s);
    },
  },
  'mans-4': {
    mech: '🦴 Count to 360', drag: 'Add regions', hint: 'Tap each region — count!',
    anchors: [['🦴', '360 joints'], ['🤲', 'Daily charity'], ['🧹', 'Remove harm'], ['🌅', '2 rak‘ahs Duha']],
    nodes: [
      ['🦴', 'Vertebral 147', 'column', 'Book’s cited count (PDF): vertebral column 147 — the largest share.'],
      ['🫁', 'Thorax 24', 'chest', 'Book’s cited count (PDF): thorax 24. Running total: 147 + 24 = 171.'],
      ['💪', 'Upper limbs 86', 'arms', 'Book’s cited count (PDF): upper limbs 86. Running total: 257.'],
      ['🦵', 'Lower limbs 92', 'legs', 'Book’s cited count (PDF): lower limbs 92. Running total: 349.'],
      ['🦴', 'Pelvis 11', '= 360', 'Book’s cited count (PDF): pelvis 11. 147 + 24 + 86 + 92 + 11 = 360 joints.'],
      ['🌅', 'Daily charity', 'Duha suffices', 'Hadith (PDF summary): each joint calls for daily charity — dhikr, good deeds and removing harm count. Abu Dharr’s narration: two rak‘ahs of Duha suffice. Joints allow standing, sitting, bending (ball-and-socket, hinge, gliding): be grateful for movement.'],
    ],
    art(i, a) {
      const parts = [['Vertebral', 147], ['Thorax', 24], ['Upper limbs', 86], ['Lower limbs', 92], ['Pelvis', 11]];
      const totals = [147, 171, 257, 349, 360, 360];
      let s = clabEmoji(52, 74, '🧍', 78);
      s += clabT(52, 122, 'your joints', 'svg-sb');
      parts.forEach((p, j) => {
        const y = 26 + j * 27, w = Math.max(16, p[1] / 147 * 150);
        s += clabT(196, y + 4, p[0], j === i ? 'svg-lb' : 'svg-sb', 'end');
        s += clabBox(202, y - 9, 150, 17, '#eef2f7', null, 8);
        s += clabBox(202, y - 9, w, 17, j <= i ? a : '#cbd5e1', null, 8, j <= i ? 1 : .55);
        s += clabT(202 + w / 2, y + 4, String(p[1]), 'svg-lb');
      });
      s += clabBox(18, 160, 324, 42, i === 5 ? '#ecfdf5' : '#13223b', null, 16);
      s += `<text x="180" y="188" text-anchor="middle" font-size="19" font-weight="800" fill="${i === 5 ? '#065f46' : '#f5c95c'}">${i === 5 ? '🤲 daily charity · 🌅 Duha suffices' : 'TOTAL SO FAR: ' + totals[i] + ' / 360'}</text>`;
      return clabSvg(s);
    },
  },
  'mans-5': {
    mech: '🚪 Two ties, one gate', drag: 'Rule', hint: 'Birth tie vs milk tie',
    anchors: [['👶', 'Birth tie'], ['🤱', 'Milk tie'], ['🚫', 'Marriage barred'], ['💰', 'No inheritance']],
    nodes: [
      ['🚫', 'The rule', 'same bar', 'Hadith (PDF summary): what is forbidden by birth is forbidden by breastfeeding.'],
      ['🗓️', 'First 2 years', 'the limit', 'PDF: it applies to feeding within the first two years.'],
      ['👨‍👩‍👧', 'Relatives in', 'inheritance out', 'PDF: the foster mother’s relatives are included — but foster ties do not give inheritance rights.'],
      ['⚖️', 'How many feeds?', 'views differ', 'Views listed in the PDF: a single full feed · three or more · five separate feeds. Scholars differ — note the difference, not one settled number.'],
      ['🛡️', 'Suggested wisdom', 'author suggests', 'Wisdom suggested by the author (PDF, presented as suggestion): breast milk supports immunity; milk may create immune similarity between foster siblings; repeated marriage between close relatives raises genetic risk.'],
    ],
    art(i, a) {
      let s = '';
      s += clabBox(24, 34, 128, 62, i === 0 ? '#fdf2f8' : '#fff', i === 0 ? a : '#cbd5e1', 18);
      s += clabEmoji(88, 66, '👶', 34) + clabT(88, 90, 'BIRTH tie', 'svg-lb');
      s += clabBox(24, 112, 128, 62, i >= 1 ? '#fdf2f8' : '#fff', i >= 1 ? a : '#cbd5e1', 18);
      s += clabEmoji(88, 144, '🤱', 34) + clabT(88, 168, 'MILK tie', 'svg-lb');
      s += clabLine(152, 65, 208, 92, a, 4) + clabLine(152, 143, 208, 116, a, 4);
      s += clabBox(208, 62, 128, 84, '#13223b', null, 18);
      s += clabEmoji(272, 98, '🚫', 36);
      s += `<text x="272" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">MARRIAGE</text>`;
      s += `<text x="272" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#f5c95c">forbidden</text>`;
      if (i === 1) s += clabBox(196, 16, 148, 32, '#fff7ed', '#b45309', 16) + clabT(270, 37, '🗓️ within first 2 years', 'svg-lb');
      if (i === 2) s += clabBox(196, 160, 148, 40, '#fef2f2', '#dc2626', 16) + clabT(270, 177, '💰 inheritance', 'svg-lb') + clabT(270, 193, '✗ not given', 'svg-sb');
      if (i === 3) s += clabBox(24, 182, 312, 26, '#fff7ed', '#b45309', 13) + clabT(180, 199, 'Views: 1 full feed · 3 or more · 5 separate feeds', 'svg-lb');
      if (i === 4) s += clabBox(24, 182, 312, 26, '#ecfdf5', '#059669', 13) + clabT(180, 199, '🛡️ author-suggested wisdom: immunity', 'svg-lb');
      return clabSvg(s);
    },
  },
  // ================= AL-HIKAM =================
  'hikam-1': {
    mech: '⚖️ The slip test', drag: 'Lean', hint: 'Lean — then slip!',
    anchors: [['✋', 'Do the deed'], ['🤲', 'Lean on Allah'], ['💥', 'Slip happens'], ['💛', 'Hope stays']],
    nodes: [
      ['✋', 'Lean on deeds', 'hikma 1', 'Hikma 1: if a slip kills your hope, you were leaning on your deeds.'],
      ['🤲', 'Lean on Allah', 'hikma 1', 'Do the deed fully — pray, study, work — but lean on Allah, not on your deed. Hope stays even after a slip.'],
      ['🚪', 'Leave your post?', 'hikma 2', 'Hikma 2: wanting to leave your post for “spirituality” can be a hidden desire. Serve where Allah placed you (the means, asbāb).'],
      ['😌', 'Rest from managing', 'hikma 3', 'Hikma 3: rest from managing what Allah already manages for you.'],
    ],
    art(i, a) {
      const tilt = i === 0 ? -9 : i === 1 ? 0 : 4;
      let s = clabEmoji(70, 58, '🧒', 54) + clabEmoji(122, 44, '✋', 36);
      s += clabT(96, 92, 'steps are real', 'svg-sb') + clabT(96, 107, 'strength is the hand', 'svg-sb');
      s += `<g transform="rotate(${tilt} 240 150)">`;
      s += clabLine(158, 128, 322, 128, '#13223b', 5);
      s += clabBox(164, 92, 66, 34, i === 0 ? '#fef2f2' : '#fff', i === 0 ? '#dc2626' : '#cbd5e1', 12);
      s += clabT(197, 114, '✋ deeds', 'svg-lb');
      s += clabBox(256, 92, 66, 34, i === 1 ? '#ecfdf5' : '#fff', i === 1 ? '#059669' : '#cbd5e1', 12);
      s += clabT(289, 114, '🤲 Allah', 'svg-lb');
      s += `</g>`;
      s += clabLine(240, 128, 240, 178, '#13223b', 6) + clabLine(206, 182, 274, 182, '#13223b', 6);
      s += clabBox(18, 186, 324, 24, i === 0 ? '#fef2f2' : '#ecfdf5', null, 12);
      s += clabT(180, 202, i === 0 ? '💥 slip → hope collapses' : i === 2 ? '🚪 leaving post = hidden desire (2)' : i === 3 ? '😌 rest from managing (hikma 3)' : '💥 slip → 💛 hope stays', 'svg-lb');
      return clabSvg(s);
    },
  },
  'hikam-2': {
    mech: '🛣️ Two lanes + a soul', drag: 'Lane', hint: 'Calm lane, hurry lane',
    anchors: [['🍽️', 'Guaranteed: calm'], ['🕌', 'Asked: hurry'], ['⏰', 'Gift delayed'], ['💛', 'Sincerity = soul']],
    nodes: [
      ['🍽️', 'Guaranteed lane', 'hikma 4', 'Hikma 4: striving for what is guaranteed while neglecting what is asked of you is blind insight (baṣīra). Provision is promised — be calm.'],
      ['🕌', 'Asked lane', 'hikma 4', 'What He asks of you — worship — do not delay. Hurry here, not there.'],
      ['⏰', 'Delayed gift', 'hikma 5', 'Hikma 5: a delayed gift, despite much dua, is no reason to despair. He gives in the time He chooses — response is guaranteed, not your timetable.'],
      ['💛', 'Body + soul', 'hikma 6', 'Hikma 6: deeds are bodies; sincerity (ikhlāṣ) is their soul. A deed without sincerity is form only; with it, alive.'],
    ],
    art(i, a) {
      let s = '';
      s += clabBox(20, 26, 320, 52, i === 0 ? '#ecfdf5' : '#fff', i === 0 ? '#059669' : '#e2e8f0', 16);
      s += clabEmoji(56, 62, '🍽️', 34) + clabT(96, 52, 'GUARANTEED — provision', 'svg-lb', 'start') + clabT(96, 69, 'promised → calm, do not chase', 'svg-sb', 'start');
      s += clabEmoji(306, 62, '😌', 30, i === 0 ? 1 : .4);
      s += clabBox(20, 88, 320, 52, i === 1 ? '#fff7ed' : '#fff', i === 1 ? '#b45309' : '#e2e8f0', 16);
      s += clabEmoji(56, 124, '🕌', 34) + clabT(96, 114, 'ASKED OF YOU — worship', 'svg-lb', 'start') + clabT(96, 131, 'your job → hurry, do not delay', 'svg-sb', 'start');
      s += clabEmoji(306, 124, '🏃', 30, i === 1 ? 1 : .4);
      if (i === 2) s += clabBox(70, 150, 220, 44, '#eef2ff', a, 16) + clabT(180, 169, '⏰ gift delayed ≠ rejected', 'svg-lb') + clabT(180, 186, 'His time, not despair (hikma 5)', 'svg-sb');
      else if (i === 3) {
        s += clabEmoji(120, 182, '🗿', 38, .55) + clabT(120, 206, 'body only', 'svg-sb');
        s += clabT(180, 186, '+', 'svg-big');
        s += clabEmoji(240, 182, '💛', 38) + clabT(240, 206, 'soul: ikhlāṣ → alive', 'svg-sb');
      } else s += clabT(180, 178, 'swapped lanes = blind insight (hikma 4)', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-3': {
    mech: '🌱 Bury the seed', drag: 'Depth', hint: 'Drag the seed down',
    anchors: [['🍽️', 'Displayed: withers'], ['🌱', 'Buried: grows'], ['🪞', 'Mirror cleaned'], ['☀️', 'Light reflects']],
    nodes: [
      ['🍽️', 'Seed on table', 'hikma 7', 'A seed displayed on the table is seen by all — and grows nothing.'],
      ['🌱', 'Seed buried', 'hikma 7', 'Hikma 7: bury your existence in obscurity (khumūl); unburied seeds do not complete growth. Bury the ego — no showing off.'],
      ['🪞', 'Mirror full', 'hikma 8', 'Hikma 8: how can a heart shine while creation’s images (akwān) fill its mirror? No room for light.'],
      ['☀️', 'Mirror clear', 'hikma 8', 'Empty the heart of images: a clear mirror reflects light.'],
    ],
    art(i, a) {
      const depth = [0, 1, 1, 1][i];
      let s = clabBox(20, 118, 150, 74, '#8a5a33', null, 12);
      s += clabT(95, 184, 'soil of obscurity', 'svg-sb');
      if (depth === 0) {
        s += clabLine(34, 104, 156, 104, '#94a3b8', 6) + clabEmoji(95, 88, '🌰', 40);
        s += clabT(95, 64, 'on the table: seen,', 'svg-lb') + clabT(95, 80, 'grows nothing', 'svg-lb');
      } else {
        s += clabEmoji(95, 152, '🌰', 30);
        s += clabLine(95, 140, 95, 76, '#059669', 5);
        s += clabEmoji(95, 62, '🌱', 46);
        s += clabT(95, 34, 'unseen → grows', 'svg-lb');
      }
      // mirror
      const clear = i === 3;
      s += clabBox(212, 30, 112, 132, clear ? '#fef9c3' : '#e2e8f0', clear ? '#d9b44a' : i === 2 ? '#dc2626' : '#94a3b8', 24);
      if (i === 2) s += clabT(268, 22, '⚠️ full of images', 'svg-lb');
      if (clear) { s += clabEmoji(268, 92, '☀️', 56) + clabT(268, 142, 'light!', 'svg-lb'); }
      else { s += clabEmoji(244, 72, '🏠', 30, .8) + clabEmoji(292, 72, '💰', 30, .8) + clabEmoji(268, 112, '👥', 30, .8) + clabT(268, 142, 'images fill it', 'svg-sb'); }
      s += clabT(268, 184, 'heart’s mirror', 'svg-sb');
      s += clabT(180, 208, 'hikma 7 seed · hikma 8 mirror', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-4': {
    mech: '🌳 Bloom where planted', drag: 'Choice', hint: 'Move gardens, or fruit?',
    anchors: [['🤫', 'Solitude'], ['💭', 'Reflection'], ['🌳', 'Stay planted'], ['🍎', 'Fruit here']],
    nodes: [
      ['🤫', 'Quiet time', 'hikma 9', 'Hikma 9: nothing benefits the heart like solitude (‘uzla) that opens reflection (fikra).'],
      ['🏃', 'Beg to move?', 'hikma 10', 'Hikma 10: do not ask Him to move you from your state (ḥāl) to use you in another.'],
      ['🌳', 'Bloom here', 'hikma 10', 'Serve faithfully in the state Allah placed you in — a tree fruits where it is planted.'],
      ['🧭', 'He moves you', 'hikma 10', 'If He wills, He transfers you. The moving is His, not your begging.'],
    ],
    art(i, a) {
      let s = clabBox(16, 150, 328, 44, '#d9f2e2', null, 14);
      s += clabEmoji(150, 104, '🌳', i === 2 ? 92 : 76);
      if (i >= 2) s += clabEmoji(116, 78, '🍎', 26) + clabEmoji(184, 70, '🍎', 26) + clabEmoji(150, 52, '🍎', 26);
      s += clabT(150, 174, 'planted here', 'svg-lb');
      if (i === 0) {
        s += clabBox(226, 34, 112, 66, '#fff', a, 18) + clabEmoji(282, 66, '💭', 36) + clabT(282, 92, 'reflection', 'svg-sb');
        s += clabEmoji(52, 70, '🤫', 40);
      }
      if (i === 1) {
        s += clabEmoji(282, 78, '🏃', 48) + clabT(282, 112, '“move me!”', 'svg-lb') + clabT(282, 128, 'hikma 10: don’t ask', 'svg-sb');
        s += clabEmoji(52, 70, '🌱', 36, .5) + clabT(52, 100, 'other garden?', 'svg-sb');
      }
      if (i === 3) {
        s += clabLine(196, 84, 282, 60, a, 4, '6 5') + clabEmoji(302, 54, '🧭', 40);
        s += clabT(282, 96, 'He transfers', 'svg-lb') + clabT(282, 112, 'if He wills', 'svg-sb');
      }
      if (i === 2) s += clabT(282, 78, 'bloom', 'svg-big') + clabT(282, 100, 'where planted', 'svg-lb');
      return clabSvg(s);
    },
  },
  'hikam-5': {
    mech: '☂️ Umbrella in the rain', drag: 'Now / later', hint: 'Open it in the rain',
    anchors: [['🌧️', 'Noise now'], ['☂️', 'Turn now'], ['🪨', 'Expect troubles'], ['🤲', 'Through Him']],
    nodes: [
      ['⏳', 'Wait for quiet?', 'hikma 11', 'Hikma 11: do not await others’ absence — the wait itself cuts you from watchfulness (murāqaba) where you are.'],
      ['☂️', 'Turn now', 'hikma 11', 'Turn to Allah in the noise, where He has placed you. You open the umbrella in the rain, not after it.'],
      ['🪨', 'Expect dust', 'hikma 12', 'Hikma 12: do not be shocked by troubles (akdār) while in this world — this house was never promised clean.'],
      ['🤲', 'Seek through Him', 'hikma 13', 'Hikma 13: what you seek through your Lord does not stall; what you seek through yourself does not ease.'],
    ],
    art(i, a) {
      let s = '';
      for (let k = 0; k < 9; k++) s += clabLine(30 + k * 38, 14 + (k % 3) * 16, 20 + k * 38, 44 + (k % 3) * 16, '#7dd3fc', 3, null, .8);
      const open = i >= 1;
      s += clabEmoji(180, 92, open ? '☂️' : '🌂', open ? 92 : 56);
      s += clabEmoji(180, 158, '🧒', 48);
      s += clabBox(16, 184, 328, 24, i === 0 ? '#fef2f2' : '#ecfdf5', null, 12);
      s += clabT(180, 200, i === 0 ? '⏳ waiting = cut off (hikma 11)' : i === 2 ? '🪨 troubles here are normal (hikma 12)' : i === 3 ? '🤲 through Him: no stall (13)' : '☂️ watchfulness here (hikma 11)', 'svg-lb');
      if (i === 3) { s += clabLine(228, 150, 306, 96, a, 4) + clabEmoji(316, 88, '🌤️', 36); s += clabLine(132, 150, 62, 112, '#dc2626', 3, '5 5') + clabT(58, 100, 'self: stalls', 'svg-sb'); }
      return clabSvg(s);
    },
  },
  'hikam-6': {
    mech: '🧭 Compass at the start', drag: 'Journey', hint: 'Set it before you walk',
    anchors: [['🧭', 'Return first'], ['🪞', 'See your faults'], ['🚫', 'Skip the unseen'], ['🏁', 'Finish well']],
    nodes: [
      ['🧭', 'Start returning', 'hikma 14', 'Hikma 14: success at the end grows from returning to Allah (rujū‘) at the beginning. Check the compass first.'],
      ['🪞', 'See your faults', 'hikma 15', 'Hikma 15: seeing your hidden faults (‘uyūb) is better than peeking at hidden unseen things. Inner work first.'],
      ['🔮', 'Peek unseen?', 'hikma 15', 'The unseen (ghuyūb) is veiled for a reason — leave it; face your faults instead.'],
      ['🏁', 'Good ending', 'hikma 14', 'A traveller who checks the compass at the start does not get lost at the end.'],
    ],
    art(i, a) {
      const xs = [52, 140, 228, 308];
      let s = `<path d="M52 150 C 120 90, 200 170, 308 78" fill="none" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 12"/>`;
      s += clabEmoji(52, 128, '🧭', i === 0 ? 58 : 44);
      s += clabT(52, 172, 'START', 'svg-lb') + clabT(52, 188, 'return to Him', 'svg-sb');
      s += clabEmoji(140, 104, '🪞', i === 1 ? 52 : 38, i === 1 ? 1 : .6);
      s += clabT(140, 140, 'my faults', 'svg-sb');
      s += clabEmoji(228, 128, '🔮', i === 2 ? 52 : 38, i === 2 ? 1 : .45);
      s += clabT(228, 164, 'unseen: leave it', 'svg-sb');
      if (i === 2) s += clabLine(206, 104, 250, 150, '#dc2626', 5) + clabLine(250, 104, 206, 150, '#dc2626', 5);
      s += clabEmoji(308, 62, '🏁', i === 3 ? 58 : 44);
      s += clabT(308, 100, 'END', 'svg-lb') + clabT(308, 116, 'succeeding', 'svg-sb');
      s += clabDot(xs[i], i === 3 ? 78 : 150, 9, a);
      s += clabT(180, 208, 'beginning decides ending (hikma 14)', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-7': {
    mech: '🌱 Grow toward light', drag: 'Company', hint: 'Who do you sit near?',
    anchors: [['💭', 'Think well of Him'], ['👥', 'Choose company'], ['⬆️', 'State lifts'], ['🗣️', 'Words point']],
    nodes: [
      ['💭', 'Think well of Him', 'hikma 17', 'Hikma 17: if not for His attributes, think well of Allah (ḥusn al-ẓann) for how He treats you.'],
      ['🌱', 'Lifting friend', 'hikma 18', 'Hikma 18: sit with one whose state (ḥāl) lifts you and whose words point to Allah. Keep this company.'],
      ['📉', 'Pulling friend', 'hikma 18', 'Do not accompany one whose state does not lift you to Allah — company shapes the heart.'],
      ['☀️', 'Grow upward', 'hikma 18', 'Plants grow toward light. Sit near light, and you grow upward.'],
    ],
    art(i, a) {
      const up = i !== 2;
      let s = clabEmoji(306, 48, '☀️', i === 3 ? 72 : 54);
      s += clabBox(16, 168, 328, 30, '#d9f2e2', null, 12);
      s += clabEmoji(150, i === 3 ? 104 : up ? 118 : 146, i === 3 ? '🌻' : up ? '🌱' : '🥀', i === 3 ? 88 : up ? 72 : 52);
      if (i === 3) s += clabT(150, 52, 'grown toward light ⬆️', 'svg-lb');
      s += clabT(150, 188, up ? 'you, growing up' : 'you, pulled down', 'svg-lb');
      s += clabEmoji(66, 128, i === 2 ? '📉' : '🧑', 46);
      s += clabT(66, 160, i === 2 ? 'pulls down' : 'lifts you', 'svg-sb');
      if (i === 1 || i === 3) {
        s += clabBox(196, 92, 128, 40, '#fff', a, 14) + clabT(260, 110, 'state ⬆️ lifts', 'svg-lb') + clabT(260, 126, 'words → Allah', 'svg-sb');
      }
      if (i === 0) s += clabBox(176, 84, 156, 52, '#eef2ff', a, 16) + clabT(254, 104, '💭 think well of Him', 'svg-lb') + clabT(254, 122, 'attributes + His care', 'svg-sb');
      if (up) s += clabLine(176, 96, 278, 58, '#d9b44a', 4, '6 5');
      return clabSvg(s);
    },
  },
  'hikam-8': {
    mech: '❤️ Heart monitor', drag: 'Feel', hint: 'Alive hearts feel',
    anchors: [['😢', 'Grieve the miss'], ['↩️', 'Regret + return'], ['🙏', 'Thank the gift'], ['🔒', 'Blessing guarded']],
    nodes: [
      ['😶', 'No feeling', 'hikma 19', 'Hikma 19: a dead heart does not grieve missed acts of obedience (muwāfaqāt). Feeling nothing is the danger sign.'],
      ['😢', 'Grieved, returned', 'hikma 19', 'A living heart grieves a missed obedience and regrets a slip — then returns. A living body feels a thorn.'],
      ['🙏', 'Thank the blessing', 'hikma 20', 'Hikma 20: whoever does not thank blessings (ni‘am) risks losing them. Gratitude (shukr) guards the blessing.'],
    ],
    art(i, a) {
      const alive = i > 0;
      let s = clabBox(20, 30, 320, 118, '#13223b', null, 20);
      s += alive
        ? `<polyline points="36,92 96,92 116,58 140,124 158,92 214,92 234,58 258,124 276,92 324,92" fill="none" stroke="#4ade80" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`
        : `<line x1="36" y1="92" x2="324" y2="92" stroke="#f87171" stroke-width="5" stroke-linecap="round"/>`;
      s += clabEmoji(180, 62, alive ? '❤️' : '🖤', 36);
      s += `<text x="180" y="136" text-anchor="middle" font-size="13" font-weight="800" fill="${alive ? '#4ade80' : '#f87171'}">${alive ? 'LIVING HEART — it feels' : 'DEAD HEART — no grief (hikma 19)'}</text>`;
      s += clabBox(20, 160, 320, 40, i === 2 ? '#ecfdf5' : '#fff', i === 2 ? '#059669' : '#e2e8f0', 14);
      s += clabT(180, 185, i === 2 ? '🙏 gratitude ties the blessing down (hikma 20)' : '🌵 living body feels the thorn', 'svg-lb');
      return clabSvg(s);
    },
  },
  'hikam-9': {
    mech: '🚪 Door of adab', drag: 'Enter', hint: 'Manners open doors',
    anchors: [['🎩', 'Adab first'], ['🚪', 'Door opens'], ['⏳', 'Delay ≠ approval'], ['🤐', '“I don’t know”']],
    nodes: [
      ['🚪', 'Rude guest', 'picture', 'A guest who enters rudely is turned away, even if he knows the house well. Bad manners block the road more than little knowledge.'],
      ['🎩', 'Adab first', 'hikma 21', 'Guard adab — manners with Allah and His people before claims. The road opens for manners.'],
      ['⏳', 'Delayed punishment', 'hikma 21', 'Hikma 21: the seeker’s (murīd) ignorance — bad adab, delayed punishment, false security. Delay is not approval; do not feel safe.'],
      ['🤐', 'Answers everything?', 'hikma 22', 'Hikma 22: answering everything and explaining everything signals ignorance. Say “I don’t know” — silence can be knowledge.'],
    ],
    art(i, a) {
      const open = i === 1;
      let s = clabBox(138, 22, 92, 158, open ? '#fef9c3' : '#e2e8f0', a, 10);
      s += `<g transform="rotate(${open ? -38 : 0} 138 100)">${clabBox(138, 22, 92, 158, '#8a5a33', '#6b4423', 10)}${clabDot(214, 104, 7, '#f5c95c')}</g>`;
      s += clabT(184, 202, open ? 'door OPEN' : 'door shut', 'svg-lb');
      s += clabEmoji(74, 118, i === 0 ? '😤' : i === 3 ? '🗣️' : '🎩', 56);
      s += clabT(74, 156, i === 0 ? 'rude + learned' : i === 3 ? 'answers all' : 'adab first', 'svg-sb');
      if (i === 2) s += clabBox(238, 52, 104, 58, '#fef2f2', '#dc2626', 14) + clabT(290, 74, '⏳ delay', 'svg-lb') + clabT(290, 92, '≠ approval', 'svg-lb');
      if (i === 3) s += clabEmoji(268, 66, '💬', 34) + clabEmoji(306, 96, '💬', 28) + clabEmoji(262, 122, '💬', 24) + clabT(290, 152, '= ignorance', 'svg-sb');
      if (open) s += clabEmoji(196, 96, '☀️', 44);
      return clabSvg(s);
    },
  },
  'hikam-10': {
    mech: '💡 Made + kept lit', drag: 'Blessing', hint: 'Two blessings, always',
    anchors: [['✨', 'Made: ījād'], ['🔋', 'Kept: imdād'], ['🏠', 'Reward: Hereafter'], ['🚫', 'No circling']],
    nodes: [
      ['✨', 'Made', 'hikma 25', 'Hikma 25: two blessings none escapes — the blessing of existence (ījād): being brought into being.'],
      ['🔋', 'Kept', 'hikma 25', 'And the blessing of sustenance (imdād): being kept, moment by moment. A lamp is first made, then kept lit — both are gifts.'],
      ['🏠', 'Reward’s home', 'hikma 23', 'Hikma 23: the Hereafter is the place of reward for believing servants — aim beyond.'],
      ['🔄', 'Mill donkey', 'hikma 24', 'Hikma 24: do not wander from creation to creation (kawn to kawn) like a mill donkey circling — it goes nowhere.'],
    ],
    art(i, a) {
      let s = '';
      if (i === 3) {
        s += `<circle cx="180" cy="96" r="62" fill="none" stroke="#cbd5e1" stroke-width="8" stroke-dasharray="10 10"/>`;
        s += clabEmoji(180, 70, '🫏', 54) + clabEmoji(242, 96, '🔄', 34);
        s += clabT(180, 188, 'circling: goes nowhere', 'svg-lb');
        return clabSvg(s);
      }
      s += clabEmoji(180, 92, i === 0 ? '💡' : '🏮', i === 0 ? 64 : 84, i === 0 ? .55 : 1);
      if (i >= 1) s += `<circle cx="180" cy="82" r="58" fill="#fde68a" opacity=".35"/>`;
      s += clabBox(28, 150, 140, 44, i === 0 ? '#eef2ff' : '#fff', i === 0 ? a : '#e2e8f0', 14);
      s += clabT(98, 169, '1 · MADE', 'svg-lb') + clabT(98, 186, 'ījād — existence', 'svg-sb');
      s += clabBox(192, 150, 140, 44, i === 1 ? '#ecfdf5' : '#fff', i === 1 ? '#059669' : '#e2e8f0', 14);
      s += clabT(262, 169, '2 · KEPT LIT', 'svg-lb') + clabT(262, 186, 'imdād — sustenance', 'svg-sb');
      if (i === 2) s += clabBox(96, 16, 168, 36, '#13223b', null, 14) + `<text x="180" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="#f5c95c">🏠 reward’s home: Hereafter</text>`;
      else s += clabT(180, 34, 'between two blessings', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-11': {
    mech: '💉 Pain scale', drag: 'Trust', hint: 'Know Who decreed it',
    anchors: [['🩹', 'Trial comes'], ['🤲', 'Know the Tester'], ['🕌', 'Prayer washes'], ['🤫', 'Hide your rank']],
    nodes: [
      ['💉', 'Pain alone', 'hikma 26', 'A trial (balā’) seen alone just hurts.'],
      ['🤲', 'Know the Tester', 'hikma 26', 'Hikma 26: knowing He is the One testing you lightens the trial’s pain — like a trusted doctor’s needle.'],
      ['🕌', 'Prayer washes', 'hikma 27', 'Hikma 27: prayer is purification (ṭuhra) for hearts and opens the door of the unseen.'],
      ['📣', 'Announce rank?', 'hikma 28', 'Hikma 28: wanting people to know your specialness shows insincerity. Sincerity (ṣidq) is quiet — hide your rank.'],
    ],
    art(i, a) {
      const pain = [3, 1, 1, 2][i];
      let s = clabEmoji(84, 84, '💉', 62);
      s += clabT(84, 128, 'the trial', 'svg-sb');
      s += clabT(222, 44, 'PAIN', 'svg-lb');
      for (let k = 0; k < 3; k++) {
        s += clabBox(160 + k * 46, 56, 40, 26, k < pain ? '#f87171' : '#e2e8f0', null, 8);
      }
      s += clabT(222, 104, i === 0 ? 'seen alone: heavy' : 'knowing Him: lighter', 'svg-sb');
      if (i >= 1) s += clabEmoji(316, 66, '🤲', 36);
      s += clabBox(20, 146, 320, 48, i === 2 ? '#ecfdf5' : i === 3 ? '#fef2f2' : '#fff', i === 2 ? '#059669' : i === 3 ? '#dc2626' : '#e2e8f0', 14);
      s += clabT(180, 166, i === 2 ? '🕌 prayer: heart washed, door opened' : i === 3 ? '📣 announcing specialness = insincere' : 'trust the Doctor, pain lightens', 'svg-lb');
      s += clabT(180, 184, i === 2 ? 'hikma 27' : i === 3 ? 'hikma 28 — stay quiet' : 'hikma 26', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-12': {
    mech: '👁️ Whose gaze?', drag: 'Gaze', hint: 'Fade the audience',
    anchors: [['👥', 'People watch'], ['👁️', 'He watches'], ['🧍', 'Uprightness'], ['✨', 'Not wonders']],
    nodes: [
      ['👥', 'Perform for people', 'hikma 29', 'People’s gaze (naẓar) veils His — performing for an audience.'],
      ['👁️', 'Remember His gaze', 'hikma 29', 'Hikma 29: veil people’s gaze with Allah’s gaze upon you. Their eyes lose power; no audience needed.'],
      ['✨', 'Chase wonders?', 'hikma 30', 'Hikma 30: one may be given wonders (karāma) without complete uprightness — wonders are not proof, nor the goal.'],
      ['🧍', 'Uprightness', 'hikma 30', 'Steadiness (istiqāma) over wonders: uprightness is the goal.'],
    ],
    art(i, a) {
      const his = i >= 1;
      let s = '';
      s += clabEmoji(180, 44, '👁️', his ? 58 : 38, his ? 1 : .4);
      s += clabT(180, 74, his ? 'HIS GAZE — always' : 'His gaze, forgotten', his ? 'svg-lb' : 'svg-sb');
      if (his) s += `<polygon points="150,58 210,58 258,168 102,168" fill="#fde68a" opacity=".35"/>`;
      s += clabEmoji(180, 146, '🧍', 56);
      [52, 96, 264, 308].forEach(x => { s += clabEmoji(x, 132, '👀', 30, his ? .18 : 1); });
      s += clabT(66, 166, 'people', 'svg-sb') + clabT(294, 166, 'people', 'svg-sb');
      s += clabBox(70, 184, 220, 24, i === 2 ? '#fef2f2' : '#ecfdf5', null, 12);
      s += clabT(180, 200, i === 2 ? '✨ wonders ≠ uprightness (hikma 30)' : i === 3 ? '🧍 istiqāma is the goal' : his ? 'their gaze fades' : 'their gaze rules', 'svg-lb');
      return clabSvg(s);
    },
  },
  'hikam-13': {
    mech: '🌳 Placement test', drag: 'Test', hint: 'Kept + fruitful = placed',
    anchors: [['🌳', 'Kept there'], ['🍎', 'Fruit comes'], ['🗣️', 'Words guide'], ['🤲', 'See the Giver']],
    nodes: [
      ['🌳', 'Kept + fruitful', 'hikma 31', 'Hikma 31: His keeping you in a thing, with results, is a sign He placed you there (iqāma). Continuance plus fruit.'],
      ['🗣️', 'Words with purpose', 'hikma 32', 'Hikma 32: their expressions are either overflowing ecstasy (wajd) or guiding a seeker — the two true purposes.'],
      ['✋', 'Take from people?', 'hikma 33', 'Hikma 33: do not take from people unless you see your Lord (Mawlā) as the Giver in them. Hands give; He gives.'],
    ],
    art(i, a) {
      let s = clabBox(16, 158, 200, 38, '#d9f2e2', null, 12);
      s += clabEmoji(104, 106, '🌳', 88);
      s += clabEmoji(72, 76, '🍎', 26) + clabEmoji(136, 66, '🍎', 26) + clabEmoji(104, 46, '🍎', 26);
      s += clabT(104, 182, 'kept here + fruiting', 'svg-lb');
      s += clabBox(228, 34, 116, 52, i === 0 ? '#ecfdf5' : '#fff', i === 0 ? '#059669' : '#e2e8f0', 14);
      s += clabT(286, 55, '✓ kept', 'svg-lb') + clabT(286, 73, '✓ fruit → placed', 'svg-sb');
      s += clabBox(228, 94, 116, 44, i === 1 ? '#eef2ff' : '#fff', i === 1 ? a : '#e2e8f0', 14);
      s += clabT(286, 112, '🗣️ words:', 'svg-lb') + clabT(286, 128, 'overflow / guide', 'svg-sb');
      s += clabBox(228, 146, 116, 50, i === 2 ? '#fff7ed' : '#fff', i === 2 ? '#b45309' : '#e2e8f0', 14);
      s += clabT(286, 166, '✋ hands give', 'svg-lb') + clabT(286, 183, '🤲 He is Giver', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-14': {
    mech: '🏠 Foundation first', drag: 'Build', hint: 'Base before roof',
    anchors: [['🧱', 'Duties: foundation'], ['🎨', 'Extras: roof'], ['⏰', 'Each deed its hour'], ['⌛', 'Moment passes']],
    nodes: [
      ['🏠', 'Roof first?', 'hikma 34', 'Hikma 34: hastening to voluntary deeds (nawāfil) while lazy in duties (wājibāt) is following desire. Decorating the roof while the foundation cracks helps no one.'],
      ['🧱', 'Foundation first', 'hikma 34', 'Duties before decoration: fix the foundation, then the extras.'],
      ['⏰', 'On time', 'hikma 35', 'Hikma 35: bind acts of obedience to their appointed times (awqāt) — each deed its hour.'],
      ['⌛', 'This moment', 'hikma 36', 'Hikma 36: rights in times can be made up; rights of times cannot. This hour’s right passes forever.'],
    ],
    art(i, a) {
      const cracked = i === 0;
      let s = '';
      s += `<polygon points="92,86 180,30 268,86" fill="${cracked ? '#f59e0b' : '#94a3b8'}"/>`;
      s += clabT(180, 76, cracked ? '🎨 extras' : 'extras', 'svg-lb');
      s += clabBox(112, 86, 136, 58, '#fff', '#cbd5e1', 6);
      s += clabEmoji(180, 128, '🚪', 40);
      s += clabBox(92, 144, 176, 34, cracked ? '#fef2f2' : '#ecfdf5', cracked ? '#dc2626' : '#059669', 8);
      s += clabT(180, 166, cracked ? '🧱 duties — CRACKED' : '🧱 DUTIES — solid', 'svg-lb');
      if (cracked) s += `<polyline points="130,144 148,158 136,170 156,178" fill="none" stroke="#dc2626" stroke-width="3"/>`;
      if (i >= 2) {
        s += clabEmoji(310, 62, i === 2 ? '⏰' : '⌛', 48);
        s += clabT(310, 98, i === 2 ? 'its hour' : 'passes!', 'svg-sb');
        s += clabEmoji(50, 62, '🕌', 40, i === 2 ? 1 : .5);
      }
      s += clabT(180, 204, i === 3 ? 'rights of times cannot be made up (hikma 36)' : 'duties before decoration (hikma 34)', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-15': {
    mech: '🗺️ Map + reverence', drag: 'Reverence', hint: 'Same map, two travellers',
    anchors: [['😴', 'Enemy awake'], ['📚', 'Knowledge'], ['🙏', 'With reverence'], ['💛', 'Heart present']],
    nodes: [
      ['😴', 'Neglect the Watcher?', 'hikma 37', 'Hikma 37: Satan does not neglect you — do not neglect the One holding your forelock (nāṣiya). Stay awake.'],
      ['📚', 'Knowledge alone', 'hikma 38', 'Hikma 38: knowledge without reverence argues against you. A map ignored does not help.'],
      ['🙏', 'Knowledge + reverence', 'hikma 38', 'Knowledge paired with reverent fear (khashya) is for you — it benefits. The map helps the traveller who respects the road.'],
      ['💛', 'Heart present', 'hikma 39', 'Hikma 39: whoever fulfils Allah’s rights (ḥuqūq) and turns to Him with his heart has done well.'],
    ],
    art(i, a) {
      const good = i >= 2;
      let s = clabBox(24, 34, 190, 128, '#fffdf5', '#d9b44a', 14);
      s += `<path d="M48 138 C 90 84, 130 140, 188 62" fill="none" stroke="${good ? '#059669' : '#dc2626'}" stroke-width="5" stroke-dasharray="8 7" stroke-linecap="round"/>`;
      s += clabDot(48, 138, 8, a) + clabEmoji(192, 58, '🏁', 30);
      s += clabT(119, 184, 'the map: knowledge', 'svg-sb');
      s += clabEmoji(276, 78, i === 0 ? '😈' : good ? '🙏' : '📚', 54);
      s += clabT(276, 116, i === 0 ? 'enemy awake!' : good ? '+ reverence' : 'no reverence', 'svg-lb');
      s += clabBox(224, 132, 112, 44, good ? '#ecfdf5' : '#fef2f2', good ? '#059669' : '#dc2626', 14);
      s += clabT(280, 151, good ? 'FOR you ✓' : 'AGAINST you', 'svg-lb');
      s += clabT(280, 167, i === 3 ? 'heart present' : 'hikma 38', 'svg-sb');
      if (i === 0) s += clabEmoji(276, 36, '👁️', 30) + clabT(180, 22, 'don’t neglect Him who holds your forelock', 'svg-sb');
      return clabSvg(s);
    },
  },
  'hikam-16': {
    mech: '💛 Remove the price tag', drag: 'Love', hint: 'Gift, or Giver?',
    anchors: [['🎁', 'Gift comes'], ['💛', 'Love the Giver'], ['🏷️', 'No payment'], ['🤲', 'By Your favour']],
    nodes: [
      ['🎁', 'Love the gift only', 'the letter', 'From his letter: people receiving gifts are of three kinds. Loving the gift only is the heedless kind.'],
      ['💛', 'Love the Giver', 'hikma 40', 'Hikma 40: the lover is not one who hopes for payment (‘iwaḍ) from his Beloved. Gifts point to Him; the gifts are extra.'],
      ['🤲', 'By Your favour', 'the Munajat', 'From the Munajat: “My God, if good appears from me, it is by Your favour.” Credit His favour, not yourself.'],
    ],
    art(i, a) {
      let s = '';
      s += clabEmoji(104, 96, '🎁', i === 0 ? 84 : 62, i === 0 ? 1 : .75);
      s += clabT(104, 152, 'the gift', 'svg-sb');
      if (i === 0) {
        s += clabBox(56, 158, 96, 34, '#fef2f2', '#dc2626', 12) + clabT(104, 180, '🏷️ price?', 'svg-lb');
        s += clabEmoji(252, 96, '💛', 54, .3) + clabT(252, 140, 'Giver forgotten', 'svg-sb');
      } else {
        s += clabLine(146, 92, 204, 92, a, 5) + clabT(175, 80, 'points to', 'svg-sb');
        s += clabEmoji(252, 96, '💛', 84);
        s += clabT(252, 152, 'the GIVER', 'svg-lb');
        s += clabLine(64, 170, 144, 196, '#dc2626', 4) + clabT(104, 166, '🏷️ no payment', 'svg-sb');
      }
      s += clabBox(150, 168, 192, 36, i === 2 ? '#fdf2f8' : '#fff', i === 2 ? a : '#e2e8f0', 14);
      s += clabT(246, 191, i === 2 ? '🤲 “by Your favour”' : 'love without a price tag', 'svg-lb');
      return clabSvg(s);
    },
  },
};

// ---------------------------------------------------------------- engine
function clabSpecFor(data, uid) {
  if (!data) return null;
  return CLAB_SPECS[(uid === 'mans' ? 'mans-' : 'hikam-') + data.lesson] || null;
}

function visualLabHTML(data, uid) {
  const spec = clabSpecFor(data, uid);
  const accent = data.accent || '#123c8c';
  if (!spec) {
    // Safe fallback (should not happen for mans 1-5 / hikam 1-16):
    // show the existing steps, invent nothing.
    const steps = (data.steps || []).slice(0, 3);
    return `<style>${CLAB_CSS}</style><div class="clab" style="--clab-accent:${accent}">
      <div class="clab-caption"><strong>${clabEsc(data.title || '')}</strong>${steps.map(s => clabEsc(s[0]) + ' — ' + clabEsc(s[1])).join(' · ')}</div></div>`;
  }
  const anchors = spec.anchors.map((an, j) =>
    (j ? '<span class="clab-arrow" aria-hidden="true">→</span>' : '') +
    `<span class="clab-anchor"><span class="ic" aria-hidden="true">${an[0]}</span><span class="lb">${clabEsc(an[1])}</span></span>`
  ).join('');
  const nodes = spec.nodes.map((n, j) =>
    `<button type="button" class="clab-node${j === 0 ? ' on' : ''}" data-clab-node="${j}" aria-label="${clabEsc(n[1])}">
       <span class="ic" aria-hidden="true">${n[0]}</span><span class="lb">${clabEsc(n[1])}</span><span class="sb">${clabEsc(n[2])}</span>
     </button>`).join('');
  return `
  <style>${CLAB_CSS}</style>
  <div class="clab" data-clab="${uid}" style="--clab-accent:${accent}">
    <div class="clab-head">
      <span class="clab-kicker">👀 One look · then play</span>
      <span class="clab-mech">${clabEsc(spec.mech)}</span>
    </div>
    <div class="clab-look" aria-label="One-look exam summary">
      <div class="clab-look-top">
        <span class="clab-look-emoji" aria-hidden="true">${data.emoji || ''}</span>
        <span><span class="clab-look-title">Exam one-look</span>
        <span class="clab-look-q" style="display:block">${clabEsc(data.bigQuestion || data.title || '')}</span></span>
      </div>
      <div class="clab-chain">${anchors}</div>
      <div class="clab-oneline"><b>⚡ One line:</b> ${clabEsc(data.cheat || '')}</div>
    </div>
    <div class="clab-scene" data-clab-scene role="button" tabindex="0" aria-label="Chapter lab scene. Tap to advance.">
      <span data-clab-art>${spec.art(0, accent)}</span>
      <span class="clab-badge" data-clab-badge>1/${spec.nodes.length}</span>
      <span class="clab-hint">${clabEsc(spec.hint)}</span>
    </div>
    <div class="clab-caption" aria-live="polite">
      <strong data-clab-title></strong><span data-clab-desc></span>
    </div>
    <div class="clab-nodes">${nodes}</div>
    <div class="clab-controls">
      <button type="button" data-clab-play class="clab-play" aria-label="Play chapter lab">▶ Play</button>
      <span class="clab-draglabel">${clabEsc(spec.drag)}</span>
      <input type="range" data-clab-range min="0" max="${spec.nodes.length - 1}" step="1" value="0"
             class="clab-range" aria-label="Drag: ${clabEsc(spec.drag)}" />
    </div>
  </div>`;
}

function mountVisualLab(data, uid) {
  const root = document.querySelector(`[data-clab="${uid}"]`);
  const spec = clabSpecFor(data, uid);
  if (!root || !spec) return;
  const accent = data.accent || '#123c8c';
  const art = root.querySelector('[data-clab-art]');
  const title = root.querySelector('[data-clab-title]');
  const desc = root.querySelector('[data-clab-desc]');
  const badge = root.querySelector('[data-clab-badge]');
  const range = root.querySelector('[data-clab-range]');
  const playBtn = root.querySelector('[data-clab-play]');
  const scene = root.querySelector('[data-clab-scene]');
  const nodeBtns = [...root.querySelectorAll('[data-clab-node]')];
  let frame = 0, timer = null;
  function show(i) {
    frame = Math.max(0, Math.min(spec.nodes.length - 1, i));
    art.innerHTML = spec.art(frame, accent);
    title.textContent = `${spec.nodes[frame][0]} ${spec.nodes[frame][1]} · ${spec.nodes[frame][2]}`;
    desc.textContent = spec.nodes[frame][3];
    badge.textContent = `${frame + 1}/${spec.nodes.length}`;
    range.value = frame;
    nodeBtns.forEach((b, j) => b.classList.toggle('on', j === frame));
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
    playBtn.textContent = '▶ Play';
    playBtn.setAttribute('aria-label', 'Play chapter lab');
  }
  playBtn.addEventListener('click', () => {
    if (timer) { stop(); return; }
    if (frame >= spec.nodes.length - 1) show(0);
    playBtn.textContent = '⏸ Pause';
    playBtn.setAttribute('aria-label', 'Pause chapter lab');
    timer = setInterval(() => {
      if (frame >= spec.nodes.length - 1) { stop(); return; }
      show(frame + 1);
      if (frame >= spec.nodes.length - 1) stop();
    }, 1900);
  });
  scene.addEventListener('click', () => { stop(); show(frame >= spec.nodes.length - 1 ? 0 : frame + 1); });
  scene.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stop(); show(frame >= spec.nodes.length - 1 ? 0 : frame + 1); }
  });
  range.addEventListener('input', () => { stop(); show(Number(range.value)); });
  nodeBtns.forEach(b => b.addEventListener('click', () => { stop(); show(Number(b.dataset.clabNode)); }));
  show(0);
}
