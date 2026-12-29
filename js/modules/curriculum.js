// Structured Curriculum Module: 18 Progressive Lessons (Stage 0 -> Stage 4 ECE & AI Chips)
import { CURRICULUM_STAGES, LESSONS } from '../data/curriculumData.js';
import { VOCAB_LIST } from '../data/vocabData.js';
import { loadState, saveState, addStudyMinutes } from '../utils/storage.js';
import { speakKorean } from '../utils/audio.js';

let selectedStage = 'all';
let activeLessonId = null;

export function renderCurriculum(container, ctx, params = {}) {
  if (params.lessonId) {
    activeLessonId = params.lessonId;
  }

  if (activeLessonId) {
    const lesson = LESSONS.find((l) => l.id === activeLessonId);
    if (lesson) {
      renderLessonDetail(container, lesson, ctx);
      return;
    }
    activeLessonId = null;
  }

  const state = loadState();
  const completedSet = new Set(state.completedLessons);
  const visible = selectedStage === 'all' ? LESSONS : LESSONS.filter((l) => l.stage === selectedStage);

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">체계적 커리큘럼 <span style="font-weight:500;color:var(--text-muted);font-size:18px;">Structured Curriculum</span></h1>
        <p class="page-subtitle">18 rock-solid lessons taking you from Hangul basics through TOPIK II and Korean Semiconductor/AI Chip engineering.</p>
      </div>
      <span class="badge badge-success">${completedSet.size} / ${LESSONS.length} Completed</span>
    </div>

    <!-- Stage Filter Bar -->
    <div class="row" style="margin-bottom:20px;">
      <button class="btn btn-sm ${selectedStage === 'all' ? 'btn-primary' : ''}" data-stage-filter="all">All Stages (${LESSONS.length})</button>
      ${CURRICULUM_STAGES.map((st) => `
        <button class="btn btn-sm ${selectedStage === st.id ? 'btn-primary' : ''}" data-stage-filter="${st.id}">
          ${st.label}: ${st.title}
        </button>
      `).join('')}
    </div>

    <div class="grid-2">
      ${visible.map((lesson) => {
        const stMeta = CURRICULUM_STAGES.find((s) => s.id === lesson.stage);
        const isDone = completedSet.has(lesson.id);
        return `
          <button class="lesson-card ${isDone ? 'completed' : ''}" data-open-lesson="${lesson.id}">
            <div class="row" style="justify-content:space-between;width:100%;">
              <span class="badge ${stMeta.color}">${stMeta.label} • Lesson ${lesson.num}</span>
              <span class="badge ${isDone ? 'badge-success' : ''}">${isDone ? '✓ Done' : `~${lesson.estMinutes} min`}</span>
            </div>
            <div style="font-size:16.5px;font-weight:700;color:var(--text);margin-top:4px;">${lesson.title}</div>
            <div style="font-size:13.5px;color:var(--text-muted);">${lesson.summary}</div>
          </button>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('[data-stage-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedStage = btn.dataset.stageFilter;
      renderCurriculum(container, ctx);
    });
  });

  container.querySelectorAll('[data-open-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLessonId = btn.dataset.openLesson;
      renderCurriculum(container, ctx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderLessonDetail(container, lesson, ctx) {
  const state = loadState();
  const isDone = state.completedLessons.includes(lesson.id);
  const stMeta = CURRICULUM_STAGES.find((s) => s.id === lesson.stage);
  const lessonVocab = (lesson.vocabIds || [])
    .map((id) => VOCAB_LIST.find((v) => v.id === id))
    .filter(Boolean);
  const idx = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = LESSONS[idx + 1] || null;

  container.innerHTML = `
    <div style="margin-bottom:14px;">
      <button class="btn btn-sm" id="lesson-back-btn">← All Lessons</button>
    </div>

    <article class="card lesson-prose" style="margin-bottom:18px;">
      <div class="row" style="justify-content:space-between;margin-bottom:10px;">
        <div class="row">
          <span class="badge ${stMeta.color}">${stMeta.label}: ${stMeta.title}</span>
          <span class="badge">Lesson ${lesson.num} • ~${lesson.estMinutes} min</span>
        </div>
        <button class="btn btn-sm ${isDone ? 'btn-primary' : 'btn-soft'}" id="lesson-toggle-done">
          ${isDone ? '✓ Completed' : 'Mark Complete (+15m)'}
        </button>
      </div>

      <h1 class="page-title" style="margin-bottom:8px;">${lesson.title}</h1>
      <p style="font-size:15.5px;color:var(--text-muted);margin-bottom:18px;">${lesson.summary}</p>

      ${lesson.sections.map((sec) => `
        <section style="margin-bottom:20px;">
          <h3>${sec.heading}</h3>
          ${sec.body ? `<p>${sec.body}</p>` : ''}
          ${sec.table ? `
            <div style="overflow-x:auto;">
              <table class="grammar-table">
                <thead>
                  <tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${sec.table.rows.map((r) => `
                    <tr>${r.map((cell, ci) => `<td class="${ci >= 1 ? 'ko' : ''}">${cell}</td>`).join('')}</tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}
        </section>
      `).join('')}

      <h3>Authentic Examples (Tap 🔊 and Shadow Out Loud!)</h3>
      <div>
        ${lesson.examples.map((ex) => `
          <div class="example-sentence">
            <div>
              <div class="ex-ko">${ex.ko}</div>
              <div class="ex-rom romanization">${ex.rom}</div>
              <div class="ex-en">${ex.en}</div>
              <div class="ex-breakdown">${ex.breakdown}</div>
            </div>
            <button class="speak-btn" data-speak-ex="${ex.ko.replace(/"/g, '&quot;')}" aria-label="Play audio">🔊</button>
          </div>
        `).join('')}
      </div>

      <div class="callout">
        <strong>⚠️ Common Mistake to Avoid:</strong> ${lesson.pitfall}
      </div>

      ${lessonVocab.length ? `
        <h3>Key Vocabulary in This Lesson</h3>
        <div class="grid-2" style="margin-top:8px;">
          ${lessonVocab.map((w) => `
            <div class="example-sentence" style="margin:0;">
              <div>
                <div class="ko" style="font-weight:700;font-size:17px;">${w.ko} <span class="romanization" style="font-size:12.5px;color:var(--primary);font-weight:500;">${w.rom}</span></div>
                <div style="font-size:13.5px;color:var(--text-muted);">${w.en}</div>
              </div>
              <button class="speak-btn" data-speak-ex="${w.ko}">🔊</button>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </article>

    <!-- Built-In Check-Yourself Quiz -->
    <section class="card" style="margin-bottom:20px;">
      <div class="card-header">
        <h3 class="card-title">Quick Comprehension Check</h3>
        <span class="badge badge-indigo">${lesson.quiz.length} question${lesson.quiz.length > 1 ? 's' : ''}</span>
      </div>
      <div class="stack">
        ${lesson.quiz.map((q, qi) => `
          <div data-quiz-block="${qi}" style="padding-bottom:14px;border-bottom:1px solid var(--border);">
            <div style="font-weight:700;margin-bottom:10px;">Q${qi + 1}. ${q.q}</div>
            <div class="grid-2">
              ${q.options.map((opt, oi) => `
                <button class="quiz-option ko" data-lq="${qi}" data-opt="${oi}">${opt}</button>
              `).join('')}
            </div>
            <div class="lq-explain" data-lq-exp="${qi}" style="margin-top:8px;font-size:13.5px;"></div>
          </div>
        `).join('')}
      </div>

      <div class="row" style="justify-content:space-between;margin-top:16px;">
        <button class="btn" id="lesson-back-bottom">← Back to Curriculum</button>
        <div class="row">
          <button class="btn btn-soft" id="lesson-go-srs">Practice Vocab in SRS</button>
          ${nextLesson ? `<button class="btn btn-primary" id="lesson-next-btn">Next: L${nextLesson.num} →</button>` : ''}
        </div>
      </div>
    </section>
  `;

  const goBack = () => {
    activeLessonId = null;
    renderCurriculum(container, ctx);
  };
  container.querySelector('#lesson-back-btn').addEventListener('click', goBack);
  container.querySelector('#lesson-back-bottom').addEventListener('click', goBack);

  container.querySelectorAll('[data-speak-ex]').forEach((b) => {
    b.addEventListener('click', () => speakKorean(b.dataset.speakEx));
  });

  container.querySelector('#lesson-toggle-done').addEventListener('click', () => {
    const idxDone = state.completedLessons.indexOf(lesson.id);
    if (idxDone >= 0) {
      state.completedLessons.splice(idxDone, 1);
      saveState();
      ctx.toast('Marked lesson as incomplete.');
    } else {
      state.completedLessons.push(lesson.id);
      addStudyMinutes(15);
      saveState();
      ctx.toast(`Lesson ${lesson.num} complete! +15 min logged! 🎉`);
    }
    renderLessonDetail(container, lesson, ctx);
  });

  container.querySelectorAll('[data-lq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qi = Number(btn.dataset.lq);
      const oi = Number(btn.dataset.opt);
      const q = lesson.quiz[qi];
      const siblings = container.querySelectorAll(`[data-lq="${qi}"]`);
      siblings.forEach((b) => (b.disabled = true));
      const expEl = container.querySelector(`[data-lq-exp="${qi}"]`);
      if (oi === q.answer) {
        btn.classList.add('correct');
        expEl.innerHTML = `<span style="color:var(--success);font-weight:600;">✓ Correct!</span> ${q.explain}`;
      } else {
        btn.classList.add('wrong');
        siblings[q.answer].classList.add('correct');
        expEl.innerHTML = `<span style="color:var(--danger);font-weight:600;">✗ Not quite.</span> ${q.explain}`;
      }
    });
  });

  container.querySelector('#lesson-go-srs').addEventListener('click', () => ctx.navigate('srs'));
  if (nextLesson) {
    container.querySelector('#lesson-next-btn').addEventListener('click', () => {
      activeLessonId = nextLesson.id;
      renderCurriculum(container, ctx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
