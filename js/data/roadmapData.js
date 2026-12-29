// Personalized 3.5-Year Roadmap: IIIT-B ECE (1st Year Term 2 -> Graduation)
// 1 hour/day = ~365 hours/year = ~1,275 hours by May 2030

export const ROADMAP_PHASES = [
  {
    id: 'phase-1',
    period: 'Months 1–2 (Term 2 Start)',
    hours: '0 → 60 hrs',
    targetLevel: 'Pre-TOPIK / Hangul Mastery',
    title: 'Zero-to-Hangul & Sound System',
    focus: 'Kill Romanization within 14 days. Master all 40 Jamo, batchim rules, 2-Beolsik Korean typing, and your first 300 high-frequency words.',
    milestones: [
      { id: 'm-hangul', text: 'Read & write all 40 Hangul jamo without Romanization' },
      { id: 'm-rules', text: 'Internalize the 6 core pronunciation rules (연음, 비음화, 격음화)' },
      { id: 'm-typing', text: 'Type Korean on 2-Beolsik layout at 15+ WPM' },
      { id: 'm-vocab-300', text: 'Reach 300 active SRS cards & finish Stage 0–1 core lessons' }
    ],
    eceTip: 'Start tagging your notebook headers in Hangul (전자회로 = Electronic Circuits, 디지털 논리 = Digital Logic).'
  },
  {
    id: 'phase-2',
    period: 'Months 3–6 (Term 2 End – Term 3)',
    hours: '60 → 180 hrs',
    targetLevel: 'TOPIK I (Level 1 → Level 2)',
    title: 'Core Grammar, Daily Speech & 1,000 Words',
    focus: 'Master SOV sentence structure, particles (은/는, 이/가, 을/를, 에/에서), tenses, irregular conjugations, and connecting clauses.',
    milestones: [
      { id: 'm-topik1-gram', text: 'Complete Stages 1 & 2 (all TOPIK I grammar patterns)' },
      { id: 'm-vocab-1000', text: 'Build 1,000+ SRS vocabulary cards (adding words from TTMIK / Sejong)' },
      { id: 'm-shadow-1', text: 'Shadow 10 minutes/day of slow Korean podcasts (Talk To Me In Korean / Iyagi)' },
      { id: 'm-topik1-mock', text: 'Score 140+/200 on an official past TOPIK I mock exam (Level 2)' }
    ],
    eceTip: 'Take the official TOPIK I exam in Bengaluru (often hosted via Korean Cultural Centre / local university centers) as a motivating checkpoint!'
  },
  {
    id: 'phase-3',
    period: 'Months 7–15 (2nd Year)',
    hours: '180 → 450 hrs',
    targetLevel: 'TOPIK II Level 3 (Lower-Intermediate)',
    title: 'Bridge to Real Korean Media & Complex Sentences',
    focus: 'Transition from learner dialogues to authentic Korean: indirect quotations, passives/causatives, relative clauses, and formal written style (-(ㄴ/는)다).',
    milestones: [
      { id: 'm-stage3', text: 'Complete Stage 3 Intermediate lessons & 2,500 SRS cards' },
      { id: 'm-reading', text: 'Read short Korean articles / Naver News IT summaries daily with Naver Dictionary' },
      { id: 'm-speaking', text: 'Start 1–2x/week language exchange (HelloTalk / Tandem / iTalki) with Korean CS/EE students' },
      { id: 'm-topik3', text: 'Pass TOPIK II Level 3 mock (120+/300)' }
    ],
    eceTip: 'Follow Korean tech YouTubers (e.g., ITSub, EO Korea, KAIST EE open talks) with Korean subtitles (not English!).'
  },
  {
    id: 'phase-4',
    period: 'Months 16–27 (3rd Year)',
    hours: '450 → 800 hrs',
    targetLevel: 'TOPIK II Level 4 (Upper-Intermediate)',
    title: 'Technical Korean: Semiconductors, VLSI & AI Chips',
    focus: 'Master Stage 4 Semiconductor & AI Accelerator Korean. Read Korean engineering blogs (Samsung Semiconductor Newsroom KR, SK Hynix Newsroom KR, TheElec).',
    milestones: [
      { id: 'm-stage4', text: 'Master Stage 4 ECE & AI Chip lessons + 300+ semiconductor terms' },
      { id: 'm-tech-read', text: 'Read 1 Korean semiconductor/AI hardware article every week without translating word-by-word' },
      { id: 'm-topik4', text: 'Pass official TOPIK II Level 4 (150+/300 — official threshold for Korean grad school & internships!)' },
      { id: 'm-write', text: 'Write a 300-character Korean technical summary of your IIIT-B ECE project / Verilog / RISC-V lab' }
    ],
    eceTip: 'TOPIK Level 4 + strong VLSI/RTL/Computer Architecture portfolio makes you stand out hugely for KAIST/SNU/POSTECH summer research internships (GKS / lab internships).'
  },
  {
    id: 'phase-5',
    period: 'Months 28–42 (4th Year → Graduation)',
    hours: '800 → 1,275+ hrs',
    targetLevel: 'TOPIK II Level 5–6 (Professional Proficiency)',
    title: 'Professional Engineering & Research Readiness',
    focus: 'Workplace Korean (비즈니스 한국어), technical presentations, reading Korean patents/specs, and interviewing smoothly with Korean AI chip teams.',
    milestones: [
      { id: 'm-topik5', text: 'Achieve TOPIK II Level 5 (190+/300) before graduation' },
      { id: 'm-interview', text: 'Prepare 5-minute Korean self-introduction (1분 자기소개) & ECE project defense' },
      { id: 'm-korea-app', text: 'Apply to Korean AI chip labs/companies (KAIST, SNU, POSTECH, Samsung DS, SK Hynix, Rebellions, FuriosaAI, DeepX)' }
    ],
    eceTip: 'Pair Korean proficiency with SystemVerilog, Computer Architecture, CUDA/Triton, and Physical Design/ASIC courses at IIIT-B — that combo is rare globally!'
  }
];

