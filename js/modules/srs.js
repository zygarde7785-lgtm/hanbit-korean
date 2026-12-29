// SM-2 Spaced Repetition Flashcard Trainer + Vocabulary Browser + Custom Card Creator
import { VOCAB_DECKS, VOCAB_LIST } from '../data/vocabData.js';
import { loadState, saveState, incrementTodayReviews, addStudyMinutes } from '../utils/storage.js';
import {
  buildStudyQueue,
  computeDeckStats,
  getCardState,
  reviewCard,
  previewIntervals
} from '../utils/sm2.js';
import { speakKorean } from '../utils/audio.js';

let activeTab = 'study'; // 'study' | 'browse' | 'add'
let selectedDeck = 'all';
let studyMode = 'kr-en'; // 'kr-en' | 'en-kr' | 'audio' | 'typing'
let session = {
  queue: [],
  idx: 0,
  revealed: false,
  reviewedThisRun: 0,
  typedValue: '',
  typingChecked: false,
  typingMatch: false
};
let searchQuery = '';
let browseDeck = 'all';
let keyHandlerBound = null;

function getAllVocab(state) {
  return [...VOCAB_LIST, ...(state.customVocab || [])];
}

function unbindShortcuts() {
  if (keyHandlerBound) {
    window.removeEventListener('keydown', keyHandlerBound);
    keyHandlerBound = null;
  }
}

function startQueue(state) {
  const all = getAllVocab(state);
  const newLimit = state.settings.newCardsPerDay || 15;
  const built = buildStudyQueue(all, state.srsCards, selectedDeck, newLimit);
  session = {
    queue: built.queue,
    idx: 0,
    revealed: false,
    reviewedThisRun: 0,
    typedValue: '',
    typingChecked: false,
    typingMatch: false
  };
}

