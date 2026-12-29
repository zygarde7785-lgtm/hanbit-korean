// Interactive Practice Studio:
// 1. Verb & Adjective Conjugation Trainer + Live Sandbox Conjugator
// 2. 2-Beolsik (두벌식) Korean Keyboard Typing Lab (Real IME Automaton + Visual Keyboard)
// 3. Graded Reading & Shadowing Reader (Level 0 -> Level 4 Semiconductor/AI Chip Korean)

import { CONJUGATION_BANK, TYPING_LEVELS, GRADED_READINGS } from '../data/practiceData.js';
import {
  conjugateKorean,
  HangulIME,
  QWERTY_TO_JAMO,
  decomposeTextToJamo
} from '../utils/hangulEngine.js';
import { speakKorean } from '../utils/audio.js';
import { addStudyMinutes } from '../utils/storage.js';

let activeTab = 'conjugation'; // 'conjugation' | 'typing' | 'reader'

// Conjugation Drill State
const conjState = {
  filter: 'all',
  formKey: 'politePresent',
  itemIdx: 0,
  score: 0,
  total: 0,
  checked: false,
  userAnswer: '',
  sandboxInput: '공부하다',
  sandboxType: 'regular'
};

// Typing Lab State
const typingState = {
  levelId: 'lvl1',
  promptIdx: 0,
  ime: new HangulIME(),
  shiftOn: false,
  completedCount: 0,
  mistakes: 0,
  startTime: null
};
let typingKeyListener = null;

// Graded Reader State
const readerState = {
  selectedId: 'read-0',
  activeSentenceIdx: 0,
  showAllEn: false,
  rate: 0.85
};

function unbindTypingKeys() {
  if (typingKeyListener) {
    window.removeEventListener('keydown', typingKeyListener);
    typingKeyListener = null;
  }
}

