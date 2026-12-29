// Practice Studio Datasets:
// 1. Conjugation Drill Bank (Regular, 하다, ㅡ, ㅂ, ㄷ, ㅅ, 르, ㄹ)
// 2. 2-Beolsik Korean Keyboard Typing Lessons (6 Progressive Tiers)
// 3. Graded Reading & Shadowing Passages (Level 0 -> Level 4 Semiconductor/AI Chip Korean)

export const CONJUGATION_BANK = [
  { dict: '가다', en: 'to go', type: 'regular', note: 'Vowel ㅏ merges with 아요 → 가요' },
  { dict: '오다', en: 'to come', type: 'regular', note: 'Vowel ㅗ + 아요 contracts → 와요' },
  { dict: '먹다', en: 'to eat', type: 'regular', note: 'Has batchim ㄱ + dark vowel ㅓ → 먹어요' },
  { dict: '읽다', en: 'to read', type: 'regular', note: 'Compound batchim ㄺ + ㅣ → 읽어요 [일거요]' },
  { dict: '보다', en: 'to see / watch', type: 'regular', note: 'ㅗ + 아요 → 봐요' },
  { dict: '마시다', en: 'to drink', type: 'regular', note: 'ㅣ + 어요 contracts → 마셔요' },
  { dict: '배우다', en: 'to learn', type: 'regular', note: 'ㅜ + 어요 contracts → 배워요' },
  { dict: '공부하다', en: 'to study', type: 'regular', note: 'All -하다 verbs become -해요!' },
  { dict: '설계하다', en: 'to design (circuits/chips)', type: 'regular', note: '-하다 → -해요 (설계해요)' },
  { dict: '분석하다', en: 'to analyze', type: 'regular', note: '-하다 → -해요 (분석해요)' },
  { dict: '쓰다', en: 'to write / use', type: 'regular', note: 'ㅡ drops before vowel → 써요' },
  { dict: '크다', en: 'to be big', type: 'regular', note: 'ㅡ drops → 커요' },
  { dict: '바쁘다', en: 'to be busy', type: 'regular', note: 'ㅡ drops; preceding syllable 바 has ㅏ → 바빠요' },
  { dict: '예쁘다', en: 'to be pretty', type: 'regular', note: 'ㅡ drops; preceding syllable 예 is not ㅏ/ㅗ → 예뻐요' },
  { dict: '쉽다', en: 'to be easy', type: 'ㅂ', note: 'ㅂ irregular: ㅂ → 우 + 어요 → 쉬워요' },
  { dict: '어렵다', en: 'to be difficult', type: 'ㅂ', note: 'ㅂ irregular: ㅂ → 우 + 어요 → 어려워요' },
  { dict: '춥다', en: 'to be cold', type: 'ㅂ', note: 'ㅂ irregular: ㅂ → 우 + 어요 → 추워요' },
  { dict: '돕다', en: 'to help', type: 'ㅂ', note: 'ㅂ irregular special bright vowel: ㅂ → 오 + 아요 → 도와요' },
  { dict: '듣다', en: 'to listen', type: 'ㄷ', note: 'ㄷ irregular: ㄷ → ㄹ before vowel → 들어요' },
  { dict: '걷다', en: 'to walk', type: 'ㄷ', note: 'ㄷ irregular: ㄷ → ㄹ before vowel → 걸어요' },
  { dict: '묻다', en: 'to ask', type: 'ㄷ', note: 'ㄷ irregular: ㄷ → ㄹ before vowel → 물어요' },
  { dict: '짓다', en: 'to build / make', type: 'ㅅ', note: 'ㅅ irregular: ㅅ drops without vowel contraction → 지어요' },
  { dict: '모르다', en: 'to not know', type: '르', note: '르 irregular: ㅡ drops, ㄹ doubles → 몰라요' },
  { dict: '빠르다', en: 'to be fast', type: '르', note: '르 irregular: 빠 + ㄹ + 라요 → 빨라요' },
  { dict: '다르다', en: 'to be different', type: '르', note: '르 irregular: 다 + ㄹ + 라요 → 달라요' },
  { dict: '살다', en: 'to live', type: 'ㄹ', note: 'ㄹ stem drops before ㅂ/ㅅ: 삽니다, 사세요 (but 살아요!)' },
  { dict: '만들다', en: 'to make / build', type: 'ㄹ', note: 'ㄹ stem drops before ㅂ/ㅅ: 만듭니다, 만드세요' },
  { dict: '알다', en: 'to know', type: 'ㄹ', note: 'ㄹ stem drops before ㅂ/ㅅ: 압니다, 아세요' }
];

