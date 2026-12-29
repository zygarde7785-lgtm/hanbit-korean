// Complete Hangul Reference Data: 40 Jamo + Articulatory Phonetics + Stroke Guides + Pronunciation Rules

export const JAMO_GROUPS = [
  { id: 'basic-c', title: '14 Basic Consonants (기본 자음)', subtitle: 'Designed after the shape of your tongue, lips, and throat!' },
  { id: 'tense-c', title: '5 Tense/Double Consonants (쌍자음)', subtitle: 'Produced with glottal tension — NO puff of air.' },
  { id: 'basic-v', title: '10 Basic Vowels (기본 모음)', subtitle: 'Built from 3 strokes: Heaven (•), Earth (ㅡ), Human (ㅣ).' },
  { id: 'compound-v', title: '11 Compound Vowels (복합 모음)', subtitle: 'Combinations of basic vowels (diphthongs & blended sounds).' }
];

export const JAMO_LIST = [
  // 14 Basic Consonants
  {
    char: 'ㄱ', group: 'basic-c', name: '기역 (giyeok)', rom: 'g / k', ipa: '[k / ɡ]',
    initialSound: 'Soft unaspirated k/g (g between vowels)', finalSound: 'Unreleased -k (받침)',
    speakSample: '가', strokes: 1,
    strokeGuide: '1 stroke: Draw horizontal left-to-right, then bend straight down.',
    articulation: 'Back of tongue touches the soft palate (velum). Hangul mimics that bent tongue shape!',
    mnemonic: 'Looks like a Gun (g/k) or the back of your tongue bending down.',
    examples: [{ ko: '가방', rom: 'gabang', en: 'bag' }, { ko: '기술', rom: 'gisul', en: 'technology' }]
  },
  {
    char: 'ㄴ', group: 'basic-c', name: '니은 (nieun)', rom: 'n', ipa: '[n]',
    initialSound: 'Clean n', finalSound: '-n (받침)',
    speakSample: '나', strokes: 1,
    strokeGuide: '1 stroke: Go straight down, then turn right.',
    articulation: 'Tip of the tongue touches the ridge behind your upper front teeth (alveolar ridge).',
    mnemonic: 'Looks like a Nose (n) or an angled knee.',
    examples: [{ ko: '나라', rom: 'nara', en: 'country' }, { ko: '논문', rom: 'nonmun', en: 'research paper' }]
  },
  {
    char: 'ㄷ', group: 'basic-c', name: '디귿 (digeut)', rom: 'd / t', ipa: '[t / d]',
    initialSound: 'Soft d/t (d between vowels)', finalSound: 'Unreleased -t (받침)',
    speakSample: '다', strokes: 2,
    strokeGuide: '2 strokes: (1) Top horizontal left-to-right; (2) Down from left end, then right.',
    articulation: 'Same tongue position as ㄴ, with a top stroke closing airflow for a plosive stop.',
    mnemonic: 'Looks like an open Door (d).',
    examples: [{ ko: '대학', rom: 'daehak', en: 'university' }, { ko: '데이터', rom: 'deiteo', en: 'data' }]
  },
  {
    char: 'ㄹ', group: 'basic-c', name: '리을 (rieul)', rom: 'r / l', ipa: '[ɾ / l]',
    initialSound: 'Light tapped r (like Spanish/Hindi single r)', finalSound: 'Clear -l (받침)',
    speakSample: '라', strokes: 3,
    strokeGuide: '3 strokes: (1) Top-right-down; (2) Middle horizontal; (3) Down-then-right bottom.',
    articulation: 'Quick flap of the tongue tip against the alveolar ridge; becomes lateral "l" at syllable end.',
    mnemonic: 'Looks like a Rattlesnake winding (r/l).',
    examples: [{ ko: '라면', rom: 'ramyeon', en: 'ramen' }, { ko: '로봇', rom: 'robot', en: 'robot' }]
  },
  {
    char: 'ㅁ', group: 'basic-c', name: '미음 (mieum)', rom: 'm', ipa: '[m]',
    initialSound: 'Clean m', finalSound: '-m (받침)',
    speakSample: '마', strokes: 3,
    strokeGuide: '3 strokes: (1) Left vertical down; (2) Top horizontal & right vertical; (3) Bottom horizontal.',
    articulation: 'Both lips close gently — the square literally symbolizes the Mouth!',
    mnemonic: 'Square shape = Mouth (m).',
    examples: [{ ko: '마음', rom: 'maeum', en: 'mind / heart' }, { ko: '메모리', rom: 'memori', en: 'memory' }]
  },
  {
    char: 'ㅂ', group: 'basic-c', name: '비읍 (bieup)', rom: 'b / p', ipa: '[p / b]',
    initialSound: 'Soft b/p (b between vowels)', finalSound: 'Unreleased -p (받침)',
    speakSample: '바', strokes: 4,
    strokeGuide: '4 strokes: (1) Left vertical; (2) Right vertical; (3) Middle bar; (4) Bottom bar.',
    articulation: 'Bilabial stop — lips press together and release softly.',
    mnemonic: 'Looks like a Bucket half-full of water (b).',
    examples: [{ ko: '반도체', rom: 'bandoche', en: 'semiconductor' }, { ko: '밥', rom: 'bap', en: 'rice / meal' }]
  },
  {
    char: 'ㅅ', group: 'basic-c', name: '시옷 (siot)', rom: 's / sh', ipa: '[s / ɕ]',
    initialSound: 'Soft s ("sh" before ㅣ/ㅑ/ㅕ/ㅛ/ㅠ)', finalSound: 'Unreleased -t (받침)',
    speakSample: '사', strokes: 2,
    strokeGuide: '2 strokes: (1) Diagonal down-left; (2) Short diagonal down-right from the middle.',
    articulation: 'Shaped like a front tooth; air hisses gently. Palatalizes to "sh" before i/y vowels (시 = shi).',
    mnemonic: 'Looks like a Person Standing (s) or a Mountain Summit.',
    examples: [{ ko: '사람', rom: 'saram', en: 'person' }, { ko: '시간', rom: 'sigan', en: 'time' }]
  },
  {
    char: 'ㅇ', group: 'basic-c', name: '이응 (ieung)', rom: 'silent / ng', ipa: '[∅ / ŋ]',
    initialSound: 'SILENT placeholder before a vowel!', finalSound: '-ng as in "song" (받침)',
    speakSample: '아', strokes: 1,
    strokeGuide: '1 stroke: Draw a clean circle counterclockwise.',
    articulation: 'Shaped like an open throat. At syllable start it is completely silent; at syllable end it is "ng".',
    mnemonic: 'Zero (0) = silent at the start; riNG at the end.',
    examples: [{ ko: '안녕', rom: 'annyeong', en: 'hello / peace' }, { ko: '연구', rom: 'yeongu', en: 'research' }]
  },
  {
    char: 'ㅈ', group: 'basic-c', name: '지읒 (jieut)', rom: 'j / ch', ipa: '[tɕ / dʑ]',
    initialSound: 'Soft j (like "j" in jeep)', finalSound: 'Unreleased -t (받침)',
    speakSample: '자', strokes: 3,
    strokeGuide: '3 strokes: (1) Top bar; (2) Diagonal down-left; (3) Diagonal down-right.',
    articulation: 'ㅅ with a top bar — tongue blade touches palate then releases smoothly.',
    mnemonic: 'Looks like a person wearing a Jacket/hat (j).',
    examples: [{ ko: '전자', rom: 'jeonja', en: 'electronics / electron' }, { ko: '지금', rom: 'jigeum', en: 'now' }]
  },
  {
    char: 'ㅊ', group: 'basic-c', name: '치읓 (chieut)', rom: 'ch', ipa: '[tɕʰ]',
    initialSound: 'Strongly aspirated ch (puff of air!)', finalSound: 'Unreleased -t (받침)',
    speakSample: '차', strokes: 4,
    strokeGuide: '4 strokes: Small top dash/hat above ㅈ.',
    articulation: 'Aspirated twin of ㅈ — hold your hand in front of your mouth and feel a burst of air.',
    mnemonic: 'ㅈ with a Chimney on top letting air out -> CH!',
    examples: [{ ko: '친구', rom: 'chingu', en: 'friend' }, { ko: '칩', rom: 'chip', en: 'chip' }]
  },
  {
    char: 'ㅋ', group: 'basic-c', name: '키읔 (kieuk)', rom: 'k', ipa: '[kʰ]',
    initialSound: 'Strongly aspirated k (puff of air)', finalSound: 'Unreleased -k (받침)',
    speakSample: '카', strokes: 2,
    strokeGuide: '2 strokes: Draw ㄱ, then add a middle horizontal bar.',
    articulation: 'Aspirated twin of ㄱ — crisp K as in "Key".',
    mnemonic: 'ㄱ with an extra bar = Key (k).',
    examples: [{ ko: '커피', rom: 'keopi', en: 'coffee' }, { ko: '컴퓨터', rom: 'keompyuteo', en: 'computer' }]
  },
  {
    char: 'ㅌ', group: 'basic-c', name: '티읕 (tieut)', rom: 't', ipa: '[tʰ]',
    initialSound: 'Strongly aspirated t (puff of air)', finalSound: 'Unreleased -t (받침)',
    speakSample: '타', strokes: 3,
    strokeGuide: '3 strokes: (1) Top bar; (2) Middle bar; (3) Left vertical turning right at bottom.',
    articulation: 'Aspirated twin of ㄷ — crisp T as in "Top".',
    mnemonic: 'ㄷ with a middle bar — looks like an E or Two-layer Table (t).',
    examples: [{ ko: '특허', rom: 'teukheo', en: 'patent' }, { ko: '토요일', rom: 'toyoil', en: 'Saturday' }]
  },
  {
    char: 'ㅍ', group: 'basic-c', name: '피읖 (pieup)', rom: 'p', ipa: '[pʰ]',
    initialSound: 'Strongly aspirated p (puff of air)', finalSound: 'Unreleased -p (받침)',
    speakSample: '파', strokes: 4,
    strokeGuide: '4 strokes: (1) Top bar; (2) Left post; (3) Right post; (4) Bottom bar.',
    articulation: 'Aspirated twin of ㅂ — strong puff of air from lips as in "Part".',
    mnemonic: 'Looks like Roman numeral II / Part II -> P!',
    examples: [{ ko: '프로세서', rom: 'peuroseseo', en: 'processor' }, { ko: '파란색', rom: 'paransaek', en: 'blue' }]
  },
  {
    char: 'ㅎ', group: 'basic-c', name: '히읗 (hieut)', rom: 'h', ipa: '[h]',
    initialSound: 'Breathy h', finalSound: 'Unreleased -t (often aspirates next consonant!)',
    speakSample: '하', strokes: 3,
    strokeGuide: '3 strokes: (1) Small top dash; (2) Horizontal bar; (3) Circle below.',
    articulation: 'Open throat ㅇ with extra air strokes on top -> H.',
    mnemonic: 'A person wearing a Hat (h).',
    examples: [{ ko: '한국', rom: 'hanguk', en: 'Korea' }, { ko: '회로', rom: 'hoero', en: 'circuit' }]
  },

  // 5 Tense / Double Consonants
  {
    char: 'ㄲ', group: 'tense-c', name: '쌍기역 (ssang-giyeok)', rom: 'kk', ipa: '[k͈]',
    initialSound: 'Tense, crisp, unaspirated k (like "k" in sky)', finalSound: 'Unreleased -k',
    speakSample: '까', strokes: 2,
    strokeGuide: 'Two compact ㄱ side-by-side.',
    articulation: 'Tense your vocal cords before releasing — zero puff of air, slightly higher pitch on following vowel.',
    mnemonic: 'Double ㄱ = tight "sk" sound without breath.',
    examples: [{ ko: '꿈', rom: 'kkum', en: 'dream' }, { ko: '깨끗하다', rom: 'kkaekkeutada', en: 'to be clean' }]
  },
  {
    char: 'ㄸ', group: 'tense-c', name: '쌍디귿 (ssang-digeut)', rom: 'tt', ipa: '[t͈]',
    initialSound: 'Tense unaspirated t (like "t" in stop)', finalSound: '(Never used as batchim)',
    speakSample: '따', strokes: 4,
    strokeGuide: 'Two compact ㄷ side-by-side.',
    articulation: 'Firm tongue press, zero air puff. Contrast: 다 (soft) / 타 (airy) / 따 (tense).',
    mnemonic: 'Double ㄷ = crisp "st" without breath.',
    examples: [{ ko: '따뜻하다', rom: 'ttatteutada', en: 'to be warm' }, { ko: '또', rom: 'tto', en: 'again' }]
  },
  {
    char: 'ㅃ', group: 'tense-c', name: '쌍비읍 (ssang-bieup)', rom: 'pp', ipa: '[p͈]',
    initialSound: 'Tense unaspirated p (like "p" in spy)', finalSound: '(Never used as batchim)',
    speakSample: '빠', strokes: 8,
    strokeGuide: 'Two compact ㅂ side-by-side.',
    articulation: 'Press lips tightly, pop cleanly with zero breath. Contrast: 바 / 파 / 빠.',
    mnemonic: 'Double ㅂ = crisp "sp" pop.',
    examples: [{ ko: '빠르다', rom: 'ppareuda', en: 'to be fast' }, { ko: '빵', rom: 'ppang', en: 'bread' }]
  },
  {
    char: 'ㅆ', group: 'tense-c', name: '쌍시옷 (ssang-siot)', rom: 'ss', ipa: '[s͈]',
    initialSound: 'Sharp, energetic s (like English "see")', finalSound: 'Unreleased -t (common in past tense 았/었!)',
    speakSample: '싸', strokes: 4,
    strokeGuide: 'Two compact ㅅ side-by-side.',
    articulation: 'Sharper and tighter than plain ㅅ. Very common as past-tense batchim (-았/었어요).',
    mnemonic: 'Double ㅅ = sharp hiss.',
    examples: [{ ko: '쓰다', rom: 'sseuda', en: 'to write / use' }, { ko: '싸다', rom: 'ssada', en: 'to be cheap' }]
  },
  {
    char: 'ㅉ', group: 'tense-c', name: '쌍지읒 (ssang-jieut)', rom: 'jj', ipa: '[tɕ͈]',
    initialSound: 'Tense unaspirated j/tz', finalSound: '(Never used as batchim)',
    speakSample: '짜', strokes: 6,
    strokeGuide: 'Two compact ㅈ side-by-side.',
    articulation: 'Tight, crisp release with no breath. Contrast: 자 / 차 / 짜.',
    mnemonic: 'Double ㅈ = tight "jj".',
    examples: [{ ko: '쪽', rom: 'jjok', en: 'side / direction' }, { ko: '짜다', rom: 'jjada', en: 'to be salty' }]
  },

  // 10 Basic Vowels
  {
    char: 'ㅏ', group: 'basic-v', name: '아 (a)', rom: 'a', ipa: '[a]',
    initialSound: 'Open "ah" as in "father"', finalSound: 'Vowel (medial)',
    speakSample: '아', strokes: 2,
    strokeGuide: '2 strokes: (1) Long vertical down; (2) Short tick pointing RIGHT.',
    articulation: 'Mouth open wide, tongue low. Bright (yang) vowel.',
    mnemonic: 'Points right (After) -> "Ah!".',
    examples: [{ ko: '아침', rom: 'achim', en: 'morning' }, { ko: '아이', rom: 'ai', en: 'child' }]
  },
  {
    char: 'ㅑ', group: 'basic-v', name: '야 (ya)', rom: 'ya', ipa: '[ja]',
    initialSound: '"yah" as in "yard"', finalSound: 'Vowel (medial)',
    speakSample: '야', strokes: 3,
    strokeGuide: '3 strokes: Vertical down + TWO short ticks pointing right.',
    articulation: 'Adding a second tick to any basic vowel adds a "y-" glide!',
    mnemonic: 'ㅏ + extra tick = Y + a = ya.',
    examples: [{ ko: '야구', rom: 'yagu', en: 'baseball' }, { ko: '약속', rom: 'yaksok', en: 'promise / appointment' }]
  },
  {
    char: 'ㅓ', group: 'basic-v', name: '어 (eo)', rom: 'eo', ipa: '[ʌ]',
    initialSound: 'Relaxed "uh/aw" as in "cup" or "song" (unrounded lips!)', finalSound: 'Vowel (medial)',
    speakSample: '어', strokes: 2,
    strokeGuide: '2 strokes: (1) Short tick left-to-right; (2) Long vertical down.',
    articulation: 'Keep your lips RELAXED and unrounded (unlike ㅗ). Crucial Korean vowel!',
    mnemonic: 'Points left/inward -> "uh / eo".',
    examples: [{ ko: '어디', rom: 'eodi', en: 'where' }, { ko: '언어', rom: 'eoneo', en: 'language' }]
  },
  {
    char: 'ㅕ', group: 'basic-v', name: '여 (yeo)', rom: 'yeo', ipa: '[jʌ]',
    initialSound: '"yuh" as in "young"', finalSound: 'Vowel (medial)',
    speakSample: '여', strokes: 3,
    strokeGuide: '3 strokes: Two short horizontal ticks + long vertical down.',
    articulation: 'Y-glide + ㅓ.',
    mnemonic: 'ㅓ + extra tick = yeo.',
    examples: [{ ko: '여기', rom: 'yeogi', en: 'here' }, { ko: '연결', rom: 'yeongyeol', en: 'connection' }]
  },
  {
    char: 'ㅗ', group: 'basic-v', name: '오 (o)', rom: 'o', ipa: '[o]',
    initialSound: 'Pure rounded "oh" (keep lips round!)', finalSound: 'Vowel (medial)',
    speakSample: '오', strokes: 2,
    strokeGuide: '2 strokes: (1) Short tick down; (2) Long horizontal bar underneath.',
    articulation: 'Round your lips cleanly into a small circle. Bright (yang) vowel.',
    mnemonic: 'Points UP (Over the horizon) -> "O".',
    examples: [{ ko: '오늘', rom: 'oneul', en: 'today' }, { ko: '오전', rom: 'ojeon', en: 'morning / AM' }]
  },
  {
    char: 'ㅛ', group: 'basic-v', name: '요 (yo)', rom: 'yo', ipa: '[jo]',
    initialSound: '"yoh" as in "yoga"', finalSound: 'Vowel (medial)',
    speakSample: '요', strokes: 3,
    strokeGuide: '3 strokes: Two short vertical ticks + horizontal bar below.',
    articulation: 'Y-glide + ㅗ. You will hear 요 constantly at the end of polite sentences!',
    mnemonic: 'ㅗ + extra tick = yo.',
    examples: [{ ko: '요리', rom: 'yori', en: 'cooking' }, { ko: '요즘', rom: 'yojeum', en: 'these days' }]
  },
  {
    char: 'ㅜ', group: 'basic-v', name: '우 (u)', rom: 'u', ipa: '[u]',
    initialSound: '"oo" as in "moon"', finalSound: 'Vowel (medial)',
    speakSample: '우', strokes: 2,
    strokeGuide: '2 strokes: (1) Long horizontal bar; (2) Short tick pointing DOWN.',
    articulation: 'Lips protruded and tightly rounded.',
    mnemonic: 'Points DOWN (Under) -> "oo / u".',
    examples: [{ ko: '우리', rom: 'uri', en: 'we / our' }, { ko: '우주', rom: 'uju', en: 'space / universe' }]
  },
  {
    char: 'ㅠ', group: 'basic-v', name: '유 (yu)', rom: 'yu', ipa: '[ju]',
    initialSound: '"yoo" as in "you"', finalSound: 'Vowel (medial)',
    speakSample: '유', strokes: 3,
    strokeGuide: '3 strokes: Horizontal bar + two ticks pointing down.',
    articulation: 'Y-glide + ㅜ.',
    mnemonic: 'ㅜ + extra tick = yu (also looks like crying eyes ㅠㅠ in Korean texting!).',
    examples: [{ ko: '유명하다', rom: 'yumyeonghada', en: 'to be famous' }, { ko: '유학', rom: 'yuhak', en: 'studying abroad' }]
  },
  {
    char: 'ㅡ', group: 'basic-v', name: '으 (eu)', rom: 'eu', ipa: '[ɯ]',
    initialSound: 'Smile wide with unrounded lips and say "oo"', finalSound: 'Vowel (medial)',
    speakSample: '으', strokes: 1,
    strokeGuide: '1 stroke: Straight flat horizontal line left-to-right.',
    articulation: 'Pull corners of lips straight back (flat like the line ㅡ!) while tongue sits high-back.',
    mnemonic: 'Flat line = flat lips ("eu").',
    examples: [{ ko: '음식', rom: 'eumsik', en: 'food' }, { ko: '크다', rom: 'keuda', en: 'to be big' }]
  },
  {
    char: 'ㅣ', group: 'basic-v', name: '이 (i)', rom: 'i', ipa: '[i]',
    initialSound: '"ee" as in "tree"', finalSound: 'Vowel (medial)',
    speakSample: '이', strokes: 1,
    strokeGuide: '1 stroke: Straight vertical line top-to-bottom.',
    articulation: 'High front unrounded vowel — clean "ee".',
    mnemonic: 'Looks like a tall trEE (i).',
    examples: [{ ko: '이름', rom: 'ireum', en: 'name' }, { ko: '이해', rom: 'ihae', en: 'understanding' }]
  },

  // 11 Compound Vowels
  {
    char: 'ㅐ', group: 'compound-v', name: '애 (ae)', rom: 'ae', ipa: '[ɛ]',
    initialSound: '"eh" as in "care" / "bed"', finalSound: 'Compound vowel (ㅏ+ㅣ)',
    speakSample: '애', strokes: 3,
    strokeGuide: 'ㅏ followed closely by ㅣ (looks like H).',
    articulation: 'In modern Seoul Korean, ㅐ and ㅔ sound nearly identical ("eh"); spelling distinguishes meaning.',
    mnemonic: 'Looks like H -> "eh" (ae).',
    examples: [{ ko: '내일', rom: 'naeil', en: 'tomorrow' }, { ko: '개발', rom: 'gaebal', en: 'development' }]
  },
  {
    char: 'ㅔ', group: 'compound-v', name: '에 (e)', rom: 'e', ipa: '[e]',
    initialSound: '"eh" as in "met"', finalSound: 'Compound vowel (ㅓ+ㅣ)',
    speakSample: '에', strokes: 3,
    strokeGuide: 'ㅓ followed closely by ㅣ.',
    articulation: 'Nearly identical to ㅐ in everyday modern speech. Memorize spelling per word.',
    mnemonic: 'ㅓ + ㅣ = e (used in location particle 에!).',
    examples: [{ ko: '세계', rom: 'segye', en: 'world' }, { ko: '에너지', rom: 'eneoji', en: 'energy' }]
  },
  {
    char: 'ㅒ', group: 'compound-v', name: '얘 (yae)', rom: 'yae', ipa: '[jɛ]',
    initialSound: '"yeh" as in "yes"', finalSound: 'Compound vowel (ㅑ+ㅣ)',
    speakSample: '얘', strokes: 4,
    strokeGuide: 'ㅑ + ㅣ.',
    articulation: 'Y-glide + ㅐ.',
    mnemonic: 'ㅐ with an extra tick = yae.',
    examples: [{ ko: '얘기', rom: 'yaegi', en: 'story / chat (short for 이야기)' }]
  },
  {
    char: 'ㅖ', group: 'compound-v', name: '예 (ye)', rom: 'ye', ipa: '[je]',
    initialSound: '"yeh" as in "yes"', finalSound: 'Compound vowel (ㅕ+ㅣ)',
    speakSample: '예', strokes: 4,
    strokeGuide: 'ㅕ + ㅣ.',
    articulation: 'Y-glide + ㅔ. Very common in 예 (yes), 세계 (world), 설계 (design).',
    mnemonic: 'ㅔ with an extra tick = ye.',
    examples: [{ ko: '예', rom: 'ye', en: 'yes / example' }, { ko: '설계', rom: 'seolgye', en: 'design (circuit design!)' }]
  },
  {
    char: 'ㅘ', group: 'compound-v', name: '와 (wa)', rom: 'wa', ipa: '[wa]',
    initialSound: '"wah" as in "water"', finalSound: 'ㅗ + ㅏ',
    speakSample: '와', strokes: 4,
    strokeGuide: 'Write ㅗ on bottom-left, then ㅏ on right.',
    articulation: 'Smooth glide from ㅗ (o) into ㅏ (a) -> wa.',
    mnemonic: 'o + a said fast = wa!',
    examples: [{ ko: '과학', rom: 'gwahak', en: 'science' }, { ko: '과제', rom: 'gwaje', en: 'assignment' }]
  },
  {
    char: 'ㅙ', group: 'compound-v', name: '왜 (wae)', rom: 'wae', ipa: '[wɛ]',
    initialSound: '"weh" as in "wet"', finalSound: 'ㅗ + ㅐ',
    speakSample: '왜', strokes: 5,
    strokeGuide: 'Write ㅗ, then ㅐ on the right.',
    articulation: 'Smooth glide from ㅗ into ㅐ. Sounds identical to ㅚ and ㅞ in modern Seoul speech.',
    mnemonic: '왜 alone literally means "Why?"!',
    examples: [{ ko: '왜', rom: 'wae', en: 'why' }, { ko: '괜찮다', rom: 'gwaenchanta', en: 'to be okay' }]
  },
  {
    char: 'ㅚ', group: 'compound-v', name: '외 (oe)', rom: 'oe', ipa: '[we]',
    initialSound: '"weh" (like "way" without trailing y)', finalSound: 'ㅗ + ㅣ',
    speakSample: '외', strokes: 3,
    strokeGuide: 'Write ㅗ, then ㅣ on the right.',
    articulation: 'Pronounced [we] in modern Korean (same as ㅙ/ㅞ). Very common in 외국 (foreign country), 회로 (circuit).',
    mnemonic: 'ㅗ + ㅣ -> "weh" (외국 = foreign country).',
    examples: [{ ko: '회로', rom: 'hoero', en: 'circuit' }, { ko: '회사', rom: 'hoesa', en: 'company' }]
  },
  {
    char: 'ㅝ', group: 'compound-v', name: '워 (wo)', rom: 'wo', ipa: '[wʌ]',
    initialSound: '"wuh" as in "wonder"', finalSound: 'ㅜ + ㅓ',
    speakSample: '워', strokes: 4,
    strokeGuide: 'Write ㅜ, then ㅓ on the right.',
    articulation: 'Smooth glide from ㅜ into ㅓ. Common in ㅂ-irregular conjugations (추워요, 어려워요)!',
    mnemonic: 'u + eo said fast = wo!',
    examples: [{ ko: '원', rom: 'won', en: 'Korean Won (KRW)' }, { ko: '고마워요', rom: 'gomawoyo', en: 'thank you' }]
  },
  {
    char: 'ㅞ', group: 'compound-v', name: '웨 (we)', rom: 'we', ipa: '[we]',
    initialSound: '"weh" as in "web"', finalSound: 'ㅜ + ㅔ',
    speakSample: '웨', strokes: 5,
    strokeGuide: 'Write ㅜ, then ㅔ on the right.',
    articulation: 'Used mostly in loanwords — like 웨이퍼 (wafer)!',
    mnemonic: 'u + e = we (웨이퍼 = silicon wafer!).',
    examples: [{ ko: '웨이퍼', rom: 'weipeo', en: 'wafer' }, { ko: '웹', rom: 'wep', en: 'web' }]
  },
  {
    char: 'ㅟ', group: 'compound-v', name: '위 (wi)', rom: 'wi', ipa: '[wi]',
    initialSound: '"wee" as in "week"', finalSound: 'ㅜ + ㅣ',
    speakSample: '위', strokes: 3,
    strokeGuide: 'Write ㅜ, then ㅣ on the right.',
    articulation: 'Glide from ㅜ into ㅣ -> wi.',
    mnemonic: 'u + i = wi (위 = up/above).',
    examples: [{ ko: '위', rom: 'wi', en: 'above / top' }, { ko: '취업', rom: 'chwieop', en: 'getting a job' }]
  },
  {
    char: 'ㅢ', group: 'compound-v', name: '의 (ui)', rom: 'ui', ipa: '[ɰi]',
    initialSound: 'Quick "eu + i" glide ("ee" in non-initial syllables; "e" as possessive particle)', finalSound: 'ㅡ + ㅣ',
    speakSample: '의', strokes: 2,
    strokeGuide: 'Write ㅡ, then ㅣ on the right.',
    articulation: '3 real-world pronunciations: [ɰi] at word start (의사), [i] inside words (회의), [e] as possessive particle 의.',
    mnemonic: 'ㅡ + ㅣ -> eu-i.',
    examples: [{ ko: '의미', rom: 'uimi', en: 'meaning' }, { ko: '회의', rom: 'hoeui', en: 'meeting' }]
  }
];

