// User data management for coping plans and mood tracking
// All data is stored in localStorage for privacy

const PLAN_KEY = 'mhva_coping_plans';
const MOOD_KEY = 'mhva_mood_log';

export function getCopingPlans() {
  try {
    return JSON.parse(localStorage.getItem(PLAN_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveCopingPlans(plans) {
  localStorage.setItem(PLAN_KEY, JSON.stringify(plans));
}

export function addCopingPlan(plan) {
  const plans = getCopingPlans();
  plans.push(plan);
  saveCopingPlans(plans);
}

export function deleteCopingPlan(idx) {
  const plans = getCopingPlans();
  plans.splice(idx, 1);
  saveCopingPlans(plans);
}

export function getMoodLog() {
  try {
    return JSON.parse(localStorage.getItem(MOOD_KEY)) || [];
  } catch {
    return [];
  }
}

export function addMoodEntry(mood, note = '', ts = Date.now()) {
  const log = getMoodLog();
  log.push({ mood, note, ts });
  localStorage.setItem(MOOD_KEY, JSON.stringify(log));
}

export function clearMoodLog() {
  localStorage.removeItem(MOOD_KEY);
}

// --- Reminder management ---
const REM_KEY = 'mhva_reminders';
export function getReminders() {
  try {
    return JSON.parse(localStorage.getItem(REM_KEY)) || [];
  } catch {
    return [];
  }
}
export function addReminder(text) {
  const rems = getReminders();
  rems.push({ text, ts: Date.now() });
  localStorage.setItem(REM_KEY, JSON.stringify(rems));
}
export function deleteReminder(idx) {
  const rems = getReminders();
  rems.splice(idx, 1);
  localStorage.setItem(REM_KEY, JSON.stringify(rems));
}

// --- Gamification: Streaks & Badges ---
const BADGES_KEY = 'mhva_badges';
const STREAK_KEY = 'mhva_streak';

function getBadges() {
  try {
    return JSON.parse(localStorage.getItem(BADGES_KEY)) || [];
  } catch {
    return [];
  }
}
function getStreak() {
  try {
    return JSON.parse(localStorage.getItem(STREAK_KEY)) || { count: 0, last: null };
  } catch {
    return { count: 0, last: null };
  }
}

export { getBadges, getStreak };