export const DAILY_TEMPLATE = [
  {
    key: 'srs',
    minutes: 15,
    title: 'Block 1: Spaced Repetition (SRS)',
    desc: 'Clear all due flashcards first while your brain is fresh. Never skip reviews — this locks long-term memory.',
    route: 'srs'
  },
  {
    key: 'lesson',
    minutes: 20,
    title: 'Block 2: Core Lesson & Grammar',
    desc: 'Study one curriculum lesson or Hangul Lab module. Read aloud every example sentence and add new words to SRS.',
    route: 'curriculum'
  },
  {
    key: 'drill',
    minutes: 15,
    title: 'Block 3: Active Output & Mechanics',
    desc: 'Drill Hangul writing/syllables (Month 1), verb conjugation, or 2-Beolsik Korean typing in Practice Studio.',
    route: 'practice'
  },
  {
    key: 'immersion',
    minutes: 10,
    title: 'Block 4: Reading, Shadowing & Journal',
    desc: 'Shadow a graded passage aloud and write 2–3 Korean sentences in your daily log. Consistency > perfection!',
    route: 'practice'
  }
];

export const EXTERNAL_RESOURCES = [
  {
    category: 'Structured Textbooks & Courses (Free / Gold Standard)',
    items: [
      {
        name: 'King Sejong Institute (Nuri-Sejonghakdang)',
        url: 'https://nuri.iksi.or.kr',
        tag: 'Official Korean Gov • Free',
        note: 'Official Korean government curriculum with free PDF textbooks (Sejong Korean 1–8) and audio.'
      },
      {
        name: 'HowToStudyKorean',
        url: 'https://www.howtostudykorean.com',
        tag: 'Deep Grammar • Free',
        note: 'Engineering-minded, ultra-thorough grammar explanations from Unit 1 to Unit 7. Great companion to Hanbit.'
      },
      {
        name: 'Talk To Me In Korean (TTMIK)',
        url: 'https://talktomeinkorean.com',
        tag: 'Natural Speech & Podcasts',
        note: 'Best conversational audio lessons and Iyagi intermediate podcasts for shadowing.'
      },
      {
        name: 'Go! Billy Korean (YouTube)',
        url: 'https://www.youtube.com/@GoBillyKorean',
        tag: 'Clear Video Grammar • Free',
        note: '100-episode Beginner Korean playlist explaining nuances cleanly without fluff.'
      }
    ]
  },
  {
    category: 'Dictionaries, Translators & Exam Prep',
    items: [
      {
        name: 'Naver Korean-English Dictionary',
        url: 'https://en.dict.naver.com',
        tag: 'Essential Dictionary',
        note: 'Far superior to Google Translate — real Korean example sentences, Hanja roots, and native audio.'
      },
      {
        name: 'Naver Papago',
        url: 'https://papago.naver.com',
        tag: 'Best KR↔EN Translator',
        note: 'Built by Naver specifically for Korean; includes honorific toggle and word-by-word breakdown.'
      },
      {
        name: 'TOPIK Official & Past Papers',
        url: 'https://www.topik.go.kr',
        tag: 'Certification',
        note: 'Official Test of Proficiency in Korean schedule, sample papers, and registration.'
      }
    ]
  },
  {
    category: 'ECE, AI Chips & Korean Semiconductor Immersion (Months 9+)',
    items: [
      {
        name: 'Samsung Semiconductor Newsroom (KR)',
        url: 'https://news.samsungsemiconductor.com/kr/',
        tag: 'Semiconductor Reading',
        note: 'Read the same article in English and Korean side-by-side to rapidly absorb foundry, GAA, and HBM vocabulary!'
      },
      {
        name: 'SK Hynix Newsroom (KR)',
        url: 'https://news.skhynix.co.kr',
        tag: 'Memory & HBM',
        note: 'Fantastic illustrated explainers on HBM3E/HBM4, DRAM, NAND, and AI memory packaging in clear Korean.'
      },
      {
        name: 'TheElec Korea (디일렉)',
        url: 'https://www.thelec.kr',
        tag: 'Industry Tech News',
        note: 'Korea’s top semiconductor & display engineering news site — great for Level 4+ reading.'
      },
      {
        name: 'KOCW (Korea Open CourseWare)',
        url: 'http://www.kocw.net',
        tag: 'University ECE Lectures',
        note: 'Free real Korean university lectures (Digital Logic, Computer Architecture, VLSI) once you hit Level 4!'
      }
    ]
  }
];