export const PRONUNCIATION_RULES = [
  {
    id: 'batchim',
    title: '1. Final Consonant Neutralization (받침 7대표음)',
    badge: 'Foundational',
    summary: 'No matter which consonant sits at the bottom (받침) of a syllable before a pause or another consonant, Korean only pronounces 7 final sounds: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ.',
    table: [
      { group: 'ㄱ, ㅋ, ㄲ', sound: '[k̚] (unreleased k)', example: '부엌 [부억] (kitchen), 밖 [박] (outside)' },
      { group: 'ㄴ', sound: '[n]', example: '산 [산] (mountain)' },
      { group: 'ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ', sound: '[t̚] (unreleased t)', example: '옷 [옫] (clothes), 꽃 [꼳] (flower), 낮 [낟] (daytime)' },
      { group: 'ㄹ', sound: '[l]', example: '물 [물] (water), 기술 [기술] (technology)' },
      { group: 'ㅁ', sound: '[m]', example: '밤 [밤] (night), 칩셋 [칩섿]' },
      { group: 'ㅂ, ㅍ', sound: '[p̚] (unreleased p)', example: '앞 [압] (front), 칩 [칩] (chip)' },
      { group: 'ㅇ', sound: '[ŋ] (ng)', example: '방 [방] (room), 공정 [공정] (process)' }
    ],
    examples: [
      { written: '옷', pronounced: '[옫]', rom: 'ot', en: 'clothes (ㅅ -> t sound at end)' },
      { written: '꽃', pronounced: '[꼳]', rom: 'kkot', en: 'flower (ㅊ -> t sound at end)' },
      { written: '앞', pronounced: '[압]', rom: 'ap', en: 'front (ㅍ -> p sound at end)' }
    ]
  },
  {
    id: 'liaison',
    title: '2. Liaison / Resyllabification (연음 법칙)',
    badge: 'Occurs Everywhere',
    summary: 'When a syllable ends with a batchim (except ㅇ) and the next syllable starts with silent ㅇ, the final consonant slides right over and is pronounced as the initial consonant of the next syllable!',
    examples: [
      { written: '한국어', pronounced: '[한구거]', rom: 'han-gu-geo', en: 'Korean language (ㄱ slides into 어)' },
      { written: '먹어요', pronounced: '[머거요]', rom: 'meo-geo-yo', en: 'eat (ㄱ slides into 어)' },
      { written: '직업', pronounced: '[지겁]', rom: 'ji-geop', en: 'occupation (ㄱ slides into 업)' },
      { written: '집에', pronounced: '[지베]', rom: 'ji-be', en: 'at home (ㅂ slides into 에)' }
    ]
  },
  {
    id: 'nasalization',
    title: '3. Nasalization (비음화)',
    badge: 'Crucial for Listening',
    summary: 'When stop batchim ㄱ, ㄷ, ㅂ come right before nasal consonants ㄴ or ㅁ, they soften into their nasal twins (ㄱ→ㅇ, ㄷ→ㄴ, ㅂ→ㅁ) so your mouth transitions smoothly.',
    examples: [
      { written: '합니다', pronounced: '[함니다]', rom: 'ham-ni-da', en: 'do (formal) — ㅂ + ㄴ → ㅁ + ㄴ' },
      { written: '작년', pronounced: '[장년]', rom: 'jang-nyeon', en: 'last year — ㄱ + ㄴ → ㅇ + ㄴ' },
      { written: '한국말', pronounced: '[한궁말]', rom: 'han-gung-mal', en: 'Korean speech — ㄱ + ㅁ → ㅇ + ㅁ' },
      { written: '있는', pronounced: '[인는]', rom: 'in-neun', en: 'existing — ㅆ(ㄷ) + ㄴ → ㄴ + ㄴ' }
    ]
  },
  {
    id: 'aspiration',
    title: '4. Aspiration (거센소리되기)',
    badge: 'Very Common',
    summary: 'Whenever ㅎ meets ㄱ, ㄷ, ㅂ, or ㅈ (in either order!), they merge into the aspirated version: ㅋ, ㅌ, ㅍ, ㅊ.',
    examples: [
      { written: '축하해요', pronounced: '[추카해요]', rom: 'chu-ka-hae-yo', en: 'congratulations (ㄱ + ㅎ → ㅋ)' },
      { written: '좋다', pronounced: '[조타]', rom: 'jo-ta', en: 'to be good (ㅎ + ㄷ → ㅌ)' },
      { written: '어떻게', pronounced: '[어떠케]', rom: 'eo-tteo-ke', en: 'how (ㅎ + ㄱ → ㅋ)' },
      { written: '많지', pronounced: '[만치]', rom: 'man-chi', en: 'many (ㅎ + ㅈ → ㅊ)' }
    ]
  },
  {
    id: 'palatalization',
    title: '5. Palatalization (구개음화)',
    badge: 'High-Frequency Words',
    summary: 'When final ㄷ or ㅌ is followed by the grammatical vowel ㅣ (or 히), ㄷ becomes ㅈ and ㅌ becomes ㅊ.',
    examples: [
      { written: '같이', pronounced: '[가치]', rom: 'ga-chi', en: 'together (ㅌ + ㅣ → 치)' },
      { written: '굳이', pronounced: '[구지]', rom: 'gu-ji', en: 'deliberately / insistently (ㄷ + ㅣ → 지)' }
    ]
  },
  {
    id: 'liquidization',
    title: '6. Liquidization / ㄹ Assimilation (유음화)',
    badge: 'Natural Flow',
    summary: 'When ㄴ and ㄹ meet (ㄴ+ㄹ or ㄹ+ㄴ), both usually turn into a smooth double L [ㄹ+ㄹ].',
    examples: [
      { written: '신라', pronounced: '[실라]', rom: 'sil-la', en: 'Silla dynasty (ㄴ + ㄹ → ㄹ + ㄹ)' },
      { written: '설날', pronounced: '[설랄]', rom: 'seol-lal', en: 'Lunar New Year (ㄹ + ㄴ → ㄹ + ㄹ)' },
      { written: '연락', pronounced: '[열락]', rom: 'yeol-lak', en: 'contact (ㄴ + ㄹ → ㄹ + ㄹ)' }
    ]
  }
];