export function renderPractice(container, ctx) {
  unbindTypingKeys();

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">실전 연습실 <span style="font-weight:500;color:var(--text-muted);font-size:18px;">Active Practice Studio</span></h1>
        <p class="page-subtitle">Build real Korean reflexes: conjugate verbs, touch-type 2-Beolsik Hangul, and shadow graded texts.</p>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${activeTab === 'conjugation' ? 'active' : ''}" data-ptab="conjugation">1. Conjugation Trainer</button>
      <button class="tab-btn ${activeTab === 'typing' ? 'active' : ''}" data-ptab="typing">2. 2-Beolsik Typing Lab</button>
      <button class="tab-btn ${activeTab === 'reader' ? 'active' : ''}" data-ptab="reader">3. Graded Reader &amp; Shadowing</button>
    </div>

    <div id="practice-body"></div>
  `;

  container.querySelectorAll('[data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.ptab;
      renderPractice(container, ctx);
    });
  });

  const body = container.querySelector('#practice-body');
  if (activeTab === 'conjugation') renderConjugationView(body, ctx);
  else if (activeTab === 'typing') renderTypingView(body, ctx);
  else renderReaderView(body, ctx);
}

// ============================================================================
// 1. CONJUGATION TRAINER + LIVE SANDBOX
// ============================================================================
const FORM_META = {
  politePresent: { label: 'Polite Present (-아/어요)', hint: 'Everyday polite speech' },
  politePast: { label: 'Polite Past (-았/었어요)', hint: 'Completed action' },
  future: { label: 'Future (-(으)ㄹ 거예요)', hint: 'Plan / prediction' },
  formalPresent: { label: 'Formal Polite (-ㅂ니다/습니다)', hint: 'Interviews & emails' },
  honorific: { label: 'Honorific Polite (-(으)세요)', hint: 'Respectful / polite request' }
};

function renderConjugationView(body, ctx) {
  const pool =
    conjState.filter === 'all'
      ? CONJUGATION_BANK
      : conjState.filter === 'regular'
      ? CONJUGATION_BANK.filter((v) => v.type === 'regular')
      : CONJUGATION_BANK.filter((v) => v.type !== 'regular');

  const item = pool[conjState.itemIdx % pool.length];
  const expectedAll = conjugateKorean(item.dict, item.type);
  const targetAnswer = expectedAll[conjState.formKey];
  const sandboxResult = conjugateKorean(conjState.sandboxInput, conjState.sandboxType);

  body.innerHTML = `
    <div class="grid-2" style="align-items:start;">
      <!-- Left: Interactive Drill -->
      <section class="card">
        <div class="card-header">
          <h3 class="card-title">Conjugation Drill</h3>
          <span class="badge badge-primary">Score: ${conjState.score} / ${conjState.total}</span>
        </div>

        <div class="grid-2" style="gap:10px;margin-bottom:16px;">
          <select class="select" id="conj-filter">
            <option value="all" ${conjState.filter === 'all' ? 'selected' : ''}>All Verbs (Regular + Irregular)</option>
            <option value="regular" ${conjState.filter === 'regular' ? 'selected' : ''}>Regular &amp; 하다 / ㅡ Only</option>
            <option value="irregular" ${conjState.filter === 'irregular' ? 'selected' : ''}>Irregulars Only (ㅂ/ㄷ/ㅅ/르/ㄹ)</option>
          </select>
          <select class="select" id="conj-form">
            ${Object.entries(FORM_META).map(([k, m]) => `
              <option value="${k}" ${conjState.formKey === k ? 'selected' : ''}>${m.label}</option>
            `).join('')}
          </select>
        </div>

        <div style="text-align:center;background:var(--bg-subtle);padding:22px 16px;border-radius:14px;margin-bottom:14px;">
          <div class="row" style="justify-content:center;margin-bottom:6px;">
            <span class="badge">${item.type === 'regular' ? 'Regular' : `${item.type} Irregular`}</span>
            <span class="badge badge-indigo">${FORM_META[conjState.formKey].label}</span>
          </div>
          <div class="ko" style="font-size:40px;font-weight:900;">${item.dict}</div>
          <div style="color:var(--text-muted);font-size:15px;margin-top:2px;">${item.en}</div>
        </div>

        <form id="conj-form-el" class="stack" style="gap:10px;">
          <input class="input ko" id="conj-answer-input" placeholder="Type conjugated Hangul (e.g., ${targetAnswer.slice(0, 1)}...)" value="${conjState.userAnswer.replace(/"/g, '&quot;')}" style="text-align:center;font-size:20px;font-weight:700;" autocomplete="off" ${conjState.checked ? 'disabled' : ''}>
          ${!conjState.checked ? `
            <div class="row">
              <button type="submit" class="btn btn-primary" style="flex:1;">Check Answer</button>
              <button type="button" class="btn" id="conj-reveal-btn">Reveal</button>
            </div>
          ` : `
            <div class="callout ${conjState.userAnswer.trim() === targetAnswer ? 'callout-tip' : ''}" style="margin:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div>
                  <strong>${conjState.userAnswer.trim() === targetAnswer ? '✓ 정답! Perfect!' : 'Answer:'}</strong>
                  <span class="ko" style="font-size:19px;font-weight:800;margin-left:6px;">${targetAnswer}</span>
                </div>
                <button type="button" class="speak-btn" id="conj-speak-ans">🔊</button>
              </div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:6px;">${item.note}</div>
            </div>
            <button type="button" class="btn btn-primary" id="conj-next-btn">Next Verb →</button>
          `}
        </form>
      </section>

      <!-- Right: Live Verb Conjugator Sandbox -->
      <section class="card">
        <div class="card-header">
          <h3 class="card-title">Live Korean Conjugator Sandbox</h3>
          <span class="badge">Reference Tool</span>
        </div>
        <p style="margin:0 0 12px;font-size:13.5px;color:var(--text-muted);">
          Enter any Korean dictionary verb/adjective ending in <strong>-다</strong> (e.g., 설계하다, 먹다, 어렵다, 듣다) to inspect all forms with audio.
        </p>
        <div class="grid-2" style="gap:10px;margin-bottom:14px;">
          <input class="input ko" id="sb-verb" value="${conjState.sandboxInput}" placeholder="e.g., 공부하다">
          <select class="select" id="sb-type">
            <option value="regular" ${conjState.sandboxType === 'regular' ? 'selected' : ''}>Regular / 하다 / ㅡ</option>
            <option value="ㅂ" ${conjState.sandboxType === 'ㅂ' ? 'selected' : ''}>ㅂ Irregular (춥다, 쉽다)</option>
            <option value="ㄷ" ${conjState.sandboxType === 'ㄷ' ? 'selected' : ''}>ㄷ Irregular (듣다, 걷다)</option>
            <option value="ㅅ" ${conjState.sandboxType === 'ㅅ' ? 'selected' : ''}>ㅅ Irregular (짓다, 낫다)</option>
            <option value="르" ${conjState.sandboxType === '르' ? 'selected' : ''}>르 Irregular (모르다, 빠르다)</option>
            <option value="ㄹ" ${conjState.sandboxType === 'ㄹ' ? 'selected' : ''}>ㄹ Stem (살다, 만들다)</option>
          </select>
        </div>

        ${sandboxResult ? `
          <table class="grammar-table" style="margin:0;">
            <tbody>
              ${[
                ['Polite Present (-아/어요)', sandboxResult.politePresent],
                ['Polite Past (-았/었어요)', sandboxResult.politePast],
                ['Future (-(으)ㄹ 거예요)', sandboxResult.future],
                ['Formal (-ㅂ니다/습니다)', sandboxResult.formalPresent],
                ['Honorific (-(으)세요)', sandboxResult.honorific],
                ['Connective (-고)', sandboxResult.connectiveGo]
              ].map(([label, val]) => `
                <tr>
                  <td style="font-size:13px;color:var(--text-muted);">${label}</td>
                  <td class="ko" style="font-size:17px;font-weight:700;">${val}</td>
                  <td style="width:48px;text-align:center;"><button class="speak-btn" data-sb-speak="${val}">🔊</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : `<div class="callout">Enter a valid Korean verb ending in <strong>다</strong> (at least 2 syllables).</div>`}
      </section>
    </div>
  `;

  body.querySelector('#conj-filter').addEventListener('change', (e) => {
    conjState.filter = e.target.value;
    conjState.itemIdx = 0;
    conjState.checked = false;
    conjState.userAnswer = '';
    renderConjugationView(body, ctx);
  });
  body.querySelector('#conj-form').addEventListener('change', (e) => {
    conjState.formKey = e.target.value;
    conjState.checked = false;
    conjState.userAnswer = '';
    renderConjugationView(body, ctx);
  });

  const ansInput = body.querySelector('#conj-answer-input');
  if (ansInput && !conjState.checked) ansInput.focus();

  body.querySelector('#conj-form-el').addEventListener('submit', (e) => {
    e.preventDefault();
    if (conjState.checked) return;
    conjState.userAnswer = ansInput.value.trim();
    conjState.checked = true;
    conjState.total += 1;
    if (conjState.userAnswer === targetAnswer) {
      conjState.score += 1;
      if (conjState.score % 5 === 0) addStudyMinutes(2);
    }
    speakKorean(targetAnswer);
    renderConjugationView(body, ctx);
  });

  const revBtn = body.querySelector('#conj-reveal-btn');
  if (revBtn) {
    revBtn.addEventListener('click', () => {
      conjState.userAnswer = '';
      conjState.checked = true;
      conjState.total += 1;
      speakKorean(targetAnswer);
      renderConjugationView(body, ctx);
    });
  }
  const spAns = body.querySelector('#conj-speak-ans');
  if (spAns) spAns.addEventListener('click', () => speakKorean(targetAnswer));
  const nextBtn = body.querySelector('#conj-next-btn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      conjState.itemIdx = (conjState.itemIdx + 1) % pool.length;
      conjState.checked = false;
      conjState.userAnswer = '';
      renderConjugationView(body, ctx);
    });
  }

  // Sandbox handlers
  body.querySelector('#sb-verb').addEventListener('input', (e) => {
    conjState.sandboxInput = e.target.value;
    renderConjugationView(body, ctx);
    const inp = body.querySelector('#sb-verb');
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  });
  body.querySelector('#sb-type').addEventListener('change', (e) => {
    conjState.sandboxType = e.target.value;
    renderConjugationView(body, ctx);
  });
  body.querySelectorAll('[data-sb-speak]').forEach((b) => {
    b.addEventListener('click', () => speakKorean(b.dataset.sbSpeak));
  });
}

// ============================================================================
// 2. 2-BEOLSIK KOREAN TYPING LAB
// ============================================================================
const KBD_ROWS = [
  [
    { en: 'q', ko: 'ㅂ', shift: 'ㅃ' }, { en: 'w', ko: 'ㅈ', shift: 'ㅉ' }, { en: 'e', ko: 'ㄷ', shift: 'ㄸ' },
    { en: 'r', ko: 'ㄱ', shift: 'ㄲ' }, { en: 't', ko: 'ㅅ', shift: 'ㅆ' }, { en: 'y', ko: 'ㅛ' },
    { en: 'u', ko: 'ㅕ' }, { en: 'i', ko: 'ㅑ' }, { en: 'o', ko: 'ㅐ', shift: 'ㅒ' }, { en: 'p', ko: 'ㅔ', shift: 'ㅖ' }
  ],
  [
    { en: 'a', ko: 'ㅁ' }, { en: 's', ko: 'ㄴ' }, { en: 'd', ko: 'ㅇ' }, { en: 'f', ko: 'ㄹ' }, { en: 'g', ko: 'ㅎ' },
    { en: 'h', ko: 'ㅗ' }, { en: 'j', ko: 'ㅓ' }, { en: 'k', ko: 'ㅏ' }, { en: 'l', ko: 'ㅣ' }
  ],
  [
    { en: 'z', ko: 'ㅋ' }, { en: 'x', ko: 'ㅌ' }, { en: 'c', ko: 'ㅊ' }, { en: 'v', ko: 'ㅍ' },
    { en: 'b', ko: 'ㅠ' }, { en: 'n', ko: 'ㅜ' }, { en: 'm', ko: 'ㅡ' }
  ]
];

function computeNextJamo(targetText, typedText) {
  const targetJamo = decomposeTextToJamo(targetText);
  const typedJamo = decomposeTextToJamo(typedText);
  for (let i = 0; i < targetJamo.length; i++) {
    if (typedJamo[i] !== targetJamo[i]) {
      return targetJamo[i];
    }
  }
  return null;
}

function renderTypingView(body, ctx) {
  unbindTypingKeys();
  const level = TYPING_LEVELS.find((l) => l.id === typingState.levelId) || TYPING_LEVELS[0];
  const target = level.prompts[typingState.promptIdx % level.prompts.length];
  const typed = typingState.ime.getText();
  const nextJamo = computeNextJamo(target, typed);
  const isShiftNeeded = ['ㅃ', 'ㅉ', 'ㄸ', 'ㄲ', 'ㅆ', 'ㅒ', 'ㅖ'].includes(nextJamo);

  body.innerHTML = `
    <div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:14px;">
        <div>
          <h3 class="card-title">2-Beolsik (두벌식) Korean Keyboard Trainer</h3>
          <div style="font-size:13px;color:var(--text-muted);">${level.desc}</div>
        </div>
        <div class="row">
          <span class="badge badge-success">Completed: ${typingState.completedCount}</span>
          <select class="select" id="typing-level-sel" style="width:auto;">
            ${TYPING_LEVELS.map((l) => `<option value="${l.id}" ${l.id === level.id ? 'selected' : ''}>${l.title}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Target Display -->
      <div style="background:var(--bg-subtle);border-radius:16px;padding:22px 16px;text-align:center;margin-bottom:14px;">
        <div class="row" style="justify-content:center;margin-bottom:8px;">
          <span class="badge">Prompt ${(typingState.promptIdx % level.prompts.length) + 1} / ${level.prompts.length}</span>
          <button class="speak-btn" id="tp-speak-target">🔊 Listen</button>
        </div>
        <div class="ko" style="font-size:38px;font-weight:900;letter-spacing:0.02em;">${target}</div>
        <div class="ko" style="margin-top:12px;min-height:44px;font-size:30px;font-weight:700;color:var(--primary);background:var(--surface);border:1.5px solid var(--primary-border);border-radius:10px;padding:6px 14px;display:inline-block;min-width:220px;">
          ${typed || '<span style="opacity:0.35;font-size:16px;font-family:var(--font-sans);">Type on laptop keyboard or tap keys below...</span>'}
        </div>
        <div style="margin-top:8px;font-size:13px;color:var(--text-muted);">
          ${nextJamo === ' ' ? 'Next key: <strong>Spacebar</strong>' : nextJamo ? `Next jamo: <strong class="ko" style="font-size:16px;color:var(--primary);">${nextJamo}</strong>${isShiftNeeded ? ' (Hold <strong>Shift</strong>!)' : ''}` : '✓ Matched!'}
        </div>
      </div>

      <!-- Visual 2-Beolsik Interactive Keyboard (works on Mobile touch + guides Laptop typing!) -->
      <div class="kbd-wrap">
        ${KBD_ROWS.map((row) => `
          <div class="kbd-row">
            ${row.map((k) => {
              const hl = nextJamo === k.ko || nextJamo === k.shift;
              const shownKo = typingState.shiftOn && k.shift ? k.shift : k.ko;
              return `
                <button class="kbd-key ${hl ? 'highlight' : ''}" data-vkey="${shownKo}" type="button">
                  ${k.shift ? `<span class="k-shift">${k.shift}</span>` : ''}
                  <span class="k-ko">${shownKo}</span>
                  <span class="k-en">${k.en.toUpperCase()}</span>
                </button>
              `;
            }).join('')}
          </div>
        `).join('')}
        <div class="kbd-row">
          <button class="kbd-key wide ${typingState.shiftOn || isShiftNeeded ? 'highlight' : ''}" id="vk-shift" type="button">⇧ Shift</button>
          <button class="kbd-key wide ${nextJamo === ' ' ? 'highlight' : ''}" id="vk-space" style="max-width:220px;flex:3;" type="button">Space</button>
          <button class="kbd-key wide" id="vk-period" type="button">.</button>
          <button class="kbd-key wide" id="vk-bs" type="button">⌫ Back</button>
        </div>
      </div>

      <div class="row" style="justify-content:space-between;margin-top:14px;">
        <button class="btn btn-sm" id="tp-clear-btn">Clear Input</button>
        <button class="btn btn-sm" id="tp-skip-btn">Skip Prompt →</button>
      </div>
    </div>
  `;

  function handleTypedInput(jamoChar) {
    typingState.ime.inputChar(jamoChar);
    const nowText = typingState.ime.getText();
    if (nowText === target) {
      speakKorean(target);
      typingState.completedCount += 1;
      if (typingState.completedCount % 6 === 0) addStudyMinutes(2);
      ctx.toast(`완벽해요! Typed "${target}"!`);
      typingState.ime.reset();
      typingState.promptIdx = (typingState.promptIdx + 1) % level.prompts.length;
    }
    typingState.shiftOn = false;
    renderTypingView(body, ctx);
  }

  body.querySelector('#typing-level-sel').addEventListener('change', (e) => {
    typingState.levelId = e.target.value;
    typingState.promptIdx = 0;
    typingState.ime.reset();
    renderTypingView(body, ctx);
  });

  body.querySelector('#tp-speak-target').addEventListener('click', () => speakKorean(target));
  body.querySelector('#tp-clear-btn').addEventListener('click', () => {
    typingState.ime.reset();
    renderTypingView(body, ctx);
  });
  body.querySelector('#tp-skip-btn').addEventListener('click', () => {
    typingState.ime.reset();
    typingState.promptIdx = (typingState.promptIdx + 1) % level.prompts.length;
    renderTypingView(body, ctx);
  });

  body.querySelectorAll('[data-vkey]').forEach((btn) => {
    btn.addEventListener('click', () => handleTypedInput(btn.dataset.vkey));
  });
  body.querySelector('#vk-shift').addEventListener('click', () => {
    typingState.shiftOn = !typingState.shiftOn;
    renderTypingView(body, ctx);
  });
  body.querySelector('#vk-space').addEventListener('click', () => handleTypedInput(' '));
  body.querySelector('#vk-period').addEventListener('click', () => handleTypedInput('.'));
  body.querySelector('#vk-bs').addEventListener('click', () => {
    typingState.ime.backspace();
    renderTypingView(body, ctx);
  });

  // Physical QWERTY keyboard -> live 2-Beolsik Korean typing without needing OS IME!
  typingKeyListener = (e) => {
    if (ctx.currentRoute() !== 'practice' || activeTab !== 'typing') return;
    if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      typingState.ime.backspace();
      renderTypingView(body, ctx);
      return;
    }
    if (e.key === ' ' || e.key === '.' || e.key === '?' || e.key === '!') {
      e.preventDefault();
      handleTypedInput(e.key);
      return;
    }
    if (QWERTY_TO_JAMO[e.key]) {
      e.preventDefault();
      handleTypedInput(QWERTY_TO_JAMO[e.key]);
    }
  };
  window.addEventListener('keydown', typingKeyListener);
}

