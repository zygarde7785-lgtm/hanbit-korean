// 3.5-Year IIIT-B ECE Graduation Roadmap, Daily Korean Journal, Curated Resources, and Settings/Backup
import { ROADMAP_PHASES, EXTERNAL_RESOURCES } from '../data/roadmapData.js';
import {
  loadState,
  saveState,
  getTotalMinutes,
  todayKey,
  exportBackupJSON,
  importBackupJSON,
  resetAllProgress,
  addStudyMinutes
} from '../utils/storage.js';
import { getKoreanVoices, speakKorean } from '../utils/audio.js';

let activeTab = 'plan'; // 'plan' | 'journal' | 'resources' | 'settings'

export function renderRoadmap(container, ctx) {
  container.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">졸업 로드맵 <span style="font-weight:500;color:var(--text-muted);font-size:18px;">3.5-Year Plan &amp; Settings</span></h1>
        <p class="page-subtitle">Your 1,275-hour path from IIIT-B ECE Term 2 to TOPIK II Level 5 &amp; Korean AI Chip readiness.</p>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn ${activeTab === 'plan' ? 'active' : ''}" data-rtab="plan">1. 3.5-Year Roadmap</button>
      <button class="tab-btn ${activeTab === 'journal' ? 'active' : ''}" data-rtab="journal">2. Korean Journal</button>
      <button class="tab-btn ${activeTab === 'resources' ? 'active' : ''}" data-rtab="resources">3. Trusted Resources</button>
      <button class="tab-btn ${activeTab === 'settings' ? 'active' : ''}" data-rtab="settings">4. Audio, Mobile &amp; Backup</button>
    </div>

    <div id="roadmap-body"></div>
  `;

  container.querySelectorAll('[data-rtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.rtab;
      renderRoadmap(container, ctx);
    });
  });

  const body = container.querySelector('#roadmap-body');
  if (activeTab === 'plan') renderPlanView(body, ctx);
  else if (activeTab === 'journal') renderJournalView(body, ctx);
  else if (activeTab === 'resources') renderResourcesView(body);
  else renderSettingsView(body, ctx);
}

function renderPlanView(body, ctx) {
  const state = loadState();
  const totalHrs = Math.round((getTotalMinutes() / 60) * 10) / 10;
  const pct = Math.min(100, Math.round((totalHrs / 1275) * 1000) / 10);
  const doneMilestones = new Set(state.completedMilestones || []);
  const allMilestonesCount = ROADMAP_PHASES.reduce((acc, p) => acc + p.milestones.length, 0);

  body.innerHTML = `
    <div class="card" style="margin-bottom:20px;">
      <div class="row" style="justify-content:space-between;margin-bottom:8px;">
        <strong>Graduation Proficiency Progress (Target: 1,275 hours @ 1 hr/day)</strong>
        <span class="badge badge-primary">${totalHrs} / 1,275 hrs (${pct}%) • ${doneMilestones.size}/${allMilestonesCount} milestones</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${Math.max(1, pct)}%"></div>
      </div>
      <p style="margin:10px 0 0;font-size:13.5px;color:var(--text-muted);">
        Real talk: Korean is an FSI Category IV language for English speakers, but knowing an Indian SOV language gives you a huge structural advantage on word order and honorifics! At 1 focused hour/day for 3.5 years, reaching TOPIK II Level 4–5 + technical semiconductor reading is 100% realistic and achievable.
      </p>
    </div>

    <div class="timeline">
      ${ROADMAP_PHASES.map((phase) => `
        <article class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="row" style="justify-content:space-between;margin-bottom:6px;">
            <span class="badge badge-primary">${phase.period}</span>
            <div class="row">
              <span class="badge">${phase.hours}</span>
              <span class="badge badge-indigo">${phase.targetLevel}</span>
            </div>
          </div>
          <h3 style="margin:4px 0 6px;font-size:17.5px;">${phase.title}</h3>
          <p style="margin:0 0 12px;font-size:14px;color:var(--text-muted);">${phase.focus}</p>

          <div class="stack" style="gap:8px;margin-bottom:12px;">
            ${phase.milestones.map((m) => {
              const checked = doneMilestones.has(m.id);
              return `
                <label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:14px;">
                  <input type="checkbox" data-milestone="${m.id}" ${checked ? 'checked' : ''} style="margin-top:4px;accent-color:var(--primary);width:16px;height:16px;">
                  <span style="${checked ? 'text-decoration:line-through;color:var(--text-subtle);' : ''}">${m.text}</span>
                </label>
              `;
            }).join('')}
          </div>

          <div class="callout callout-tip" style="margin:0;padding:10px 13px;font-size:13px;">
            <strong>ECE / AI Chips Edge:</strong> ${phase.eceTip}
          </div>
        </article>
      `).join('')}
    </div>
  `;

  body.querySelectorAll('[data-milestone]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.milestone;
      const idx = state.completedMilestones.indexOf(id);
      if (cb.checked && idx < 0) state.completedMilestones.push(id);
      if (!cb.checked && idx >= 0) state.completedMilestones.splice(idx, 1);
      saveState();
      renderPlanView(body, ctx);
    });
  });
}

function renderJournalView(body, ctx) {
  const state = loadState();
  const entries = [...(state.journal || [])].reverse();

  body.innerHTML = `
    <div class="grid-2" style="align-items:start;">
      <form class="card stack" id="journal-form">
        <h3 class="card-title">Daily Korean Output Log (일기)</h3>
        <p style="margin:0;font-size:13.5px;color:var(--text-muted);">
          Writing just 2–3 original Korean sentences at the end of your daily hour forces active grammar production — the fastest way to internalize particles and conjugations!
        </p>
        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Your Korean Sentences *</label>
          <textarea class="textarea ko" id="j-ko" required placeholder="예: 오늘 디지털 논리 수업이 재미있었어요. 저녁에 한국어 단어 15개를 복습했어요."></textarea>
        </div>
        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">English Translation / Grammar Note (optional)</label>
          <input class="input" id="j-note" placeholder="e.g., Practiced past tense -았/었어요 and 에서">
        </div>
        <button type="submit" class="btn btn-primary">Save Entry (+5m Output Log)</button>
      </form>

      <div class="stack">
        <div class="card-header" style="margin-bottom:0;">
          <h3 class="card-title">Past Entries (${entries.length})</h3>
        </div>
        ${entries.length === 0 ? `
          <div class="card" style="color:var(--text-muted);text-align:center;padding:32px 16px;">
            No journal entries yet! Start with one simple sentence like:<br>
            <strong class="ko" style="color:var(--text);font-size:16px;">오늘부터 한국어 공부를 시작했어요!</strong>
          </div>
        ` : entries.map((e) => `
          <article class="card" style="padding:15px 16px;">
            <div class="row" style="justify-content:space-between;margin-bottom:6px;">
              <span class="badge">${e.date}</span>
              <div class="row">
                <button class="speak-btn" data-j-speak="${e.ko.replace(/"/g, '&quot;')}">🔊</button>
                <button class="btn btn-sm btn-danger" data-j-del="${e.id}">Delete</button>
              </div>
            </div>
            <div class="ko" style="font-size:16px;font-weight:600;white-space:pre-wrap;">${e.ko}</div>
            ${e.note ? `<div style="font-size:13px;color:var(--text-muted);margin-top:6px;">${e.note}</div>` : ''}
          </article>
        `).join('')}
      </div>
    </div>
  `;

  body.querySelector('#journal-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const ko = body.querySelector('#j-ko').value.trim();
    const note = body.querySelector('#j-note').value.trim();
    if (!ko) return;
    state.journal.push({ id: `j_${Date.now()}`, date: todayKey(), ko, note });
    addStudyMinutes(5);
    saveState();
    ctx.toast('Journal entry saved! +5 min output logged!');
    renderJournalView(body, ctx);
  });

  body.querySelectorAll('[data-j-speak]').forEach((b) => {
    b.addEventListener('click', () => speakKorean(b.dataset.jSpeak));
  });
  body.querySelectorAll('[data-j-del]').forEach((b) => {
    b.addEventListener('click', () => {
      state.journal = state.journal.filter((x) => x.id !== b.dataset.jDel);
      saveState();
      renderJournalView(body, ctx);
    });
  });
}

function renderResourcesView(body) {
  body.innerHTML = `
    <div class="stack">
      <div class="callout callout-tip" style="margin:0;">
        <strong>Why We Include External Links:</strong> No single app makes you fluent alone. Use <strong>Hanbit</strong> as your structured daily cockpit (SRS + Hangul + Grammar + Technical Korean), and pair it with Naver Dictionary, Sejong textbooks, and real Korean tech media as you advance!
      </div>
      ${EXTERNAL_RESOURCES.map((group) => `
        <section class="card">
          <h3 class="card-title" style="margin-bottom:14px;">${group.category}</h3>
          <div class="grid-2">
            ${group.items.map((item) => `
              <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="lesson-card" style="text-decoration:none;">
                <div class="row" style="justify-content:space-between;width:100%;">
                  <span class="badge badge-primary">${item.tag}</span>
                  <span style="font-size:13px;color:var(--primary);font-weight:600;">Visit ↗</span>
                </div>
                <div style="font-weight:700;font-size:15.5px;color:var(--text);">${item.name}</div>
                <div style="font-size:13px;color:var(--text-muted);">${item.note}</div>
              </a>
            `).join('')}
          </div>
        </section>
      `).join('')}
    </div>
  `;
}

function renderSettingsView(body, ctx) {
  const state = loadState();
  const koVoices = getKoreanVoices();

  body.innerHTML = `
    <div class="grid-2" style="align-items:start;">
      <!-- Preferences & Audio -->
      <section class="card stack">
        <h3 class="card-title">Study &amp; Korean Audio Settings</h3>

        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Daily Study Goal (Minutes)</label>
          <input type="number" class="input" id="set-goal" min="15" max="240" value="${state.settings.dailyGoalMinutes}">
        </div>

        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">New SRS Cards Per Day</label>
          <input type="number" class="input" id="set-newcards" min="5" max="50" value="${state.settings.newCardsPerDay}">
        </div>

        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Speech Playback Speed: <span id="rate-val">${state.settings.audioRate}x</span></label>
          <input type="range" id="set-rate" min="0.65" max="1.15" step="0.05" value="${state.settings.audioRate}" style="width:100%;accent-color:var(--primary);">
        </div>

        <div>
          <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:4px;">Korean TTS Voice (${koVoices.length} detected on this device)</label>
          ${koVoices.length > 0 ? `
            <select class="select" id="set-voice">
              <option value="">Auto-select best Korean voice</option>
              ${koVoices.map((v) => `<option value="${v.voiceURI}" ${state.settings.selectedVoiceURI === v.voiceURI ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('')}
            </select>
          ` : `
            <div class="callout" style="margin:4px 0;">
              No Korean TTS voice detected in this browser yet. On Android/iOS/Windows/macOS Chrome or Safari, install the free system <strong>Korean (한국어)</strong> Speech/TTS voice pack for crystal-clear native pronunciation!
            </div>
          `}
        </div>

        <div class="row">
          <button class="btn btn-soft" id="set-test-audio">🔊 Test Korean Audio</button>
          <button class="btn btn-primary" id="set-save-btn">Save Settings</button>
        </div>
      </section>

      <!-- Backup Sync & Mobile PWA Guide -->
      <div class="stack">
        <section class="card stack">
          <h3 class="card-title">Laptop ↔ Mobile Backup &amp; Sync</h3>
          <p style="margin:0;font-size:13.5px;color:var(--text-muted);">
            All your progress stays 100% private in your device’s local storage (works completely offline!). Export a tiny JSON snapshot anytime to move progress between your laptop and phone.
          </p>
          <div class="row">
            <button class="btn btn-primary" id="btn-export">⬇ Export Progress (.json)</button>
            <label class="btn" style="cursor:pointer;">
              ⬆ Import Backup
              <input type="file" id="input-import" accept=".json" hidden>
            </label>
          </div>
          <div style="border-top:1px solid var(--border);padding-top:12px;">
            <button class="btn btn-sm btn-danger" id="btn-reset">Reset All Progress</button>
          </div>
        </section>

        <section class="card">
          <h3 class="card-title" style="margin-bottom:8px;">Install on Phone &amp; Laptop (PWA)</h3>
          <ul style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-muted);display:flex;flex-direction:column;gap:6px;">
            <li><strong>On Same Wi-Fi:</strong> Run <code>python3 -m http.server 8080</code> on your laptop and open <code>http://&lt;laptop-ip&gt;:8080</code> on your phone!</li>
            <li><strong>Best Forever Setup (2 min, Free):</strong> Push this folder to a GitHub repo and enable <strong>GitHub Pages</strong> — then open the HTTPS link on your phone and tap <strong>"Add to Home Screen"</strong> for a true offline mobile app!</li>
          </ul>
        </section>
      </div>
    </div>
  `;

  const rateSlider = body.querySelector('#set-rate');
  rateSlider.addEventListener('input', () => {
    body.querySelector('#rate-val').textContent = `${rateSlider.value}x`;
  });

  body.querySelector('#set-test-audio').addEventListener('click', () => {
    speakKorean('안녕하세요! 매일 한 시간 한국어를 공부해요.', Number(rateSlider.value));
  });

  body.querySelector('#set-save-btn').addEventListener('click', () => {
    state.settings.dailyGoalMinutes = Math.max(15, Number(body.querySelector('#set-goal').value) || 60);
    state.settings.newCardsPerDay = Math.max(5, Number(body.querySelector('#set-newcards').value) || 15);
    state.settings.audioRate = Number(rateSlider.value) || 0.9;
    const voiceSel = body.querySelector('#set-voice');
    if (voiceSel) state.settings.selectedVoiceURI = voiceSel.value;
    saveState();
    ctx.refreshChrome();
    ctx.toast('Settings saved!');
  });

  body.querySelector('#btn-export').addEventListener('click', () => {
    const json = exportBackupJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanbit-korean-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    ctx.toast('Backup JSON downloaded!');
  });

  body.querySelector('#input-import').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importBackupJSON(String(reader.result));
        ctx.applyPreferences();
        ctx.refreshChrome();
        ctx.toast('Backup restored successfully!');
        renderSettingsView(body, ctx);
      } catch (err) {
        ctx.toast('Invalid backup file: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  body.querySelector('#btn-reset').addEventListener('click', () => {
    if (confirm('Reset ALL your Hanbit progress, streak, and SRS reviews? Export a backup first!')) {
      resetAllProgress();
      ctx.applyPreferences();
      ctx.refreshChrome();
      ctx.toast('All progress reset.');
      renderSettingsView(body, ctx);
    }
  });
}
