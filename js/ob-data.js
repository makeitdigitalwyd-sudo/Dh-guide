// =========================================================================
// DH GUIDE — ORGANISATIONAL BEHAVIOUR (16-WEEK SYLLABUS)
// Grounded in DHIU Course Outline (Dept. of Societal Development, PG)
// Reference: Robbins, Judge, Edwards, Sandiford, Fitzgerald & Hunt (9th ed.)
// =========================================================================
const OB_PARTS = [
  { id: 1, title: 'Part 1 · Introduction', weeks: [1, 2], color: '#123c8c' },
  { id: 2, title: 'Part 2 · Individual Behaviour & Processes', weeks: [3, 4, 5, 6, 7], color: '#0284c7' },
  { id: 3, title: 'Part 3 · Team Process', weeks: [8, 9, 10, 11, 12], color: '#059669' },
  { id: 4, title: 'Part 4 · Organisational Process', weeks: [13, 14, 15, 16], color: '#b88e28' },
];

const OB_WEEKS = [
  {
    week: 1,
    part: 1,
    title: 'What is Organisational Behaviour?',
    shortTitle: 'Intro to OB',
    ref: 'Robbins Ch. 1 · Week 1',
    accent: '#123c8c',
    topics: ['Definition & importance of OB', 'Functions, roles & skills of managers', 'Effective vs. successful managers', 'Evolution & systematic study'],
    analogyTitle: 'Think of a Cricket or Football Team',
    analogy: 'Having 11 star players doesn’t guarantee a trophy. What makes them win is how they think, talk, trust each other, and follow the coach. Organisational Behaviour (OB) is simply the science of understanding how people behave at work—so teams actually win together!',
    memoryHook: 'POLC = Managers Plan, Organise, Lead & Control.',
    terms: [
      { term: 'Organisational Behaviour (OB)', def: 'Studying how individuals, groups, and structure affect behaviour at work—to make organisations work better.' },
      { term: 'Interpersonal Skills', def: 'People skills (listening, empathy, teamwork). #1 reason employees fail to advance is lacking them.' },
      { term: 'Systematic Study', def: 'Using real evidence and data instead of guessing (“gut feeling”) to predict human behaviour.' },
      { term: 'Mintzberg’s 10 Roles', def: 'Grouped into 3 buckets: Interpersonal (leader), Informational (monitor), and Decisional (negotiator).' },
    ],
    visualType: 'luthans',
    quiz: {
      q: 'In Fred Luthans’ study of 450+ managers, what activity did EFFECTIVE managers spend the MOST time on (44%)?',
      options: ['Networking & politicking', 'Communication', 'Traditional paperwork'],
      answer: 1,
      explain: 'Effective managers (best team quality & satisfaction) spent 44% on Communication, while “successful” (fastest-promoted) managers spent 48% on Networking!',
    },
  },
  {
    week: 2,
    part: 1,
    title: 'Disciplines & Models of OB',
    shortTitle: 'OB Model',
    ref: 'Robbins Ch. 1 · Week 2',
    accent: '#1e4fae',
    topics: ['4 behavioural science disciplines', 'Why few absolutes apply in OB', 'The basic OB Model (I → P → O)', '3 levels of analysis'],
    analogyTitle: 'Think of Building a Recipe',
    analogy: 'One chef studies taste buds (Psychology). One studies family dinners (Social Psychology). One studies restaurants (Sociology). One studies whole countries’ cuisines (Anthropology). OB mixes all 4 sciences together—and puts them into a simple kitchen flow: Ingredients (Inputs) → Cooking (Processes) → Meal (Outcomes)!',
    memoryHook: 'I → P → O: Inputs are the NOUNS, Processes are the VERBS, Outcomes are the RESULTS.',
    terms: [
      { term: 'Psychology', def: 'Studies the individual mind (motivation, personality, learning, stress).' },
      { term: 'Social Psychology', def: 'Studies how people influence one another (attitude change, trust, group decisions).' },
      { term: 'Sociology & Anthropology', def: 'Sociology studies groups/structures; Anthropology studies cultures & national values.' },
      { term: 'Contingency Variables', def: '“It depends!” conditions. People aren’t robots—X leads to Y only under situation Z.' },
    ],
    visualType: 'ipo',
    quiz: {
      q: 'In the Basic OB Model (Inputs → Processes → Outcomes), which of these is a “Process”?',
      options: ['Personality', 'Motivation & Communication', 'Task Performance'],
      answer: 1,
      explain: 'Processes are the “verbs” (actions): emotions, motivation, communication, leadership. Personality is an Input; performance is an Outcome.',
    },
  },
  {
    week: 3,
    part: 2,
    title: 'Personality & Values',
    shortTitle: 'Personality',
    ref: 'Robbins Ch. 4 · Week 3',
    accent: '#0284c7',
    topics: ['What shapes personality', 'Big Five (OCEAN) & MBTI', 'Dark Triad & proactive traits', 'Terminal vs. Instrumental values'],
    analogyTitle: 'Think of a Phone’s Built-in Settings',
    analogy: 'Every person comes with unique default “sliders”—some love big crowds, some love quiet corners, some plan every hour, some improvise. Those lasting patterns are Personality. Your Values are the compass telling you what matters most in life (like honesty or freedom).',
    memoryHook: 'OCEAN = Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism (Emotional Stability).',
    terms: [
      { term: 'Conscientiousness', def: 'Being organised, reliable, and hardworking—the #1 Big Five predictor of job performance.' },
      { term: 'MBTI vs. Big Five', def: 'MBTI puts people in 16 boxes (popular for self-awareness); Big Five has much stronger science behind it.' },
      { term: 'Dark Triad', def: '3 socially harmful traits: Machiavellianism (manipulative), Narcissism (arrogant), Psychopathy (no remorse).' },
      { term: 'Terminal vs. Instrumental', def: 'Terminal = your life destination (e.g., peace, success). Instrumental = the road/habits to get there (e.g., kindness, discipline).' },
    ],
    visualType: 'ocean',
    quiz: {
      q: 'Which Big Five trait is the strongest overall predictor of job performance across most jobs?',
      options: ['Extraversion', 'Conscientiousness', 'Agreeableness'],
      answer: 1,
      explain: 'Highly conscientious people are disciplined, dependable, and persistent—they consistently perform better and have fewer accidents.',
    },
  },
  {
    week: 4,
    part: 2,
    title: 'Perception & Decision Making',
    shortTitle: 'Perception',
    ref: 'Robbins Ch. 6 · Week 4',
    accent: '#0369a1',
    topics: ['How perception filters reality', 'Attribution theory (3 clues)', 'Judging shortcuts & biases', 'Rational vs. Bounded Rationality'],
    analogyTitle: 'Think of Coloured Sunglasses',
    analogy: 'Two students sit in the exact same class. One thinks “this teacher is strict!” Another thinks “this teacher really cares!” Nothing changed in the room—only their mental sunglasses (Perception). We act on what we THINK is real, not always what actually is.',
    memoryHook: 'D-C-C Detective Test: Distinctiveness, Consensus, Consistency → Was it the PERSON or the SITUATION?',
    terms: [
      { term: 'Attribution Theory', def: 'Asking whether someone’s action came from THEM (internal) or the SITUATION (external).' },
      { term: 'Fundamental Attribution Error', def: 'Blaming others’ character (“he’s lazy!”) while ignoring the situation (“traffic was jammed!”).' },
      { term: 'Halo & Horns Effect', def: 'Judging someone’s whole character from ONE single trait—good (halo) or bad (horns).' },
      { term: 'Bounded Rationality (Satisficing)', def: 'Instead of checking 1,000 options to find perfection, humans pick the first “good enough” option.' },
    ],
    visualType: 'attribution',
    quiz: {
      q: 'A classmate is late today. Everyone on her bus was also late (HIGH consensus), and she is never late otherwise (LOW consistency). What is the cause?',
      options: ['Internal (she is careless)', 'External (the situation/bus)'],
      answer: 1,
      explain: 'High Distinctiveness + High Consensus + Low Consistency all point to an EXTERNAL cause (the traffic/bus, not her character).',
    },
  },
  {
    week: 5,
    part: 2,
    title: 'Emotions, Attitudes & Stress',
    shortTitle: 'Emotions & Stress',
    ref: 'Robbins Ch. 5, 3 & 16 · Week 5',
    accent: '#0ea5e9',
    topics: ['Emotions vs. moods', 'Attitudes (ABC) & job satisfaction', 'Emotional labour & EI', 'Stress–performance curve & coping'],
    analogyTitle: 'Think of Weather vs. Climate',
    analogy: 'An Emotion is a sudden thunderstorm (intense, brief, caused by one event—like a sharp remark). A Mood is the whole day’s weather (longer, milder, no single trigger). And Stress works like guitar strings: too loose = flat music (boredom), too tight = snap! (burnout), just right = great melody (eustress)!',
    memoryHook: 'ABC Attitude = Affect (feel), Behaviour (act), Cognition (think). EVLN = Exit, Voice, Loyalty, Neglect.',
    terms: [
      { term: 'Surface vs. Deep Acting', def: 'Surface acting = faking a smile while angry inside (exhausting!). Deep acting = trying to genuinely feel calm.' },
      { term: 'Emotional Intelligence (EI)', def: 'Spotting emotions in yourself & others, understanding why they happen, and managing them wisely.' },
      { term: 'Eustress vs. Distress', def: 'Eustress = healthy challenge stress that boosts focus. Distress = harmful overload causing burnout.' },
      { term: 'EVLN Model', def: '4 responses to job dissatisfaction: Voice (speak up), Exit (quit), Loyalty (wait patiently), Neglect (slack off).' },
    ],
    visualType: 'stress',
    quiz: {
      q: 'Which response to an unfair workplace is both ACTIVE and CONSTRUCTIVE?',
      options: ['Exit (quitting)', 'Voice (suggesting fixes)', 'Loyalty (staying silent & hoping)'],
      answer: 1,
      explain: 'Voice actively works to fix the problem constructively. Exit is active-destructive; Loyalty is passive-constructive; Neglect is passive-destructive.',
    },
  },
  {
    week: 6,
    part: 2,
    title: 'Motivation I: Early Theories',
    shortTitle: 'Motivation I',
    ref: 'Robbins Ch. 7 · Week 6',
    accent: '#2563eb',
    topics: ['Intensity, direction & persistence', 'Maslow’s Hierarchy of Needs', 'Herzberg’s Two-Factor Theory', 'McClelland’s 3 Needs'],
    analogyTitle: 'Think of Climbing a Video-Game Ladder',
    analogy: 'You can’t focus on winning a chess trophy (Self-Actualisation) if you’re starving (Physiological) or scared of danger (Safety)! Maslow showed needs unlock floor by floor. Herzberg added a clever twist: removing complaints (like fixing a broken AC) stops unhappiness—but it takes exciting work & recognition to actually create happiness!',
    memoryHook: '3 Parts of Motivation = Intensity (how hard) + Direction (where) + Persistence (how long).',
    terms: [
      { term: 'Maslow’s 5 Needs', def: 'From bottom to top: Physiological → Safety → Social → Esteem → Self-Actualisation.' },
      { term: 'Hygiene Factors (Herzberg)', def: 'Pay, policy, safe conditions. Fix them to remove DISSATISFACTION (they don’t spark excitement alone).' },
      { term: 'Motivators (Herzberg)', def: 'Achievement, recognition, growth, responsibility—these truly ignite SATISFACTION.' },
      { term: 'McClelland’s 3 Needs', def: 'nAch (drive to excel), nPow (drive to influence), nAff (drive for close friendships).' },
    ],
    visualType: 'maslow',
    quiz: {
      q: 'According to Herzberg’s Two-Factor Theory, giving a worker a clean office and fair company policy mainly prevents what?',
      options: ['Burnout forever', 'Dissatisfaction', 'Low creativity'],
      answer: 1,
      explain: 'Hygiene factors prevent dissatisfaction (“no dissatisfaction”), while intrinsic motivators like achievement and growth create genuine satisfaction.',
    },
  },
  {
    week: 7,
    part: 2,
    title: 'Motivation II: Contemporary & Applied',
    shortTitle: 'Motivation II',
    ref: 'Robbins Ch. 7 · Week 7',
    accent: '#4f46e5',
    topics: ['Expectancy & Equity / Justice', 'Goal-setting & Self-efficacy', 'Job Characteristics Model (MPS)', 'Involvement & reward systems'],
    analogyTitle: 'Think of Studying for an Exam',
    analogy: 'Before studying all night, your brain quietly checks 3 things (Vroom’s Expectancy Theory): (1) “If I study, will I pass?” (2) “If I pass, will I get the prize?” (3) “Do I even WANT that prize?” If ANY link is zero, motivation drops to zero!',
    memoryHook: 'MPS Formula = [(Variety + Identity + Significance) ÷ 3] × Autonomy × Feedback.',
    terms: [
      { term: '3 Types of Justice', def: 'Distributive (fair reward amount), Procedural (fair rules/process), Interactional (treated with respect).' },
      { term: 'Self-Efficacy', def: 'Believing “I CAN do this!” Built best by small wins (enactive mastery) and supportive coaching.' },
      { term: 'Goal-Setting Theory', def: 'Specific + challenging goals + regular feedback crush vague “just do your best” instructions.' },
      { term: 'Variable Pay & Recognition', def: 'Piece-rate, merit pay, bonuses, profit-sharing—plus free praise, which boosts long-term intrinsic drive.' },
    ],
    visualType: 'mps',
    quiz: {
      q: 'In the Job Characteristics Model, if a job has zero Autonomy (0) OR zero Feedback (0), what happens to its Motivating Potential Score (MPS)?',
      options: ['It stays average', 'It drops to ZERO', 'It doubles'],
      answer: 1,
      explain: 'Because Autonomy and Feedback are MULTIPLIED in the MPS formula, if either is 0, the entire Motivating Potential Score becomes 0!',
    },
  },
  {
    week: 8,
    part: 3,
    title: 'Group Behaviour & Work Teams',
    shortTitle: 'Groups & Teams',
    ref: 'Robbins Ch. 8 & 9 · Week 8',
    accent: '#059669',
    topics: ['Work Groups vs. Work Teams', 'Punctuated-Equilibrium Model', 'Roles, norms, status & loafing', '4 types of teams & effectiveness'],
    analogyTitle: 'Think of 4 Runners vs. a Relay Team',
    analogy: 'In a Work Group, 4 people simply share info and add up their solo scores (1+1+1+1 = 4). In a real Work Team, they pass the baton smoothly—creating synergy so the whole beats the sum (1+1+1+1 = 6)! And remember the “Halfway Alarm Clock”: temporary project groups cruise slowly until exactly 50% of their time is gone, then suddenly sprint!',
    memoryHook: 'Group = Sum of parts. Team = Synergy (greater than the sum!).',
    terms: [
      { term: 'Social Loafing', def: 'Putting in less effort in a group because nobody sees who did what (“free rider” problem).' },
      { term: 'Groupthink', def: 'Staying quiet and agreeing just to keep the peace—even when the group’s plan is flawed.' },
      { term: 'Punctuated-Equilibrium', def: 'Temporary groups cruise in Phase 1, wake up at the exact halfway mark, change strategy, and finish fast.' },
      { term: '4 Core Team Types', def: 'Problem-solving (suggests fixes), Self-managed (runs itself), Cross-functional (different depts), Virtual (online).' },
    ],
    visualType: 'equilibrium',
    quiz: {
      q: 'According to the Punctuated-Equilibrium Model, when does a temporary project group usually experience its big wake-up transition?',
      options: ['On the very last day', 'Exactly halfway to its deadline', 'During the first 5 minutes'],
      answer: 1,
      explain: 'Whether the group has 1 hour or 6 months, studies found teams consistently trigger their major shift right at the halfway point!',
    },
  },
  {
    week: 9,
    part: 3,
    title: 'Communication in Organisations',
    shortTitle: 'Communication',
    ref: 'Robbins Ch. 10 · Week 9',
    accent: '#0d9488',
    topics: ['Communication process & noise', 'Channel richness scale', 'Downward, upward, lateral & grapevine', 'Barriers & cross-cultural tips'],
    analogyTitle: 'Think of Passing a Whispered Message',
    analogy: 'Ever played “Telephone”? By the 6th person, “Meet at 5 pm with red pens” turns into “Eat five pies with hens.” That’s Noise & Filtering in action! And when news is super sensitive or tricky, you need a HIGH-richness channel (face-to-face) so tone, gestures, and instant feedback keep meaning clear.',
    memoryHook: 'Richness Ladder: Reports (lean) < Email < Phone < Video < Face-to-Face (richest).',
    terms: [
      { term: 'The 7-Step Process', def: 'Sender → Encoding → Channel → (Noise!) → Decoding → Receiver → Feedback loop.' },
      { term: 'The Grapevine', def: 'Informal office rumour mill. Fast and widespread — textbooks suggest most employees hear news there first — so leaders must explain clearly.' },
      { term: 'Small-Group Networks', def: 'Chain (rigid order), Wheel (central boss, fastest leader), All-Channel (everyone talks, highest satisfaction).' },
      { term: 'Key Barriers', def: 'Filtering (telling boss what they want to hear), selective perception, information overload, silence & lying.' },
    ],
    visualType: 'comm',
    quiz: {
      q: 'Which communication network gives the HIGHEST member satisfaction in a self-managed team?',
      options: ['Chain network', 'Wheel network', 'All-Channel network'],
      answer: 2,
      explain: 'In an All-Channel network, everyone can talk freely with everyone else—great for teamwork and satisfaction!',
    },
  },
  {
    week: 10,
    part: 3,
    title: 'Leadership Theories & Styles',
    shortTitle: 'Leadership',
    ref: 'Robbins Ch. 11 · Week 10',
    accent: '#047857',
    topics: ['Trait & behavioural theories', 'Fiedler & Situational (SLII)', 'Transformational vs. Transactional', 'Ethical, authentic & servant leaders'],
    analogyTitle: 'Think of Coaching Different Players',
    analogy: 'A brand-new 10-year-old beginner needs clear instructions (“Directing”). A growing teen needs encouragement (“Coaching” / “Supporting”). A veteran captain can run the game independently (“Delegating”). Great leaders don’t use one robotic style—they match the moment AND inspire people to care about the shared mission!',
    memoryHook: '4 I’s of Transformational Leaders: Idealised influence, Inspirational motivation, Intellectual stimulation, Individualised consideration.',
    terms: [
      { term: 'Ohio State / Michigan', def: 'Two core behaviours: Task focus (Initiating Structure / Production) vs. People focus (Consideration / Employee).' },
      { term: 'Fiedler’s LPC Model', def: 'Matches fixed leader style (Task vs. Relationship) to situational control (High/Low = Task; Moderate = Relationship).' },
      { term: 'Transactional vs. Transformational', def: 'Transactional trades rewards for work. Transformational inspires vision and extraordinary effort.' },
      { term: 'Servant & Authentic Leaders', def: 'Authentic leaders act true to their values; Servant leaders put followers’ growth first.' },
    ],
    visualType: 'leadership',
    quiz: {
      q: 'In the Situational Leadership (SLII) model, which style best fits an “enthusiastic beginner” (high commitment, low skill)?',
      options: ['Delegating (low task, low relationship)', 'Directing (high task, low relationship)', 'Supporting (low task, high relationship)'],
      answer: 1,
      explain: 'An enthusiastic beginner already has high motivation—they just need clear step-by-step guidance (Directing)!',
    },
  },
  {
    week: 11,
    part: 3,
    title: 'Power & Politics',
    shortTitle: 'Power & Politics',
    ref: 'Robbins Ch. 12 · Week 11',
    accent: '#15803d',
    topics: ['Formal vs. Personal power bases', 'Dependence postulate (I-S-N)', '9 influence / power tactics', 'Managing organisational politics'],
    analogyTitle: 'Think of Owning the Only Water Bottle in a Desert',
    analogy: 'Power isn’t just having a boss title! If you’re the only person who knows how to fix a critical machine, everyone depends on you—that’s Expert Power. And remember the secret rule: **Formal** power comes from your chair; **Personal** power (Expert & Referent) travels with YOU everywhere!',
    memoryHook: 'Dependence = I · S · N (Important + Scarce + Non-substitutable).',
    terms: [
      { term: '3 Formal Power Bases', def: 'Coercive (fear), Reward (benefits), Legitimate (official title/chair).' },
      { term: '2 Personal Power Bases', def: 'Expert (special skill/knowledge) and Referent (respect & admiration). Research shows these work best!' },
      { term: 'Power Tactics', def: 'Soft tactics (rational persuasion, inspirational appeal, consultation) beat hard tactics (pressure).' },
      { term: 'Impression Management', def: 'Shaping how others see you. Polite modesty beats loud self-promotion at work.' },
    ],
    visualType: 'power',
    quiz: {
      q: 'Which two bases of power are research-proven to produce the HIGHEST satisfaction and commitment?',
      options: ['Coercive & Legitimate', 'Expert & Referent', 'Reward & Coercive'],
      answer: 1,
      explain: 'Personal power bases (Expert skill + Referent respect) inspire genuine commitment, whereas Coercive power often backfires.',
    },
  },
  {
    week: 12,
    part: 3,
    title: 'Conflict & Negotiation',
    shortTitle: 'Conflict',
    ref: 'Robbins Ch. 13 · Week 12',
    accent: '#0f766e',
    topics: ['Functional vs. dysfunctional conflict', '5-stage conflict process', '5 conflict-handling styles', 'Distributive vs. Integrative bargaining'],
    analogyTitle: 'The Famous Story of Two Sisters & One Orange',
    analogy: 'Two sisters fight over one orange. A “compromise” cuts it in half—both get only half! But an **Integrative (Win–Win)** negotiator asks *WHY*: one sister wants the juice, the other wants the peel to bake a cake! So one gets 100% of the juice and the other gets 100% of the peel. Boom—win–win!',
    memoryHook: 'Ask WHY (Interests), not just WHAT (Positions) — that turns a fixed pie into a bigger pie!',
    terms: [
      { term: 'Task vs. Relationship Conflict', def: 'Moderate task conflict (ideas) can boost creativity. Relationship conflict (personal anger) almost always hurts.' },
      { term: '5 Conflict Styles', def: 'Competing, Collaborating (win–win), Compromising (split), Avoiding, Accommodating (give in).' },
      { term: 'BATNA', def: 'Best Alternative To a Negotiated Agreement — your backup plan if you walk away from the table.' },
      { term: 'Third-Party Roles', def: 'Mediator (helps talk), Arbitrator (decides the winner), Conciliator (trusted communication bridge).' },
    ],
    visualType: 'conflict',
    quiz: {
      q: 'In the Thomas–Kilmann conflict grid, which style is BOTH High Assertiveness AND High Cooperativeness?',
      options: ['Competing', 'Collaborating', 'Compromising'],
      answer: 1,
      explain: 'Collaborating seeks to fully satisfy BOTH sides (true win–win), unlike Competing (win–lose) or Compromising (half–half).',
    },
  },
  {
    week: 13,
    part: 4,
    title: 'Foundations of Organisational Structure',
    shortTitle: 'Structure',
    ref: 'Robbins Ch. 14 · Week 13',
    accent: '#b88e28',
    topics: ['7 design elements', 'Span of control & hierarchy', 'Simple, Bureaucracy, Matrix & Virtual', 'Mechanistic vs. Organic models'],
    analogyTitle: 'Think of an Architecture Blueprint',
    analogy: 'A school, a hospital, and a movie crew all need different blueprints. A bank needs strict rules & layers (**Mechanistic** — predictable & efficient). A creative startup needs open teams & freedom (**Organic** — fast & innovative). Wide span of control saves tons of manager layers!',
    memoryHook: 'Wider Span = Fewer Layers = Lower Cost (e.g., 4,096 workers need 1,365 managers at span 4, vs. only 585 at span 8!).',
    terms: [
      { term: '7 Key Elements', def: 'Work specialisation, departmentalisation, chain of command, span of control, centralisation, formalisation, boundary spanning.' },
      { term: 'Matrix Structure', def: 'Dual bosses (functional + project manager). Flexible, but breaks “unity of command.”' },
      { term: 'Virtual Organisation', def: 'A tiny core team that outsources almost everything else (“why own when you can rent?”).' },
      { term: 'Mechanistic vs. Organic', def: 'Mechanistic = tall, strict rules, centralised. Organic = flat, loose rules, team-based.' },
    ],
    visualType: 'span',
    quiz: {
      q: 'Which organisational structure intentionally breaks the “unity of command” rule by giving employees two bosses?',
      options: ['Simple structure', 'Bureaucracy', 'Matrix structure'],
      answer: 2,
      explain: 'A Matrix structure combines functional and product lines, so team members report to both a functional head and a project manager.',
    },
  },
  {
    week: 14,
    part: 4,
    title: 'Organisational Culture',
    shortTitle: 'Culture',
    ref: 'Robbins Ch. 15 · Week 14',
    accent: '#a16207',
    topics: ['What is culture (Schein’s 3 layers)', 'Clan, Adhocracy, Hierarchy, Market', 'Socialisation (3 stages)', 'Stories, rituals, symbols & language'],
    analogyTitle: 'Think of a Family’s Invisible Vibe',
    analogy: 'When you walk into a friend’s house, you immediately feel the vibe—warm & chatty, or strict & quiet. That’s Culture: “the way we do things around here!” You first spot what’s on the surface (logos, dress, stories), then learn the spoken values, and slowly absorb the deep unspoken beliefs.',
    memoryHook: '3 Socialisation Steps: Pre-arrival (before joining) → Encounter (reality check) → Metamorphosis (settled in!).',
    terms: [
      { term: 'Schein’s 3 Layers', def: '1. Artefacts (visible) → 2. Espoused Values (what we say) → 3. Basic Assumptions (deep beliefs).' },
      { term: 'Competing Values (4 Types)', def: 'Clan (family/together), Adhocracy (creative/new), Hierarchy (rules/right), Market (results/fast).' },
      { term: 'Culture vs. Climate', def: 'Culture = deep lasting personality. Climate = today’s shared mood/temperature at work.' },
      { term: '4 Ways Employees Learn', def: 'Stories (founder myths), Rituals (celebrations), Symbols (office perks/dress), Language (jargon/acronyms).' },
    ],
    visualType: 'schein',
    quiz: {
      q: 'In Edgar Schein’s pyramid of organisational culture, which layer is the HARDEST to change?',
      options: ['Artefacts (dress codes, logos)', 'Espoused values (mission statements)', 'Basic assumptions (deep unspoken beliefs)'],
      answer: 2,
      explain: 'Basic assumptions sit at the bottom—they are taken-for-granted unconscious beliefs built over years, making them the toughest to shift.',
    },
  },
  {
    week: 15,
    part: 4,
    title: 'Organisational Change & Development',
    shortTitle: 'Change & OD',
    ref: 'Robbins Ch. 16 · Week 15',
    accent: '#ca8a04',
    topics: ['Internal & PESTEL forces', 'Resistance to change & tactics', 'Lewin’s 3-Step & Positive Model', 'Organisational Development (OD)'],
    analogyTitle: 'Think of Reshaping an Ice Cube',
    analogy: 'If you try to hammer a frozen square ice cube into a circle, it cracks! You have to **Unfreeze** it first (show why change is needed), **Move/Shape** it into the new form, then **Refreeze** it so it holds its shape permanently—instead of snapping back like a rubber band!',
    memoryHook: 'Lewin’s 3 Steps: Unfreeze → Move → Refreeze. Appreciative Inquiry = 4 Ds (Discovery, Dreaming, Design, Destiny).',
    terms: [
      { term: 'PESTEL Forces', def: 'External triggers: Political, Economic, Socio-cultural, Technological, Environmental, Legal.' },
      { term: 'Driving vs. Restraining Forces', def: 'Driving forces push change forward; Restraining forces pull back to the status quo.' },
      { term: 'Overcoming Resistance', def: 'Education & communication, participation, support, trust, fairness (save coercion for last!).' },
      { term: 'Organisational Development', def: 'Planned system-wide improvements using behavioural science (e.g., team building, coaching, intergroup work).' },
    ],
    visualType: 'lewin',
    quiz: {
      q: 'In Lewin’s 3-step change model, why is the final “Refreezing” step essential?',
      options: ['To stop all future ideas forever', 'To stabilise the new state so people don’t snap back to old habits', 'To punish employees who resisted'],
      answer: 1,
      explain: 'Without refreezing (updating norms, rewards, and rules), behaviour acts like a stretched elastic band and snaps back to the old habit!',
    },
  },
  {
    week: 16,
    part: 4,
    title: 'Contemporary Issues in OB',
    shortTitle: 'Modern OB',
    ref: 'Robbins Ch. 2, 1, 6 & 16 · Week 16',
    accent: '#b45309',
    topics: ['Surface vs. deep-level diversity', 'Work–life balance & well-being', '3 ethical decision criteria', 'Corporate Social Responsibility (CSR)'],
    analogyTitle: 'Think of an Iceberg of Diversity',
    analogy: 'What you see on the surface (age, gender, appearance) is just the tip of the iceberg. As classmates or teammates get to know each other deeply, **deep-level diversity** (shared values, kindness, work ethic) matters way more! And modern companies are judged on the **Triple Bottom Line**: People, Planet & Profit.',
    memoryHook: '3 Ethical Lenses: Utilitarianism (greatest good), Rights (basic freedoms), Justice (fair rules).',
    terms: [
      { term: 'Surface vs. Deep Diversity', def: 'Surface = visible traits (age, gender, race). Deep = values, personality & thinking styles.' },
      { term: 'Stereotype Threat', def: 'Worrying you’ll confirm a negative label about your group—drains focus and performance.' },
      { term: 'Work–Life Balance', def: 'Setting healthy boundaries against “always-on” emails, burnout, and sleep deprivation.' },
      { term: 'CSR (Triple Bottom Line)', def: 'Voluntarily helping society & the environment beyond what the law forces: People, Planet, Revenue.' },
    ],
    visualType: 'triple',
    quiz: {
      q: 'Which ethical decision criterion focuses on protecting whistle-blowers, privacy, and free speech?',
      options: ['Utilitarianism', 'Rights criterion', 'Justice criterion'],
      answer: 1,
      explain: 'The Rights criterion protects fundamental individual rights such as privacy, due process, and free speech (including whistle-blowers).',
    },
  },
];

