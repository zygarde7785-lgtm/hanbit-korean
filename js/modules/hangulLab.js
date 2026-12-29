// Hangul Mastery Lab:
// Tab 1: 40 Jamo Explorer + Touch/Mouse Stroke Drawing Canvas
// Tab 2: Interactive Unicode Syllable Block Composer
// Tab 3: 6 Essential Korean Pronunciation Rules (발음 규칙)
// Tab 4: Interactive Hangul Quiz (Sound + Reading + Block Building)

import { JAMO_GROUPS, JAMO_LIST, PRONUNCIATION_RULES } from '../data/hangulData.js';
import { CHOSEONG, JUNGSEONG, JONGSEONG, composeSyllable, romanizeSyllable } from '../utils/hangulEngine.js';
import { speakKorean } from '../utils/audio.js';
import { loadState, saveState } from '../utils/storage.js';

let activeTab = 'jamo';
let selectedJamoChar = 'ㄱ';
let builderState = { cho: 'ㅎ', jung: 'ㅏ', jong: 'ㄴ' };
let quizState = { score: 0, total: 0, current: null, answered: false };

function generateHangulQuizQuestion() {
  const mode = Math.random() < 0.5 ? 'sound-to-jamo' : 'syllable-read';
  if (mode === 'sound-to-jamo') {
    const pool = [...JAMO_LIST].sort(() => Math.random() - 0.5);
    const target = pool[0];
    const choices = pool.slice(0, 4).sort(() => Math.random() - 0.5);
    return {
      mode,
      prompt: `Listen & match the sound "${target.rom}" (${target.group.includes('-v') ? 'Vowel' : 'Consonant'})`,
      speakText: target.speakSample,
      targetChar: target.char,
      choices: choices.map((c) => ({ label: c.char, sub: c.name, isCorrect: c.char === target.char })),
      explain: `${target.char} (${target.name}) — ${target.initialSound}`
    };
  } else {
    const easyCho = ['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅎ','ㅋ','ㅍ'];
    const easyJung = ['ㅏ','ㅓ','ㅗ','ㅜ','ㅡ','ㅣ','ㅐ','ㅔ'];
    const easyJong = ['','','','ㄴ','ㅁ','ㅇ','ㄱ','ㄹ'];
    const makePair = () => {
      const c = easyCho[Math.floor(Math.random() * easyCho.length)];
      const v = easyJung[Math.floor(Math.random() * easyJung.length)];
      const t = easyJong[Math.floor(Math.random() * easyJong.length)];
      return { syl: composeSyllable(c, v, t), rom: romanizeSyllable(c, v, t), c, v, t };
    };
    const seen = new Set();
    const items = [];
    while (items.length < 4) {
      const p = makePair();
      if (!seen.has(p.rom)) {
        seen.add(p.rom);
        items.push(p);
      }
    }
    const target = items[0];
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    return {
      mode,
      prompt: `Read this Hangul syllable block:`,
      bigChar: target.syl,
      speakText: target.syl,
      choices: shuffled.map((x) => ({ label: x.rom, sub: '', isCorrect: x.syl === target.syl })),
      explain: `${target.syl} = ${target.c} + ${target.v}${target.t ? ' + ' + target.t : ''} → "${target.rom}"`
    };
  }
}

