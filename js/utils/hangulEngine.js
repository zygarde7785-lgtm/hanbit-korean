// Korean Linguistics Engine:
// 1. Unicode Hangul Composition & Decomposition (0xAC00..0xD7A3)
// 2. Full 2-Beolsik (두벌식) Korean Keyboard Automaton
// 3. Revised Romanization Estimator for Single Syllables
// 4. Algorithmic Korean Verb/Adjective Conjugator (Regular + Major Irregulars)

export const CHOSEONG = [
  'ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'
];

export const JUNGSEONG = [
  'ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'
];

export const JONGSEONG = [
  '','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'
];

export const COMPOUND_VOWELS = {
  'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ',
  'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ',
  'ㅡㅣ': 'ㅢ'
};

export const SPLIT_VOWELS = Object.fromEntries(
  Object.entries(COMPOUND_VOWELS).map(([k, v]) => [v, [k[0], k[1]]])
);

export const COMPOUND_FINALS = {
  'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ',
  'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ',
  'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ',
  'ㅂㅅ': 'ㅄ'
};

export const SPLIT_FINALS = Object.fromEntries(
  Object.entries(COMPOUND_FINALS).map(([k, v]) => [v, [k[0], k[1]]])
);

const CHO_ROM = ['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
const JUNG_ROM = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
const JONG_ROM = ['','k','k','k','n','n','n','t','l','k','m','l','l','l','p','l','m','p','p','t','t','ng','t','t','k','t','p','t'];

export function isHangulSyllable(ch) {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return code >= 0xAC00 && code <= 0xD7A3;
}

export function isConsonant(jamo) {
  return CHOSEONG.includes(jamo) || JONGSEONG.includes(jamo);
}

export function isVowel(jamo) {
  return JUNGSEONG.includes(jamo);
}

export function composeSyllable(cho, jung, jong = '') {
  const l = CHOSEONG.indexOf(cho);
  const v = JUNGSEONG.indexOf(jung);
  const t = JONGSEONG.indexOf(jong || '');
  if (l < 0 || v < 0 || t < 0) return '';
  return String.fromCharCode(0xAC00 + (l * 21 + v) * 28 + t);
}

export function decomposeSyllable(ch) {
  if (!isHangulSyllable(ch)) return null;
  const offset = ch.charCodeAt(0) - 0xAC00;
  const t = offset % 28;
  const v = Math.floor(offset / 28) % 21;
  const l = Math.floor(offset / (28 * 21));
  return {
    cho: CHOSEONG[l],
    jung: JUNGSEONG[v],
    jong: JONGSEONG[t]
  };
}

export function romanizeSyllable(cho, jung, jong = '') {
  const l = CHOSEONG.indexOf(cho);
  const v = JUNGSEONG.indexOf(jung);
  const t = JONGSEONG.indexOf(jong || '');
  if (l < 0 || v < 0 || t < 0) return '';
  return `${CHO_ROM[l]}${JUNG_ROM[v]}${JONG_ROM[t]}`;
}

export function decomposeTextToJamo(text) {
  const result = [];
  for (const ch of text) {
    const parts = decomposeSyllable(ch);
    if (!parts) {
      result.push(ch);
      continue;
    }
    result.push(parts.cho);
    if (SPLIT_VOWELS[parts.jung]) {
      result.push(...SPLIT_VOWELS[parts.jung]);
    } else {
      result.push(parts.jung);
    }
    if (parts.jong) {
      if (SPLIT_FINALS[parts.jong]) {
        result.push(...SPLIT_FINALS[parts.jong]);
      } else {
        result.push(parts.jong);
      }
    }
  }
  return result;
}

// ============================================================================
// 2-Beolsik (두벌식) Korean Keyboard Mapping & Real-Time Automaton
// ============================================================================
export const QWERTY_TO_JAMO = {
  q: 'ㅂ', Q: 'ㅃ', w: 'ㅈ', W: 'ㅉ', e: 'ㄷ', E: 'ㄸ', r: 'ㄱ', R: 'ㄲ', t: 'ㅅ', T: 'ㅆ',
  y: 'ㅛ', Y: 'ㅛ', u: 'ㅕ', U: 'ㅕ', i: 'ㅑ', I: 'ㅑ', o: 'ㅐ', O: 'ㅒ', p: 'ㅔ', P: 'ㅖ',
  a: 'ㅁ', A: 'ㅁ', s: 'ㄴ', S: 'ㄴ', d: 'ㅇ', D: 'ㅇ', f: 'ㄹ', F: 'ㄹ', g: 'ㅎ', G: 'ㅎ',
  h: 'ㅗ', H: 'ㅗ', j: 'ㅓ', J: 'ㅓ', k: 'ㅏ', K: 'ㅏ', l: 'ㅣ', L: 'ㅣ',
  z: 'ㅋ', Z: 'ㅋ', x: 'ㅌ', X: 'ㅌ', c: 'ㅊ', C: 'ㅊ', v: 'ㅍ', V: 'ㅍ', b: 'ㅠ', B: 'ㅠ',
  n: 'ㅜ', N: 'ㅜ', m: 'ㅡ', M: 'ㅡ'
};

export const JAMO_TO_QWERTY = {};
for (const [k, v] of Object.entries(QWERTY_TO_JAMO)) {
  if (!JAMO_TO_QWERTY[v]) JAMO_TO_QWERTY[v] = k;
}

export class HangulIME {
  constructor() {
    this.committed = '';
    this.cho = '';
    this.jung = '';
    this.jong = '';
  }

  reset() {
    this.committed = '';
    this.cho = '';
    this.jung = '';
    this.jong = '';
  }

  flush() {
    if (this.cho && this.jung) {
      this.committed += composeSyllable(this.cho, this.jung, this.jong);
    } else if (this.cho) {
      this.committed += this.cho;
    } else if (this.jung) {
      this.committed += this.jung;
    }
    this.cho = '';
    this.jung = '';
    this.jong = '';
  }

  getText() {
    let active = '';
    if (this.cho && this.jung) {
      active = composeSyllable(this.cho, this.jung, this.jong);
    } else if (this.cho) {
      active = this.cho;
    } else if (this.jung) {
      active = this.jung;
    }
    return this.committed + active;
  }

  inputChar(ch) {
    if (isVowel(ch)) {
      this._inputVowel(ch);
    } else if (CHOSEONG.includes(ch)) {
      this._inputConsonant(ch);
    } else {
      this.flush();
      this.committed += ch;
    }
    return this.getText();
  }

  _inputConsonant(c) {
    if (!this.cho && !this.jung) {
      this.cho = c;
      return;
    }
    if (this.cho && !this.jung) {
      this.flush();
      this.cho = c;
      return;
    }
    if (this.cho && this.jung && !this.jong) {
      if (JONGSEONG.includes(c)) {
        this.jong = c;
      } else {
        this.flush();
        this.cho = c;
      }
      return;
    }
    if (this.cho && this.jung && this.jong) {
      const combined = COMPOUND_FINALS[this.jong + c];
      if (combined) {
        this.jong = combined;
      } else {
        this.flush();
        this.cho = c;
      }
    }
  }

  _inputVowel(v) {
    if (!this.cho && !this.jung) {
      this.jung = v;
      return;
    }
    if (!this.cho && this.jung) {
      const comb = COMPOUND_VOWELS[this.jung + v];
      if (comb) {
        this.jung = comb;
      } else {
        this.flush();
        this.jung = v;
      }
      return;
    }
    if (this.cho && !this.jung) {
      this.jung = v;
      return;
    }
    if (this.cho && this.jung && !this.jong) {
      const comb = COMPOUND_VOWELS[this.jung + v];
      if (comb) {
        this.jung = comb;
      } else {
        this.flush();
        this.jung = v;
      }
      return;
    }
    // Has jongseong -> split jongseong to become next syllable's choseong!
    if (this.cho && this.jung && this.jong) {
      if (SPLIT_FINALS[this.jong]) {
        const [first, second] = SPLIT_FINALS[this.jong];
        this.jong = first;
        this.flush();
        this.cho = second;
        this.jung = v;
      } else {
        const movedCho = this.jong;
        this.jong = '';
        this.flush();
        this.cho = movedCho;
        this.jung = v;
      }
    }
  }

  backspace() {
    if (this.jong) {
      if (SPLIT_FINALS[this.jong]) {
        this.jong = SPLIT_FINALS[this.jong][0];
      } else {
        this.jong = '';
      }
      return this.getText();
    }
    if (this.jung) {
      if (SPLIT_VOWELS[this.jung]) {
        this.jung = SPLIT_VOWELS[this.jung][0];
      } else {
        this.jung = '';
      }
      return this.getText();
    }
    if (this.cho) {
      this.cho = '';
      return this.getText();
    }
    if (this.committed.length > 0) {
      this.committed = this.committed.slice(0, -1);
    }
    return this.getText();
  }
}

// ============================================================================
// Algorithmic Korean Verb & Adjective Conjugator
// Supports: regular vowel harmony, 하다, ㅡ drop, and ㅂ/ㄷ/ㅅ/르/ㄹ irregulars
// ============================================================================
function isBrightVowel(jung) {
  return jung === 'ㅏ' || jung === 'ㅗ';
}

function addBatchim(syllable, jong) {
  const d = decomposeSyllable(syllable);
  if (!d) return syllable;
  return composeSyllable(d.cho, d.jung, jong);
}

function buildAeEoStem(stem, irregular = 'regular') {
  if (!stem) return '';
  if (stem.endsWith('하')) {
    return stem.slice(0, -1) + '해';
  }

  const last = stem[stem.length - 1];
  const prefix = stem.slice(0, -1);
  const d = decomposeSyllable(last);
  if (!d) return stem + '어';

  // 르 irregular (모르다 -> 몰라, 부르다 -> 불러)
  if (irregular === '르' && last === '르' && prefix.length > 0) {
    const prev = prefix[prefix.length - 1];
    const prevDecomp = decomposeSyllable(prev);
    const prevPrefix = prefix.slice(0, -1);
    if (prevDecomp && !prevDecomp.jong) {
      const withL = composeSyllable(prevDecomp.cho, prevDecomp.jung, 'ㄹ');
      const tail = isBrightVowel(prevDecomp.jung) ? '라' : '러';
      return prevPrefix + withL + tail;
    }
  }

  // ㅂ irregular (춥다 -> 추워, 돕다 -> 도와)
  if (irregular === 'ㅂ' && d.jong === 'ㅂ') {
    const dropped = composeSyllable(d.cho, d.jung, '');
    if (stem === '돕' || stem === '곱') {
      return prefix + dropped + '와';
    }
    return prefix + dropped + '워';
  }

  // ㄷ irregular (듣다 -> 들어)
  if (irregular === 'ㄷ' && d.jong === 'ㄷ') {
    const changed = composeSyllable(d.cho, d.jung, 'ㄹ');
    return prefix + changed + (isBrightVowel(d.jung) ? '아' : '어');
  }

  // ㅅ irregular (짓다 -> 지어, 낫다 -> 나아)
  if (irregular === 'ㅅ' && d.jong === 'ㅅ') {
    const dropped = composeSyllable(d.cho, d.jung, '');
    return prefix + dropped + (isBrightVowel(d.jung) ? '아' : '어');
  }

  // Has final consonant (regular or ㄹ)
  if (d.jong) {
    return stem + (isBrightVowel(d.jung) ? '아' : '어');
  }

  // No final consonant -> vowel contraction / ㅡ deletion
  if (d.jung === 'ㅡ') {
    let bright = false;
    if (prefix.length > 0) {
      const prevD = decomposeSyllable(prefix[prefix.length - 1]);
      if (prevD && isBrightVowel(prevD.jung)) bright = true;
    }
    return prefix + composeSyllable(d.cho, bright ? 'ㅏ' : 'ㅓ', '');
  }
  if (d.jung === 'ㅏ' || d.jung === 'ㅓ' || d.jung === 'ㅐ' || d.jung === 'ㅔ') {
    return stem;
  }
  if (d.jung === 'ㅗ') {
    return prefix + composeSyllable(d.cho, 'ㅘ', '');
  }
  if (d.jung === 'ㅜ') {
    return prefix + composeSyllable(d.cho, 'ㅝ', '');
  }
  if (d.jung === 'ㅣ') {
    return prefix + composeSyllable(d.cho, 'ㅕ', '');
  }
  return stem + (isBrightVowel(d.jung) ? '아' : '어');
}

export function conjugateKorean(dictionaryForm, irregular = 'regular') {
  const clean = (dictionaryForm || '').trim();
  if (!clean.endsWith('다') || clean.length < 2) {
    return null;
  }
  const stem = clean.slice(0, -1);
  const last = stem[stem.length - 1];
  const prefix = stem.slice(0, -1);
  const d = decomposeSyllable(last);
  if (!d) return null;

  // Special copula 이다
  if (clean === '이다') {
    return {
      dictionary: '이다',
      stem: '이',
      politePresent: '이에요 / 예요',
      politePast: '이었어요 / 였어요',
      future: '일 거예요',
      formalPresent: '입니다',
      connectiveGo: '이고',
      honorific: '이세요'
    };
  }

  const aeEo = buildAeEoStem(stem, irregular);
  const aeEoLast = aeEo[aeEo.length - 1];
  const aeEoPrefix = aeEo.slice(0, -1);
  const pastStem = aeEoPrefix + addBatchim(aeEoLast, 'ㅆ');

  // Formal present (-ㅂ니다 / -습니다)
  let formalPresent = '';
  if (irregular === 'ㄹ' || d.jong === 'ㄹ') {
    formalPresent = prefix + composeSyllable(d.cho, d.jung, 'ㅂ') + '니다';
  } else if (!d.jong) {
    formalPresent = prefix + composeSyllable(d.cho, d.jung, 'ㅂ') + '니다';
  } else {
    formalPresent = stem + '습니다';
  }

  // Future (-(으)ㄹ 거예요)
  let future = '';
  if (irregular === 'ㅂ' && d.jong === 'ㅂ') {
    future = prefix + composeSyllable(d.cho, d.jung, '') + '울 거예요';
  } else if (irregular === 'ㄷ' && d.jong === 'ㄷ') {
    future = prefix + composeSyllable(d.cho, d.jung, 'ㄹ') + '을 거예요';
  } else if (irregular === 'ㅅ' && d.jong === 'ㅅ') {
    future = prefix + composeSyllable(d.cho, d.jung, '') + '을 거예요';
  } else if (d.jong === 'ㄹ') {
    future = stem + ' 거예요';
  } else if (!d.jong) {
    future = prefix + composeSyllable(d.cho, d.jung, 'ㄹ') + ' 거예요';
  } else {
    future = stem + '을 거예요';
  }

  // Honorific polite (-(으)세요)
  let honorific = '';
  if (irregular === 'ㅂ' && d.jong === 'ㅂ') {
    honorific = prefix + composeSyllable(d.cho, d.jung, '') + '우세요';
  } else if (irregular === 'ㄷ' && d.jong === 'ㄷ') {
    honorific = prefix + composeSyllable(d.cho, d.jung, 'ㄹ') + '으세요';
  } else if (irregular === 'ㅅ' && d.jong === 'ㅅ') {
    honorific = prefix + composeSyllable(d.cho, d.jung, '') + '으세요';
  } else if (d.jong === 'ㄹ') {
    honorific = prefix + composeSyllable(d.cho, d.jung, '') + '세요';
  } else if (!d.jong) {
    honorific = stem + '세요';
  } else {
    honorific = stem + '으세요';
  }

  return {
    dictionary: clean,
    stem,
    politePresent: aeEo + '요',
    politePast: pastStem + '어요',
    future,
    formalPresent,
    connectiveGo: stem + '고',
    honorific
  };
}
