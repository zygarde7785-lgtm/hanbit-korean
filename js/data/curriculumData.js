// 18 Structured Progressive Korean Lessons (Stage 0 -> Stage 4 ECE & AI Semiconductor Track)
// Linguistically verified against standard Seoul Korean & TOPIK I/II grammar specifications.

export const CURRICULUM_STAGES = [
  { id: 'stage-0', label: 'Stage 0', title: 'Hangul & Sound System', badge: 'Weeks 1–2', color: 'badge-primary' },
  { id: 'stage-1', label: 'Stage 1', title: 'TOPIK I Foundations', badge: 'Months 1–4', color: 'badge-indigo' },
  { id: 'stage-2', label: 'Stage 2', title: 'TOPIK I → II Bridge', badge: 'Months 5–9', color: 'badge-amber' },
  { id: 'stage-3', label: 'Stage 3', title: 'TOPIK II Intermediate', badge: 'Months 10–20', color: 'badge-success' },
  { id: 'stage-4', label: 'Stage 4', title: 'ECE, AI Chips & Korea Career', badge: 'Tech Track', color: 'badge-primary' }
];

export const LESSONS = [
  // ======================== STAGE 0 ========================
  {
    id: 'L01',
    stage: 'stage-0',
    num: 1,
    title: 'How Hangul Works: Syllable Blocks (음절 블록)',
    estMinutes: 20,
    summary: 'Hangul is a featural alphabet engineered in 1443 — think of it like a 2D circuit layout of Consonant + Vowel (+ optional Final).',
    vocabIds: ['st01', 'st09', 'st10', 'st12'],
    sections: [
      {
        heading: 'Why Hangul Is an Engineer’s Favorite Writing System',
        body: 'Unlike English (linear strings) or Chinese (thousands of logograms), Hangul packs letters (자모, jamo) into neat square syllable blocks. Every block has AT LEAST an initial consonant (초성) and a vowel (중성), plus an optional bottom consonant called 받침 (batchim, 종성).',
        table: {
          headers: ['Pattern', 'Visual Layout', 'Example', 'Breakdown'],
          rows: [
            ['C + Vertical V', 'Left → Right', '가 (ga)', 'ㄱ + ㅏ'],
            ['C + Horizontal V', 'Top → Bottom', '고 (go)', 'ㄱ + ㅗ'],
            ['C + Vertical V + Final', 'Top-Left, Top-Right, Bottom', '한 (han)', 'ㅎ + ㅏ + ㄴ'],
            ['C + Horizontal V + Final', 'Top, Middle, Bottom', '국 (guk)', 'ㄱ + ㅜ + ㄱ'],
            ['Silent ㅇ + Vowel', 'ㅇ holds the initial slot!', '아 (a)', 'ㅇ(silent) + ㅏ']
          ]
        }
      },
      {
        heading: 'The Golden Rule of Silent ㅇ',
        body: 'A syllable block can NEVER start with a naked vowel. Whenever a syllable starts with a vowel sound (like "a", "o", "in"), you place ㅇ in the initial consonant slot as a silent placeholder: 아 = a, 오 = o, 인 = in. At the BOTTOM (batchim), however, ㅇ is pronounced "-ng": 방 = bang.'
      }
    ],
    examples: [
      { ko: '한국', rom: 'han-guk', en: 'South Korea', breakdown: 'ㅎ+ㅏ+ㄴ (한) + ㄱ+ㅜ+ㄱ (국)' },
      { ko: '인도', rom: 'in-do', en: 'India', breakdown: 'ㅇ(silent)+ㅣ+ㄴ (인) + ㄷ+ㅗ (도)' },
      { ko: '반도체', rom: 'ban-do-che', en: 'semiconductor', breakdown: 'ㅂ+ㅏ+ㄴ + ㄷ+ㅗ + ㅊ+ㅔ' }
    ],
    pitfall: 'Do NOT rely on Romanization past Week 2! English letters cannot accurately distinguish ㅓ (eo) vs ㅗ (o), or plain/aspirated/tense consonants (ㄱ/ㅋ/ㄲ). Use the "Rom: OFF" toggle once you finish Stage 0.',
    quiz: [
      {
        q: 'In the syllable block 안 (an), how is the top ㅇ pronounced?',
        options: ['Silent (placeholder)', '"ng" as in song', '"o" vowel', '"h" sound'],
        answer: 0,
        explain: 'Initial ㅇ is completely silent. Only final (bottom) ㅇ makes the "-ng" sound.'
      },
      {
        q: 'Which Hangul block combines ㅂ + ㅏ + ㄴ?',
        options: ['본', '반', '빈', '방'],
        answer: 1,
        explain: 'ㅂ (b) + ㅏ (a) + ㄴ (n) = 반 (ban), the first syllable of 반도체 (semiconductor)!'
      }
    ]
  },
  {
    id: 'L02',
    stage: 'stage-0',
    num: 2,
    title: 'Plain vs Aspirated vs Tense Consonants (삼중 대립)',
    estMinutes: 20,
    summary: 'Master Korean’s 3-way consonant distinction — the single biggest key to sounding natural instead of robotic.',
    vocabIds: ['st18', 'aj09', 'vb09', 'st19'],
    sections: [
      {
        heading: 'The 3-Way System (Unlike English Voiced/Unvoiced)',
        body: 'English splits stops into 2 ways (voiced b vs voiceless p). Korean splits 5 consonant families into 3 ways: Plain (soft, slight breath), Aspirated (strong burst of air), and Tense (double letters: tight throat, ZERO air puff). Hold a piece of paper in front of your mouth to test!',
        table: {
          headers: ['Family', 'Plain (예사소리)', 'Aspirated (거센소리)', 'Tense (된소리)'],
          rows: [
            ['Velar (g/k)', 'ㄱ (가 - soft g/k)', 'ㅋ (카 - airy K!)', 'ㄲ (까 - tight sk-)'],
            ['Alveolar (d/t)', 'ㄷ (다 - soft d/t)', 'ㅌ (타 - airy T!)', 'ㄸ (따 - tight st-)'],
            ['Bilabial (b/p)', 'ㅂ (바 - soft b/p)', 'ㅍ (파 - airy P!)', 'ㅃ (빠 - tight sp-)'],
            ['Affricate (j/ch)', 'ㅈ (자 - soft j)', 'ㅊ (차 - airy CH!)', 'ㅉ (짜 - tight jj)'],
            ['Fricative (s)', 'ㅅ (사 - soft breathy s)', '—', 'ㅆ (싸 - sharp crisp s)']
          ]
        }
      },
      {
        heading: 'Voice Pitch Clue (Seoul Korean Secret)',
        body: 'Modern Seoul speakers also use pitch! Plain consonants (ㄱ,ㄷ,ㅂ,ㅈ,ㅅ) at the start of a word start on a slightly LOWER pitch, while Aspirated (ㅋ,ㅌ,ㅍ,ㅊ) and Tense (ㄲ,ㄸ,ㅃ,ㅉ,ㅆ) consonants start on a noticeably HIGHER pitch.'
      }
    ],
    examples: [
      { ko: '불 / 풀 / 뿔', rom: 'bul / pul / ppul', en: 'fire / grass / horn', breakdown: 'Minimal trio showing ㅂ vs ㅍ vs ㅃ!' },
      { ko: '달 / 탈 / 딸', rom: 'dal / tal / ttal', en: 'moon / mask / daughter', breakdown: 'Minimal trio showing ㄷ vs ㅌ vs ㄸ!' },
      { ko: '자다 / 차다 / 짜다', rom: 'jada / chada / jjada', en: 'sleep / be cold / be salty', breakdown: 'Minimal trio showing ㅈ vs ㅊ vs ㅉ!' }
    ],
    pitfall: 'In between vowels, plain ㄱ, ㄷ, ㅂ, ㅈ naturally become voiced (g, d, b, j): 가구 sounds like "ka-gu", 바보 sounds like "pa-bo". Aspirated and tense consonants NEVER voice.',
    quiz: [
      {
        q: 'Which consonant produces a strong puff of air that moves a tissue held in front of your mouth?',
        options: ['ㅃ (pp)', 'ㅂ (b)', 'ㅍ (p)', 'ㅁ (m)'],
        answer: 2,
        explain: 'ㅍ is the aspirated bilabial stop — strong burst of air.'
      },
      {
        q: 'Which of these means "daughter" vs "moon"?',
        options: ['달 (moon) vs 딸 (daughter)', '딸 (moon) vs 달 (daughter)', '탈 (moon) vs 달 (daughter)', 'They sound identical'],
        answer: 0,
        explain: '달 (dal) = moon; 딸 (ttal, tense ㄸ) = daughter.'
      }
    ]
  },
  {
    id: 'L03',
    stage: 'stage-0',
    num: 3,
    title: 'Batchim & Sound-Change Rules (받침과 발음 규칙)',
    estMinutes: 25,
    summary: 'Why 합니다 sounds like [함니다] and 한국어 sounds like [한구거] — decode real spoken Korean effortlessly.',
    vocabIds: ['st02', 'st10', 'vb04', 'aj01'],
    sections: [
      {
        heading: 'Korean Is Written Morphologically, Pronounced Smoothly',
        body: 'Korean spelling preserves the root word so reading is fast, while spoken pronunciation smooths awkward consonant collisions automatically. Learn the big 4 rules now and listening becomes 3x easier:',
        table: {
          headers: ['Rule', 'Trigger', 'Written → Spoken'],
          rows: [
            ['1. Liaison (연음)', 'Batchim + initial ㅇ', '한국어 → [한구거], 먹어요 → [머거요]'],
            ['2. Nasalization (비음화)', 'ㄱ/ㄷ/ㅂ + ㄴ/ㅁ', '합니다 → [함니다], 작년 → [장년]'],
            ['3. Aspiration (거센소리)', 'ㅎ + ㄱ/ㄷ/ㅂ/ㅈ (either order)', '좋다 → [조타], 축하 → [추카]'],
            ['4. Neutralization', 'Final stop before pause/consonant', '옷 → [옫], 꽃 → [꼳], 앞 → [압]']
          ]
        }
      }
    ],
    examples: [
      { ko: '감사합니다', rom: 'gam-sa-ham-ni-da', en: 'Thank you (formal)', breakdown: 'Written 합+니+다 → ㅂ before ㄴ nasalizes to ㅁ → [감사함니다]' },
      { ko: '같이 공부해요', rom: 'ga-chi gong-bu-hae-yo', en: 'Let’s study together', breakdown: 'ㅌ + ㅣ palatalizes → [가치]' },
      { ko: '한국어가 좋아요', rom: 'han-gu-geo-ga jo-a-yo', en: 'I like Korean', breakdown: '한국어→[한구거] (liaison), 좋아요→[조아요] (ㅎ drops between vowels)' }
    ],
    pitfall: 'Never try to pronounce final ㅂ + ㄴ literally as "hap-ni-da" — native speakers ALWAYS say [함니다]. Trust the rules in Hangul Lab → Sound Rules!',
    quiz: [
      {
        q: 'How is 한국어 actually pronounced?',
        options: ['[한-국-어] with a hard stop', '[한-구-거] (liaison)', '[한-궁-어]', '[한-쿠-거]'],
        answer: 1,
        explain: 'Final ㄱ slides right into the silent ㅇ of 어 → [한구거].'
      },
      {
        q: 'How is 좋다 (to be good) pronounced?',
        options: ['[졷다]', '[조타]', '[조다]', '[종다]'],
        answer: 1,
        explain: 'ㅎ + ㄷ merge via aspiration into ㅌ → [조타].'
      }
    ]
  },

  // ======================== STAGE 1 ========================
  {
    id: 'L04',
    stage: 'stage-1',
    num: 4,
    title: 'SOV Sentence Structure & Copula 이에요/예요',
    estMinutes: 20,
    summary: 'Build your first complete Korean sentences using Subject-Object-Verb order and "to be" (이다).',
    vocabIds: ['st06', 'st14', 'cp01', 'cp02'],
    sections: [
      {
        heading: 'The Verb ALWAYS Comes Last (SOV)',
        body: 'In English you say "I study Korean" (S-V-O). In Korean (just like Hindi, Kannada, Tamil, Japanese!), the verb comes at the very end: "저는 한국어를 공부해요" (I Korean study). Because you already know Indian languages or have heard SOV order, Korean syntax will feel super intuitive!'
      },
      {
        heading: 'Noun + 이에요 / 예요 ("is / am / are")',
        body: 'The copula 이다 attaches directly to a noun with NO space. Choose the form based on whether the noun ends in a consonant (받침) or a vowel:',
        table: {
          headers: ['Noun Ending', 'Polite Form (해요체)', 'Formal Form (하십시오체)', 'Example'],
          rows: [
            ['Ends in Consonant (받침 O)', '+ 이에요', '+ 입니다', '학생이에요 / 학생입니다 (am a student)'],
            ['Ends in Vowel (받침 X)', '+ 예요', '+ 입니다', '반도체예요 / 반도체입니다 (is a semiconductor)']
          ]
        }
      },
      {
        heading: 'Negation: Noun + 이/가 아니에요 ("is not")',
        body: 'To say "A is NOT B", attach 이 (after consonant) or 가 (after vowel) + 아니에요: 저는 교수님이 아니에요 (I am not a professor).'
      }
    ],
    examples: [
      { ko: '저는 학생이에요.', rom: 'jeoneun haksaeng-ieyo.', en: 'I am a student.', breakdown: '저(I) + 는(topic) + 학생(student) + 이에요(am)' },
      { ko: '제 전공은 전자공학이에요.', rom: 'je jeongong-eun jeonjagonghag-ieyo.', en: 'My major is electronics engineering.', breakdown: '제(my) 전공(major)+은 전자공학+이에요' },
      { ko: '여기는 도서관이에요.', rom: 'yeogineun doseogwan-ieyo.', en: 'Here is the library.', breakdown: '여기(here)+는 도서관(library)+이에요' },
      { ko: '이것은 CPU가 아니에요. NPU예요.', rom: 'igeoseun CPU-ga anieyo. NPU-yeyo.', en: 'This is not a CPU. It is an NPU.', breakdown: '이것(this)+은 CPU+가 아니에요 / NPU+예요' }
    ],
    pitfall: 'In Korean, adjectives ("to be big", "to be good") do NOT use 이에요/예요! Never say "좋은이에요". Adjectives conjugate directly like verbs: 좋아요 (is good).',
    quiz: [
      {
        q: 'Which form correctly says "It is a computer (컴퓨터)"?',
        options: ['컴퓨터이에요', '컴퓨터예요', '컴퓨터에요', '컴퓨터어요'],
        answer: 1,
        explain: '터 ends in a vowel (ㅓ, no batchim), so attach 예요 → 컴퓨터예요.'
      },
      {
        q: 'Which form correctly says "I am an engineer (엔지니어)"?',
        options: ['엔지니어예요', '엔지니어이에요', '엔지니어는', '엔지니어어요'],
        answer: 0,
        explain: '어 ends in a vowel (no batchim), so attach 예요 → 엔지니어예요.'
      }
    ]
  },
  {
    id: 'L05',
    stage: 'stage-1',
    num: 5,
    title: 'Topic (은/는) vs Subject (이/가) Particles',
    estMinutes: 25,
    summary: 'Crack the most famous Korean grammar distinction cleanly with a logical mental model.',
    vocabIds: ['st08', 'st24', 'aj07', 'aj08'],
    sections: [
      {
        heading: 'How to Choose the Form (Sound-Based)',
        body: 'Like 이에요/예요, particle pairs pick their shape based on whether the preceding noun has a final consonant (받침):',
        table: {
          headers: ['Particle Role', 'After Consonant (받침 O)', 'After Vowel (받침 X)'],
          rows: [
            ['Topic Marker ("As for X...")', '은 (한국은, 이름은)', '는 (저는, 날씨는)'],
            ['Subject Marker ("X [specifically]...")', '이 (시간이, 이름이)', '가 (날씨가, 친구가)'],
            ['Object Marker (Direct Object)', '을 (책을, 밥을)', '를 (한국어를, 커피를)']
          ]
        }
      },
      {
        heading: '은/는 vs 이/가: The Engineer’s Mental Model',
        body: '1) Use 은/는 to set the TOPIC ("As for X..."), state general truths, or CONTRAST two things (한글은 쉬워요. 하지만 문법은 어려워요 — "As for Hangul it’s easy, BUT as for grammar it’s hard"). 2) Use 이/가 to introduce NEW information, answer "who/what?" questions, or highlight the exact subject before 있다/없다/아니다/되다.'
      }
    ],
    examples: [
      { ko: '저는 전자공학을 공부해요.', rom: 'jeoneun jeonjagonghag-eul gongbuhaeyo.', en: 'I (topic) study electronics engineering (object).', breakdown: '저+는 (as for me) | 전자공학+을 (object)' },
      { ko: '한글은 쉬워요. 하지만 발음은 조금 어려워요.', rom: 'hangeur-eun swiwoyo. hajiman bareum-eun jogeum eoryeowoyo.', en: 'Hangul is easy, but pronunciation is a little hard.', breakdown: 'Classic contrast usage of 은/는!' },
      { ko: '오늘 시험이 있어요.', rom: 'oneul siheom-i isseoyo.', en: 'There is an exam today.', breakdown: '있다/없다 naturally take 이/가!' },
      { ko: '누가 왔어요? 친구가 왔어요.', rom: 'nuga wasseoyo? chinguga wasseoyo.', en: 'Who came? A friend came.', breakdown: 'New/specific info answering "who?" takes 이/가.' }
    ],
    pitfall: 'Don’t obsess over perfection on 은/는 vs 이/가 in Month 1 — even intermediate learners refine this through reading and listening. Follow the 3 clear rules above and let immersion polish the nuance.',
    quiz: [
      {
        q: 'Fill the blank: 매일 한국어___ 공부해요. (I study Korean every day.)',
        options: ['은', '이', '을', '를'],
        answer: 3,
        explain: '한국어 is the direct object and 어 has no batchim → 를 (한국어를).'
      },
      {
        q: 'Which particle naturally pairs with 있어요 ("there is") in: 시간___ 있어요?',
        options: ['이', '가', '을', '를'],
        answer: 0,
        explain: '시간 ends in consonant ㄴ and pairs with subject particle 이 before 있어요 → 시간이 있어요.'
      }
    ]
  },
  {
    id: 'L06',
    stage: 'stage-1',
    num: 6,
    title: 'Location & Direction Particles: 에 vs 에서 & (으)로',
    estMinutes: 20,
    summary: 'Never mix up "at/to" (에) with "doing an action at / from" (에서) or "toward / by means of" ((으)로).',
    vocabIds: ['st19', 'st20', 'cp10', 'cp11'],
    sections: [
      {
        heading: 'Static / Destination (에) vs Action Location (에서)',
        body: 'This is a clean binary distinction once you see it:',
        table: {
          headers: ['Particle', 'Core Function', 'Typical Verbs', 'Example'],
          rows: [
            ['에', '1) Static existence  2) Destination  3) Specific Time', '있다, 없다, 살다, 가다, 오다', '도서관에 있어요 / 학교에 가요 / 7시에 일어나요'],
            ['에서', '1) Place where an ACTION happens  2) Starting point ("from")', '공부하다, 먹다, 일하다, 오다', '도서관에서 공부해요 / 인도에서 왔어요'],
            ['(으)로', '1) Direction ("toward")  2) Tool/Language ("with/in")', '가다, 쓰다, 말하다', '한국어로 말해요 (speak in Korean) / 지하철로 가요']
          ]
        }
      }
    ],
    examples: [
      { ko: '저는 기숙사에 있어요.', rom: 'jeoneun gisuksa-e isseoyo.', en: 'I am in the hostel.', breakdown: 'Static location (있다) → 에' },
      { ko: '기숙사에서 한국어를 공부해요.', rom: 'gisuksa-eseo hangugeo-reul gongbuhaeyo.', en: 'I study Korean at the hostel.', breakdown: 'Active action (공부하다) → 에서' },
      { ko: '내일 한국에 가요.', rom: 'naeil hangug-e gayo.', en: 'I am going to Korea tomorrow.', breakdown: 'Destination (가다) → 에' },
      { ko: '한국어로 일기를 써요.', rom: 'hangugeo-ro ilgi-reul sseoyo.', en: 'I write a diary in Korean.', breakdown: 'Tool/medium (by means of Korean) → 로' }
    ],
    pitfall: 'Do NOT attach 에 to 오늘 (today), 어제 (yesterday), 내일 (tomorrow), 지금 (now), or 매일 (every day)! Say 오늘 공부해요, never 오늘에 공부해요.',
    quiz: [
      {
        q: 'Complete: 도서관___ 책을 읽어요. (I read a book at the library.)',
        options: ['에', '에서', '으로', '을'],
        answer: 1,
        explain: '읽다 (to read) is an action taking place at the library → 도서관에서.'
      },
      {
        q: 'Which sentence is grammatically INCORRECT?',
        options: ['아침 7시에 일어나요.', '내일에 시험이 있어요.', '학교에 가요.', '인도에서 왔어요.'],
        answer: 1,
        explain: '내일 (tomorrow) never takes 에! Say "내일 시험이 있어요."'
      }
    ]
  },
  {
    id: 'L07',
    stage: 'stage-1',
    num: 7,
    title: 'Present Tense Polite Conjugation (-아/어요)',
    estMinutes: 25,
    summary: 'Turn ANY Korean dictionary verb/adjective (-다) into natural everyday polite Korean.',
    vocabIds: ['vb01', 'vb02', 'vb04', 'vb11', 'vb12'],
    sections: [
      {
        heading: 'The 3-Rule Algorithm (Works on 90% of Verbs!)',
        body: 'Step 1: Drop -다 from the dictionary form to get the STEM (어간). Step 2: Inspect the LAST VOWEL of the stem:',
        table: {
          headers: ['Condition on Stem', 'Attach', 'Examples'],
          rows: [
            ['Ends in 하다', '→ 해요', '공부하다 → 공부해요, 설계하다 → 설계해요'],
            ['Last vowel is ㅏ or ㅗ (Bright)', '+ 아요 (contract if no batchim)', '앉다→앉아요, 가다→가요, 오다→와요, 보다→봐요'],
            ['Any other vowel (ㅓ,ㅜ,ㅡ,ㅣ,ㅐ,ㅔ...)', '+ 어요 (contract if no batchim)', '먹다→먹어요, 마시다→마셔요, 배우다→배워요, 쓰다→써요']
          ]
        }
      },
      {
        heading: 'Negating Verbs & Adjectives: 안 + Verb / -지 않아요',
        body: 'Short form (conversational): put 안 right before the verb (안 가요 = don’t go; for noun+하다 verbs, put 안 before 하다: 공부 안 해요!). Long form (formal/written): Stem + 지 않아요 (가지 않아요, 공부하지 않아요).'
      }
    ],
    examples: [
      { ko: '매일 아침 커피를 마셔요.', rom: 'maeil achim keopi-reul masyeoyo.', en: 'I drink coffee every morning.', breakdown: '마시(다) + 어요 → ㅣ+ㅓ contracts to ㅕ → 마셔요' },
      { ko: '저는 전자공학을 공부해요.', rom: 'jeoneun jeonjagonghag-eul gongbuhaeyo.', en: 'I study electronics engineering.', breakdown: '공부하다 → 공부해요' },
      { ko: '오늘은 운동을 안 해요.', rom: 'oneur-eun undong-eul an haeyo.', en: 'Today I am not exercising.', breakdown: '안 goes directly before 해요!' }
    ],
    pitfall: 'Korean present tense (-아/어요) covers BOTH simple present ("I study") and near-future/current action ("I am going now"). Test any verb anytime in Practice Studio → Conjugation!',
    quiz: [
      {
        q: 'What is the polite present form of 배우다 (to learn)?',
        options: ['배우아요', '배워요', '배우해요', '배아요'],
        answer: 1,
        explain: 'Stem 배우 ends in ㅜ (dark vowel) → ㅜ + 어요 contracts to 워요 → 배워요.'
      },
      {
        q: 'How do you politely negate 공부하다 (to study) using 안?',
        options: ['안 공부해요', '공부 안 해요', '공부해요 안', '공부 안다'],
        answer: 1,
        explain: 'For Noun+하다 verbs, 안 goes between the noun and 하다: 공부(를) 안 해요.'
      }
    ]
  },
  {
    id: 'L08',
    stage: 'stage-1',
    num: 8,
    title: 'Past Tense (-았/었어요) & Future Tense (-(으)ㄹ 거예요)',
    estMinutes: 25,
    summary: 'Talk about what you did yesterday and what you will achieve by graduation.',
    vocabIds: ['st25', 'st26', 'vb27', 'cp13'],
    sections: [
      {
        heading: 'Past Tense: Just Swap -요 for -ㅆ어요!',
        body: 'If you already know the present tense (-아/어요), past tense is effortless: take the -아/어 stem, add ㅆ batchim, and finish with 어요!',
        table: {
          headers: ['Dictionary', 'Present (-아/어요)', 'Past (-았/었어요)', 'Future (-(으)ㄹ 거예요)'],
          rows: [
            ['가다 (go)', '가요', '갔어요', '갈 거예요'],
            ['먹다 (eat)', '먹어요', '먹었어요', '먹을 거예요'],
            ['공부하다 (study)', '공부해요', '공부했어요', '공부할 거예요'],
            ['배우다 (learn)', '배워요', '배웠어요', '배울 거예요'],
            ['만들다 (make, ㄹ)', '만들어요', '만들었어요', '만들 거예요 (already ends in ㄹ!)']
          ]
        }
      },
      {
        heading: 'Future Tense: -(으)ㄹ 거예요',
        body: 'Expresses both plans/intentions ("I am going to...") and probable predictions ("It will probably..."). Vowel/ㄹ stem → +ㄹ 거예요 (갈 거예요, 살 거예요). Consonant stem → +을 거예요 (먹을 거예요, 읽을 거예요).'
      }
    ],
    examples: [
      { ko: '어제 한국어 수업을 들었어요.', rom: 'eoje hangugeo sueob-eul deureosseoyo.', en: 'Yesterday I took a Korean class.', breakdown: '듣다 (ㄷ irreg.) → 들어 + ㅆ어요 → 들었어요' },
      { ko: '내일 도서관에서 복습할 거예요.', rom: 'naeil doseogwan-eseo bokseupal geoyeyo.', en: 'Tomorrow I will review at the library.', breakdown: '복습하(다) + ㄹ 거예요' },
      { ko: '졸업 전까지 TOPIK 5급을 딸 거예요.', rom: 'joreop jeonkkaji TOPIK ogeub-eul ttal geoyeyo.', en: 'Before graduation I will earn TOPIK Level 5.', breakdown: '따다 (earn a cert/license) → 딸 거예요' }
    ],
    pitfall: 'In future tense, stems ending in ㄹ (살다, 만들다, 알다) do NOT add another 을 — just attach 거예요 directly: 만들 거예요 (never 만들을 거예요!).',
    quiz: [
      {
        q: 'What is the polite past tense of 보다 (to watch)?',
        options: ['보았어요 / 봤어요', '보었어요', '봤아요', '본어요'],
        answer: 0,
        explain: '보다 → 봐 + ㅆ어요 → 봤어요 (uncontracted 보았어요 is also valid in writing).'
      },
      {
        q: 'How do you say "I will live in Seoul" using 살다 (to live)?',
        options: ['서울에 살을 거예요', '서울에 살 거예요', '서울에 사을 거예요', '서울에 살했어요'],
        answer: 1,
        explain: '살 already ends in ㄹ, so attach 거예요 directly → 살 거예요.'
      }
    ]
  },
  {
    id: 'L09',
    stage: 'stage-1',
    num: 9,
    title: 'Two Number Systems (Sino-Korean vs Native Korean) & Time',
    estMinutes: 25,
    summary: 'Master both Korean number systems and tell time, dates, and counts without hesitation.',
    vocabIds: ['st23', 'tm01', 'tm08', 'tm10'],
    sections: [
      {
        heading: 'Why Korean Has Two Number Systems',
        body: 'Sino-Korean numbers (일, 이, 삼...) come from Chinese roots and handle dates, minutes, money, phone numbers, academic years, and anything above 99. Native Korean numbers (하나, 둘, 셋...) handle hours on the clock, ages, and counting physical items (1–99).',
        table: {
          headers: ['#', 'Sino-Korean (Dates, Min, Won, Grade)', 'Native Korean (Hours, Items, Age)', 'Native Before Counter'],
          rows: [
            ['1', '일 (il)', '하나 (hana)', '한 (한 시간, 한 시)'],
            ['2', '이 (i)', '둘 (dul)', '두 (두 개, 두 시)'],
            ['3', '삼 (sam)', '셋 (set)', '세 (세 명, 세 시)'],
            ['4', '사 (sa)', '넷 (net)', '네 (네 권, 네 시)'],
            ['5–10', '오, 육, 칠, 팔, 구, 십', '다섯, 여섯, 일곱, 여덟, 아홉, 열', '(unchanged!)']
          ]
        }
      },
      {
        heading: 'Telling Time = Native Hour + Sino Minute!',
        body: 'Example: 7:30 = 일곱 시 삼십 분 (7[native] hour + 30[sino] minute). Duration "1 hour" = 한 시간; "30 minutes" = 삼십 분.'
      }
    ],
    examples: [
      { ko: '하루에 한 시간 한국어를 공부해요.', rom: 'haru-e han sigan hangugeo-reul gongbuhaeyo.', en: 'I study Korean for one hour a day.', breakdown: '하나 shortens to 한 before counter 시간!' },
      { ko: '지금 오후 아홉 시 사십 분이에요.', rom: 'jigeum ohu ahop si sasip bun-ieyo.', en: 'It is 9:40 PM now.', breakdown: '아홉 시 (native) + 사십 분 (sino)' },
      { ko: '저는 1학년 2학기예요.', rom: 'jeoneun ilhangnyeon ihakgi-yeyo.', en: 'I am in 1st year, 2nd term.', breakdown: '학년 (year) & 학기 (term) use Sino-Korean!' }
    ],
    pitfall: 'Notice the 4 Native numbers that shorten before ANY counter: 하나→한, 둘→두, 셋→세, 넷→네 (and 스물→스무 for 20). Say 한 개, 두 시 — never 하나 개 or 둘 시!',
    quiz: [
      {
        q: 'How do you say "2 hours"?',
        options: ['이 시간', '둘 시간', '두 시간', '두 시'],
        answer: 2,
        explain: '시간 (duration in hours) uses Native Korean, and 둘 shortens to 두 → 두 시간. (두 시 = 2 o’clock!)'
      },
      {
        q: 'Which number system is used for minutes (분) and money (원)?',
        options: ['Native Korean', 'Sino-Korean', 'Both mixed', 'English loanwords'],
        answer: 1,
        explain: 'Minutes (분), Won (원), dates (월/일), and grades (학년) all use Sino-Korean!'
      }
    ]
  },

  // ======================== STAGE 2 ========================
  {
    id: 'L10',
    stage: 'stage-2',
    num: 10,
    title: 'Connecting Clauses: -고, -지만, -아/어서, -(으)니까',
    estMinutes: 25,
    summary: 'Stop speaking in choppy 3-word sentences — connect thoughts with "and", "but", and "because".',
    vocabIds: ['tm11', 'tm12', 'tm13', 'tm15'],
    sections: [
      {
        heading: 'The 4 Essential Clause Connectors',
        body: 'In Korean, connectors attach directly to the verb stem of the first clause:',
        table: {
          headers: ['Connector', 'Meaning', 'Key Grammar Rule', 'Example'],
          rows: [
            ['-고', 'and / and then', 'Attach straight to stem', '밥을 먹고 공부해요 (eat and study)'],
            ['-지만', 'but / although', 'Can follow past tense (-았/었지만)', '어렵지만 재미있어요 (hard, but fun)'],
            ['-아/어서', 'so / because (neutral cause)', 'NEVER put past tense before -아서! Cannot end in imperative', '바빠서 못 갔어요 (busy, so couldn’t go)'],
            ['-(으)니까', 'because / since (reason for command/suggestion)', 'USE THIS before -(으)세요 / -(으)ㄹ까요!', '중요하니까 복습하세요 (since it’s important, review!)']
          ]
        }
      }
    ],
    examples: [
      { ko: '수업이 끝나고 도서관에 갔어요.', rom: 'sueob-i kkeunnago doseogwan-e gasseoyo.', en: 'Class ended and I went to the library.', breakdown: '끝나다 + 고 (sequential action)' },
      { ko: '처음에는 어렵지만 매일 하면 쉬워져요.', rom: 'cheoeum-eneun eoryeopjiman maeil hamyeon swiwojyeoyo.', en: 'At first it is hard, but if you do it daily it gets easier.', breakdown: '어렵다 + 지만 (contrast)' },
      { ko: '피곤해서 일찍 잤어요.', rom: 'pigonhaeseo iljjik jasseoyo.', en: 'I was tired, so I slept early.', breakdown: '피곤하(다) → 피곤해서 (past tense ONLY on final verb 잤어요!)' },
      { ko: '발음이 중요하니까 소리 내서 읽으세요.', rom: 'bareum-i jungyohanikka sori naeseo ilgeuseyo.', en: 'Since pronunciation is important, please read aloud.', breakdown: 'Command -(으)세요 requires -(으)니까, NOT -아서!' }
    ],
    pitfall: 'NEVER say "피곤했어서 잤어요" (double past) or "바빠서 쉬세요" (command after -아서). Remember: -아/어서 hates past tense before it AND hates commands after it; use -(으)니까 for commands/suggestions!',
    quiz: [
      {
        q: 'Which sentence is grammatically CORRECT?',
        options: ['늦었어서 택시를 탔어요.', '늦어서 택시를 탔어요.', '늦어서 빨리 가세요.', '늦고니까 탔어요.'],
        answer: 1,
        explain: '-아/어서 never takes past tense before it; tense is marked on the final verb (탔어요).'
      },
      {
        q: 'Choose the natural connector before a polite request: 날씨가 추우___ 옷을 따뜻하게 입으세요.',
        options: ['-아서', '-니까', '-지만', '-고'],
        answer: 1,
        explain: 'Before an imperative (입으세요), Korean requires -(으)니까 → 추우니까.'
      }
    ]
  },
  {
    id: 'L11',
    stage: 'stage-2',
    num: 11,
    title: 'Desire (-고 싶다), Ability (-(으)ㄹ 수 있다), Obligation (-아/어야 되다)',
    estMinutes: 25,
    summary: 'Express what you want to do, can do, and must do — high-mileage modal patterns.',
    vocabIds: ['aj13', 'aj22', 'vb24', 'cp27'],
    sections: [
      {
        heading: 'The Core Modal Toolkit',
        table: {
          headers: ['Pattern', 'Meaning', 'Negative Form', 'Example'],
          rows: [
            ['Verb + -고 싶다', 'want to [verb]', '-고 싶지 않다 / 안 -고 싶다', '한국에서 일하고 싶어요'],
            ['Verb + -(으)ㄹ 수 있다', 'can / able to', '-(으)ㄹ 수 없다 (or 못 + Verb)', '한글을 읽을 수 있어요'],
            ['Verb + -아/어야 되다/하다', 'must / have to', '-(으)면 안 되다 (must not)', '매일 복습해야 해요'],
            ['Verb + -(으)면', 'if / when [condition]', '-지 않으면 (if not)', '매일 하면 유창해져요']
          ]
        }
      }
    ],
    examples: [
      { ko: '이제 한글을 빠르게 읽을 수 있어요.', rom: 'ije hangeur-eul ppareuge ilgeul su isseoyo.', en: 'Now I can read Hangul quickly.', breakdown: '읽(다) + 을 수 있어요' },
      { ko: '반도체 설계를 깊이 공부하고 싶어요.', rom: 'bandoche seolgye-reul gipi gongbuhago sipeoyo.', en: 'I want to study semiconductor design deeply.', breakdown: '공부하(다) + 고 싶어요' },
      { ko: '오늘 안에 과제를 제출해야 해요.', rom: 'oneul an-e gwaje-reul jechulhaeya haeyo.', en: 'I have to submit the assignment within today.', breakdown: '제출하(다) → 제출해야 해요' }
    ],
    pitfall: 'For a THIRD person ("He/She wants to..."), Korean switches -고 싶다 to -고 싶어 하다! Say "친구가 한국에 가고 싶어 해요", not "친구가 가고 싶어요".',
    quiz: [
      {
        q: 'How do you say "I can speak Korean"?',
        options: ['한국어를 말할 수 있어요.', '한국어를 말하고 있어요.', '한국어를 말해야 해요.', '한국어를 말할 거예요.'],
        answer: 0,
        explain: '-(으)ㄹ 수 있다 expresses ability: 말하다 → 말할 수 있어요.'
      },
      {
        q: 'How do you say "I must practice every day" (연습하다)?',
        options: ['매일 연습하고 싶어요.', '매일 연습해야 해요.', '매일 연습할 수 있어요.', '매일 연습했어요.'],
        answer: 1,
        explain: '하다 → 해야 해요 expresses obligation ("must / have to").'
      }
    ]
  },
  {
    id: 'L12',
    stage: 'stage-2',
    num: 12,
    title: 'Speech Levels & Honorifics (-(으)시-, 해요체, 하십시오체)',
    estMinutes: 25,
    summary: 'Navigate Korean politeness accurately with professors, senior engineers, and classmates.',
    vocabIds: ['cp04', 'st02', 'st15', 'ai29'],
    sections: [
      {
        heading: 'The 3 Speech Levels You Actually Need',
        body: 'Korean separates WHO you are talking TO (speech level at sentence end) from WHO you are talking ABOUT (subject honorific -(으)시-).',
        table: {
          headers: ['Speech Level', 'Ending', 'When to Use'],
          rows: [
            ['Formal Polite (하십시오체)', '-ㅂ니다 / -습니다 / -ㅂ니까?', 'Presentations, job interviews, emails to Korean professors, news'],
            ['Standard Polite (해요체)', '-아/어요', 'Everyday default! Safe with strangers, colleagues, seniors, cafés'],
            ['Casual (반말)', '-아/어 (drop 요)', 'Close friends of the same age or younger — wait until invited!']
          ]
        }
      },
      {
        heading: 'Subject Honorific -(으)시- & Special Honorific Verbs',
        body: 'When the SUBJECT of the sentence is someone respected (like a professor or elder), insert -(으)시- into the verb stem (가다 → 가시다 → 가세요; 읽다 → 읽으시다 → 읽으세요). A few common verbs have special honorific twins: 먹다→드시다, 자다→주무시다, 있다→계시다, 말하다→말씀하시다.'
      }
    ],
    examples: [
      { ko: '교수님께서 연구실에 계세요.', rom: 'gyosunim-kkeseo yeongusir-e gyeseyo.', en: 'The professor is in the research lab.', breakdown: '께서 (honorific 이/가) | 계시다 (honorific 있다)' },
      { ko: '천천히 말씀해 주세요.', rom: 'cheoncheonhi malsseumhae juseyo.', en: 'Please speak slowly.', breakdown: '말씀하다 (honorific speak) + -아/어 주세요 (please do for me)' },
      { ko: '안녕하십니까, 전자공학 전공 학생입니다.', rom: 'annyeonghasimnikka, jeonjagonghak jeongong haksaeng-imnida.', en: 'Hello (formal), I am an ECE major student.', breakdown: '하십시오체 — ideal for interviews & formal intros!' }
    ],
    pitfall: 'NEVER use honorific -(으)시- for YOURSELF! Even in a super polite interview, say 저는 학생입니다 (never 저는 학생이세요).',
    quiz: [
      {
        q: 'Which ending is most appropriate when emailing a KAIST professor or giving a formal presentation?',
        options: ['반말 (-아/어)', '하십시오체 (-ㅂ니다/습니다)', 'No verb ending', 'Command -(으)라'],
        answer: 1,
        explain: 'Formal polite 하십시오체 (-ㅂ니다/습니다) is standard in academic emails and presentations.'
      },
      {
        q: 'What is the honorific verb for 있다 when referring to a professor being in their office?',
        options: ['드시다', '주무시다', '계시다', '있다시다'],
        answer: 2,
        explain: '계시다 is the honorific counterpart of 있다 for respected people.'
      }
    ]
  },
  {
    id: 'L13',
    stage: 'stage-2',
    num: 13,
    title: 'Noun Modifiers & Relative Clauses (-는 / -(으)ㄴ / -(으)ㄹ)',
    estMinutes: 25,
    summary: 'The superpower of intermediate Korean: turn any verb or adjective into a rich modifier BEFORE a noun!',
    vocabIds: ['aj09', 'aj12', 't201', 'ec03'],
    sections: [
      {
        heading: 'Everything Modifies From the LEFT in Korean',
        body: 'English puts relative clauses AFTER the noun ("the chip [that Korea designed]"). Korean puts the entire clause BEFORE the noun: "[한국이 설계한] 칩"! Memorize this golden table:',
        table: {
          headers: ['Word Type & Tense', 'Ending + Noun', 'Example'],
          rows: [
            ['Adjective (Present)', '-(으)ㄴ + Noun', '빠른 칩 (fast chip), 중요한 기술 (important tech)'],
            ['Action Verb (Present / Ongoing)', '-는 + Noun', '공부하는 학생 (student who studies / is studying)'],
            ['Action Verb (Past / Completed)', '-(으)ㄴ + Noun', '어제 읽은 논문 (paper that I read yesterday)'],
            ['Action Verb (Future / Planned)', '-(으)ㄹ + Noun', '내일 발표할 자료 (slides I will present tomorrow)']
          ]
        }
      }
    ],
    examples: [
      { ko: '제가 매일 공부하는 언어는 한국어예요.', rom: 'jega maeil gongbuhaneun eoneo-neun hangugeo-yeyo.', en: 'The language that I study every day is Korean.', breakdown: '[제가 매일 공부하는] modifies 언어!' },
      { ko: '어제 설계한 회로가 잘 작동해요.', rom: 'eoje seolgyehan hoero-ga jal jakdonghaeyo.', en: 'The circuit I designed yesterday works well.', breakdown: '설계하(다) + ㄴ (past action modifier) + 회로' },
      { ko: '전력 효율이 높은 프로세서가 필요해요.', rom: 'jeollyeok hyoyur-i nopeun peuroseseo-ga piryohaeyo.', en: 'A processor with high power efficiency is needed.', breakdown: '높(다) + 은 (adjective modifier) + 프로세서' }
    ],
    pitfall: '있다 and 없다 (including 재미있다, 맛있다) ALWAYS take -는, NOT -은! Say 재미있는 수업 (interesting class), never 재미있은 수업.',
    quiz: [
      {
        q: 'How do you say "the paper that I read yesterday" (읽다 = read, 논문 = paper)?',
        options: ['어제 읽는 논문', '어제 읽은 논문', '어제 읽을 논문', '어제 읽어요 논문'],
        answer: 1,
        explain: 'Past completed action modifier on consonant stem 읽- → 읽은 논문.'
      },
      {
        q: 'How do you say "an interesting class" (재미있다 = to be interesting)?',
        options: ['재미있은 수업', '재미있는 수업', '재미있을 수업', '재미있한 수업'],
        answer: 1,
        explain: '있다/없다 compounds always take -는 → 재미있는 수업!'
      }
    ]
  },

  // ======================== STAGE 3 ========================
  {
    id: 'L14',
    stage: 'stage-3',
    num: 14,
    title: 'Formal Written Style (해라체 / -(ㄴ/는)다) for News & Papers',
    estMinutes: 25,
    summary: 'Unlock Korean news articles, Wikipedia, textbooks, and Samsung/SK Hynix engineering blogs!',
    vocabIds: ['t202', 't209', 't210', 't211'],
    sections: [
      {
        heading: 'Why Written Korean Looks Different From Spoken Korean',
        body: 'Korean newspapers, technical blogs, Wikipedia, and academic papers do NOT use -아/어요. They use the neutral plain written form (평서문 해라체):',
        table: {
          headers: ['Type', 'Plain Written Ending', 'Example'],
          rows: [
            ['Action Verb (Present)', '-ㄴ다 (vowel/ㄹ) / -는다 (consonant)', '증가한다 (increases), 읽는다 (reads), 만든다 (makes)'],
            ['Adjective (Present)', 'Dictionary form (-다) unchanged!', '중요하다 (is important), 빠르다 (is fast), 크다 (is large)'],
            ['Past Tense (Both)', '-았/었다', '개발했다 (developed), 증가했다 (increased)'],
            ['Noun Copula (이다)', '-(이)다', '핵심 기술이다 (is core tech), 반도체다 (is a semiconductor)']
          ]
        }
      }
    ],
    examples: [
      { ko: 'AI 연산 수요가 빠르게 증가한다.', rom: 'AI yeonsan suyo-ga ppareuge jeunggahanda.', en: 'Demand for AI compute is rising rapidly.', breakdown: '증가하다 (action verb) → 증가한다' },
      { ko: '저전력 설계는 매우 중요하다.', rom: 'jeojeollyeok seolgye-neun maeu jungyohada.', en: 'Low-power design is very important.', breakdown: '중요하다 (adjective stays -다!)' },
      { ko: '한국 기업이 차세대 HBM을 개발했다.', rom: 'hanguk gieob-i chasedae HBM-eul gaebalhaetda.', en: 'A Korean company developed next-gen HBM.', breakdown: '개발하다 → 개발했다' }
    ],
    pitfall: 'Beginners often confuse plain written style with rude 반말. In articles, textbooks, and TOPIK II essays, -(ㄴ/는)다 is completely neutral and professional — never rude!',
    quiz: [
      {
        q: 'In a Korean tech article, how is the present tense of 만들다 (to make, ㄹ stem) written?',
        options: ['만들는다', '만든다', '만들다', '만들어다'],
        answer: 1,
        explain: 'ㄹ drops before ㄴ in plain written style: 만들다 → 만든다!'
      },
      {
        q: 'Which of these is an adjective in plain written style (unchanged from dictionary form)?',
        options: ['먹는다', '공부한다', '복잡하다', '간다'],
        answer: 2,
        explain: 'Adjectives keep their dictionary form (-다) in present plain written style: 복잡하다.'
      }
    ]
  },
  {
    id: 'L15',
    stage: 'stage-3',
    num: 15,
    title: 'Indirect Quotation (-다고 / -(이)라고 / -냐고 / -자고 하다)',
    estMinutes: 25,
    summary: 'Report what papers claim, what professors say, and what news reports state.',
    vocabIds: ['t205', 't213', 't225', 'ai19'],
    sections: [
      {
        heading: 'The 4 Indirect Quotation Frames',
        table: {
          headers: ['Sentence Type Quoted', 'Pattern', 'Example'],
          rows: [
            ['Statement (Verb / Adj / Noun)', '-(ㄴ/는)다고 / -다고 / -(이)라고 하다', '성능이 높다고 해요 (say performance is high)'],
            ['Question ("asked if...")', '-(느)냐고 묻다/하다', '언제 끝냐고 물었어요 (asked when it ends)'],
            ['Suggestion ("suggested let’s...")', '-자고 하다', '같이 연구하자고 했어요 (suggested researching together)'],
            ['Command ("told to...")', '-(으)라고 하다', '자료를 보내라고 했어요 (told me to send the file)']
          ]
        }
      }
    ],
    examples: [
      { ko: '이 논문은 대역폭이 핵심이라고 설명한다.', rom: 'i nonmun-eun daeyeokpog-i haeksim-irago seolmyeonghanda.', en: 'This paper explains that bandwidth is the key.', breakdown: '핵심(noun) + 이라고 설명한다' },
      { ko: '교수님이 이 실험을 다시 해 보라고 하셨어요.', rom: 'gyosunim-i i silheom-eul dasi hae borago hasyeosseoyo.', en: 'The professor told us to try this experiment again.', breakdown: '해 보다 + (으)라고 하셨어요' },
      { ko: '내년부터 양산을 시작한다고 발표했어요.', rom: 'naenyeonbuteo yangsan-eul sijakandago balpyohaesseoyo.', en: 'They announced that mass production starts next year.', breakdown: '시작하(다) + ㄴ다고 발표했어요' }
    ],
    pitfall: 'In everyday speech, -다고 해요 frequently contracts to -대요 (비싸대요 = "I heard it’s expensive"), and -(이)라고 해요 contracts to -(이)래요. You will hear these constantly in Korea!',
    quiz: [
      {
        q: 'How do you report "The article says that yield increased (수율이 증가했다)"?',
        options: ['수율이 증가했다고 해요.', '수율이 증가했냐고 해요.', '수율이 증가했자고 해요.', '수율이 증가했라고 해요.'],
        answer: 0,
        explain: 'Past statements attach -다고 directly to -았/었: 증가했다고 해요.'
      }
    ]
  },
  {
    id: 'L16',
    stage: 'stage-3',
    num: 16,
    title: 'TOPIK II Logical Connectors (-(으)므로, -는 반면, -(으)ㄴ/는데도)',
    estMinutes: 25,
    summary: 'Understand and write high-scoring TOPIK II essays and technical cause-contrast arguments.',
    vocabIds: ['t206', 't212', 't218', 't219'],
    sections: [
      {
        heading: 'Precision Logic Connectors for Technical & Academic Korean',
        table: {
          headers: ['Pattern', 'English Equivalent', 'Usage Example'],
          rows: [
            ['-(으)므로 / -기 때문에', 'therefore / because of', '전력이 중요하므로 저전력 설계를 적용한다.'],
            ['-는 반면(에)', 'whereas / on the other hand', '속도는 빠른 반면 발열이 심하다.'],
            ['-(으)ㄴ/는데도', 'even though / despite', '크기가 작은데도 성능이 뛰어나다.'],
            ['-(으)면서', 'while / as (simultaneous)', '공정이 미세화되면서 비용이 증가했다.'],
            ['-기 위해서', 'in order to', '병목을 해결하기 위해 HBM을 사용한다.']
          ]
        }
      }
    ],
    examples: [
      { ko: 'GPU는 범용성이 높은 반면, NPU는 추론 전력 효율이 뛰어나다.', rom: 'GPU-neun beomyongseong-i nopeun banmyeon, NPU-neun churon jeollyeok hyoyur-i ttwieonada.', en: 'Whereas GPUs have high generality, NPUs excel in inference power efficiency.', breakdown: '높(다)+은 반면 (formal contrast!)' },
      { ko: '지연 시간을 줄이기 위해 캐시 구조를 최적화했다.', rom: 'jiyeon sigan-eul jurigi wihae kaesi gujo-reul choejeokhwahaetda.', en: 'To reduce latency, we optimized the cache architecture.', breakdown: '줄이(다)+기 위해 (in order to reduce)' },
      { ko: '공정이 매우 복잡한데도 수율을 높이는 데 성공했다.', rom: 'gongjeong-i maeu bokjapandedo suyur-eul nopineun de seonggonghaetda.', en: 'Even though the process is very complex, they succeeded in raising yield.', breakdown: '복잡하(다)+ㄴ데도 (despite being complex)' }
    ],
    pitfall: 'Remember that -기 위해(서) can ONLY attach to action verbs (never adjectives like 크다). For nouns, use Noun + 을/를 위해(서) (예: 효율을 위해).',
    quiz: [
      {
        q: 'Which connector cleanly expresses "whereas / on the other hand" in a technical comparison?',
        options: ['-기 때문에', '-는 반면(에)', '-기 위해', '-(으)므로'],
        answer: 1,
        explain: '-는/-(으)ㄴ 반면(에) directly contrasts two properties ("whereas").'
      }
    ]
  },

  // ======================== STAGE 4: ECE & AI CHIPS TRACK ========================
  {
    id: 'L17',
    stage: 'stage-4',
    num: 17,
    title: 'Semiconductor Fabrication & VLSI Korean (반도체 8대 공정)',
    estMinutes: 25,
    summary: 'Decode Korean semiconductor newsrooms (Samsung DS, SK Hynix, TheElec) with core fab & circuit terminology.',
    vocabIds: ['ec01', 'ec07', 'ec08', 'ec11', 'ec12', 'ec13', 'ec14', 'ec15'],
    sections: [
      {
        heading: 'How Korean Technical Terms Are Built (Hanja Compounding!)',
        body: 'Korean technical vocabulary is shockingly logical because most terms are 2–4 syllable Sino-Korean compounds. Learn the building blocks once and decode hundreds of engineering terms on sight:',
        table: {
          headers: ['Korean Term', 'Literal Building Blocks', 'Engineering Meaning'],
          rows: [
            ['반도체 (半導體)', '반(half) + 도(conduct) + 체(body)', 'Semiconductor'],
            ['집적회로 (集積回路)', '집적(integrate/pack) + 회로(circuit)', 'Integrated Circuit (IC / VLSI)'],
            ['노광 (露光)', '노(expose) + 광(light)', 'Photolithography'],
            ['식각 (蝕刻)', '식(erode) + 각(carve)', 'Etching'],
            ['증착 (蒸着)', '증(vapor) + 착(deposit/adhere)', 'Deposition (CVD/ALD/PVD)'],
            ['미세공정 (微細工程)', '미세(micro/fine) + 공정(process)', 'Advanced / Fine Process Node (e.g., 2nm)'],
            ['수율 (收率)', '수(yield/collect) + 율(rate)', 'Manufacturing Yield']
          ]
        }
      }
    ],
    examples: [
      { ko: '실리콘 웨이퍼 위에 극자외선 노광으로 미세 회로를 그린다.', rom: 'sillikon weipeo wi-e geukjaoeseon nogwang-euro mise hoero-reul geurinda.', en: 'Fine circuits are patterned onto a silicon wafer using EUV lithography.', breakdown: '극자외선 (EUV = Extreme Ultraviolet) + 노광 (lithography)' },
      { ko: '파운드리 경쟁에서는 2나노 공정 수율 확보가 관건이다.', rom: 'paundeuri gyeongjaeng-eseoneun inano gongjeong suyul hwakbo-ga gwanggeon-ida.', en: 'In foundry competition, securing 2nm process yield is the decisive factor.', breakdown: '확보 (securing) | 관건 (key/decisive factor)' }
    ],
    pitfall: 'Notice how Korean mixes pure Sino-Korean terms (노광, 식각, 수율) with Hangul-transliterated English loanwords (웨이퍼, 파운드리, 팹리스, 패키징, 트랜지스터). Knowing BOTH is essential!',
    quiz: [
      {
        q: 'What does 노광 (露光) mean in semiconductor manufacturing?',
        options: ['Packaging', 'Photolithography', 'Etching', 'Yield testing'],
        answer: 1,
        explain: '노(expose) + 광(light) = photolithography!'
      },
      {
        q: 'Which term means "manufacturing yield"?',
        options: ['공정', '증착', '수율', '적층'],
        answer: 2,
        explain: '수율 (suyul) = yield — one of the most frequent words in Korean semiconductor news.'
      }
    ]
  },
  {
    id: 'L18',
    stage: 'stage-4',
    num: 18,
    title: 'AI Accelerators, HBM & Korean Lab/Career Communication',
    estMinutes: 30,
    summary: 'Read AI chip architecture briefings and communicate professionally with Korean research labs & engineers.',
    vocabIds: ['ai02', 'ai03', 'ai04', 'ai05', 'ai06', 'ai07', 'ai14', 'ai25'],
    sections: [
      {
        heading: 'Core AI Hardware Ecosystem in Korea',
        body: 'Korea’s AI chip ecosystem spans memory giants (SK Hynix & Samsung Electronics leading HBM3E/HBM4), foundry (Samsung Foundry), AI NPU fabless startups (Rebellions/리벨리온, FuriosaAI/퓨리오사AI, DeepX/딥엑스), and world-class research hubs (KAIST, SNU, POSTECH, ETRI).',
        table: {
          headers: ['Korean Term', 'English Term', 'Typical Collocation'],
          rows: [
            ['고대역폭 메모리 (HBM)', 'High Bandwidth Memory', 'HBM을 수직 적층하다 (vertically stack HBM)'],
            ['신경망 처리장치 (NPU)', 'Neural Processing Unit', '저전력 추론용 NPU를 설계하다'],
            ['메모리 병목 현상', 'Memory bottleneck', '병목 현상을 해소/극복하다'],
            ['전력 효율 / 발열 제어', 'Power efficiency / Thermal mgmt', '와트당 성능을 극대화하다'],
            ['하드웨어-소프트웨어 공동 최적화', 'HW-SW Co-optimization', '컴파일러와 함께 최적화하다']
          ]
        }
      },
      {
        heading: 'Professional Korean Email & Interview Templates',
        body: '1) Opening: 교수님 안녕하십니까. [학교] 전자통신공학 전공 [이름]입니다.  2) Purpose: ...에 관해 여쭙고자 메일 드립니다.  3) Closing: 바쁘신 와중에 읽어 주셔서 감사합니다. / 검토해 주시면 감사하겠습니다.  4) Sign-off: [이름] 드림 (Respectfully, [Name]).'
      }
    ],
    examples: [
      { ko: 'AI 추론 워크로드에서는 지연 시간과 전력 효율이 가장 중요합니다.', rom: 'AI churon wokeurodeu-eseoneun jiyeon sigan-gwa jeollyeok hyoyur-i gajang jungyohamnida.', en: 'In AI inference workloads, latency and power efficiency are the most critical.', breakdown: '추론 (inference) | 지연 시간 (latency) | 전력 효율 (power efficiency)' },
      { ko: '저는 RTL 설계와 AI 가속기 아키텍처에 깊은 관심이 있습니다.', rom: 'jeoneun RTL seolgye-wa AI gasokgi akitekcheo-e gipeun gwansim-i itseumnida.', en: 'I have a deep interest in RTL design and AI accelerator architecture.', breakdown: 'A golden sentence for your future KAIST / Korean startup interview!' },
      { ko: '바쁘신 와중에 검토해 주셔서 진심으로 감사드립니다.', rom: 'bappeusin wajung-e geomtohae jusyeoseo jinsimeuro gamsadeurimnida.', en: 'Thank you sincerely for reviewing this amidst your busy schedule.', breakdown: 'Standard, polished Korean professional email closing.' }
    ],
    pitfall: 'When signing off a Korean email to a professor or senior engineer, write "[Your Name] 드림" or "[Your Name] 올림" — never translate English "Best regards" literally!',
    quiz: [
      {
        q: 'What does 고대역폭 메모리 stand for?',
        options: ['Static RAM', 'High Bandwidth Memory (HBM)', 'Non-volatile Flash', 'Cache Controller'],
        answer: 1,
        explain: '고(high) + 대역폭(bandwidth) + 메모리(memory) = HBM!'
      },
      {
        q: 'Which sign-off is standard at the end of a respectful Korean email to a professor?',
        options: ['안녕!', '[Name] 드림 / 올림', '감사요', '잘 있어'],
        answer: 1,
        explain: '[Name] 드림 (or 올림) is the standard polite Korean email sign-off.'
      }
    ]
  }
];