// =========================================================================
// EXPLAIN LIKE I'M 10 — ONE-LOOK VISUAL STORYBOARDS (WEEKS 1–16)
// =========================================================================
const OB_ELI10 = {
  "1": {
    "emoji": "🧊",
    "tag": "The Iceberg Story",
    "steps": [
      [
        "👀",
        "Look above water",
        "You see the school sign, uniform, and timetable."
      ],
      [
        "🌊",
        "Dive under water",
        "You find friendships, rumors, stress, and who helps whom."
      ],
      [
        "🎯",
        "That’s OB!",
        "Studying what happens under the surface to make life better."
      ]
    ],
    "office": "Companies spend big money on logos and rules, yet team success depends on attitudes, trust, and daily habits beneath the surface.",
    "cheat": "OB = Understanding the hidden human side of work so people and organizations both win."
  },
  "2": {
    "emoji": "🍲",
    "tag": "The 4-Ingredient Soup",
    "steps": [
      [
        "🧠",
        "Psychology",
        "Reads ONE kid’s feelings and habits."
      ],
      [
        "🤝",
        "Social Psych & Sociology",
        "Reads how the playground group talks and clicks."
      ],
      [
        "🌍",
        "Anthropology",
        "Reads the school’s traditions and festivals."
      ]
    ],
    "office": "Managers mix all four sciences, and evolve from Autocratic ('Do as I say!') to Collegial ('We’re partners building together').",
    "cheat": "4 sciences feed OB; 4 models climb from Obedience → Money → Support → Partnership."
  },
  "3": {
    "emoji": "🎮",
    "tag": "Your Character Stats",
    "steps": [
      [
        "⚙️",
        "Personality = Stats",
        "Like in a game: curious, neat, shy, or calm."
      ],
      [
        "🧭",
        "Values = Rules",
        "What you refuse to break (like honesty or fairness)."
      ],
      [
        "🧩",
        "Best Fit",
        "Put a super-organized kid in charge of the checklist!"
      ]
    ],
    "office": "Managers match Big Five (OCEAN) traits and core values to the right roles so work feels natural instead of forced.",
    "cheat": "Personality = how you naturally act; Values = what you care about most (Conscientiousness predicts performance best!)."
  },
  "4": {
    "emoji": "📷",
    "tag": "The Mind Camera",
    "steps": [
      [
        "🎬",
        "Event Happens",
        "Your friend doesn’t wave back at lunch."
      ],
      [
        "🕶️",
        "Mind Filter",
        "One kid thinks 'He’s mad at me!' Another thinks 'He’s sleepy.'"
      ],
      [
        "🔍",
        "Check the Clues",
        "Only mad at you? Usually personal. Missed everyone? Just tired!"
      ]
    ],
    "office": "Biases like Halo Effect distort hiring and reviews. Kelley’s Attribution checks Distinctiveness, Consensus, and Consistency before blaming anyone.",
    "cheat": "Perception filters reality — check 3 clues (Distinctiveness, Consensus, Consistency) before judging!"
  },
  "5": {
    "emoji": "🌦️",
    "tag": "Feelings Are Weather",
    "steps": [
      [
        "⚡",
        "Emotion = Lightning",
        "Fast & sharp: shouting 'Yay!' when you score a goal."
      ],
      [
        "🌤️",
        "Mood = Afternoon Sky",
        "Slower & softer: feeling chill all Saturday morning."
      ],
      [
        "🌍",
        "Attitude = Climate",
        "Long-term view: 'I genuinely love going to this school.'"
      ]
    ],
    "office": "High Emotional Intelligence (EI) keeps cool under pressure, while moderate stress sharpens focus and overload causes burnout.",
    "cheat": "Emotion (flash) → Mood (weather) → Attitude (climate). Best performance lives in the middle of the Stress U-curve!"
  },
  "6": {
    "emoji": "🪜",
    "tag": "The Broken AC Lesson",
    "steps": [
      [
        "🥵",
        "AC Breaks",
        "Nobody studies — everyone just complains about heat."
      ],
      [
        "❄️",
        "AC Fixed",
        "Complaints stop, but nobody jumps up excited yet!"
      ],
      [
        "🏆",
        "Teacher Praises You",
        "Boom! Now you feel proud and WANT to do even better."
      ]
    ],
    "office": "Fixing salary and safety (Hygiene) stops complaints. Recognition, growth, and meaningful work (Motivators) spark real passion.",
    "cheat": "Maslow climbs Needs; Herzberg splits Hygiene (stops complaints) vs. Motivators (sparks passion)."
  },
  "7": {
    "emoji": "⛓️",
    "tag": "The 3-Link Bicycle Chain",
    "steps": [
      [
        "🦵",
        "Link 1: Expectancy",
        "'If I practice hard, will I actually ride better?'"
      ],
      [
        "🏁",
        "Link 2: Instrumentality",
        "'If I win the race, will I actually get the prize?'"
      ],
      [
        "🎁",
        "Link 3: Valence",
        "'Do I even LIKE the prize (e.g., chocolate vs. broccoli)?'"
      ]
    ],
    "office": "Because Motivation = E × I × V, if employees think rewards are unfair or don’t care about the reward, total drive drops to ZERO.",
    "cheat": "M = E × I × V. If any single link hits zero, the whole motivation chain snaps!"
  },
  "8": {
    "emoji": "🚣",
    "tag": "Elevator vs. Rowing Boat",
    "steps": [
      [
        "🛗",
        "Group = Elevator",
        "5 strangers standing together going up — zero teamwork needed."
      ],
      [
        "🌊",
        "Storming Splash",
        "Put them in a boat and they argue over who steers first!"
      ],
      [
        "🚣",
        "Performing Team",
        "Once they find a rhythm, one team beats five solo rowers."
      ]
    ],
    "office": "Tuckman shows almost every team goes Forming → Storming → Norming → Performing → Adjourning before hitting synergy.",
    "cheat": "Conflict in Storming is normal — resolve roles in Norming to unlock peak Performing!"
  },
  "9": {
    "emoji": "📻",
    "tag": "The Whisper Game",
    "steps": [
      [
        "🗣️",
        "Original Message",
        "'Meet at 4 PM with two blue markers.'"
      ],
      [
        "📡",
        "Static / Noise",
        "Filtering, loud emotions, and weird jargon twist the words."
      ],
      [
        "❓",
        "What Lands",
        "'Meet at 5 PM with a blue box?' Always ask for a repeat!"
      ]
    ],
    "office": "Good communication isn’t about sending fast emails — it’s verifying the receiver understood the exact meaning after surviving noise.",
    "cheat": "Message sent ≠ Message received. Feedback loops kill filtering, overload, and jargon!"
  },
  "10": {
    "emoji": "🧭",
    "tag": "Task vs. Hearts",
    "steps": [
      [
        "📋",
        "Only Tasks (9,1)",
        "Strict coach yells nonstop — kids score, then quit in tears."
      ],
      [
        "🧸",
        "Only Hearts (1,9)",
        "Super sweet coach brings snacks — everyone smiles, loses every match."
      ],
      [
        "🏆",
        "Both High (9,9)",
        "Coach cares about kids AND pushes high standards — champions!"
      ]
    ],
    "office": "Leadership shifted from born traits → behaviors (Blake & Mouton Grid) → adapting to situations → inspiring purpose (Transformational).",
    "cheat": "Best leaders score high on BOTH production (9) and people (9) — Team Management!"
  },
  "11": {
    "emoji": "🪑",
    "tag": "Your Chair vs. You",
    "steps": [
      [
        "🪑",
        "Chair Power",
        "Monitor badge lets you say 'Sit down!' — works only while wearing it."
      ],
      [
        "🧠",
        "Brain Power (Expert)",
        "Everyone asks YOU because you actually know how to solve it."
      ],
      [
        "❤️",
        "Heart Power (Referent)",
        "Kids follow you even without a badge because they admire you."
      ]
    ],
    "office": "Formal power (Legitimate, Reward, Coercive) gets compliance; Personal power (Expert, Referent) earns genuine commitment.",
    "cheat": "Formal power = your chair (compliance). Personal power = your skill & character (commitment)."
  },
  "12": {
    "emoji": "🍕",
    "tag": "Two Ways to Share Pizza",
    "steps": [
      [
        "😤",
        "Fixed Pie",
        "You grab 5 slices so I only get 3 — we fight and stay mad."
      ],
      [
        "🤔",
        "Ask Why",
        "Wait: you only love the crust, and I only love the toppings!"
      ],
      [
        "🍕",
        "Bigger Pie (Win-Win)",
        "Collaborating finds creative answers where BOTH walk away happy."
      ]
    ],
    "office": "Distributive bargaining splits one fixed pie. Integrative bargaining expands the pie for long-term trust and value.",
    "cheat": "Distributive = fight over slices; Integrative = bake a bigger pizza together!"
  },
  "13": {
    "emoji": "🦴",
    "tag": "The Organization Skeleton",
    "steps": [
      [
        "🏠",
        "Simple (Small Club)",
        "One captain directs 5 friends — super fast, zero paperwork."
      ],
      [
        "🏛️",
        "Bureaucracy (Big School)",
        "Clear rules, departments, and principal → reliable at giant scale."
      ],
      [
        "🕸️",
        "Matrix (Dual Boss)",
        "You report to BOTH your class teacher AND the science-fair coach!"
      ]
    ],
    "office": "Structure defines division of work, chain of command, span of control, centralization, and formalization.",
    "cheat": "Pick the skeleton to fit the size: Simple (fast) · Bureaucracy (stable) · Matrix (flexible)."
  },
  "14": {
    "emoji": "🧅",
    "tag": "The Culture Onion",
    "steps": [
      [
        "👕",
        "Skin (Artifacts)",
        "What you see on day one: bright walls, hoodies, loud cheers."
      ],
      [
        "📜",
        "Middle (Values)",
        "What the poster on the wall says: 'Be Kind & Curious.'"
      ],
      [
        "❤️",
        "Core (Assumptions)",
        "The unwritten belief everyone follows even when nobody checks."
      ]
    ],
    "office": "New hires absorb culture fast through founder stories, weekly rituals, office symbols, and insider language.",
    "cheat": "Culture = 'how we really act when no boss is watching' (Artifacts → Values → Assumptions)."
  },
  "15": {
    "emoji": "🧊",
    "tag": "Molding an Ice Cube",
    "steps": [
      [
        "🔥",
        "1. Unfreeze",
        "You can’t reshape a solid block — first melt the old habit!"
      ],
      [
        "💧",
        "2. Move / Change",
        "Pour the water into the new star-shaped mold (train & coach)."
      ],
      [
        "❄️",
        "3. Refreeze",
        "Put it back in the freezer so the new shape sticks permanently."
      ]
    ],
    "office": "Change succeeds when you boost Driving forces (vision, tech) and shrink Restraining forces (fear, habit) in Lewin’s Force Field.",
    "cheat": "Unfreeze → Change → Refreeze. Lower fear (restraining forces) before pushing harder!"
  },
  "16": {
    "emoji": "🌍",
    "tag": "The Modern Playground",
    "steps": [
      [
        "🎨",
        "Diversity",
        "Different faces (surface) + different ideas & strengths (deep)."
      ],
      [
        "⚖️",
        "Work-Life Balance",
        "Play hard, rest well — nobody wins when they burn out."
      ],
      [
        "🏛️",
        "CSR Pyramid",
        "Make money fairly, obey rules, do what’s right, help your city!"
      ]
    ],
    "office": "Today’s top organizations balance inclusion, mental well-being, ethics, and Carroll’s 4-layer CSR responsibility.",
    "cheat": "Modern OB = Include everyone (Diversity) + Protect rest (Balance) + Do good (Ethics & CSR)."
  }
};
