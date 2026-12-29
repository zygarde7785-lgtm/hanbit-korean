// Main Application Controller & SPA Router for Hanbit (한빛) Korean Mastery Studio
import { loadState, saveState, subscribe, calculateStreak, getTodayLog } from './utils/storage.js';
import { computeDeckStats } from './utils/sm2.js';
import { VOCAB_LIST } from './data/vocabData.js';
import { renderDashboard } from './modules/dashboard.js';
import { renderHangulLab } from './modules/hangulLab.js';
import { renderCurriculum } from './modules/curriculum.js';
import { renderSRS } from './modules/srs.js';
import { renderPractice } from './modules/practice.js';
import { renderRoadmap } from './modules/roadmap.js';

const ROUTES = {
  dashboard: renderDashboard,
  hangul: renderHangulLab,
  curriculum: renderCurriculum,
  srs: renderSRS,
  practice: renderPractice,
  roadmap: renderRoadmap
};

let activeRoute = 'dashboard';

function toast(message) {
  const host = document.getElementById('toast-container');
  if (!host) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s';
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

function applyPreferences() {
  const s = loadState();
  const isDark = s.settings.theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.body.classList.toggle('hide-romanization', !s.settings.showRomanization);

  const themeIcon = document.getElementById('theme-icon');
  const mobTheme = document.getElementById('mobile-theme-btn');
  if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
  if (mobTheme) mobTheme.textContent = isDark ? '☀️' : '🌙';

  const romLabel = document.getElementById('rom-label');
  const mobRom = document.getElementById('mobile-rom-btn');
  if (romLabel) romLabel.textContent = s.settings.showRomanization ? 'Rom: ON' : 'Rom: OFF';
  if (mobRom) mobRom.textContent = s.settings.showRomanization ? 'Rom✓' : '한글';
}

function refreshChrome() {
  const s = loadState();
  const streak = calculateStreak();
  const today = getTodayLog();
  const goal = s.settings.dailyGoalMinutes || 60;
  const allVocab = [...VOCAB_LIST, ...(s.customVocab || [])];
  const stats = computeDeckStats(allVocab, s.srsCards);

  const streakVal = document.getElementById('sidebar-streak-val');
  const todayVal = document.getElementById('sidebar-today-val');
  const mobToday = document.getElementById('mobile-today-pill');
  if (streakVal) streakVal.textContent = `${streak} day streak`;
  if (todayVal) todayVal.textContent = `${today.minutes || 0} / ${goal} min today`;
  if (mobToday) mobToday.textContent = `${Math.round(today.minutes || 0)}/${goal}m`;

  const sideBadge = document.getElementById('sidebar-due-badge');
  const mobBadge = document.getElementById('mobile-due-badge');
  const badgeCount = stats.dueToday;
  [sideBadge, mobBadge].forEach((b) => {
    if (!b) return;
    if (badgeCount > 0) {
      b.hidden = false;
      b.textContent = badgeCount > 99 ? '99+' : String(badgeCount);
    } else {
      b.hidden = true;
    }
  });
}

function updateNavActive(route) {
  document.querySelectorAll('[data-route]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.route === route);
  });
}

const ctx = {
  navigate(route, params = {}) {
    if (!ROUTES[route]) route = 'dashboard';
    activeRoute = route;
    updateNavActive(route);
    const view = document.getElementById('app-view');
    ROUTES[route](view, ctx, params);
    refreshChrome();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
  currentRoute: () => activeRoute,
  toast,
  refreshChrome,
  applyPreferences
};

function init() {
  applyPreferences();
  refreshChrome();

  // Bind navigation buttons (desktop + mobile)
  document.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => ctx.navigate(btn.dataset.route));
  });

  // Theme toggles
  const toggleTheme = () => {
    const s = loadState();
    s.settings.theme = s.settings.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyPreferences();
  };
  document.getElementById('toggle-theme-btn')?.addEventListener('click', toggleTheme);
  document.getElementById('mobile-theme-btn')?.addEventListener('click', toggleTheme);

  // Romanization toggles
  const toggleRom = () => {
    const s = loadState();
    s.settings.showRomanization = !s.settings.showRomanization;
    saveState();
    applyPreferences();
    toast(
      s.settings.showRomanization
        ? 'Romanization ON (beginner support)'
        : 'Romanization OFF — pure Hangul mode! 💪'
    );
  };
  document.getElementById('toggle-romanization-btn')?.addEventListener('click', toggleRom);
  document.getElementById('mobile-rom-btn')?.addEventListener('click', toggleRom);

  subscribe(() => refreshChrome());

  // Register Service Worker for offline PWA capability (safe when served via http/https)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  ctx.navigate('dashboard');
}

document.addEventListener('DOMContentLoaded', init);