export function renderSRS(container, ctx) {
  unbindShortcuts();
  const state = loadState();
  const allVocab = getAllVocab(state);
  const overall = computeDeckStats(allVocab, state.srsCards);

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">간격 반복 <span style="font-weight:500;color:var(--text-muted);font-size:18px;">SM-2 Spaced Repetition</span></h1>
        <p class="page-subtitle">240+ verified cards (TOPIK I → II + Semiconductor &amp; AI Chips) scheduled with real SM-2 intervals.</p>
      </div>
      <div class="row">
        <span class="badge badge-primary">Due: ${overall.dueToday}</span>
        <span class="badge badge-success">Mastered: ${overall.mastered}</span>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${activeTab === 'study' ? 'active' : ''}" data-stab="study">Review Session</button>
      <button class="tab-btn ${activeTab === 'browse' ? 'active' : ''}" data-stab="browse">Dictionary &amp; Decks (${allVocab.length})</button>
      <button class="tab-btn ${activeTab === 'add' ? 'active' : ''}" data-stab="add">+ Add Custom Card</button>
    </div>

    <div id="srs-body"></div>
  `;

  container.querySelectorAll('[data-stab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.stab;
      renderSRS(container, ctx);
    });
  });

  const body = container.querySelector('#srs-body');
  if (activeTab === 'study') renderStudyView(body, container, ctx);
  else if (activeTab === 'browse') renderBrowseView(body, ctx);
  else renderAddCardView(body, container, ctx);
}

function renderStudyView(body, rootContainer, ctx) {
  const state = loadState();
  const allVocab = getAllVocab(state);
  const built = buildStudyQueue(allVocab, state.srsCards, selectedDeck, state.settings.newCardsPerDay || 15);

  if (session.queue.length === 0 && session.reviewedThisRun === 0) {
    session.queue = built.queue;
    session.idx = 0;
  }

  const card = session.queue[session.idx];
  const cardState = card ? getCardState(state.srsCards, card.id) : null;
  const previews = cardState ? previewIntervals(cardState) : null;

  body.innerHTML = `
    <!-- Controls Strip -->
    <div class="card" style="margin-bottom:18px;padding:14px 16px;">
      <div class="grid-2" style="gap:12px;">
        <div>
          <label style="font-size:12px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px;">DECK FILTER</label>
          <select class="select" id="srs-deck-select">
            <option value="all" ${selectedDeck === 'all' ? 'selected' : ''}>All Decks (${allVocab.length} cards)</option>
            ${VOCAB_DECKS.map((d) => `
              <option value="${d.id}" ${selectedDeck === d.id ? 'selected' : ''}>${d.name}</option>
            `).join('')}
            <option value="custom" ${selectedDeck === 'custom' ? 'selected' : ''}>My Custom Cards (${(state.customVocab || []).length})</option>
          </select>
        </div>
        <div>
          <label style="font-size:12px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px;">STUDY MODE</label>
          <select class="select" id="srs-mode-select">
            <option value="kr-en" ${studyMode === 'kr-en' ? 'selected' : ''}>Korean → English (Recognition)</option>
            <option value="en-kr" ${studyMode === 'en-kr' ? 'selected' : ''}>English → Korean (Active Recall)</option>
            <option value="audio" ${studyMode === 'audio' ? 'selected' : ''}>Audio-First (Listening Training)</option>
            <option value="typing" ${studyMode === 'typing' ? 'selected' : ''}>Typing Recall (Type Korean)</option>
          </select>
        </div>
      </div>
    </div>

    ${!card ? `
      <div class="srs-stage">
        <div class="flashcard">
          <div style="font-size:44px;">🎉</div>
          <h2 style="margin:0;">Session Complete!</h2>
          <p style="margin:0;color:var(--text-muted);max-width:420px;">
            You reviewed <strong>${session.reviewedThisRun}</strong> cards in this run.
            ${built.totalNewAvailable > 0 ? `There are still ${built.totalNewAvailable} unseen cards in this deck whenever you want more!` : 'You have seen all cards in this deck!'}
          </p>
          <div class="row" style="margin-top:10px;">
            <button class="btn btn-primary" id="srs-load-more">Load Next Batch (+10 New)</button>
            <button class="btn" id="srs-go-dash">Back to Dashboard</button>
          </div>
        </div>
      </div>
    ` : `
      <div class="srs-stage">
        <div class="row" style="justify-content:space-between;margin-bottom:10px;">
          <span class="badge">Card ${session.idx + 1} of ${session.queue.length}</span>
          <span class="badge badge-indigo">${cardState.reps === 0 ? 'New Card' : `Reps: ${cardState.reps} • Ease ${cardState.ease}`}</span>
        </div>

        <div class="flashcard">
          <span class="badge" style="position:absolute;top:14px;left:16px;">${card.pos || 'term'}</span>
          <button class="speak-btn" id="fc-speak-btn" style="position:absolute;top:12px;right:14px;" title="Replay audio (R)">🔊</button>

          <!-- FRONT -->
          ${studyMode === 'kr-en' ? `
            <div class="fc-word">${card.ko}</div>
            <div class="fc-rom romanization">${card.rom || ''}</div>
          ` : studyMode === 'en-kr' ? `
            <div style="font-size:13px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">Recall in Korean</div>
            <div class="fc-meaning">${card.en}</div>
          ` : studyMode === 'audio' ? `
            <div style="font-size:13px;color:var(--text-muted);">Listen carefully without reading first</div>
            <button class="btn btn-primary btn-lg" id="fc-audio-big">🔊 Play Word Audio</button>
          ` : `
            <div style="font-size:13px;color:var(--text-muted);">Type the Korean for:</div>
            <div class="fc-meaning" style="margin-bottom:8px;">${card.en}</div>
            <div class="row" style="width:100%;max-width:360px;">
              <input class="input ko" id="fc-type-input" placeholder="Type Hangul here..." value="${session.typedValue.replace(/"/g, '&quot;')}" style="text-align:center;font-size:20px;font-weight:700;" autocomplete="off">
            </div>
            ${session.typingChecked ? `
              <div class="badge ${session.typingMatch ? 'badge-success' : 'badge-danger'}" style="margin-top:4px;">
                ${session.typingMatch ? '✓ Exact Match!' : `Expected: ${card.ko}`}
              </div>
            ` : ''}
          `}

          <!-- BACK (Revealed) -->
          ${session.revealed ? `
            <div class="fc-divider"></div>
            ${studyMode !== 'kr-en' ? `
              <div class="fc-word" style="font-size:36px;">${card.ko}</div>
              <div class="fc-rom romanization">${card.rom || ''}</div>
            ` : ''}
            ${studyMode === 'kr-en' || studyMode === 'audio' ? `
              <div class="fc-meaning">${card.en}</div>
            ` : ''}
            ${card.exKo ? `
              <div class="fc-example">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <div class="ko" style="font-weight:700;font-size:15.5px;">${card.exKo}</div>
                  <button class="speak-btn" id="fc-speak-ex" title="Play example sentence">🔊</button>
                </div>
                <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">${card.exEn || ''}</div>
              </div>
            ` : ''}
          ` : ''}
        </div>

        ${!session.revealed ? `
          <button class="btn btn-primary btn-lg" id="fc-reveal-btn" style="width:100%;margin-top:16px;">
            ${studyMode === 'typing' ? 'Check & Reveal Answer (Enter)' : 'Show Answer (Space)'}
          </button>
        ` : `
          <div class="rating-bar">
            <button class="rate-btn r-again" data-rate="1">1 Again<span class="rate-int">${previews[1]}</span></button>
            <button class="rate-btn r-hard" data-rate="2">2 Hard<span class="rate-int">${previews[2]}</span></button>
            <button class="rate-btn r-good" data-rate="3">3 Good<span class="rate-int">${previews[3]}</span></button>
            <button class="rate-btn r-easy" data-rate="4">4 Easy<span class="rate-int">${previews[4]}</span></button>
          </div>
          <div style="text-align:center;font-size:12px;color:var(--text-subtle);margin-top:8px;">
            Desktop shortcuts: <strong>Space</strong> reveal • <strong>1–4</strong> rate • <strong>R</strong> replay audio
          </div>
        `}
      </div>
    `}
  `;

  body.querySelector('#srs-deck-select').addEventListener('change', (e) => {
    selectedDeck = e.target.value;
    startQueue(loadState());
    renderStudyView(body, rootContainer, ctx);
  });

  body.querySelector('#srs-mode-select').addEventListener('change', (e) => {
    studyMode = e.target.value;
    session.revealed = false;
    session.typedValue = '';
    session.typingChecked = false;
    renderStudyView(body, rootContainer, ctx);
  });

  if (!card) {
    body.querySelector('#srs-load-more').addEventListener('click', () => {
      const s = loadState();
      const extra = buildStudyQueue(getAllVocab(s), s.srsCards, selectedDeck, 10);
      session.queue = extra.queue;
      session.idx = 0;
      session.revealed = false;
      renderStudyView(body, rootContainer, ctx);
    });
    body.querySelector('#srs-go-dash').addEventListener('click', () => ctx.navigate('dashboard'));
    return;
  }

  // Auto-play audio in audio-first mode when card first appears
  if (studyMode === 'audio' && !session.revealed) {
    setTimeout(() => speakKorean(card.ko, 0.85), 120);
  }

  const doReveal = () => {
    if (studyMode === 'typing') {
      const inp = body.querySelector('#fc-type-input');
      const val = (inp ? inp.value : '').trim();
      session.typedValue = val;
      session.typingChecked = true;
      session.typingMatch = val === card.ko || card.ko.split('/').map((x) => x.trim()).includes(val);
    }
    session.revealed = true;
    speakKorean(card.ko);
    renderStudyView(body, rootContainer, ctx);
  };

  const doRate = (quality) => {
    const s = loadState();
    const cur = getCardState(s.srsCards, card.id);
    const next = reviewCard(cur, quality);
    s.srsCards[card.id] = next;
    incrementTodayReviews();
    session.reviewedThisRun += 1;
    // Log 1 study minute per 5 cards reviewed automatically!
    if (session.reviewedThisRun % 5 === 0) {
      addStudyMinutes(1);
    }
    // If rated "Again", re-queue later in this session so learner reinforces it immediately!
    if (quality === 1) {
      session.queue.push(card);
    }
    saveState();
    session.idx += 1;
    session.revealed = false;
    session.typedValue = '';
    session.typingChecked = false;
    ctx.refreshChrome();
    renderStudyView(body, rootContainer, ctx);
  };

  body.querySelector('#fc-speak-btn').addEventListener('click', () => speakKorean(card.ko));
  const audioBig = body.querySelector('#fc-audio-big');
  if (audioBig) audioBig.addEventListener('click', () => speakKorean(card.ko, 0.82));
  const speakEx = body.querySelector('#fc-speak-ex');
  if (speakEx) speakEx.addEventListener('click', () => speakKorean(card.exKo));

  const revealBtn = body.querySelector('#fc-reveal-btn');
  if (revealBtn) revealBtn.addEventListener('click', doReveal);

  const typeInp = body.querySelector('#fc-type-input');
  if (typeInp && !session.revealed) {
    typeInp.focus();
    typeInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doReveal();
      }
    });
  }

  body.querySelectorAll('[data-rate]').forEach((btn) => {
    btn.addEventListener('click', () => doRate(Number(btn.dataset.rate)));
  });

  // Desktop keyboard shortcuts (disabled when typing in input)
  keyHandlerBound = (e) => {
    if (ctx.currentRoute() !== 'srs' || activeTab !== 'study') return;
    if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.code === 'Space' && !session.revealed) {
      e.preventDefault();
      doReveal();
    } else if ((e.key === 'r' || e.key === 'R')) {
      speakKorean(card.ko);
    } else if (session.revealed && ['1', '2', '3', '4'].includes(e.key)) {
      e.preventDefault();
      doRate(Number(e.key));
    }
  };
  window.addEventListener('keydown', keyHandlerBound);
}

function renderBrowseView(body, ctx) {
  const state = loadState();
  const all = getAllVocab(state);
  const q = searchQuery.trim().toLowerCase();
  const filtered = all.filter((w) => {
    if (browseDeck !== 'all' && w.deck !== browseDeck) return false;
    if (!q) return true;
    return (
      w.ko.toLowerCase().includes(q) ||
      (w.rom || '').toLowerCase().includes(q) ||
      w.en.toLowerCase().includes(q)
    );
  });

  body.innerHTML = `
    <div class="grid-2" style="margin-bottom:16px;">
      <input class="input" id="dict-search" placeholder="Search Korean, English, or romanization (e.g., 반도체, HBM, study)..." value="${searchQuery.replace(/"/g, '&quot;')}">
      <select class="select" id="dict-deck-filter">
        <option value="all" ${browseDeck === 'all' ? 'selected' : ''}>All Decks (${all.length})</option>
        ${VOCAB_DECKS.map((d) => `<option value="${d.id}" ${browseDeck === d.id ? 'selected' : ''}>${d.name}</option>`).join('')}
        <option value="custom" ${browseDeck === 'custom' ? 'selected' : ''}>My Custom Cards (${(state.customVocab || []).length})</option>
      </select>
    </div>

    <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px;">Showing ${filtered.length} entries</div>

    <div class="grid-2">
      ${filtered.slice(0, 120).map((w) => {
        const st = state.srsCards[w.id];
        const statusBadge = !st ? 'New' : st.interval >= 21 ? '✓ Mastered' : `${st.interval}d int`;
        return `
          <div class="card" style="padding:14px 16px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div>
                <div class="row" style="gap:8px;">
                  <span class="ko" style="font-size:20px;font-weight:800;">${w.ko}</span>
                  <span class="romanization" style="color:var(--primary);font-size:13px;font-weight:600;">${w.rom || ''}</span>
                  <span class="badge">${statusBadge}</span>
                </div>
                <div style="font-weight:600;margin-top:3px;">${w.en}</div>
                ${w.exKo ? `<div class="ko" style="font-size:13px;color:var(--text-muted);margin-top:5px;">${w.exKo}</div>` : ''}
                ${w.exEn ? `<div style="font-size:12px;color:var(--text-subtle);">${w.exEn}</div>` : ''}
              </div>
              <button class="speak-btn" data-dict-speak="${w.ko}" aria-label="Listen">🔊</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  body.querySelector('#dict-search').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderBrowseView(body, ctx);
  });
  body.querySelector('#dict-deck-filter').addEventListener('change', (e) => {
    browseDeck = e.target.value;
    renderBrowseView(body, ctx);
  });
  body.querySelectorAll('[data-dict-speak]').forEach((b) => {
    b.addEventListener('click', () => speakKorean(b.dataset.dictSpeak));
  });
}

function renderAddCardView(body, rootContainer, ctx) {
  body.innerHTML = `
    <div class="srs-stage">
      <form class="card stack" id="custom-card-form">
        <h3 class="card-title">Add Your Own Korean Flashcard</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-muted);">
          Found a useful word in a Korean podcast, textbook, or semiconductor article? Add it directly to your SM-2 SRS deck!
        </p>
        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Korean Word / Phrase *</label>
          <input class="input ko" id="cc-ko" required placeholder="e.g., 양자 컴퓨터">
        </div>
        <div class="grid-2">
          <div>
            <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">English Meaning *</label>
            <input class="input" id="cc-en" required placeholder="e.g., quantum computer">
          </div>
          <div>
            <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Romanization (optional)</label>
            <input class="input" id="cc-rom" placeholder="e.g., yangja keompyuteo">
          </div>
        </div>
        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Example Sentence (Korean, optional)</label>
          <input class="input ko" id="cc-exko" placeholder="e.g., 양자 컴퓨터 연구가 활발해요.">
        </div>
        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Example Translation (optional)</label>
          <input class="input" id="cc-exen" placeholder="e.g., Quantum computer research is active.">
        </div>
        <button type="submit" class="btn btn-primary">Save Card to My SRS Deck</button>
      </form>
    </div>
  `;

  body.querySelector('#custom-card-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const state = loadState();
    const newCard = {
      id: `custom_${Date.now()}`,
      deck: 'custom',
      ko: body.querySelector('#cc-ko').value.trim(),
      en: body.querySelector('#cc-en').value.trim(),
      rom: body.querySelector('#cc-rom').value.trim(),
      pos: 'custom',
      exKo: body.querySelector('#cc-exko').value.trim(),
      exEn: body.querySelector('#cc-exen').value.trim()
    };
    if (!newCard.ko || !newCard.en) return;
    state.customVocab.push(newCard);
    saveState();
    ctx.toast(`Added "${newCard.ko}" to your SRS deck!`);
    activeTab = 'browse';
    browseDeck = 'custom';
    renderSRS(rootContainer, ctx);
  });
}
