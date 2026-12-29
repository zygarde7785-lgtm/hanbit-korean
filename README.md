# Hanbit (한빛) — Korean Mastery Studio

A laptop- and mobile-friendly (PWA), offline-capable Korean learning studio built for a **1 hour/day, 3.5-year path** from absolute beginner (Hangul Day 0) to **TOPIK II Level 4–5 & AI Semiconductor / ECE Engineering Korean**.

## What’s Inside
1. **Today's 60-Min Session (`Dashboard`)**: Structured 4-block study blueprint (15m SRS / 20m Lesson / 15m Active Drill / 10m Immersion & Output), live focus timer, daily streak, and 8-week consistency heatmap.
2. **Hangul Mastery Lab**: All 40 Jamo with articulatory phonetics, touch/mouse stroke drawing pad, live Unicode Syllable Block Composer, the 6 essential Korean sound-change rules (연음, 비음화, 거센소리되기, 구개음화, 유음화, 받침 대표음), and Hangul drills.
3. **18-Lesson Progressive Curriculum**: Stages 0–4 from Hangul & SOV foundations through TOPIK I, TOPIK II written style & logic connectors, and Korean Semiconductor / AI Chip / Lab Career Korean, each with native TTS audio and comprehension quizzes.
4. **SM-2 Spaced Repetition (`SRS`)**: 245 verified vocabulary cards across 8 structured decks (including ECE, VLSI, Foundry, HBM, NPU, and Tech Workplace Korean), 4 study modes (KR→EN, EN→KR, Audio-First, Typing Recall), searchable dictionary, and custom card creator.
5. **Active Practice Studio**:
   - **Korean Verb/Adjective Conjugation Trainer + Live Sandbox** (handles regular vowel harmony, `-하다`, `ㅡ` drop, and `ㅂ/ㄷ/ㅅ/르/ㄹ` irregulars).
   - **2-Beolsik (두벌식) Korean Keyboard Typing Lab** with real-time Hangul IME composition automaton + visual next-key highlighting (works on laptop QWERTY keyboard and mobile touch!).
   - **Graded Reading & Shadowing Studio** (Level 0 Self-Intro through Level 4 HBM/AI Accelerators & Korean Lab Professor Email).
6. **3.5-Year IIIT-B ECE Roadmap, Daily Korean Journal, Trusted External Resources & JSON Backup Sync**.

## Running Locally (Laptop + Phone on Same Wi-Fi)
Zero build step, zero npm dependencies — just run Python’s built-in static server:

```bash
cd hanbit-korean
python3 -m http.server 8080 --bind 0.0.0.0
```

- **On your laptop**: Open `http://localhost:8080`
- **On your phone** (same Wi-Fi): Find your laptop's local IP (`hostname -I` on Linux/macOS or `ipconfig` on Windows) and open `http://<YOUR-LAPTOP-IP>:8080`.

## Best Forever Setup: Free Mobile & Laptop PWA (2 Minutes)
1. Push the `hanbit-korean` folder to a free GitHub repository.
2. Go to **Repository Settings → Pages → Deploy from branch (`main`, `/root`)**.
3. Open your live `https://<username>.github.io/<repo>/` link on both your phone and laptop.
4. Tap **"Add to Home Screen"** (Android Chrome / iOS Safari) or **"Install App"** (Desktop Chrome/Edge) — it installs cleanly as an offline app with a bottom tab bar on mobile and sidebar on laptop!
5. Use **Plan → Audio, Mobile & Backup → Export/Import JSON** anytime to move your streak & SRS reviews between devices.
