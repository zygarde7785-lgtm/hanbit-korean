// Persistent local state manager with JSON export/import backup for Laptop <-> Mobile sync

const STORAGE_KEY = 'hanbit_korean_state_v1';

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState() {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    settings: {
      theme: 'light',
      showRomanization: true,
      dailyGoalMinutes: 60,
      audioRate: 0.9,
      newCardsPerDay: 15,
      selectedVoiceURI: ''
    },
    // Date string (YYYY-MM-DD) -> { minutes: number, reviews: number, blocks: { srs, lesson, drill, immersion } }
    dailyLogs: {},
    // Lesson IDs completed
    completedLessons: [],
    // Jamo characters practiced/mastered
    masteredJamo: [],
    // Card ID -> SM-2 card state { ease, interval, reps, lapses, dueDate, lastReviewed }
    srsCards: {},
    // User-added custom vocabulary cards
    customVocab: [],
    // Daily Korean study journal entries: [{ id, date, text, note }]
    journal: [],
    // Completed roadmap milestone IDs
    completedMilestones: []
  };
}

let _state = null;
const _listeners = new Set();

export function loadState() {
  if (_state) return _state;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      _state = createDefaultState();
    } else {
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      _state = {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) }
      };
    }
  } catch (e) {
    console.warn('Failed to parse saved state, initializing fresh:', e);
    _state = createDefaultState();
  }
  return _state;
}

export function saveState() {
  if (!_state) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
  _listeners.forEach((fn) => fn(_state));
}

export function subscribe(fn) {
  _listeners.add(fn);
  return () => _listeners.delete(fn);
}

export function getTodayLog() {
  const s = loadState();
  const key = todayKey();
  if (!s.dailyLogs[key]) {
    s.dailyLogs[key] = {
      minutes: 0,
      reviews: 0,
      blocks: { srs: false, lesson: false, drill: false, immersion: false }
    };
  }
  return s.dailyLogs[key];
}

export function addStudyMinutes(mins) {
  if (!mins || mins <= 0) return;
  const log = getTodayLog();
  log.minutes = Math.round((log.minutes + mins) * 10) / 10;
  saveState();
}

export function incrementTodayReviews() {
  const log = getTodayLog();
  log.reviews = (log.reviews || 0) + 1;
  saveState();
}

export function toggleRoutineBlock(blockKey) {
  const log = getTodayLog();
  log.blocks[blockKey] = !log.blocks[blockKey];
  saveState();
  return log.blocks[blockKey];
}

export function calculateStreak() {
  const s = loadState();
  let streak = 0;
  const d = new Date();
  // Check today first; if 0 today, check if yesterday had activity to keep active streak visible
  const todayStr = todayKey(d);
  const todayHas = (s.dailyLogs[todayStr]?.minutes || 0) >= 5 || (s.dailyLogs[todayStr]?.reviews || 0) >= 5;
  if (!todayHas) {
    d.setDate(d.getDate() - 1);
  }
  while (true) {
    const key = todayKey(d);
    const entry = s.dailyLogs[key];
    if (entry && ((entry.minutes || 0) >= 5 || (entry.reviews || 0) >= 5)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getTotalMinutes() {
  const s = loadState();
  return Math.round(
    Object.values(s.dailyLogs).reduce((acc, item) => acc + (item.minutes || 0), 0)
  );
}

export function exportBackupJSON() {
  const s = loadState();
  return JSON.stringify(s, null, 2);
}

export function importBackupJSON(jsonString) {
  const parsed = JSON.parse(jsonString);
  if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
    throw new Error('Invalid Hanbit backup file format.');
  }
  const def = createDefaultState();
  _state = {
    ...def,
    ...parsed,
    settings: { ...def.settings, ...(parsed.settings || {}) }
  };
  saveState();
  return _state;
}

export function resetAllProgress() {
  _state = createDefaultState();
  saveState();
  return _state;
}
