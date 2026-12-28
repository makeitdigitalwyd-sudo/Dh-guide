// DH GUIDE — AL-HIKAM AL-ATA'IYYA (SUBJ-04)
// Reference: hikam.pdf — al-Manh al-Qudsiyya, al-Sharqawi's commentary
// on Ibn Ata Allah al-Iskandari (658-709H), hikam 1-40 + letter + munajat.
// Arabic sayings are brief attributed quotes; explanations are original
// ELI10 summaries. Sufi concepts are presented as the book's teaching.
const HIKAM_PARTS = [
 {
  "id": 1,
  "title": "Lean on Allah",
  "lessons": [
   1,
   2,
   3,
   4
  ],
  "color": "#6d28d9",
  "icon": "🤲",
  "blurb": "Hikam 1–10 · Reliance & sincerity"
 },
 {
  "id": 2,
  "title": "Awaken the Heart",
  "lessons": [
   5,
   6,
   7,
   8
  ],
  "color": "#b88e28",
  "icon": "❤️",
  "blurb": "Hikam 11–20 · Watchfulness & gratitude"
 },
 {
  "id": 3,
  "title": "Adab & Light",
  "lessons": [
   9,
   10,
   11,
   12
  ],
  "color": "#059669",
  "icon": "🌤️",
  "blurb": "Hikam 21–30 · Manners & trials"
 },
 {
  "id": 4,
  "title": "Stay, Serve, Love",
  "lessons": [
   13,
   14,
   15,
   16
  ],
  "color": "#e0245e",
  "icon": "💛",
  "blurb": "Hikam 31–40 · Letter & Munajat"
 }
];
const HIKAM_LESSONS = [
 {
  "lesson": 1,
  "part": 1,
  "title": "Lean, Don't Carry",
  "emoji": "🤲",
  "accent": "#6d28d9",
  "ref": "Hikam 1, 2, 3 · al-Sharqawi commentary",
  "bigQuestion": "Who are you really leaning on?",
  "eli10": "Do the deed, but lean on Allah — not on your deed.",
  "picture": "A child walks holding his father's hand. His steps are real; the strength is the hand.",
  "sayings": [
   {
    "n": 1,
    "ar": "مِنْ عَلَامَاتِ الِاعْتِمَادِ عَلَى الْعَمَلِ نُقْصَانُ الرَّجَاءِ عِنْدَ وُجُودِ الزَّلَلِ",
    "mean": "If a slip kills your hope, you were leaning on your deeds."
   },
   {
    "n": 2,
    "ar": "إِرَادَتُكَ التَّجْرِيدَ مَعَ إِقَامَةِ اللهِ إِيَّاكَ فِي الْأَسْبَابِ مِنَ الشَّهْوَةِ الْخَفِيَّةِ",
    "mean": "Wanting to leave your post for 'spirituality' can be a hidden desire."
   },
   {
    "n": 3,
    "ar": "أَرِحْ نَفْسَكَ مِنَ التَّدْبِيرِ، فَمَا قَامَ بِهِ غَيْرُكَ عَنْكَ لَا تَقُمْ بِهِ لِنَفْسِكَ",
    "mean": "Rest from managing what Allah already manages for you."
   }
  ],
  "steps": [
   [
    "Do the deed",
    "Pray, study, work — fully."
   ],
   [
    "Lean on Him",
    "Hope stays even after a slip."
   ],
   [
    "Stay at your post",
    "Serve where Allah placed you."
   ]
  ],
  "terms": [
   [
    "I‘timād",
    "Leaning / reliance."
   ],
   [
    "Tajrīd",
    "Leaving worldly means."
   ],
   [
    "Asbāb",
    "The means Allah placed you in."
   ]
  ],
  "lab": {
   "title": "Which hand?",
   "choices": [
    {
     "emoji": "✋",
     "label": "My deeds hold me",
     "verdict": "A slip shakes everything. The book calls this leaning on deeds.",
     "good": false
    },
    {
     "emoji": "🤲",
     "label": "Allah holds me",
     "verdict": "Hope stays after a slip. Deeds are done, reliance is on Him.",
     "good": true
    },
    {
     "emoji": "🚪",
     "label": "Leave my post to be spiritual",
     "verdict": "Hikma 2 warns: this can be a hidden desire.",
     "good": false
    }
   ]
  },
  "quiz": {
   "q": "After a slip, your hope collapses. Hikma 1 says…",
   "options": [
    "You leaned on deeds",
    "Pray more loudly",
    "Give up"
   ],
   "answer": 0,
   "explain": "Hope that dies at a slip was resting on deeds, not on Allah."
  },
  "cheat": "Deeds in hand, heart on Allah."
 },
 {
  "lesson": 2,
  "part": 1,
  "title": "Given, Not Grabbed",
  "emoji": "🎁",
  "accent": "#7c3aed",
  "ref": "Hikam 4, 5, 6 · al-Sharqawi commentary",
  "bigQuestion": "Why is the gift late?",
  "eli10": "What Allah guaranteed, don't chase. What He asks of you, don't delay.",
  "picture": "A father already promised dinner. The child need not beg for it — he should wash his hands.",
  "sayings": [
   {
    "n": 4,
    "ar": "اجْتِهَادُكَ فِيمَا ضُمِنَ لَكَ وَتَقْصِيرُكَ فِيمَا طُلِبَ مِنْكَ دَلِيلٌ عَلَى انْطِمَاسِ الْبَصِيرَةِ مِنْكَ",
    "mean": "Striving for the guaranteed, neglecting the asked — blind insight."
   },
   {
    "n": 5,
    "ar": "لَا يَكُنْ تَأَخُّرُ أَمَدِ الْعَطَاءِ مَعَ الْإِلْحَاحِ فِي الدُّعَاءِ مُوجِبًا لِيَأْسِكَ",
    "mean": "A delayed gift, despite much dua, is no reason to despair."
   },
   {
    "n": 6,
    "ar": "الْأَعْمَالُ صُوَرٌ قَائِمَةٌ، وَأَرْوَاحُهَا وُجُودُ سِرِّ الْإِخْلَاصِ فِيهَا",
    "mean": "Deeds are bodies; sincerity is their soul."
   }
  ],
  "steps": [
   [
    "Guaranteed = calm",
    "Provision is promised."
   ],
   [
    "Asked = hurry",
    "Worship is your job."
   ],
   [
    "Sincere = alive",
    "No soul, no life in the deed."
   ]
  ],
  "terms": [
   [
    "Baṣīra",
    "Inner insight."
   ],
   [
    "Ikhlāṣ",
    "Sincerity — for Allah alone."
   ],
   [
    "‘Aṭā’",
    "Allah's giving."
   ]
  ],
  "lab": {
   "title": "Body or soul?",
   "choices": [
    {
     "emoji": "🗿",
     "label": "Deed without sincerity",
     "verdict": "A body with no soul — form only.",
     "good": false
    },
    {
     "emoji": "💛",
     "label": "Deed with sincerity",
     "verdict": "Alive. This is what the book praises.",
     "good": true
    },
    {
     "emoji": "⏰",
     "label": "Dua answered late",
     "verdict": "Not rejection. He gives in the time He chooses.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "The gift is delayed despite dua. Hikma 5 says…",
   "options": [
    "Despair",
    "He guarantees response, in His time",
    "Stop dua"
   ],
   "answer": 1,
   "explain": "He promised response — not your timetable."
  },
  "cheat": "Calm for provision, hurry for worship."
 },
 {
  "lesson": 3,
  "part": 1,
  "title": "Bury the Seed",
  "emoji": "🌱",
  "accent": "#059669",
  "ref": "Hikam 7, 8 · al-Sharqawi commentary",
  "bigQuestion": "Why does nothing grow?",
  "eli10": "Bury your ego like a seed. What is buried grows; what is displayed withers.",
  "picture": "A seed on the table never becomes a tree. Underground, unseen, it grows.",
  "sayings": [
   {
    "n": 7,
    "ar": "ادْفِنْ وُجُودَكَ فِي أَرْضِ الْخُمُولِ، فَمَا نَبَتَ مِمَّا لَمْ يُدْفَنْ لَا يَتِمُّ نَتَاجُهُ",
    "mean": "Bury your existence in obscurity; unburied seeds don't complete growth."
   },
   {
    "n": 8,
    "ar": "كَيْفَ يُشْرِقُ قَلْبٌ صُوَرُ الْأَكْوَانِ مُنْطَبِعَةٌ فِي مِرْآتِهِ؟",
    "mean": "How can a heart shine while creation's images fill its mirror?"
   }
  ],
  "steps": [
   [
    "Bury the ego",
    "No showing off."
   ],
   [
    "Clean the mirror",
    "Empty the heart of images."
   ],
   [
    "Light enters",
    "A clear mirror reflects light."
   ]
  ],
  "terms": [
   [
    "Khumūl",
    "Obscurity, being unseen."
   ],
   [
    "Akwān",
    "Created things."
   ],
   [
    "Mir’āt al-qalb",
    "The heart's mirror."
   ]
  ],
  "lab": {
   "title": "Seed on table?",
   "choices": [
    {
     "emoji": "🍽️",
     "label": "Seed displayed",
     "verdict": "Seen by all, grows nothing.",
     "good": false
    },
    {
     "emoji": "🌱",
     "label": "Seed buried",
     "verdict": "Unseen — and it becomes a tree.",
     "good": true
    },
    {
     "emoji": "🪞",
     "label": "Mirror full of images",
     "verdict": "No room for light to reflect.",
     "good": false
    }
   ]
  },
  "quiz": {
   "q": "Why bury the seed (hikma 7)?",
   "options": [
    "To hide from people",
    "Growth needs obscurity",
    "Seeds fear light"
   ],
   "answer": 1,
   "explain": "What is not buried does not complete its growth."
  },
  "cheat": "Buried seed, shining mirror."
 },
 {
  "lesson": 4,
  "part": 1,
  "title": "Stay Where Placed",
  "emoji": "🧭",
  "accent": "#0891b2",
  "ref": "Hikam 9, 10 · al-Sharqawi commentary",
  "bigQuestion": "Should I change my state?",
  "eli10": "Don't beg to leave the state Allah placed you in. Bloom there.",
  "picture": "A tree doesn't beg to move gardens. It fruits where it is planted.",
  "sayings": [
   {
    "n": 9,
    "ar": "مَا نَفَعَ الْقَلْبَ شَيْءٌ مِثْلُ عُزْلَةٍ يَدْخُلُ بِهَا مَيْدَانَ فِكْرَةٍ",
    "mean": "Nothing benefits the heart like solitude that opens reflection."
   },
   {
    "n": 10,
    "ar": "لَا تَطْلُبْ مِنْهُ أَنْ يُخْرِجَكَ مِنْ حَالَةٍ لِيَسْتَعْمِلَكَ فِيمَا سِوَاهَا",
    "mean": "Don't ask Him to move you to another state to use you there."
   }
  ],
  "steps": [
   [
    "Quiet time",
    "Solitude for reflection."
   ],
   [
    "Stay planted",
    "Serve in your state."
   ],
   [
    "He moves you",
    "If He wills, He transfers you."
   ]
  ],
  "terms": [
   [
    "‘Uzla",
    "Solitude."
   ],
   [
    "Ḥāl",
    "Your present state."
   ],
   [
    "Fikra",
    "Reflection."
   ]
  ],
  "lab": {
   "title": "Move or bloom?",
   "choices": [
    {
     "emoji": "🏃",
     "label": "Beg for a new state",
     "verdict": "Hikma 10: don't ask to be moved.",
     "good": false
    },
    {
     "emoji": "🌳",
     "label": "Bloom where planted",
     "verdict": "Faithful service in your state.",
     "good": true
    },
    {
     "emoji": "🤫",
     "label": "Quiet reflection",
     "verdict": "Hikma 9: solitude that opens thought.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "Hikma 10 teaches…",
   "options": [
    "Always seek change",
    "Serve in your present state",
    "Never work"
   ],
   "answer": 1,
   "explain": "If He wanted you elsewhere, He would move you."
  },
  "cheat": "Bloom where planted."
 },
 {
  "lesson": 5,
  "part": 2,
  "title": "Wait for the Empty Hour",
  "emoji": "⏳",
  "accent": "#b88e28",
  "ref": "Hikam 11, 12, 13 · al-Sharqawi commentary",
  "bigQuestion": "When will my heart be free?",
  "eli10": "Don't wait for a free hour to turn to Allah. Turn now; He frees the heart.",
  "picture": "You don't wait for the rain to stop to open the umbrella. You open it in the rain.",
  "sayings": [
   {
    "n": 11,
    "ar": "لَا تَتَرَقَّبْ فُرُوغَ الْأَغْيَارِ، فَإِنَّ ذَلِكَ يَقْطَعُكَ عَنْ وُجُودِ الْمُرَاقَبَةِ لَهُ فِيمَا هُوَ مُقِيمُكَ فِيهِ",
    "mean": "Don't await others' absence; it cuts you from watchfulness where you are."
   },
   {
    "n": 12,
    "ar": "لَا تَسْتَغْرِبْ وُقُوعَ الْأَكْدَارِ مَا دُمْتَ فِي هَذِهِ الدَّارِ",
    "mean": "Don't be shocked by troubles while in this world."
   },
   {
    "n": 13,
    "ar": "مَا تَوَقَّفَ مَطْلَبٌ أَنْتَ طَالِبُهُ بِرَبِّكَ، وَلَا تَيَسَّرَ مَطْلَبٌ أَنْتَ طَالِبُهُ بِنَفْسِكَ",
    "mean": "What you seek through your Lord doesn't stall; through yourself, it doesn't ease."
   }
  ],
  "steps": [
   [
    "Turn now",
    "No waiting for perfect quiet."
   ],
   [
    "Expect dust",
    "This world has troubles."
   ],
   [
    "Seek through Him",
    "Not through the ego."
   ]
  ],
  "terms": [
   [
    "Aghyār",
    "Others / distractions."
   ],
   [
    "Aqdār",
    "Troubles, murkiness."
   ],
   [
    "Murāqaba",
    "Watchfulness of Allah."
   ]
  ],
  "lab": {
   "title": "Rain check?",
   "choices": [
    {
     "emoji": "☂️",
     "label": "Wait for perfect quiet",
     "verdict": "The wait itself cuts you off.",
     "good": false
    },
    {
     "emoji": "🌧️",
     "label": "Turn to Him in the noise",
     "verdict": "Watchfulness where you stand.",
     "good": true
    },
    {
     "emoji": "😲",
     "label": "Shocked by trouble",
     "verdict": "This house was never promised clean.",
     "good": false
    }
   ]
  },
  "quiz": {
   "q": "Seeking through your Lord (hikma 13)…",
   "options": [
    "Stalls",
    "Does not stall",
    "Is forbidden"
   ],
   "answer": 1,
   "explain": "What is sought by Him is not blocked."
  },
  "cheat": "Turn now, not later."
 },
 {
  "lesson": 6,
  "part": 2,
  "title": "Begin With Him",
  "emoji": "🌅",
  "accent": "#d97706",
  "ref": "Hikam 14, 15 · al-Sharqawi commentary",
  "bigQuestion": "How do I finish well?",
  "eli10": "A good ending grows from returning to Allah at the beginning.",
  "picture": "A traveller who checks the compass at the start doesn't get lost at the end.",
  "sayings": [
   {
    "n": 14,
    "ar": "مِنْ عَلَامَاتِ النَّجَاحِ فِي النِّهَايَاتِ الرُّجُوعُ إِلَى اللهِ فِي الْبِدَايَاتِ",
    "mean": "Success at the end: returning to Allah at the beginning."
   },
   {
    "n": 15,
    "ar": "تَشَوُّفُكَ إِلَى مَا بَطَنَ فِيكَ مِنَ الْعُيُوبِ خَيْرٌ مِنْ تَشَوُّفِكَ إِلَى مَا حُجِبَ عَنْكَ مِنَ الْغُيُوبِ",
    "mean": "Seeing your hidden faults beats peeking at hidden unseen things."
   }
  ],
  "steps": [
   [
    "Start returning",
    "First step to Allah."
   ],
   [
    "See your faults",
    "Inner work first."
   ],
   [
    "Leave the unseen",
    "It is veiled for a reason."
   ]
  ],
  "terms": [
   [
    "Rujū‘",
    "Returning to Allah."
   ],
   [
    "‘Uyūb",
    "Faults."
   ],
   [
    "Ghuȳūb",
    "Hidden unseen matters."
   ]
  ],
  "lab": {
   "title": "Compass first?",
   "choices": [
    {
     "emoji": "🧭",
     "label": "Return at the start",
     "verdict": "Sign of a successful ending.",
     "good": true
    },
    {
     "emoji": "🔮",
     "label": "Peek at the unseen",
     "verdict": "Less good than seeing your faults.",
     "good": false
    },
    {
     "emoji": "🪞",
     "label": "Face your faults",
     "verdict": "The better looking, says hikma 15.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "Hikma 15: better to look at…",
   "options": [
    "Others' faults",
    "Your hidden faults",
    "The unseen"
   ],
   "answer": 1,
   "explain": "Your own faults are the useful sight."
  },
  "cheat": "Begin returning, end succeeding."
 },
 {
  "lesson": 7,
  "part": 2,
  "title": "Good Company",
  "emoji": "👥",
  "accent": "#0284c7",
  "ref": "Hikam 17, 18 · al-Sharqawi commentary",
  "bigQuestion": "Who should I sit with?",
  "eli10": "Sit with one whose state lifts you and whose words point to Allah.",
  "picture": "Plants grow toward light. Sit near light, and you grow upward.",
  "sayings": [
   {
    "n": 17,
    "ar": "إِذَا لَمْ تُحْسِنْ ظَنَّكَ بِهِ لِأَجْلِ حُسْنِ وَصْفِهِ، فَحَسِّنْ ظَنَّكَ بِهِ لِأَجْلِ مُعَامَلَتِهِ مَعَكَ",
    "mean": "If not for His attributes, think well of Him for how He treats you."
   },
   {
    "n": 18,
    "ar": "لَا تَصْحَبْ مَنْ لَا يُنْهِضُكَ حَالُهُ، وَلَا يَدُلُّكَ عَلَى اللهِ مَقَالُهُ",
    "mean": "Don't accompany one whose state doesn't lift you to Allah."
   }
  ],
  "steps": [
   [
    "Think well of Him",
    "His treatment proves it."
   ],
   [
    "Choose companions",
    "State lifts, words point."
   ],
   [
    "Grow upward",
    "Company shapes the heart."
   ]
  ],
  "terms": [
   [
    "Ḥusn al-ẓann",
    "Thinking well of Allah."
   ],
   [
    "Ṣuḥba",
    "Companionship."
   ],
   [
    "Ḥāl",
    "Spiritual state."
   ]
  ],
  "lab": {
   "title": "Near the light?",
   "choices": [
    {
     "emoji": "🌱",
     "label": "Friend lifts me to Allah",
     "verdict": "Keep this company.",
     "good": true
    },
    {
     "emoji": "📉",
     "label": "Friend pulls me down",
     "verdict": "Hikma 18: don't accompany him.",
     "good": false
    },
    {
     "emoji": "💭",
     "label": "Think well of Allah",
     "verdict": "For His attributes — and His care.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "Hikma 18's companion test…",
   "options": [
    "Rich and famous",
    "State lifts, words point to Allah",
    "Funny"
   ],
   "answer": 1,
   "explain": "Both state and speech must point upward."
  },
  "cheat": "Sit near light."
 },
 {
  "lesson": 8,
  "part": 2,
  "title": "Living Heart",
  "emoji": "❤️",
  "accent": "#e0245e",
  "ref": "Hikam 19, 20 · al-Sharqawi commentary",
  "bigQuestion": "Is my heart alive?",
  "eli10": "A living heart grieves a missed obedience and regrets a slip.",
  "picture": "A living body feels a thorn. Feeling nothing is the danger sign.",
  "sayings": [
   {
    "n": 19,
    "ar": "مِنْ عَلَامَاتِ مَوْتِ الْقَلْبِ عَدَمُ الْحُزْنِ عَلَى مَا فَاتَكَ مِنَ الْمُوَافَقَاتِ",
    "mean": "A dead heart doesn't grieve missed acts of obedience."
   },
   {
    "n": 20,
    "ar": "مَنْ لَمْ يَشْكُرِ النِّعَمَ فَقَدْ تَعَرَّضَ لِزَوَالِهَا",
    "mean": "Whoever doesn't thank blessings risks losing them."
   }
  ],
  "steps": [
   [
    "Feel the miss",
    "Grief = life."
   ],
   [
    "Regret the slip",
    "Then return."
   ],
   [
    "Thank the gift",
    "Gratitude guards blessings."
   ]
  ],
  "terms": [
   [
    "Muwāfaqāt",
    "Acts of obedience."
   ],
   [
    "Shukr",
    "Gratitude."
   ],
   [
    "Ni‘am",
    "Blessings."
   ]
  ],
  "lab": {
   "title": "Thorn test?",
   "choices": [
    {
     "emoji": "😶",
     "label": "Missed prayer, no feeling",
     "verdict": "The book's sign of a dead heart.",
     "good": false
    },
    {
     "emoji": "😢",
     "label": "Grieved, then returned",
     "verdict": "A living heart feels — and returns.",
     "good": true
    },
    {
     "emoji": "🙏",
     "label": "Thanked the blessing",
     "verdict": "Gratitude ties the blessing down.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "Sign of a dead heart (hikma 19)…",
   "options": [
    "Tears",
    "No grief over missed obedience",
    "Sleep"
   ],
   "answer": 1,
   "explain": "Feeling nothing is the warning."
  },
  "cheat": "Feel it, thank Him."
 },
 {
  "lesson": 9,
  "part": 3,
  "title": "Adab First",
  "emoji": "🎩",
  "accent": "#6d28d9",
  "ref": "Hikam 21, 22 · al-Sharqawi commentary",
  "bigQuestion": "What blocks the seeker?",
  "eli10": "Bad manners with Allah and His people block the road more than little knowledge.",
  "picture": "A guest who enters rudely is turned away, even if he knows the house well.",
  "sayings": [
   {
    "n": 21,
    "ar": "مِنْ جَهْلِ الْمُرِيدِ أَنْ يُسِيءَ الْأَدَبَ فَتُؤَخَّرَ الْعُقُوبَةُ عَنْهُ، فَيَقُولُ: لَوْ كَانَ هَذَا سُوءَ أَدَبٍ لَقُطِعَ الْإِمْدَادُ",
    "mean": "The seeker's ignorance: bad adab, delayed punishment, false security."
   },
   {
    "n": 22,
    "ar": "مَنْ رَأَيْتَهُ مُجِيبًا عَنْ كُلِّ مَا سُئِلَ، وَمُعَبِّرًا عَنْ كُلِّ مَا شَهِدَ، فَاسْتَدِلَّ بِذَلِكَ عَلَى وُجُودِ جَهْلِهِ",
    "mean": "Answering everything and explaining everything signals ignorance."
   }
  ],
  "steps": [
   [
    "Guard adab",
    "Manners before claims."
   ],
   [
    "Don't feel safe",
    "Delay is not approval."
   ],
   [
    "Say 'I don't know'",
    "Silence can be knowledge."
   ]
  ],
  "terms": [
   [
    "Adab",
    "Manners, courtesy."
   ],
   [
    "Murīd",
    "Seeker."
   ],
   [
    "Imdād",
    "Divine support."
   ]
  ],
  "lab": {
   "title": "Guest test?",
   "choices": [
    {
     "emoji": "🚪",
     "label": "Rude but knowledgeable",
     "verdict": "Turned away at the door.",
     "good": false
    },
    {
     "emoji": "🎩",
     "label": "Adab first",
     "verdict": "The road opens for manners.",
     "good": true
    },
    {
     "emoji": "🗣️",
     "label": "Answers everything",
     "verdict": "Hikma 22 calls it a sign of ignorance.",
     "good": false
    }
   ]
  },
  "quiz": {
   "q": "Delayed punishment means…",
   "options": [
    "Approval",
    "Not approval — beware",
    "Nothing matters"
   ],
   "answer": 1,
   "explain": "The book warns against feeling secure."
  },
  "cheat": "Adab opens doors."
 },
 {
  "lesson": 10,
  "part": 3,
  "title": "Two Blessings",
  "emoji": "🌤️",
  "accent": "#0891b2",
  "ref": "Hikam 23, 24, 25 · al-Sharqawi commentary",
  "bigQuestion": "What never leaves me?",
  "eli10": "Every creature lives between two blessings: being brought into existence, and being sustained.",
  "picture": "A lamp is first made, then kept lit. Both are gifts.",
  "sayings": [
   {
    "n": 23,
    "ar": "إِنَّمَا جَعَلَ الدَّارَ الْآخِرَةَ مَحَلًّا لِجَزَاءِ عِبَادِهِ الْمُؤْمِنِينَ",
    "mean": "The Hereafter is the place of reward for believing servants."
   },
   {
    "n": 24,
    "ar": "لَا تَرْحَلْ مِنْ كَوْنٍ إِلَى كَوْنٍ فَتَكُونَ كَحِمَارِ الرَّحَى",
    "mean": "Don't wander creation to creation like a mill donkey circling."
   },
   {
    "n": 25,
    "ar": "نِعْمَتَانِ مَا خَرَجَ مَوْجُودٌ عَنْهُمَا: نِعْمَةُ الْإِيجَادِ وَنِعْمَةُ الْإِمْدَادِ",
    "mean": "Two blessings none escapes: existence and sustenance."
   }
  ],
  "steps": [
   [
    "Made",
    "Blessing of existence."
   ],
   [
    "Kept",
    "Blessing of sustenance."
   ],
   [
    "Aim beyond",
    "Reward's home is the Hereafter."
   ]
  ],
  "terms": [
   [
    "Ījād",
    "Bringing into existence."
   ],
   [
    "Imdād",
    "Sustaining support."
   ],
   [
    "Kawn",
    "Created thing / state."
   ]
  ],
  "lab": {
   "title": "Lamp test?",
   "choices": [
    {
     "emoji": "💡",
     "label": "Made and kept lit",
     "verdict": "Two blessings, always.",
     "good": true
    },
    {
     "emoji": "🔄",
     "label": "Circling creation to creation",
     "verdict": "The mill donkey goes nowhere.",
     "good": false
    },
    {
     "emoji": "🏠",
     "label": "Reward here only",
     "verdict": "Its home is the Hereafter.",
     "good": false
    }
   ]
  },
  "quiz": {
   "q": "The two blessings (hikma 25)…",
   "options": [
    "Wealth, health",
    "Existence, sustenance",
    "Youth, fame"
   ],
   "answer": 1,
   "explain": "Ījād and imdād — made and kept."
  },
  "cheat": "Made and kept by Him."
 },
 {
  "lesson": 11,
  "part": 3,
  "title": "Who Struck You?",
  "emoji": "🩹",
  "accent": "#059669",
  "ref": "Hikam 26, 27, 28 · al-Sharqawi commentary",
  "bigQuestion": "Why does pain hurt less?",
  "eli10": "Know the One who decreed the trial, and the trial's pain lightens.",
  "picture": "A doctor's needle hurts less when you trust the doctor.",
  "sayings": [
   {
    "n": 26,
    "ar": "لِيُخَفِّفْ أَلَمَ الْبَلَاءِ عَلَيْكَ عِلْمُكَ بِأَنَّهُ سُبْحَانَهُ هُوَ الْمُبْلِي لَكَ",
    "mean": "Knowing He is the One testing you lightens the trial's pain."
   },
   {
    "n": 27,
    "ar": "الصَّلَاةُ طُهْرَةٌ لِلْقُلُوبِ، وَاسْتِفْتَاحٌ لِبَابِ الْغُيُوبِ",
    "mean": "Prayer purifies hearts and opens the door of the unseen."
   },
   {
    "n": 28,
    "ar": "اسْتِشْرَافُكَ أَنْ يَعْلَمَ الْخَلْقُ بِخُصُوصِيَّتِكَ دَلِيلٌ عَلَى عَدَمِ صِدْقِكَ فِي عُبُودِيَّتِكَ",
    "mean": "Wanting people to know your specialness shows insincerity."
   }
  ],
  "steps": [
   [
    "Know the Tester",
    "Pain lightens."
   ],
   [
    "Pray to purify",
    "Heart washed, door opened."
   ],
   [
    "Hide your rank",
    "Sincerity is quiet."
   ]
  ],
  "terms": [
   [
    "Balā’",
    "Trial."
   ],
   [
    "Ṭuhra",
    "Purification."
   ],
   [
    "Ṣidq",
    "Truthfulness / sincerity."
   ]
  ],
  "lab": {
   "title": "Needle test?",
   "choices": [
    {
     "emoji": "💉",
     "label": "Pain from a trusted doctor",
     "verdict": "Knowing Who decreed it lightens it.",
     "good": true
    },
    {
     "emoji": "📣",
     "label": "Announce my specialness",
     "verdict": "Sign of insincerity, hikma 28.",
     "good": false
    },
    {
     "emoji": "🕌",
     "label": "Prayer washes the heart",
     "verdict": "Purification and an opened door.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "Prayer in hikma 27 is…",
   "options": [
    "A habit",
    "Purification and a door",
    "Only movement"
   ],
   "answer": 1,
   "explain": "Ṭuhra for hearts, opening to the unseen."
  },
  "cheat": "Trust lightens pain."
 },
 {
  "lesson": 12,
  "part": 3,
  "title": "Seen by Him",
  "emoji": "👁️",
  "accent": "#b88e28",
  "ref": "Hikam 29, 30 · al-Sharqawi commentary",
  "bigQuestion": "Whose gaze matters?",
  "eli10": "Hide from people's gaze by remembering Allah's gaze upon you.",
  "picture": "A student works well when the teacher watches. The Greatest Watcher always sees.",
  "sayings": [
   {
    "n": 29,
    "ar": "غَيِّبْ نَظَرَ الْخَلْقِ إِلَيْكَ بِنَظَرِ اللهِ إِلَيْكَ",
    "mean": "Veil people's gaze with Allah's gaze upon you."
   },
   {
    "n": 30,
    "ar": "رُبَّمَا رُزِقَ الْكَرَامَةَ مَنْ لَمْ تَكْمُلْ لَهُ الِاسْتِقَامَةُ",
    "mean": "One may be given wonders without complete uprightness."
   }
  ],
  "steps": [
   [
    "His gaze first",
    "People's gaze fades."
   ],
   [
    "Uprightness over wonders",
    "Steadiness is the goal."
   ],
   [
    "Quiet sincerity",
    "No audience needed."
   ]
  ],
  "terms": [
   [
    "Naẓar",
    "Gaze."
   ],
   [
    "Karāma",
    "Wonder / honour."
   ],
   [
    "Istiqāma",
    "Uprightness."
   ]
  ],
  "lab": {
   "title": "Audience test?",
   "choices": [
    {
     "emoji": "👥",
     "label": "Perform for people",
     "verdict": "Their gaze veils His.",
     "good": false
    },
    {
     "emoji": "👁️",
     "label": "Remember His gaze",
     "verdict": "People's eyes lose power.",
     "good": true
    },
    {
     "emoji": "✨",
     "label": "Chase wonders",
     "verdict": "Not proof of uprightness.",
     "good": false
    }
   ]
  },
  "quiz": {
   "q": "Hikma 30 warns wonders…",
   "options": [
    "Prove perfection",
    "May come without full uprightness",
    "Are the goal"
   ],
   "answer": 1,
   "explain": "Istiqāma matters more than karāma."
  },
  "cheat": "His gaze is enough."
 },
 {
  "lesson": 13,
  "part": 4,
  "title": "Stay or Go?",
  "emoji": "🚦",
  "accent": "#0284c7",
  "ref": "Hikam 31, 32, 33 · al-Sharqawi commentary",
  "bigQuestion": "How do I know my place?",
  "eli10": "If He keeps you in a place and its fruits come, He placed you there.",
  "picture": "A tree that keeps fruiting in a garden belongs in that garden.",
  "sayings": [
   {
    "n": 31,
    "ar": "مِنْ عَلَامَاتِ إِقَامَةِ الْحَقِّ لَكَ فِي الشَّيْءِ إِدَامَتُهُ إِيَّاكَ فِيهِ مَعَ حُصُولِ النَّتَائِجِ",
    "mean": "His keeping you in a thing, with results, signs He placed you there."
   },
   {
    "n": 32,
    "ar": "عِبَارَاتُهُمْ إِمَّا لِفَيَضَانِ وَجْدٍ أَوْ لِقَصْدِ هِدَايَةِ مُرِيدٍ",
    "mean": "Their expressions: overflowing ecstasy, or guiding a seeker."
   },
   {
    "n": 33,
    "ar": "لَا تَمُدَّنَّ يَدَكَ إِلَى الْأَخْذِ مِنَ الْخَلَائِقِ إِلَّا أَنْ تَرَى أَنَّ الْمُعْطِيَ فِيهِمْ مَوْلَاكَ",
    "mean": "Don't take from people unless you see your Lord as the Giver in them."
   }
  ],
  "steps": [
   [
    "Kept + fruitful",
    "Sign of placement."
   ],
   [
    "Words with purpose",
    "Overflow or guidance."
   ],
   [
    "See the Giver",
    "Hands give, He gives."
   ]
  ],
  "terms": [
   [
    "Iqāma",
    "Being established / placed."
   ],
   [
    "Wajd",
    "Ecstasy."
   ],
   [
    "Mawlā",
    "Lord, Master."
   ]
  ],
  "lab": {
   "title": "Garden test?",
   "choices": [
    {
     "emoji": "🌳",
     "label": "Kept and fruiting",
     "verdict": "He placed you there.",
     "good": true
    },
    {
     "emoji": "✋",
     "label": "Take, seeing only people",
     "verdict": "See the Giver in them first.",
     "good": false
    },
    {
     "emoji": "🗣️",
     "label": "Words to guide",
     "verdict": "One of the two true purposes.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "Sign He placed you (hikma 31)…",
   "options": [
    "Boredom",
    "Kept there with results",
    "Fame"
   ],
   "answer": 1,
   "explain": "Continuance plus fruit."
  },
  "cheat": "Fruit shows placement."
 },
 {
  "lesson": 14,
  "part": 4,
  "title": "First Things First",
  "emoji": "📌",
  "accent": "#d97706",
  "ref": "Hikam 34, 35, 36 · al-Sharqawi commentary",
  "bigQuestion": "Why do I feel stuck?",
  "eli10": "Rushing to extra deeds while neglecting duties is following desire.",
  "picture": "Decorating the roof while the foundation cracks helps no one.",
  "sayings": [
   {
    "n": 34,
    "ar": "مِنْ عَلَامَاتِ اتِّبَاعِ الْهَوَى الْمُسَارَعَةُ إِلَى نَوَافِلِ الْخَيْرَاتِ، وَالتَّكَاسُلُ عَنِ الْقِيَامِ بِالْوَاجِبَاتِ",
    "mean": "Hastening to voluntary deeds, lazy in duties: following desire."
   },
   {
    "n": 35,
    "ar": "قَيِّدِ الطَّاعَاتِ بِأَعْيَانِ الْأَوْقَاتِ",
    "mean": "Bind acts of obedience to their appointed times."
   },
   {
    "n": 36,
    "ar": "حُقُوقٌ فِي الْأَوْقَاتِ يُمْكِنُ قَضَاؤُهَا، وَحُقُوقُ الْأَوْقَاتِ لَا يُمْكِنُ قَضَاؤُهَا",
    "mean": "Rights in times can be made up; rights of times cannot."
   }
  ],
  "steps": [
   [
    "Duties first",
    "Foundation before decoration."
   ],
   [
    "On time",
    "Each deed its hour."
   ],
   [
    "This moment",
    "Its right passes forever."
   ]
  ],
  "terms": [
   [
    "Nawāfil",
    "Voluntary deeds."
   ],
   [
    "Wājibāt",
    "Obligations."
   ],
   [
    "Awqāt",
    "Times / moments."
   ]
  ],
  "lab": {
   "title": "Roof test?",
   "choices": [
    {
     "emoji": "🏠",
     "label": "Decorate roof, cracked base",
     "verdict": "Desire, says hikma 34.",
     "good": false
    },
    {
     "emoji": "🧱",
     "label": "Fix foundation first",
     "verdict": "Duties before extras.",
     "good": true
    },
    {
     "emoji": "⏰",
     "label": "This hour's right",
     "verdict": "It cannot be made up later.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "Hikma 34's warning sign…",
   "options": [
    "Extra deeds, neglected duties",
    "Sleeping early",
    "Eating well"
   ],
   "answer": 0,
   "explain": "Nawāfil rushed, wājibāt delayed."
  },
  "cheat": "Duties before decoration."
 },
 {
  "lesson": 15,
  "part": 4,
  "title": "Knowledge With Fear",
  "emoji": "📚",
  "accent": "#6d28d9",
  "ref": "Hikam 37, 38, 39 · al-Sharqawi commentary",
  "bigQuestion": "Is knowledge helping me?",
  "eli10": "Knowledge with reverence benefits you; without it, it argues against you.",
  "picture": "A map helps only the traveller who respects the road.",
  "sayings": [
   {
    "n": 37,
    "ar": "إِذَا عَلِمْتَ أَنَّ الشَّيْطَانَ لَا يَغْفُلُ عَنْكَ، فَلَا تَغْفُلْ أَنْتَ عَمَّنْ نَاصِيَتُكَ بِيَدِهِ",
    "mean": "Satan doesn't neglect you; don't neglect the One holding your forelock."
   },
   {
    "n": 38,
    "ar": "الْعِلْمُ إِنْ قَارَنَتْهُ الْخَشْيَةُ فَلَكَ، وَإِلَّا فَعَلَيْكَ",
    "mean": "Knowledge with reverence is for you; otherwise against you."
   },
   {
    "n": 39,
    "ar": "مَنْ قَامَ لِلَّهِ بِحُقُوقِهِ وَأَقْبَلَ عَلَيْهِ بِقَلْبِهِ فَقَدْ أَحْسَنَ",
    "mean": "Whoever fulfils Allah's rights with his heart has done well."
   }
  ],
  "steps": [
   [
    "Stay awake",
    "Your enemy doesn't sleep."
   ],
   [
    "Reverent knowledge",
    "Fear makes it benefit."
   ],
   [
    "Heart present",
    "Rights with presence."
   ]
  ],
  "terms": [
   [
    "Khashya",
    "Reverent fear."
   ],
   [
    "Nāṣiya",
    "Forelock — total control."
   ],
   [
    "Ḥuqūq",
    "Rights / dues."
   ]
  ],
  "lab": {
   "title": "Map test?",
   "choices": [
    {
     "emoji": "🗺️",
     "label": "Map + respect for road",
     "verdict": "Knowledge that benefits.",
     "good": true
    },
    {
     "emoji": "😴",
     "label": "Neglect the Watcher",
     "verdict": "Satan is not neglecting you.",
     "good": false
    },
    {
     "emoji": "📚",
     "label": "Knowledge, no reverence",
     "verdict": "It argues against you.",
     "good": false
    }
   ]
  },
  "quiz": {
   "q": "Knowledge benefits when…",
   "options": [
    "Memorised fast",
    "Paired with reverence",
    "Posted online"
   ],
   "answer": 1,
   "explain": "Khashya makes knowledge yours."
  },
  "cheat": "Reverence makes knowledge yours."
 },
 {
  "lesson": 16,
  "part": 4,
  "title": "Love Without Price",
  "emoji": "💛",
  "accent": "#e0245e",
  "ref": "Hikma 40 · Letter · Munajat",
  "bigQuestion": "What is true love?",
  "eli10": "The true lover seeks no payment from the Beloved.",
  "picture": "A child loves his mother, not her gifts. The gifts are extra.",
  "sayings": [
   {
    "n": 40,
    "ar": "لَيْسَ الْمُحِبُّ الَّذِي يَرْجُو مِنْ مَحْبُوبِهِ عِوَضًا",
    "mean": "The lover is not one who hopes for payment from his Beloved."
   },
   {
    "n": 0,
    "ar": "النَّاسُ فِي وُرُودِ الْمِنَنِ عَلَيْهِمْ ثَلَاثَةُ أَقْسَامٍ",
    "mean": "From his letter: people receiving gifts are of three kinds."
   },
   {
    "n": 0,
    "ar": "إِلَهِي، إِنْ ظَهَرَتِ الْمَحَاسِنُ مِنِّي فَبِفَضْلِكَ",
    "mean": "From the Munajat: 'My God, if good appears from me, it is by Your favour.'"
   }
  ],
  "steps": [
   [
    "Love Him",
    "Not the payment."
   ],
   [
    "See the Giver",
    "Gifts point to Him."
   ],
   [
    "Credit His favour",
    "Good from you is His gift."
   ]
  ],
  "terms": [
   [
    "‘Iwaḍ",
    "Payment / exchange."
   ],
   [
    "Minan",
    "Gifts, favours."
   ],
   [
    "Munājāt",
    "Intimate prayer."
   ]
  ],
  "lab": {
   "title": "Gift test?",
   "choices": [
    {
     "emoji": "🎁",
     "label": "Love the gift only",
     "verdict": "The heedless kind, says the letter.",
     "good": false
    },
    {
     "emoji": "💛",
     "label": "Love the Giver",
     "verdict": "The lover seeks no payment.",
     "good": true
    },
    {
     "emoji": "🤲",
     "label": "'By Your favour'",
     "verdict": "The Munajat's first lesson.",
     "good": true
    }
   ]
  },
  "quiz": {
   "q": "The true lover (hikma 40) seeks…",
   "options": [
    "Payment",
    "No payment",
    "Praise"
   ],
   "answer": 1,
   "explain": "Love without a price tag."
  },
  "cheat": "Love Him, not the payment."
 }
];