export function renderHangulLab(container, ctx) {
  const state = loadState();
  const masteredCount = state.masteredJamo.length;

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">한글 연구소 <span style="font-weight:500;color:var(--text-muted);font-size:18px;">Hangul Mastery Lab</span></h1>
        <p class="page-subtitle">Master all 40 Jamo, syllable assembly, stroke writing, and sound-change rules in your first 14 days.</p>
      </div>
      <span class="badge badge-primary">Practiced: ${masteredCount} / ${JAMO_LIST.length} Jamo</span>
    </div>

    <div class="tabs" role="tablist">
      <button class="tab-btn ${activeTab === 'jamo' ? 'active' : ''}" data-htab="jamo">1. 40 Jamo &amp; Draw Canvas</button>
      <button class="tab-btn ${activeTab === 'builder' ? 'active' : ''}" data-htab="builder">2. Syllable Block Builder</button>
      <button class="tab-btn ${activeTab === 'rules' ? 'active' : ''}" data-htab="rules">3. Sound-Change Rules</button>
      <button class="tab-btn ${activeTab === 'quiz' ? 'active' : ''}" data-htab="quiz">4. Hangul Drill Quiz</button>
    </div>

    <div id="hangul-tab-body"></div>
  `;

  container.querySelectorAll('[data-htab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.htab;
      renderHangulLab(container, ctx);
    });
  });

  const body = container.querySelector('#hangul-tab-body');
  if (activeTab === 'jamo') renderJamoExplorer(body, ctx);
  else if (activeTab === 'builder') renderSyllableBuilder(body);
  else if (activeTab === 'rules') renderSoundRules(body);
  else renderHangulQuiz(body, ctx);
}

function renderJamoExplorer(body, ctx) {
  const state = loadState();
  const current = JAMO_LIST.find((j) => j.char === selectedJamoChar) || JAMO_LIST[0];
  const isMastered = state.masteredJamo.includes(current.char);

  body.innerHTML = `
    <div class="grid-2" style="align-items:start;">
      <!-- Left: All 40 Jamo grouped -->
      <div class="stack">
        ${JAMO_GROUPS.map((grp) => {
          const items = JAMO_LIST.filter((j) => j.group === grp.id);
          return `
            <div class="card">
              <div style="margin-bottom:10px;">
                <h3 class="card-title">${grp.title}</h3>
                <div style="font-size:12.5px;color:var(--text-muted);">${grp.subtitle}</div>
              </div>
              <div class="jamo-grid">
                ${items.map((j) => {
                  const sel = j.char === current.char ? 'selected' : '';
                  const doneMark = state.masteredJamo.includes(j.char) ? '✓' : '';
                  return `
                    <button class="jamo-tile ${sel}" data-pick-jamo="${j.char}" title="${j.name}">
                      <span class="jamo-char">${j.char}</span>
                      <span class="jamo-rom">${j.rom} ${doneMark}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Right: Selected Jamo Deep Dive + Drawing Canvas (sticky on desktop) -->
      <div class="card" style="position:sticky;top:20px;">
        <div class="row" style="justify-content:space-between;align-items:flex-start;margin-bottom:14px;">
          <div>
            <div class="row" style="gap:10px;">
              <span class="ko" style="font-size:52px;font-weight:900;line-height:1;color:var(--primary);">${current.char}</span>
              <div>
                <div style="font-weight:800;font-size:18px;">${current.name}</div>
                <div style="font-size:13.5px;color:var(--text-muted);">Rom: <strong>${current.rom}</strong> • IPA: <span class="mono">${current.ipa}</span></div>
              </div>
            </div>
          </div>
          <div class="row">
            <button class="speak-btn" id="jamo-speak-btn">🔊 ${current.speakSample}</button>
            <button class="btn btn-sm ${isMastered ? 'btn-primary' : ''}" id="jamo-master-btn">
              ${isMastered ? '✓ Mastered' : 'Mark Practiced'}
            </button>
          </div>
        </div>

        <!-- Phonetics Breakdown -->
        <div style="background:var(--bg-subtle);padding:13px 15px;border-radius:12px;font-size:13.5px;margin-bottom:14px;">
          <div style="margin-bottom:6px;"><strong>Initial Sound:</strong> ${current.initialSound}</div>
          <div style="margin-bottom:6px;"><strong>Final (받침):</strong> ${current.finalSound}</div>
          <div style="margin-bottom:6px;"><strong>How to produce:</strong> ${current.articulation}</div>
          <div><strong>Memory Hook:</strong> ${current.mnemonic}</div>
        </div>

        <!-- Touch/Mouse Drawing Pad -->
        <div style="margin-bottom:14px;">
          <div class="row" style="justify-content:space-between;margin-bottom:6px;">
            <strong style="font-size:13.5px;">Write Practice (${current.strokes} stroke${current.strokes > 1 ? 's' : ''})</strong>
            <button class="btn btn-sm" id="canvas-clear-btn">Clear Pad</button>
          </div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">${current.strokeGuide}</div>
          <div class="draw-canvas-wrap">
            <div class="draw-gridlines"></div>
            <div class="draw-ghost">${current.char}</div>
            <canvas id="jamo-draw-canvas" class="draw-canvas" width="240" height="240"></canvas>
          </div>
        </div>

        <!-- Real Words -->
        <div>
          <strong style="font-size:13.5px;display:block;margin-bottom:8px;">Real Korean Words Using ${current.char}:</strong>
          <div class="row">
            ${current.examples.map((ex) => `
              <button class="btn btn-sm" data-speak-word="${ex.ko}">
                🔊 <span class="ko" style="font-size:15px;font-weight:700;">${ex.ko}</span>
                <span class="romanization" style="color:var(--primary);font-size:12px;">${ex.rom}</span>
                <span style="color:var(--text-muted);font-size:12px;">(${ex.en})</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind Jamo Selection
  body.querySelectorAll('[data-pick-jamo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedJamoChar = btn.dataset.pickJamo;
      const picked = JAMO_LIST.find((j) => j.char === selectedJamoChar);
      if (picked) speakKorean(picked.speakSample, 0.8);
      renderJamoExplorer(body, ctx);
    });
  });

  body.querySelector('#jamo-speak-btn').addEventListener('click', () => {
    speakKorean(current.speakSample, 0.78);
  });

  body.querySelectorAll('[data-speak-word]').forEach((btn) => {
    btn.addEventListener('click', () => speakKorean(btn.dataset.speakWord, 0.85));
  });

  body.querySelector('#jamo-master-btn').addEventListener('click', () => {
    const idx = state.masteredJamo.indexOf(current.char);
    if (idx >= 0) state.masteredJamo.splice(idx, 1);
    else state.masteredJamo.push(current.char);
    saveState();
    ctx.toast(idx >= 0 ? `Unmarked ${current.char}` : `Marked ${current.char} practiced!`);
    renderHangulLab(body.closest('#app-view'), ctx);
  });

  // Initialize HTML5 Touch/Mouse Drawing Canvas
  const canvas = body.querySelector('#jamo-draw-canvas');
  const c2d = canvas.getContext('2d');
  c2d.lineWidth = 9;
  c2d.lineCap = 'round';
  c2d.lineJoin = 'round';
  const strokeColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#0F766E';
  c2d.strokeStyle = strokeColor;

  let drawing = false;
  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  }
  const start = (e) => {
    e.preventDefault();
    drawing = true;
    const p = getPos(e);
    c2d.beginPath();
    c2d.moveTo(p.x, p.y);
  };
  const move = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    c2d.lineTo(p.x, p.y);
    c2d.stroke();
  };
  const end = () => { drawing = false; };

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end, { passive: true });
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);

  body.querySelector('#canvas-clear-btn').addEventListener('click', () => {
    c2d.clearRect(0, 0, canvas.width, canvas.height);
  });
}

function renderSyllableBuilder(body) {
  const { cho, jung, jong } = builderState;
  const syl = composeSyllable(cho, jung, jong);
  const rom = romanizeSyllable(cho, jung, jong);
  const commonJong = ['', 'ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

  body.innerHTML = `
    <div class="grid-2" style="align-items:start;">
      <div class="stack">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:10px;">1. Initial Consonant (초성 — Choseong)</h3>
          <div class="picker-strip">
            ${CHOSEONG.map((c) => `
              <button class="picker-chip ${c === cho ? 'active' : ''}" data-set-cho="${c}">${c}</button>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <h3 class="card-title" style="margin-bottom:10px;">2. Medial Vowel (중성 — Jungseong)</h3>
          <div class="picker-strip">
            ${JUNGSEONG.map((v) => `
              <button class="picker-chip ${v === jung ? 'active' : ''}" data-set-jung="${v}">${v}</button>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <h3 class="card-title" style="margin-bottom:10px;">3. Optional Final Batchim (종성 — Jongseong)</h3>
          <div class="picker-strip">
            ${commonJong.map((t) => `
              <button class="picker-chip ${t === jong ? 'active' : ''}" data-set-jong="${t}">${t || '∅'}</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card" style="position:sticky;top:20px;">
        <div class="syllable-preview-box">
          <div class="syllable-big">${syl}</div>
          <div style="font-size:20px;font-weight:700;color:var(--primary);margin-top:6px;">${rom}</div>
          <div style="font-size:13.5px;color:var(--text-muted);margin-top:6px;">
            ${cho} (Initial) + ${jung} (Vowel)${jong ? ` + ${jong} (Batchim)` : ' (Open syllable)'}
          </div>
          <div class="row" style="justify-content:center;margin-top:16px;">
            <button class="btn btn-primary" id="builder-speak-btn">🔊 Pronounce "${syl}"</button>
            <button class="btn" id="builder-random-btn">🎲 Random Block</button>
          </div>
        </div>

        <div class="callout callout-tip" style="margin-top:16px;margin-bottom:0;">
          <strong>ECE Fun Fact:</strong> Unicode Hangul syllables follow an exact mathematical formula!<br>
          <span class="mono" style="font-size:12.5px;">0xAC00 + (초성 × 21 + 중성) × 28 + 종성 = 0x${syl.charCodeAt(0).toString(16).toUpperCase()}</span>
        </div>
      </div>
    </div>
  `;

  body.querySelectorAll('[data-set-cho]').forEach((b) => {
    b.addEventListener('click', () => {
      builderState.cho = b.dataset.setCho;
      renderSyllableBuilder(body);
      speakKorean(composeSyllable(builderState.cho, builderState.jung, builderState.jong), 0.82);
    });
  });
  body.querySelectorAll('[data-set-jung]').forEach((b) => {
    b.addEventListener('click', () => {
      builderState.jung = b.dataset.setJung;
      renderSyllableBuilder(body);
      speakKorean(composeSyllable(builderState.cho, builderState.jung, builderState.jong), 0.82);
    });
  });
  body.querySelectorAll('[data-set-jong]').forEach((b) => {
    b.addEventListener('click', () => {
      builderState.jong = b.dataset.setJong;
      renderSyllableBuilder(body);
      speakKorean(composeSyllable(builderState.cho, builderState.jung, builderState.jong), 0.82);
    });
  });
  body.querySelector('#builder-speak-btn').addEventListener('click', () => speakKorean(syl, 0.8));
  body.querySelector('#builder-random-btn').addEventListener('click', () => {
    builderState.cho = CHOSEONG[Math.floor(Math.random() * CHOSEONG.length)];
    builderState.jung = JUNGSEONG[Math.floor(Math.random() * JUNGSEONG.length)];
    builderState.jong = Math.random() < 0.5 ? '' : commonJong[Math.floor(Math.random() * commonJong.length)];
    renderSyllableBuilder(body);
    speakKorean(composeSyllable(builderState.cho, builderState.jung, builderState.jong), 0.82);
  });
}

function renderSoundRules(body) {
  body.innerHTML = `
    <div class="stack">
      ${PRONUNCIATION_RULES.map((r) => `
        <article class="card">
          <div class="card-header">
            <h3 class="card-title">${r.title}</h3>
            <span class="badge badge-primary">${r.badge}</span>
          </div>
          <p style="margin:0 0 14px;color:var(--text-muted);font-size:14.5px;">${r.summary}</p>
          ${r.table ? `
            <div style="overflow-x:auto;margin-bottom:14px;">
              <table class="grammar-table">
                <thead><tr><th>Written Batchim</th><th>Pronounced Sound</th><th>Examples</th></tr></thead>
                <tbody>
                  ${r.table.map((row) => `
                    <tr>
                      <td class="ko" style="font-weight:700;">${row.group}</td>
                      <td class="mono">${row.sound}</td>
                      <td class="ko">${row.example}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}
          <div class="grid-2">
            ${r.examples.map((ex) => `
              <div class="example-sentence" style="margin:0;">
                <div>
                  <div class="ex-ko">${ex.written} <span style="color:var(--primary);font-weight:600;">→ ${ex.pronounced}</span></div>
                  <div class="ex-rom romanization">${ex.rom}</div>
                  <div class="ex-en" style="font-size:13px;color:var(--text-muted);">${ex.en}</div>
                </div>
                <button class="speak-btn" data-speak-rule="${ex.written}" aria-label="Listen to ${ex.written}">🔊</button>
              </div>
            `).join('')}
          </div>
        </article>
      `).join('')}
    </div>
  `;

  body.querySelectorAll('[data-speak-rule]').forEach((btn) => {
    btn.addEventListener('click', () => speakKorean(btn.dataset.speakRule, 0.8));
  });
}

function renderHangulQuiz(body, ctx) {
  if (!quizState.current) quizState.current = generateHangulQuizQuestion();
  const q = quizState.current;

  body.innerHTML = `
    <div class="srs-stage">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Hangul Listening &amp; Reading Drill</h3>
          <span class="badge badge-primary">Score: ${quizState.score} / ${quizState.total}</span>
        </div>

        <div style="text-align:center;padding:18px 10px;">
          <div style="font-size:15px;color:var(--text-muted);margin-bottom:10px;">${q.prompt}</div>
          ${q.bigChar ? `<div class="ko" style="font-size:84px;font-weight:900;line-height:1.1;margin:8px 0;">${q.bigChar}</div>` : ''}
          <button class="btn btn-soft" id="hq-speak-btn" style="margin-top:8px;">🔊 Play Sound</button>
        </div>

        <div class="grid-2" style="margin-top:14px;">
          ${q.choices.map((c, idx) => `
            <button class="quiz-option" data-hq-choice="${idx}">
              <span class="ko" style="font-size:24px;font-weight:800;">${c.label}</span>
              ${c.sub ? `<span style="font-size:12px;color:var(--text-muted);margin-left:8px;">${c.sub}</span>` : ''}
            </button>
          `).join('')}
        </div>

        <div id="hq-feedback" style="margin-top:14px;"></div>
      </div>
    </div>
  `;

  body.querySelector('#hq-speak-btn').addEventListener('click', () => speakKorean(q.speakText, 0.78));

  body.querySelectorAll('[data-hq-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (quizState.answered) return;
      quizState.answered = true;
      quizState.total += 1;
      const idx = Number(btn.dataset.hqChoice);
      const chosen = q.choices[idx];
      if (chosen.isCorrect) {
        quizState.score += 1;
        btn.classList.add('correct');
      } else {
        btn.classList.add('wrong');
        q.choices.forEach((c, i) => {
          if (c.isCorrect) body.querySelector(`[data-hq-choice="${i}"]`).classList.add('correct');
        });
      }
      speakKorean(q.speakText, 0.8);
      body.querySelectorAll('[data-hq-choice]').forEach((b) => (b.disabled = true));
      body.querySelector('#hq-feedback').innerHTML = `
        <div class="callout ${chosen.isCorrect ? 'callout-tip' : ''}" style="margin-bottom:12px;">
          <strong>${chosen.isCorrect ? '정답! (Correct!)' : 'Not quite!'}</strong> ${q.explain}
        </div>
        <button class="btn btn-primary" id="hq-next-btn" style="width:100%;">Next Question →</button>
      `;
      body.querySelector('#hq-next-btn').addEventListener('click', () => {
        quizState.current = generateHangulQuizQuestion();
        quizState.answered = false;
        renderHangulQuiz(body, ctx);
      });
    });
  });
}