export const TYPING_LEVELS = [
  {
    id: 'lvl1',
    title: 'Level 1: Home Row & Simple Syllables',
    desc: 'Left hand = consonants (ㅁㄴㅇㄹㅎ), Right hand = vowels (ㅗㅓㅏㅣ).',
    prompts: ['가', '나', '다', '라', '마', '아', '하', '노', '어', '이', '하나', '나라', '아이', '마음']
  },
  {
    id: 'lvl2',
    title: 'Level 2: Core Beginner Words',
    desc: 'Practice adding final consonants (받침) and switching hands smoothly.',
    prompts: ['한국', '사람', '친구', '시간', '오늘', '내일', '학교', '공부', '도서관', '안녕하세요']
  },
  {
    id: 'lvl3',
    title: 'Level 3: Tense Consonants (Shift Key)',
    desc: 'Hold Shift + Q/W/E/R/T for ㅃ/ㅉ/ㄸ/ㄲ/ㅆ and Shift + O/P for ㅒ/ㅖ.',
    prompts: ['빠르다', '싸다', '쓰다', '꿈', '또', '예쁘다', '설계', '세계', '있습니다', '했었어요']
  },
  {
    id: 'lvl4',
    title: 'Level 4: Campus & Engineering Words',
    desc: 'Build typing speed for university and ECE vocabulary.',
    prompts: ['전자공학', '대학교', '교수님', '연구실', '컴퓨터', '프로세서', '집적회로', '시뮬레이션']
  },
  {
    id: 'lvl5',
    title: 'Level 5: Semiconductors & AI Chips',
    desc: 'Real terms from Korean semiconductor engineering news.',
    prompts: ['반도체', '웨이퍼', '파운드리', '패키징', '인공지능', '신경망', '고대역폭', '전력효율', '최적화']
  },
  {
    id: 'lvl6',
    title: 'Level 6: Full Korean Sentences',
    desc: 'Type complete polite sentences with spaces and punctuation.',
    prompts: [
      '저는 매일 한국어를 공부해요.',
      '한국은 반도체 기술 강국이에요.',
      '졸업 전까지 유창해지고 싶어요.',
      '고대역폭 메모리가 핵심이에요.'
    ]
  }
];

