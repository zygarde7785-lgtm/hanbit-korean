// Dashboard — Today's 60-Minute Daily Routine Cockpit
import {
  loadState,
  getTodayLog,
  addStudyMinutes,
  toggleRoutineBlock,
  calculateStreak,
  getTotalMinutes,
  todayKey
} from '../utils/storage.js';
import { speakKorean } from '../utils/audio.js';
import { computeDeckStats } from '../utils/sm2.js';
import { VOCAB_LIST } from '../data/vocabData.js';
import { LESSONS } from '../data/curriculumData.js';
import { DAILY_TEMPLATE } from '../data/roadmapData.js';

// Persistent in-memory session timer so switching tabs doesn't lose active study time
const timerState = {
  running: false,
  activeBlock: 'srs',
  secondsLeft: 15 * 60,
  elapsedUnsavedSec: 0,
  intervalId: null
};

function formatMMSS(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function flushElapsed(toast) {
  if (timerState.elapsedUnsavedSec >= 30) {
    const mins = Math.round((timerState.elapsedUnsavedSec / 60) * 10) / 10;
    addStudyMinutes(mins);
    timerState.elapsedUnsavedSec = 0;
    if (toast) toast(`Logged +${mins} min to today's session!`);
  }
}

function getWordOfTheDay(allVocab) {
  const d = new Date();
  const seed = d.getFullYear() * 1000 + d.getMonth() * 32 + d.getDate();
  return allVocab[seed % allVocab.length];
}

function buildHeatmapCells(dailyLogs) {
  const cells = [];
  const today = new Date();
  // Last 56 days (8 weeks x 7 days, rendered in 14x4 compact responsive grid)
  for (let i = 55; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = todayKey(d);
    const mins = dailyLogs[key]?.minutes || 0;
    let cls = '';
    if (mins >= 55) cls = 'heat-4';
    else if (mins >= 35) cls = 'heat-3';
    else if (mins >= 15) cls = 'heat-2';
    else if (mins > 0) cls = 'heat-1';
    cells.push({ key, mins, cls });
  }
  return cells;
}

export function renderDashboard(container, ctx) {
  const state = loadState();
  const todayLog = getTodayLog();
  const goal = state.settings.dailyGoalMinutes || 60;
  const pct = Math.min(100, Math.round(((todayLog.minutes || 0) / goal) * 100));
  const streak = calculateStreak();
  const totalHrs = (getTotalMinutes() / 60).toFixed(1);

  const allVocab = [...VOCAB_LIST, ...(state.customVocab || [])];
  const srsStats = computeDeckStats(allVocab, state.srsCards);
  const completedLessons = state.completedLessons.length;
  const nextLesson = LESSONS.find((l) => !state.completedLessons.includes(l.id)) || LESSONS[LESSONS.length - 1];
  const wotd = getWordOfTheDay(allVocab);
  const heatCells = buildHeatmapCells(state.dailyLogs);

  const activeBlockMeta = DAILY_TEMPLATE.find((b) => b.key === timerState.activeBlock) || DAILY_TEMPLATE[0];

  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">오늘의 한국어 <span style="font-weight:500;color:var(--text-muted);font-size:18px;">Today’s 60-Min Session</span></h1>
        <p class="page-subtitle">1 hour/day from Day 0 to TOPIK II &amp; AI Semiconductor Korean by graduation.</p>
      </div>
      <div class="row">
        <button class="btn btn-soft btn-sm" id="dash-quick-add-15">+15m Log</button>
        <button class="btn btn-primary btn-sm" id="dash-start-srs">Start Due SRS (${srsStats.dueToday || Math.min(15, srsStats.unseen)})</button>
      </div>
    </div>

    <!-- Hero Daily Timer -->
    <section class="hero-session" style="margin-bottom:20px;">
      <div>
        <div class="row" style="margin-bottom:8px;">
          <span class="badge badge-primary">Active Focus Block</span>
          <span class="badge">${activeBlockMeta.minutes} min block</span>
        </div>
        <h2 style="margin:0 0 6px;font-size:20px;">${activeBlockMeta.title}</h2>
        <p style="margin:0 0 14px;color:var(--text-muted);font-size:14px;max-width:560px;">${activeBlockMeta.desc}</p>
        <div class="row">
          <button class="btn btn-primary" id="timer-toggle-btn">${timerState.running ? '⏸ Pause Timer' : '▶ Start Block Timer'}</button>
          <button class="btn" id="timer-reset-btn">↺ Reset</button>
          <button class="btn btn-soft" id="timer-open-module-btn">Open Module →</button>
        </div>
      </div>
      <div style="text-align:center;">
        <div class="timer-display" id="dash-timer-clock">${formatMMSS(timerState.secondsLeft)}</div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:8px;">
          Today: <strong>${todayLog.minutes || 0} / ${goal} min</strong> (${pct}%)
        </div>
        <div class="progress-track" style="margin-top:6px;min-width:170px;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    </section>

    <!-- 4 KPI Tiles -->
    <section class="grid-4" style="margin-bottom:20px;">
      <div class="kpi-tile">
        <div class="kpi-label">Active Streak</div>
        <div class="kpi-value">🔥 ${streak} <span style="font-size:14px;font-weight:600;color:var(--text-muted);">days</span></div>
        <div class="kpi-sub">Log ≥5 min/day to keep it</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-label">Total Invested</div>
        <div class="kpi-value">${totalHrs} <span style="font-size:14px;font-weight:600;color:var(--text-muted);">/ 1,275h</span></div>
        <div class="kpi-sub">Graduation proficiency goal</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-label">SRS Cards Learned</div>
        <div class="kpi-value">${srsStats.learning + srsStats.mastered} <span style="font-size:14px;font-weight:600;color:var(--text-muted);">/ ${srsStats.total}</span></div>
        <div class="kpi-sub">${srsStats.mastered} mastered • ${srsStats.dueToday} due</div>
      </div>
      <div class="kpi-tile">
        <div class="kpi-label">Lessons Completed</div>
        <div class="kpi-value">${completedLessons} <span style="font-size:14px;font-weight:600;color:var(--text-muted);">/ ${LESSONS.length}</span></div>
        <div class="kpi-sub">Next: L${String(nextLesson.num).padStart(2, '0')}</div>
      </div>
    </section>

    <div class="grid-2" style="align-items:start;">
      <!-- Left: 60-Min 4-Block Routine Checklist -->
      <section class="card">
        <div class="card-header">
          <h3 class="card-title">Daily 60-Minute Blueprint</h3>
          <span class="badge badge-indigo">4 Balanced Blocks</span>
        </div>
        <div class="stack" style="gap:10px;">
          ${DAILY_TEMPLATE.map((b) => {
            const done = !!todayLog.blocks?.[b.key];
            const isActive = timerState.activeBlock === b.key;
            return `
              <div class="routine-block ${isActive ? 'active-block' : ''} ${done ? 'done-block' : ''}">
                <button class="block-check ${done ? 'checked' : ''}" data-check-block="${b.key}" aria-label="Toggle ${b.title}">
                  ${done ? '✓' : ''}
                </button>
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                    <strong style="font-size:14.5px;">${b.title}</strong>
                    <span class="badge">${b.minutes}m</span>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">${b.desc}</div>
                </div>
                <button class="btn btn-sm" data-select-block="${b.key}" data-mins="${b.minutes}" title="Focus timer on this block">Focus</button>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Right: Next Lesson + Word of the Day + 8-Week Heatmap -->
      <div class="stack">
        <section class="card">
          <div class="card-header">
            <h3 class="card-title">Up Next in Curriculum</h3>
            <span class="badge badge-primary">Lesson ${nextLesson.num}</span>
          </div>
          <div style="font-weight:700;font-size:16px;margin-bottom:4px;">${nextLesson.title}</div>
          <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">${nextLesson.summary}</p>
          <div class="row">
            <button class="btn btn-primary btn-sm" id="dash-open-next-lesson">Study Lesson ${nextLesson.num} →</button>
            <button class="btn btn-sm" id="dash-open-hangul">Open Hangul Lab</button>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h3 class="card-title">Spotlight Expression</h3>
            <button class="speak-btn" id="dash-speak-wotd" aria-label="Listen">🔊 Listen</button>
          </div>
          <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;">
            <span class="ko" style="font-size:28px;font-weight:800;">${wotd.ko}</span>
            <span class="romanization" style="color:var(--primary);font-weight:600;">${wotd.rom}</span>
            <span class="badge">${wotd.pos}</span>
          </div>
          <div style="font-size:16px;font-weight:600;margin:4px 0 10px;">${wotd.en}</div>
          <div style="background:var(--bg-subtle);padding:10px 12px;border-radius:10px;font-size:13.5px;">
            <div class="ko" style="font-weight:600;">${wotd.exKo}</div>
            <div style="color:var(--text-muted);margin-top:2px;">${wotd.exEn}</div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h3 class="card-title">8-Week Consistency</h3>
            <span class="badge">Last 56 days</span>
          </div>
          <div class="heatmap-grid">
            ${heatCells.map((c) => `<div class="heat-cell ${c.cls}" title="${c.key}: ${c.mins} min"></div>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-subtle);margin-top:8px;">
            <span>8 weeks ago</span>
            <span>Less ░ ▒ ▓ █ 60m+</span>
            <span>Today</span>
          </div>
        </section>
      </div>
    </div>
  `;

  // Bind Timer controls
  const clockEl = container.querySelector('#dash-timer-clock');
  const toggleBtn = container.querySelector('#timer-toggle-btn');

  function updateClockDOM() {
    const el = document.querySelector('#dash-timer-clock');
    if (el) el.textContent = formatMMSS(timerState.secondsLeft);
  }

  function startInterval() {
    if (timerState.intervalId) clearInterval(timerState.intervalId);
    timerState.intervalId = setInterval(() => {
      if (!timerState.running) return;
      timerState.secondsLeft = Math.max(0, timerState.secondsLeft - 1);
      timerState.elapsedUnsavedSec += 1;
      // Auto-save every 60 seconds so closing browser never loses minutes
      if (timerState.elapsedUnsavedSec >= 60) {
        addStudyMinutes(1);
        timerState.elapsedUnsavedSec -= 60;
        ctx.refreshChrome();
      }
      updateClockDOM();
      if (timerState.secondsLeft === 0) {
        timerState.running = false;
        clearInterval(timerState.intervalId);
        timerState.intervalId = null;
        flushElapsed(ctx.toast);
        const log = getTodayLog();
        log.blocks[timerState.activeBlock] = true;
        ctx.toast(`Block complete! Great focus session!`);
        if (ctx.currentRoute() === 'dashboard') renderDashboard(container, ctx);
      }
    }, 1000);
  }

  if (timerState.running && !timerState.intervalId) {
    startInterval();
  }

  toggleBtn.addEventListener('click', () => {
    timerState.running = !timerState.running;
    if (timerState.running) {
      startInterval();
      toggleBtn.textContent = '⏸ Pause Timer';
      ctx.toast('Focus timer started — 화이팅!');
    } else {
      if (timerState.intervalId) {
        clearInterval(timerState.intervalId);
        timerState.intervalId = null;
      }
      flushElapsed(ctx.toast);
      toggleBtn.textContent = '▶ Start Block Timer';
      renderDashboard(container, ctx);
    }
  });

  container.querySelector('#timer-reset-btn').addEventListener('click', () => {
    timerState.running = false;
    if (timerState.intervalId) {
      clearInterval(timerState.intervalId);
      timerState.intervalId = null;
    }
    flushElapsed(ctx.toast);
    timerState.secondsLeft = activeBlockMeta.minutes * 60;
    clockEl.textContent = formatMMSS(timerState.secondsLeft);
    toggleBtn.textContent = '▶ Start Block Timer';
  });

  container.querySelector('#timer-open-module-btn').addEventListener('click', () => {
    ctx.navigate(activeBlockMeta.route);
  });

  container.querySelector('#dash-quick-add-15').addEventListener('click', () => {
    addStudyMinutes(15);
    ctx.toast('+15 minutes logged! (Offline/textbook study)');
    renderDashboard(container, ctx);
  });

  container.querySelector('#dash-start-srs').addEventListener('click', () => ctx.navigate('srs'));
  container.querySelector('#dash-open-next-lesson').addEventListener('click', () => {
    ctx.navigate('curriculum', { lessonId: nextLesson.id });
  });
  container.querySelector('#dash-open-hangul').addEventListener('click', () => ctx.navigate('hangul'));
  container.querySelector('#dash-speak-wotd').addEventListener('click', () => {
    speakKorean(`${wotd.ko}. ${wotd.exKo}`);
  });

  container.querySelectorAll('[data-check-block]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.checkBlock;
      toggleRoutineBlock(k);
      renderDashboard(container, ctx);
    });
  });

  container.querySelectorAll('[data-select-block]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.selectBlock;
      const mins = Number(btn.dataset.mins) || 15;
      timerState.running = false;
      if (timerState.intervalId) {
        clearInterval(timerState.intervalId);
        timerState.intervalId = null;
      }
      flushElapsed(ctx.toast);
      timerState.activeBlock = k;
      timerState.secondsLeft = mins * 60;
      renderDashboard(container, ctx);
    });
  });
}
