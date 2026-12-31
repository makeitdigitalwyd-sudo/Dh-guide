# DH Guide — Installable University Study App (PWA)

A clean, modular, installable Progressive Web App (**DH Guide**) built for students.

- Opens on the **DH Guide Subjects Hub** (`Mu‘āṣara`, `Organisational Behaviour`, `The Divine Reality`, `Al-Hikam al-‘Ata’iyya`).
- Tapping **Mu‘āṣara** opens its **Chapters** page, including **Chapter Two: Man’s Creation** — 5 hadiths on human creation (embryo, Adam, heredity, 360 joints, breastfeeding) with visual labs, ELI10, quizzes and on-device mastered progress, from the PDF prepared by Liyakath PK (16153).
- Tapping **Chapter 1: Treasures in the Sunnah** launches the full interactive cosmic voyage with all 13 Hadīths, verified Arabic *matn*, grading badges, and live HTML5 Canvas simulations.
- Tapping **Organisational Behaviour** opens the full 16-week DHIU syllabus (4 parts) as 16 explorable worlds — one-look exam poster with answer skeleton first, then a story world per week (characters, choices with consequences, 3 missions, ⭐⭐⭐), quizzes, and on-device mastered-week progress. (v23)
- Tapping **Al-Hikam al-‘Ata’iyya** opens Ibn ‘Ata Allah's 40 wisdoms (al-Sharqawi commentary) as 16 simple visual lessons (4 parts) with Arabic sayings, tap labs, quizzes, memory cheats, and on-device mastered-lesson progress.
- Tapping **The Divine Reality** opens Hamza Andreas Tzortzis’s 16 chapters (4 parts) as original Explain-Like-I’m-10 summaries, each with a unique interactive visual lab, quiz, memory cheat, and on-device mastered-chapter progress.

## Folder Structure

```text
dh_guide_pwa/
├── index.html          # Lightweight HTML shell (~9 KB)
├── manifest.json       # PWA install manifest (DH Guide)
├── sw.js               # Service worker for offline caching
├── css/
│   └── styles.css      # Clean dark observatory theme & responsive animations
├── js/
│   ├── subjects.js     # Subjects & Chapters registry (add more here!)
│   ├── data.js         # All 13 Hadīths (Arabic, English, grading, citations, metrics)
│   ├── simulations.js  # Interactive HTML5 Canvas animations & Chart.js visuals
│   ├── ob-data.js      # Organisational Behaviour: 16 weeks, parts & ELI10 storyboards
│   ├── ob.js           # Organisational Behaviour interactive learning engine
│   ├── divine-data.js  # The Divine Reality: 16 chapters, ELI10 summaries & quizzes
│   ├── divine.js       # The Divine Reality interactive learning engine (16 visual labs)
│   ├── hikam-data.js   # Al-Hikam: 16 lessons, Arabic sayings & quizzes
│   ├── hikam.js        # Al-Hikam interactive learning engine
│   ├── mans-data.js    # Mu'asara Man's Creation: 5 hadiths, ELI10 & quizzes
│   ├── mans.js         # Man's Creation interactive learning engine
│   └── app.js          # DH Guide Hub router, PWA installer, Audio & Voyage engine
└── assets/
    ├── hero-earth.png  # Prologue cover backdrop
    ├── icon-192.png    # App icon (192x192)
    └── icon-512.png    # App icon (512x512)
```

## How to Install as an App
Host this folder on any free HTTPS static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages). When students visit the link:
- **Android / Chrome / Edge**: Tap the **Install** button in the top bar (or browser menu → *Install app*).
- **iPhone / iPad (Safari)**: Tap **Install** to view the *Share → Add to Home Screen* prompt.

## Adding More Subjects or Chapters
Open `js/subjects.js` and edit the `SUBJECTS` array—rename any `Next Subject Slot`, set `status: 'available'`, and add chapter objects inside `chapters: []`.