export const GRADED_READINGS = [
  {
    id: 'read-0',
    level: 'Level 0–1 (Weeks 2–4)',
    title: '자기소개 — My First Self-Introduction',
    topic: 'Campus Basics',
    sentences: [
      {
        ko: '안녕하세요! 저는 인도 학생이에요.',
        rom: 'annyeonghaseyo! jeoneun indo haksaeng-ieyo.',
        en: 'Hello! I am an Indian student.',
        notes: '저 (I, polite) + 는 (topic) | 학생 (student) + 이에요 (am, after consonant)'
      },
      {
        ko: '방갈로르에 있는 대학교에 다녀요.',
        rom: 'banggaloreu-e inneun daehakgyo-e danyeoyo.',
        en: 'I attend a university in Bengaluru.',
        notes: '에 있는 (located in) | 다니다 (to attend regularly)'
      },
      {
        ko: '제 전공은 전자공학이에요.',
        rom: 'je jeongong-eun jeonjagonghag-ieyo.',
        en: 'My major is electronics engineering.',
        notes: '제 (my, polite) | 전공 (major) | 전자공학 (electronics engineering)'
      },
      {
        ko: '요즘 매일 한 시간씩 한국어를 배워요.',
        rom: 'yojeum maeil han siganssik hangugeo-reul baewoyo.',
        en: 'These days I learn Korean for one hour every day.',
        notes: '-씩 (each / per) | 배우다 → 배워요 (learn)'
      }
    ]
  },
  {
    id: 'read-1',
    level: 'Level 1 (Months 2–4)',
    title: '기숙사의 하루 — A Day in the Hostel',
    topic: 'Daily Routine',
    sentences: [
      {
        ko: '저는 아침 일곱 시에 일어나요.',
        rom: 'jeoneun achim ilgop si-e ireonayo.',
        en: 'I wake up at 7 o’clock in the morning.',
        notes: 'Native Korean number 일곱 (7) + 시 (o’clock) + 에 (at time)'
      },
      {
        ko: '커피를 마시고 단어 카드를 복습해요.',
        rom: 'keopi-reul masigo daneo kadeu-reul bokseupaeyo.',
        en: 'I drink coffee and review vocabulary cards.',
        notes: '-고 (and then) | 복습하다 (to review)'
      },
      {
        ko: '오전에는 회로 수업과 프로그래밍 수업이 있어요.',
        rom: 'ojeon-eneun hoero sueopgwa peurogeuraeming sueob-i isseoyo.',
        en: 'In the morning, I have circuits class and programming class.',
        notes: '-과 (and, linking nouns after consonant) | 있어요 (there is / I have)'
      },
      {
        ko: '저녁에 도서관에서 과제를 끝내고 한국어 문법을 공부해요.',
        rom: 'jeonyeog-e doseogwan-eseo gwaje-reul kkeunnaego hangugeo munbeob-eul gongbuhaeyo.',
        en: 'In the evening, I finish assignments at the library and study Korean grammar.',
        notes: '에서 (at — action location) | 끝내다 (to finish)'
      }
    ]
  },
  {
    id: 'read-2',
    level: 'Level 2 (Months 5–9)',
    title: '왜 한국어를 공부할까요? — Why Study Korean?',
    topic: 'Motivation & Goals',
    sentences: [
      {
        ko: '많은 친구들이 저에게 왜 한국어를 배우는지 물어봐요.',
        rom: 'maneun chingudeur-i jeo-ege wae hangugeo-reul baeuneunji mureobwayo.',
        en: 'Many friends ask me why I am learning Korean.',
        notes: '-에게 (to a person) | -는지 묻다 (ask whether/why...)'
      },
      {
        ko: '한국은 메모리 반도체와 AI 칩 분야에서 세계를 선도하고 있어요.',
        rom: 'hangug-eun memori bandoche-wa AI chip bunya-eseo segye-reul seondohago isseoyo.',
        en: 'Korea is leading the world in memory semiconductors and AI chips.',
        notes: '분야 (field) | 선도하다 (to lead) | -고 있다 (progressive: is leading)'
      },
      {
        ko: '지금은 아직 초보지만, 매일 한 시간씩 투자하면 졸업할 때쯤 유창해질 거예요.',
        rom: 'jigeum-eun ajik chobojiman, maeil han siganssik tujahamyeon joreopal ttaejjeum yuchanghaejil geoyeyo.',
        en: 'Right now I am still a beginner, but if I invest an hour a day, I will become fluent by graduation.',
        notes: '-지만 (but) | -(으)면 (if) | -(으)ㄹ 때쯤 (around the time of) | -아/어지다 (become)'
      },
      {
        ko: '언젠가 서울이나 대전의 연구실에서 직접 칩을 설계해 보고 싶어요.',
        rom: 'eonjenga seour-ina daejeon-ui yeongusir-eseo jikjeop chib-eul seolgyehae bogo sipeoyo.',
        en: 'Someday I want to try designing chips myself at a research lab in Seoul or Daejeon.',
        notes: '대전 (Daejeon — home of KAIST & ETRI!) | -아/어 보다 (try doing) | -고 싶다 (want to)'
      }
    ]
  },
  {
    id: 'read-3',
    level: 'Level 3 (TOPIK II Bridge)',
    title: '인공지능 시대와 HBM — The AI Era and HBM',
    topic: 'Semiconductor Tech',
    sentences: [
      {
        ko: '최근 생성형 인공지능 모델이 커지면서 메모리 대역폭의 중요성이 더욱 커졌다.',
        rom: 'choegeun saengseonghyeong ingongjineung moder-i keojimyeonseo memori daeyeokpog-ui jungyoseong-i deouk keojeotda.',
        en: 'Recently, as generative AI models grow larger, the importance of memory bandwidth has grown even greater.',
        notes: 'Plain written style (-었다) | -(으)면서 (as/while) | 생성형 AI (generative AI)'
      },
      {
        ko: '기존 D램만으로는 방대한 데이터를 연산 장치로 빠르게 보내기 어렵기 때문이다.',
        rom: 'gijon D-raem-maneuroneun bangdaehan deiteo-reul yeonsan jangchi-ro ppareuge bonaegi eoryeopgi ttaemunida.',
        en: 'This is because it is difficult to send vast data fast enough to compute units with conventional DRAM alone.',
        notes: '-만으로는 (with X alone) | -기 때문이다 (it is because...)'
      },
      {
        ko: '고대역폭 메모리(HBM)는 여러 개의 D램을 수직으로 적층하여 데이터 통로를 획기적으로 넓힌 기술이다.',
        rom: 'godaeyeokpok memori(HBM)-neun yeoreo gae-ui D-raem-eul sujigeuro jeokcheunghayeo deiteo tongno-reul hoekgijeogeuro neolpin gisurida.',
        en: 'High Bandwidth Memory (HBM) is a technology that vertically stacks multiple DRAM dies to dramatically widen the data highway.',
        notes: '수직으로 (vertically) | 적층하다 (to stack) | -아/어(여) (formal "and/by doing")'
      },
      {
        ko: '따라서 첨단 패키징과 발열 제어 기술이 차세대 AI 가속기의 핵심 경쟁력이 되고 있다.',
        rom: 'ttaraseo cheomdan paekijing-gwa balyeol jeeo gisur-i chasedae AI gasokgi-ui haeksim gyeongjaengnyeog-i doego itda.',
        en: 'Therefore, advanced packaging and thermal control technologies are becoming the core competitiveness of next-gen AI accelerators.',
        notes: '따라서 (therefore) | 핵심 경쟁력 (core competitiveness)'
      }
    ]
  },
  {
    id: 'read-4',
    level: 'Level 4 (Engineering Workplace)',
    title: '한국 연구실 이메일 작성 — Emailing a Korean Lab Professor',
    topic: 'Academic & Career Korean',
    sentences: [
      {
        ko: '교수님 안녕하십니까. 인도 IIIT 방갈로르에서 전자통신공학을 전공하고 있는 3학년 학생입니다.',
        rom: 'gyosunim annyeonghasimnikka. indo IIIT banggaloreu-eseo jeonjatongsingonghag-eul jeongonghago inneun samhangnyeon haksaeng-imnida.',
        en: 'Dear Professor, I am a 3rd-year student majoring in ECE at IIIT Bangalore in India.',
        notes: 'Formal email opening: 안녕하십니까 / -입니다 (하십시오체)'
      },
      {
        ko: '교수님 연구실의 저전력 AI 가속기 아키텍처 논문을 매우 흥미롭게 읽었습니다.',
        rom: 'gyosunim yeongusir-ui jeojeollyeok AI gasokgi akitekcheo nonmun-eul maeu heungmiropge ilgeotseumnida.',
        en: 'I read your lab’s paper on low-power AI accelerator architecture with great interest.',
        notes: '저전력 (low-power) | -게 읽다 (read with [feeling])'
      },
      {
        ko: '다가오는 여름 방학 동안 연구 인턴십 기회가 있는지 여쭙고자 메일을 드립니다.',
        rom: 'dagaoneun yeoreum banghak dongan yeongu inteonsip gihoe-ga inneunji yeojjupgoja meir-eul deurimnida.',
        en: 'I am writing to respectfully inquire whether there is a research internship opportunity during the upcoming summer break.',
        notes: '여쭙다 (humble form of 묻다, to ask a superior) | -고자 (formal "in order to") | 드리다 (humble "give/send")'
      },
      {
        ko: '이력서와 진행했던 Verilog 설계 프로젝트를 첨부하였으니 검토해 주시면 감사하겠습니다.',
        rom: 'iryeokseo-wa jinhaenghaetdeon Verilog seolgye peurojekteu-reul cheombuhayeosseuni geomtohae jusimyeon gamsahagetseumnida.',
        en: 'I have attached my CV and the Verilog design projects I carried out; I would be grateful if you could review them.',
        notes: '첨부하다 (attach) | 검토해 주시면 감사하겠습니다 (standard polite Korean email closing!)'
      }
    ]
  }
];