// ============================================================================
// 3. GRADED READER & SHADOWING STUDIO
// ============================================================================
function renderReaderView(body, ctx) {
  const passage = GRADED_READINGS.find((r) => r.id === readerState.selectedId) || GRADED_READINGS[0];
  const activeSent = passage.sentences[readerState.activeSentenceIdx] || passage.sentences[0];

  body.innerHTML = `
    <div class="grid-2" style="align-items:start;">
      <!-- Left: Passage List & Interactive Sentences -->
      <div class="stack">
        <div class="card" style="padding:14px 16px;">
          <label style="font-size:12px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:6px;">SELECT GRADED PASSAGE</label>
          <select class="select" id="reader-select">
            ${GRADED_READINGS.map((r) => `
              <option value="${r.id}" ${r.id === passage.id ? 'selected' : ''}>[${r.level}] ${r.title}</option>
            `).join('')}
          </select>
          <div class="row" style="margin-top:12px;justify-content:space-between;">
            <div class="row">
              <button class="btn btn-primary btn-sm" id="reader-play-all">▶ Play Full Passage</button>
              <button class="btn btn-sm" id="reader-toggle-en">${readerState.showAllEn ? 'Hide Translations' : 'Show All English'}</button>
            </div>
            <select class="select" id="reader-speed" style="width:auto;padding:6px 10px;font-size:13px;">
              <option value="0.7" ${readerState.rate === 0.7 ? 'selected' : ''}>0.7x Slow</option>
              <option value="0.85" ${readerState.rate === 0.85 ? 'selected' : ''}>0.85x Learner</option>
              <option value="1.0" ${readerState.rate === 1.0 ? 'selected' : ''}>1.0x Natural</option>
            </select>
          </div>
        </div>

        <div class="card">
          <div class="row" style="justify-content:space-between;margin-bottom:12px;">
            <span class="badge badge-primary">${passage.level}</span>
            <span class="badge">${passage.topic}</span>
          </div>
          <h2 style="margin:0 0 14px;font-size:19px;" class="ko">${passage.title}</h2>

          ${passage.sentences.map((s, idx) => `
            <div class="reader-sentence ${idx === readerState.activeSentenceIdx ? 'active' : ''}" data-rsent="${idx}">
              <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
                <div class="ko" style="font-size:17.5px;font-weight:700;line-height:1.5;">${s.ko}</div>
                <button class="speak-btn" data-rspeak="${idx}" aria-label="Listen">🔊</button>
              </div>
              <div class="romanization" style="font-size:12.5px;color:var(--primary);margin-top:4px;">${s.rom}</div>
              ${readerState.showAllEn ? `<div style="font-size:13.5px;color:var(--text-muted);margin-top:4px;">${s.en}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Right: Sentence Inspector & Shadowing Guide -->
      <div class="card" style="position:sticky;top:20px;">
        <div class="card-header">
          <h3 class="card-title">Sentence Inspector</h3>
          <span class="badge badge-indigo">Sentence ${readerState.activeSentenceIdx + 1} / ${passage.sentences.length}</span>
        </div>
        <div class="ko" style="font-size:21px;font-weight:800;line-height:1.45;margin-bottom:8px;">${activeSent.ko}</div>
        <div class="romanization" style="font-size:13.5px;color:var(--primary);margin-bottom:10px;">${activeSent.rom}</div>

        <div style="background:var(--bg-subtle);padding:13px 15px;border-radius:12px;margin-bottom:12px;">
          <div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Meaning</div>
          <div style="font-size:15.5px;font-weight:600;margin-top:3px;">${activeSent.en}</div>
        </div>

        <div style="background:var(--bg-subtle);padding:13px 15px;border-radius:12px;margin-bottom:14px;">
          <div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Grammar &amp; Vocabulary Breakdown</div>
          <div style="font-size:13.5px;margin-top:4px;" class="ko">${activeSent.notes}</div>
        </div>

        <div class="row">
          <button class="btn btn-primary" id="rs-shadow-play">🔊 Shadow This Sentence</button>
          <button class="btn btn-soft" id="rs-log-shadow">✓ Log +10m Shadowing</button>
        </div>

        <div class="callout callout-tip" style="margin-top:16px;margin-bottom:0;">
          <strong>How to Shadow Effectively (10 min/day):</strong> Play the sentence at 0.85x, repeat it OUT LOUD immediately mimicking rhythm &amp; pitch, then repeat at 1.0x without looking at English!
        </div>
      </div>
    </div>
  `;

  body.querySelector('#reader-select').addEventListener('change', (e) => {
    readerState.selectedId = e.target.value;
    readerState.activeSentenceIdx = 0;
    renderReaderView(body, ctx);
  });
  body.querySelector('#reader-speed').addEventListener('change', (e) => {
    readerState.rate = Number(e.target.value);
  });
  body.querySelector('#reader-toggle-en').addEventListener('click', () => {
    readerState.showAllEn = !readerState.showAllEn;
    renderReaderView(body, ctx);
  });
  body.querySelector('#reader-play-all').addEventListener('click', () => {
    speakKorean(passage.sentences.map((s) => s.ko).join(' '), readerState.rate);
  });
  body.querySelector('#rs-shadow-play').addEventListener('click', () => {
    speakKorean(activeSent.ko, readerState.rate);
  });
  body.querySelector('#rs-log-shadow').addEventListener('click', () => {
    addStudyMinutes(10);
    ctx.toast('+10 min shadowing logged! Great speaking practice!');
    ctx.refreshChrome();
  });

  body.querySelectorAll('[data-rsent]').forEach((el) => {
    el.addEventListener('click', () => {
      readerState.activeSentenceIdx = Number(el.dataset.rsent);
      speakKorean(passage.sentences[readerState.activeSentenceIdx].ko, readerState.rate);
      renderReaderView(body, ctx);
    });
  });
  body.querySelectorAll('[data-rspeak]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.rspeak);
      speakKorean(passage.sentences[idx].ko, readerState.rate);
    });
  });
}
