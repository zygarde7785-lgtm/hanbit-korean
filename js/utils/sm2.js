// Authentic SM-2 Spaced Repetition Scheduler
import { todayKey } from './storage.js';

export function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return todayKey(dt);
}

export function getCardState(srsMap, cardId) {
  return (
    srsMap[cardId] || {
      ease: 2.5,
      interval: 0,
      reps: 0,
      lapses: 0,
      dueDate: null,
      lastReviewed: null
    }
  );
}

/**
 * quality:
 *  1 = Again (forgot -> reset reps, interval 1 day, ease -0.20)
 *  2 = Hard  (recalled with effort -> smaller interval, ease -0.15)
 *  3 = Good  (normal recall -> standard SM-2 progression)
 *  4 = Easy  (instant recall -> bonus interval, ease +0.15)
 */
export function reviewCard(currentState, quality, today = todayKey()) {
  let { ease = 2.5, interval = 0, reps = 0, lapses = 0 } = currentState;

  if (quality === 1) {
    // Lapse
    reps = 0;
    lapses += 1;
    interval = 0; // Due again today / next pass
    ease = Math.max(1.3, +(ease - 0.2).toFixed(2));
  } else {
    if (reps === 0) {
      interval = quality === 2 ? 1 : quality === 3 ? 1 : 4;
    } else if (reps === 1) {
      interval = quality === 2 ? 3 : quality === 3 ? 6 : 9;
    } else {
      const mult = quality === 2 ? 1.2 : quality === 3 ? ease : ease * 1.3;
      interval = Math.max(interval + 1, Math.round(interval * mult));
    }
    reps += 1;
    if (quality === 2) ease = Math.max(1.3, +(ease - 0.15).toFixed(2));
    if (quality === 4) ease = Math.min(3.0, +(ease + 0.15).toFixed(2));
  }

  const dueDate = interval === 0 ? today : addDays(today, interval);

  return {
    ease,
    interval,
    reps,
    lapses,
    dueDate,
    lastReviewed: today
  };
}

export function previewIntervals(currentState) {
  return {
    1: 'Again (Today)',
    2: formatInterval(reviewCard(currentState, 2).interval),
    3: formatInterval(reviewCard(currentState, 3).interval),
    4: formatInterval(reviewCard(currentState, 4).interval)
  };
}

export function formatInterval(days) {
  if (days <= 0) return 'Now';
  if (days === 1) return '1d';
  if (days < 30) return `${days}d`;
  if (days < 365) return `${Math.round((days / 30) * 10) / 10}mo`;
  return `${Math.round((days / 365) * 10) / 10}y`;
}

export function buildStudyQueue(allCards, srsMap, deckFilter = 'all', newLimit = 15, today = todayKey()) {
  const filtered = deckFilter === 'all' ? allCards : allCards.filter((c) => c.deck === deckFilter);

  const due = [];
  const fresh = [];

  for (const card of filtered) {
    const st = srsMap[card.id];
    if (!st || !st.dueDate) {
      fresh.push(card);
    } else if (st.dueDate <= today) {
      due.push({ card, dueDate: st.dueDate, reps: st.reps || 0 });
    }
  }

  // Overdue and lapsed cards first
  due.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.reps - b.reps);

  return {
    dueCards: due.map((d) => d.card),
    newCards: fresh.slice(0, newLimit),
    totalNewAvailable: fresh.length,
    queue: [...due.map((d) => d.card), ...fresh.slice(0, newLimit)]
  };
}

export function computeDeckStats(allCards, srsMap, today = todayKey()) {
  let mastered = 0;
  let learning = 0;
  let dueToday = 0;
  let unseen = 0;

  for (const card of allCards) {
    const st = srsMap[card.id];
    if (!st || !st.dueDate) {
      unseen++;
    } else {
      if (st.dueDate <= today) dueToday++;
      if (st.interval >= 21) mastered++;
      else learning++;
    }
  }

  return { total: allCards.length, mastered, learning, dueToday, unseen };
}
