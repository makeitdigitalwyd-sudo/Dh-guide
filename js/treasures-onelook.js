// =========================================================================
// TREASURES IN THE SUNNAH — 👁 ONE LOOK exam summary (Batch D)
// One poster per hadith, seen BEFORE the lab: a unique key picture with
// the data drawn inside it + 3–5 memory anchors + one unforgettable line.
// STRICTLY existing content: every number, name and grading below already
// appears in js/data.js (STATIONS) or js/simulations.js for that hadith.
// No new claims, no invented data. Honest labels kept (weak / mawquf /
// hypothesis / book-asserted) exactly as the station already carries them.
// Rendered by renderHadithStation() in app.js, guarded by typeof check,
// so the simulations, passcode, Back, swipe, scroll, no-copy and
// visited-progress behaviour are untouched.
// =========================================================================

const TREASURES_ONELOOK = {
  h1: {
    picLabel: 'Seven concentric earth shells around a glowing iron core',
    pic: `
      <circle cx="150" cy="95" r="82" fill="#3b82f6"/><circle cx="150" cy="95" r="74" fill="#64748b"/>
      <circle cx="150" cy="95" r="64" fill="#d97706"/><circle cx="150" cy="95" r="53" fill="#b45309"/>
      <circle cx="150" cy="95" r="41" fill="#991b1b"/><circle cx="150" cy="95" r="28" fill="#f97316"/>
      <circle cx="150" cy="95" r="14" fill="#fde68a"/>
      <text x="150" y="99" text-anchor="middle" font-size="11" font-weight="800" fill="#713f12">7</text>
      <text x="150" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="#dbeafe">1 Upper crust</text>
      <text x="238" y="70" font-size="10" font-weight="700" fill="#fed7aa">6 Liquid</text>
      <text x="238" y="83" font-size="10" font-weight="700" fill="#fed7aa">outer core</text>
      <text x="232" y="122" font-size="10" font-weight="700" fill="#fde68a">7 Inner core</text>
      <text x="232" y="135" font-size="10" fill="#e2e8f0">~2,402 km ⌀</text>
      <text x="18" y="150" font-size="10" font-weight="700" fill="#fcd34d">90% Fe · 9% Ni</text>
      <text x="18" y="164" font-size="10" fill="#e2e8f0">10–13.5 g/cm³</text>
      <path d="M232 118 L166 102" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path d="M96 146 L138 104" stroke="#fcd34d" stroke-width="1.5" stroke-dasharray="3 3"/>`,
    anchors: [
      ['🧅', '7 shells, ONE centre', 'not 7 planets — crust → core'],
      ['🪨', 'Crust', '5–8 km oceans · 60–80 km continents'],
      ['🔥', 'Liquid outer core', '2,885–5,160 km · molten metal'],
      ['⚙️', 'Solid inner core', '~2,402 km ⌀ · 90% Fe, 9% Ni'],
      ['⚖️', 'Cores = 31% of Earth', 'Earth avg. density 5.5 g/cm³'],
    ],
    line: 'One span stolen → encircled down through all seven earths.',
  },
  h2: {
    picLabel: 'Universe expanding from a point, then rolling up like a scroll',
    pic: `
      <circle cx="52" cy="95" r="9" fill="#fff7cc"/><circle cx="52" cy="95" r="20" fill="none" stroke="#a78bfa" stroke-width="2"/>
      <text x="52" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#ddd6fe">Singularity</text>
      <g fill="#f5dca0"><circle cx="118" cy="52" r="4"/><circle cx="148" cy="82" r="5"/><circle cx="122" cy="122" r="4"/><circle cx="172" cy="46" r="3"/><circle cx="180" cy="128" r="4"/><circle cx="152" cy="152" r="3"/></g>
      <g stroke="#38bdf8" stroke-width="2"><path d="M84 70 L108 56"/><path d="M84 95 L132 86"/><path d="M84 120 L110 122"/></g>
      <text x="148" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">Expanding</text>
      <text x="148" y="118" text-anchor="middle" font-size="10" fill="#e2e8f0">~300,000 km/s*</text>
      <path d="M232 42 q44 8 40 44 q-3 34 -34 34 q-26 0 -24 -24 q2 -20 20 -18 q15 2 13 15" fill="none" stroke="#d9b44a" stroke-width="5" stroke-linecap="round"/>
      <text x="246" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#fde68a">Rolled scroll</text>
      <text x="246" y="166" text-anchor="middle" font-size="10" fill="#e2e8f0">Big Crunch (hypothesis)</text>
      <path d="M196 95 L216 95" stroke="#fde68a" stroke-width="3"/><path d="M210 87 L220 95 L210 103" fill="none" stroke="#fde68a" stroke-width="3"/>`,
    anchors: [
      ['💥', 'Backwards → one point', 'dense singularity (Big Bang)'],
      ['🌌', 'Galaxies flee', 'up to ~300,000 km/s (book)'],
      ['📖', 'Expansion verse', 'Al-Anbiyā’: 30'],
      ['📜', 'Scroll verse', 'Al-Anbiyā’: 104 · Az-Zumar: 67'],
      ['🌀', 'Book’s link', 'Big Crunch = hypothesis, not fact'],
    ],
    line: 'Heavens folded like a scroll — “I am the King: where are the tyrants?”',
  },
  h3: {
    picLabel: 'A star anchoring orbiting worlds, held by four forces',
    pic: `
      <ellipse cx="160" cy="95" rx="118" ry="62" fill="none" stroke="rgba(148,163,184,.45)"/>
      <ellipse cx="160" cy="95" rx="82" ry="42" fill="none" stroke="rgba(148,163,184,.55)"/>
      <ellipse cx="160" cy="95" rx="48" ry="24" fill="none" stroke="rgba(148,163,184,.65)"/>
      <circle cx="160" cy="95" r="27" fill="#fbbf24"/><circle cx="160" cy="95" r="17" fill="#fff7cc"/>
      <text x="160" y="99" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">90%</text>
      <circle cx="242" cy="62" r="7" fill="#38bdf8"/><circle cx="96" cy="122" r="6" fill="#f5dca0"/><circle cx="206" cy="118" r="5" fill="#94a3b8"/>
      <g stroke="rgba(217,180,74,.7)"><path d="M160 95 L242 62"/><path d="M160 95 L96 122"/><path d="M160 95 L206 118"/></g>
      <text x="160" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">Gravity</text>
      <text x="44" y="60" font-size="10" font-weight="700" fill="#bae6fd">Strong</text>
      <text x="252" y="150" font-size="10" font-weight="700" fill="#bae6fd">Weak</text>
      <text x="160" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">Electromagnetic</text>
      <text x="160" y="140" text-anchor="middle" font-size="10" fill="#e2e8f0">fusion oven · main stage</text>`,
    anchors: [
      ['⭐', 'Cosmic oven', 'nuclear fusion, 90% of its life'],
      ['🪢', '4 forces hold all', 'gravity · strong · weak · EM'],
      ['🪐', 'Orbits stay intact', 'while the star-anchor lives'],
      ['💨', 'Star gone →', 'supernova cloud, equilibrium ends'],
      ['🛡️', 'Hadith chain', 'stars→sky · Prophet ﷺ→Companions→Ummah'],
    ],
    line: 'Stars secure the sky — when they go, what was promised comes.',
  },
  h4: {
    picLabel: 'Earth spin braking from over 2000 days a year toward sunrise in the west',
    pic: `
      <circle cx="58" cy="95" r="26" fill="#f59e0b"/><circle cx="58" cy="95" r="17" fill="#fff7cc"/>
      <text x="58" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#fde68a">SUN</text>
      <circle cx="196" cy="95" r="52" fill="#1d4ed8"/>
      <path d="M196 43 a52 52 0 0 1 0 104 z" fill="rgba(2,6,23,.62)"/>
      <ellipse cx="196" cy="95" rx="24" ry="52" fill="none" stroke="rgba(255,255,255,.5)"/>
      <path d="M128 52 a76 76 0 0 1 96 -18" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <path d="M214 26 L228 32 L216 42" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <text x="196" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#fcd34d">EAST → WEST ?</text>
      <text x="112" y="34" font-size="10" font-weight="700" fill="#e2e8f0">&gt;2,000 d/yr · &lt;4 h</text>
      <text x="238" y="76" font-size="10" font-weight="700" fill="#bae6fd">365 d/yr</text>
      <text x="238" y="90" font-size="10" fill="#e2e8f0">today · 24 h</text>
      <text x="238" y="122" font-size="10" fill="#fcd34d">tides + winds</text>
      <text x="238" y="136" font-size="10" fill="#e2e8f0">brake the spin</text>`,
    anchors: [
      ['🪸', 'Evidence', 'growth lines: coral + tree rings'],
      ['🌀', 'Early Earth', '>2,000 days/yr · day+night <4 h'],
      ['🌍', 'Today', '365 days/yr · 24 h'],
      ['🌊', 'Braking', 'tidal friction + winds, fraction of a second/century'],
      ['🕰️', 'Exact Hour?', 'unknown — a Divine event'],
    ],
    line: 'Spin slows, sign comes: the sun rises from the West — faith then is too late.',
  },
  h5: {
    picLabel: 'Sun, Moon and Earth aligned with umbra cone and corona',
    pic: `
      <circle cx="46" cy="95" r="24" fill="#f59e0b"/><circle cx="46" cy="95" r="15" fill="#fff7cc"/>
      <text x="46" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#fde68a">SUN</text>
      <path d="M150 82 L252 90 L252 100 L150 108 Z" fill="rgba(0,0,0,.75)"/>
      <path d="M150 82 L252 58 L252 132 L150 108 Z" fill="rgba(148,163,184,.28)"/>
      <circle cx="150" cy="95" r="15" fill="#475569"/><circle cx="150" cy="95" r="15" fill="none" stroke="#e2e8f0"/>
      <text x="150" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#e2e8f0">MOON</text>
      <circle cx="268" cy="95" r="27" fill="#2563eb"/>
      <text x="268" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">EARTH</text>
      <text x="196" y="82" text-anchor="middle" font-size="10" font-weight="800" fill="#f8fafc">UMBRA</text>
      <text x="202" y="52" text-anchor="middle" font-size="10" fill="#cbd5e1">penumbra</text>
      <circle cx="286" cy="34" r="17" fill="#030612" stroke="#fcd34d" stroke-width="3"/>
      <circle cx="301" cy="28" r="3.5" fill="#fff"/>
      <text x="286" y="66" text-anchor="middle" font-size="9" fill="#fde68a">corona · beads</text>`,
    anchors: [
      ['🚫', 'Not for a death/birth', 'superstition ended'],
      ['🌑', 'Solar', 'Moon’s umbra on Earth · corona + Baily’s beads'],
      ['🔴', 'Lunar', 'Moon in Earth’s umbra'],
      ['🐦', 'Totality', 'starlit dark · birds shelter · temp drops'],
      ['🤲', 'Response', 'stand and pray'],
    ],
    line: 'Two signs of Allah — not omens: when you see them, pray.',
  },
  h6: {
    picLabel: 'Moon split in two halves with Mount Hira between them',
    pic: `
      <path d="M118 38 a52 52 0 0 0 0 104 Z" fill="#e2e8f0"/>
      <path d="M202 38 a52 52 0 0 1 0 104 Z" fill="#cbd5e1"/>
      <path d="M118 38 L118 142 M202 38 L202 142" stroke="#fff9db" stroke-width="2"/>
      <path d="M0 190 L0 152 L74 132 L118 146 L160 84 L204 144 L252 126 L320 150 L320 190 Z" fill="#060a18"/>
      <path d="M0 152 L74 132 L118 146 L160 84 L204 144 L252 126 L320 150" fill="none" stroke="rgba(217,180,74,.55)" stroke-width="2"/>
      <text x="160" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#fde68a">Mt. ḤIRĀ’ BETWEEN</text>
      <text x="62" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#e2e8f0">half</text>
      <text x="258" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#e2e8f0">half</text>
      <text x="160" y="24" text-anchor="middle" font-size="10" fill="#bae6fd">Makkah · asked for a sign</text>`,
    anchors: [
      ['🙏', 'Makkah asked', '“show us a sign”'],
      ['🌙', 'Shown', 'moon in two distinct parts'],
      ['⛰️', 'Proof-picture', 'Mt. Ḥirā’ seen between them'],
      ['📖', 'Verse', 'Al-Qamar: 1–5'],
      ['🗞️', 'Book asserts*', 'Indian & Chinese records (p. 40) · Pidcock, Cardiff 1978'],
    ],
    line: 'Two halves, Ḥirā’ between — a tangible sign, then “continuous magic”, they said.',
  },
  h7: {
    picLabel: 'Droplet growing on dust nucleus inside a cloud, oceans holding most water',
    pic: `
      <g fill="rgba(148,163,184,.9)"><circle cx="118" cy="58" r="34"/><circle cx="162" cy="48" r="42"/><circle cx="206" cy="60" r="32"/></g>
      <circle cx="162" cy="58" r="7" fill="#d97706"/>
      <circle cx="162" cy="58" r="16" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <text x="162" y="24" text-anchor="middle" font-size="10" font-weight="700" fill="#bae6fd">dust nucleus → droplet grows</text>
      <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round"><path d="M104 102 l-4 16"/><path d="M140 108 l-4 16"/><path d="M176 108 l-4 16"/><path d="M212 102 l-4 16"/></g>
      <text x="160" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#7dd3fc">~1 µm → 4–8 mm drops</text>
      <rect x="34" y="158" width="252" height="14" rx="7" fill="#1e293b"/>
      <rect x="34" y="158" width="245" height="14" rx="7" fill="#0284c7"/>
      <text x="160" y="169" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">OCEANS 97.2% of ~1.4B km³</text>`,
    anchors: [
      ['🌊', 'Earth’s water', '~1.4B km³ · oceans 97.2%'],
      ['🧊', 'Ice caps/peaks', '2.05–2.15%'],
      ['☁️', 'Clouds hold', '≤2% of atmospheric water (0.036% of Earth’s)'],
      ['💧', 'Drop grows', '~1 µm → 4–8 mm on dust nuclei'],
      ['⭐', 'Hadith point', 'rain by Allah’s mercy, not by a star'],
    ],
    line: '“By Allah’s favour and mercy” — believer in Him, not in the star.',
  },
  h8: {
    picLabel: 'Balanced water ledger: evaporation equals precipitation at 380000 cubic kilometres',
    pic: `
      <rect x="104" y="14" width="112" height="34" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="160" y="29" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">ATMOSPHERE</text>
      <text x="160" y="43" text-anchor="middle" font-size="10" fill="#bae6fd">380,000 km³/yr</text>
      <rect x="18" y="128" width="104" height="40" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="70" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">OCEAN</text>
      <text x="70" y="161" text-anchor="middle" font-size="9" fill="#94a3b8">71% surface</text>
      <rect x="198" y="128" width="104" height="40" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="250" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">LAND</text>
      <text x="250" y="161" text-anchor="middle" font-size="9" fill="#94a3b8">runoff 36,000</text>
      <path d="M84 128 L126 52" stroke="#38bdf8" stroke-width="3"/><text x="70" y="86" font-size="10" font-weight="700" fill="#7dd3fc">320k ↑</text>
      <path d="M140 52 L104 126" stroke="#a78bfa" stroke-width="3"/><text x="104" y="104" font-size="10" font-weight="700" fill="#c4b5fd">284k ↓</text>
      <path d="M196 52 L232 126" stroke="#22d3ee" stroke-width="3"/><text x="222" y="86" font-size="10" font-weight="700" fill="#67e8f9">96k ↓</text>
      <path d="M238 128 L188 54" stroke="#fcd34d" stroke-width="3"/><text x="196" y="110" font-size="10" font-weight="700" fill="#fde68a">60k ↑</text>
      <path d="M198 150 L124 150" stroke="#34d399" stroke-width="3"/><text x="160" y="142" text-anchor="middle" font-size="9" fill="#6ee7b7">36k runoff</text>
      <text x="160" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#fde68a">EVAPORATION = PRECIPITATION</text>`,
    anchors: [
      ['⚖️', 'Closed ledger', '380,000 = 380,000 km³/yr'],
      ['🌊', 'Up', 'ocean 320k + land 60k evaporation'],
      ['🌧️', 'Down', 'ocean 284k + land 96k rain'],
      ['🏜️', 'Same total, shared out', 'desert 0 · avg 85.7 cm · Hawaii 11.45 m/yr'],
      ['📜', 'Grading', 'mawqūf — Companion statement'],
    ],
    line: 'No year has less rain — Allah distributes it where He wills.',
  },
  h9: {
    picLabel: 'Supernova forging iron, meteorites falling, iron core magnetic shield',
    pic: `
      <circle cx="62" cy="72" r="34" fill="#f97316"/><circle cx="62" cy="72" r="20" fill="#fde047"/><circle cx="62" cy="72" r="10" fill="#fff"/>
      <g stroke="#fb923c" stroke-width="3" stroke-linecap="round"><path d="M62 18 L62 30"/><path d="M20 40 L32 50"/><path d="M104 40 L92 50"/><path d="M16 78 L30 76"/><path d="M108 78 L94 76"/></g>
      <text x="62" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="#fdba74">SUPERNOVA</text>
      <text x="62" y="142" text-anchor="middle" font-size="10" fill="#e2e8f0">billions °C</text>
      <text x="62" y="164" text-anchor="middle" font-size="10" fill="#fca5a5">Sun core only ~15M °C</text>
      <g stroke="#fb923c" stroke-width="3" stroke-linecap="round"><path d="M150 34 L134 62"/><path d="M182 52 L166 80"/><path d="M158 92 L144 116"/></g>
      <g fill="#fef08a"><circle cx="132" cy="66" r="5"/><circle cx="164" cy="84" r="5"/><circle cx="142" cy="120" r="5"/></g>
      <text x="160" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#fdba74">iron meteorites ↓</text>
      <ellipse cx="258" cy="88" rx="52" ry="66" fill="none" stroke="rgba(56,189,248,.7)" stroke-width="2"/>
      <ellipse cx="258" cy="88" rx="34" ry="52" fill="none" stroke="rgba(56,189,248,.55)" stroke-width="2"/>
      <circle cx="258" cy="88" r="27" fill="#1d4ed8"/><circle cx="258" cy="88" r="12" fill="#fde047"/>
      <text x="258" y="170" text-anchor="middle" font-size="10" font-weight="800" fill="#bae6fd">Fe core → shield</text>
      <text x="258" y="184" text-anchor="middle" font-size="10" fill="#e2e8f0">&gt;1/3 Earth mass</text>`,
    anchors: [
      ['⚠️', 'Honest grading', 'weak / mawḍū‘ isnād (al-Albānī 3053) — book says so'],
      ['📖', 'Verse anchor', 'Al-Ḥadīd: 25 “We sent down iron”'],
      ['☀️', 'Sun cannot forge Fe', '~15M °C · only H → He'],
      ['💥', 'Supernova can', 'billions °C · H 74% / He 24% universe'],
      ['🧲', 'Iron here', '>1/3 Earth mass · shield, blood, chlorophyll'],
    ],
    line: 'Four blessings sent down: iron, fire, water, salt — chain weak, verse stands.',
  },
  h10: {
    picLabel: 'Mountain peak with deep peg root locking two colliding plates',
    pic: `
      <path d="M96 104 L138 44 L160 24 L184 48 L226 104 Z" fill="#94a3b8"/>
      <path d="M146 40 L160 24 L175 42 L166 50 L158 42 L151 50 Z" fill="#f8fafc"/>
      <text x="160" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#e2e8f0">Everest 8,848 m</text>
      <rect x="0" y="102" width="138" height="20" fill="#475569"/><rect x="182" y="102" width="138" height="20" fill="#475569"/>
      <path d="M28 92 L74 92 M246 92 L292 92" stroke="#10b981" stroke-width="4"/>
      <path d="M64 82 L78 92 L64 102 M256 82 L242 92 L256 102" fill="none" stroke="#10b981" stroke-width="3"/>
      <text x="52" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#6ee7b7">INDIA →</text>
      <text x="268" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#6ee7b7">← ASIA</text>
      <rect x="0" y="122" width="320" height="68" fill="#7c2d12"/>
      <path d="M116 122 L160 182 L204 122 Z" fill="#334155" stroke="#10b981" stroke-width="2"/>
      <text x="160" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#6ee7b7">ROOT 10–15×</text>
      <text x="160" y="162" text-anchor="middle" font-size="9" fill="#e2e8f0">tent-peg</text>
      <text x="52" y="150" font-size="9" fill="#fed7aa">faults</text>
      <text x="52" y="163" font-size="9" fill="#fed7aa">65–150 km</text>`,
    anchors: [
      ['🏔️', 'Collision', 'India + Asia → Himalayas'],
      ['📌', 'Peg roots', '10–15× the height above'],
      ['📏', 'Extremes', 'Everest 8,848 m · Mariana 10,867 m deep'],
      ['⛓️', 'Strength chain', 'mountains→iron→fire→water→wind→secret charity'],
      ['⚠️', 'Grading', 'gharīb / weak · at-Tirmidhī 3291'],
    ],
    line: 'Earth shook, mountains pegged it firm — strongest of all: hidden charity.',
  },
  h11: {
    picLabel: 'Sea cross-section down to glowing mid-ocean rift',
    pic: `
      <rect x="0" y="0" width="320" height="52" fill="#0369a1"/>
      <path d="M0 30 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#bae6fd" stroke-width="3"/>
      <text x="160" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="#e0f2fe">SEA — fire beneath it</text>
      <rect x="0" y="52" width="320" height="84" fill="#0f172a"/>
      <g fill="rgba(251,191,36,.75)"><circle cx="150" cy="118" r="9"/><circle cx="166" cy="96" r="7"/><circle cx="154" cy="76" r="5"/><circle cx="176" cy="122" r="8"/></g>
      <text x="228" y="92" font-size="10" font-weight="700" fill="#fcd34d">plumes &gt;300 °C</text>
      <text x="34" y="92" font-size="10" fill="#94a3b8">clay sampled</text>
      <text x="34" y="106" font-size="10" fill="#94a3b8">&gt;300 °C</text>
      <path d="M0 190 L0 142 L128 136 L142 190 Z M320 190 L320 138 L194 134 L180 190 Z" fill="#020617"/>
      <path d="M142 190 L156 140 L166 140 L180 190 Z" fill="#ef4444"/>
      <circle cx="161" cy="158" r="20" fill="rgba(254,240,138,.85)"/>
      <text x="160" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">RIFT &gt;1,000 °C magma</text>
      <text x="160" y="128" text-anchor="middle" font-size="9" fill="#fca5a5">&gt;64,000 km faults · ~65 km deep</text>`,
    anchors: [
      ['🔥', 'Under sea = fire', 'under fire = sea (hadith picture)'],
      ['🌋', 'Mid-ocean rifts', '>64,000 km · ~65 km deep'],
      ['🌡️', 'Red Sea magma', '>1,000 °C · clay brought up >300 °C'],
      ['📖', 'Verse', 'At-Ṭūr: “by the burning sea”'],
      ['⚠️', 'Grading', 'weak · Abū Dāwūd 2489 · sail only Ḥajj/‘Umrah/jihād'],
    ],
    line: 'Fire under the sea — post-WWII oceanography found the glowing rifts.',
  },
  h12: {
    picLabel: 'Day 15 primary strand, mustard-seed remnant, rain germination',
    pic: `
      <path d="M62 34 L62 116" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
      <g stroke="rgba(253,224,71,.65)" stroke-width="3" stroke-linecap="round"><path d="M36 52 L88 52"/><path d="M30 74 L94 74"/><path d="M38 96 L86 96"/></g>
      <text x="62" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#fde68a">DAY 15</text>
      <text x="62" y="156" text-anchor="middle" font-size="9" fill="#e2e8f0">primary strand*</text>
      <path d="M104 82 L128 82 M120 72 L132 82 L120 92" fill="none" stroke="#fde68a" stroke-width="3"/>
      <rect x="138" y="112" width="58" height="42" fill="#1c1917"/>
      <circle cx="167" cy="126" r="20" fill="rgba(234,179,8,.4)"/><circle cx="167" cy="126" r="8" fill="#fde047"/>
      <text x="167" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#fde68a">SEED</text>
      <text x="167" y="186" text-anchor="middle" font-size="9" fill="#e2e8f0">mustard-size</text>
      <path d="M206 82 L230 82 M222 72 L234 82 L222 92" fill="none" stroke="#6ee7b7" stroke-width="3"/>
      <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round"><path d="M244 30 l-3 14"/><path d="M272 24 l-3 14"/><path d="M298 32 l-3 14"/></g>
      <rect x="238" y="128" width="66" height="26" fill="#1c1917"/>
      <path d="M271 130 q-14 -34 0 -58 q16 22 2 58" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/>
      <circle cx="271" cy="130" r="7" fill="#fde047"/>
      <text x="271" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#6ee7b7">RAIN → RISE</text>
      <text x="160" y="20" text-anchor="middle" font-size="10" fill="#e2e8f0">‘ajbu adh-dhanab</text>`,
    anchors: [
      ['🦴', 'One bone remains', '‘ajbu adh-dhanab · coccyx'],
      ['🌱', 'Scale', 'mustard seed'],
      ['🧬', 'Book’s link*', 'day-15 primary strand (Dr. el-Bar, cited)'],
      ['🌧️', 'Rebuilt', 'like a plant when rain descends'],
      ['✅', 'Grading', 'ṣaḥīḥ · Muslim 5254'],
    ],
    line: 'All of Adam is eaten by earth — except the seed he is rebuilt from.',
  },
  h13: {
    picLabel: 'Five embryo stages from mixed drop to infant',
    pic: `
      <g text-anchor="middle" font-size="9" font-weight="700">
        <circle cx="38" cy="82" r="24" fill="rgba(244,114,182,.85)"/><circle cx="38" cy="82" r="9" fill="#fdf2f8"/>
        <text x="38" y="128" fill="#fbcfe8">1 Nuṭfah</text><text x="38" y="141" fill="#e2e8f0">amshāj</text>
        <ellipse cx="104" cy="82" rx="28" ry="14" fill="#ec4899" transform="rotate(-24 104 82)"/>
        <text x="104" y="128" fill="#fbcfe8">2 ‘Alaqah</text><text x="104" y="141" fill="#e2e8f0">leech-like</text>
        <g fill="#db2777"><circle cx="146" cy="82" r="13"/><circle cx="164" cy="76" r="14"/><circle cx="182" cy="82" r="13"/></g>
        <text x="164" y="128" fill="#fbcfe8">3 Muḍghah</text><text x="164" y="141" fill="#e2e8f0">chewed lump</text>
        <path d="M214 58 a30 30 0 1 0 22 44" fill="none" stroke="rgba(244,114,182,.6)" stroke-width="15" stroke-linecap="round"/>
        <path d="M214 58 a30 30 0 1 0 22 44" fill="none" stroke="#fffbeb" stroke-width="6" stroke-linecap="round"/>
        <text x="226" y="128" fill="#fbcfe8">4 Bones</text><text x="226" y="141" fill="#e2e8f0">+ flesh</text>
        <circle cx="282" cy="60" r="15" fill="rgba(251,207,232,.92)"/>
        <ellipse cx="288" cy="96" rx="19" ry="24" fill="rgba(251,207,232,.92)" transform="rotate(-14 288 96)"/>
        <text x="286" y="141" fill="#fbcfe8">5 Infant</text>
      </g>
      <g stroke="#fde68a" stroke-width="3"><path d="M66 82 L72 82"/><path d="M134 82 L136 82"/><path d="M194 82 L198 82"/><path d="M252 82 L258 82"/></g>
      <text x="160" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#fbcfe8">sperm + ovum — BOTH contribute</text>
      <text x="160" y="170" text-anchor="middle" font-size="10" fill="#e2e8f0">Al-Mu’minūn: 12–14 · 7th c. → microscope 18th–20th c.</text>`,
    anchors: [
      ['💧', 'Nuṭfah amshāj', 'mixed drop: sperm + ovum = zygote'],
      ['🪱', 'Then', '‘alaqah → muḍghah'],
      ['🦴', 'Then', 'bones clothed in flesh → infant'],
      ['🔬', 'Timeline', '7th c. text · discovery 18th–20th c. · Moore cited'],
      ['📚', 'Before microscopes', 'Ibn Ḥajar + Ibn al-Qayyim: both contribute'],
    ],
    line: 'Not from all the fluid, and never from one side only — both drops, five stages.',
  },
};

function treasuresOneLookHTML(station) {
  const d = TREASURES_ONELOOK[station.id];
  if (!d) return '';
  return `
  <section class="tol" style="--tol-accent:${station.accent}" aria-label="One look exam summary for Hadith ${station.num}">
    <div class="tol-head">
      <span class="tol-kicker">👁 One Look · Exam Picture</span>
      <span class="tol-meta">Hadīth ${station.num} · ${station.pages}</span>
      ${station.grading ? `<span class="tol-grade">${station.grading}</span>` : ''}
    </div>
    <div class="tol-body">
      <figure class="tol-pic">
        <svg viewBox="0 0 320 190" role="img" aria-label="${d.picLabel}" preserveAspectRatio="xMidYMid meet">${d.pic}</svg>
      </figure>
      <ul class="tol-anchors">
        ${d.anchors.map(a => `
          <li><span class="tol-a-icon" aria-hidden="true">${a[0]}</span>
            <span><strong>${a[1]}</strong><small>${a[2]}</small></span></li>`).join('')}
      </ul>
    </div>
    <p class="tol-line"><span aria-hidden="true">🧠</span> ${d.line}</p>
  </section>`;
}
