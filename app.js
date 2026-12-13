/* Beban Book — all data stored in this browser via localStorage. No server. */

const STORAGE_KEY = 'gymCompanionData_v1';

const SAMPLE_ROUTINE = {
  name: 'Sample Routine',
  sessions: [
    {
      name: 'Day 1: Push',
      exercises: [
        { name: 'Incline Dumbbell Bench Press', sets: 3, reps: '8-12', notes: 'Optional: any setup cue or focus reminder goes here.' },
        { name: 'Dumbbell Lateral Raises', sets: 3, reps: 12 }
      ]
    },
    {
      name: 'Day 2: Pull',
      exercises: [
        { name: 'Machine Lat Pulldown', sets: 3, reps: '8-12' },
        { name: 'Romanian Deadlifts', sets: 3, reps: '8-10', notes: 'Soft knees, push hips straight back.' }
      ]
    }
  ]
};

const ROUTINE_TEMPLATES = [
  {
    key: 'stronglifts-5x5',
    label: 'StrongLifts 5×5',
    description: 'Beginner barbell strength program — 2 alternating full-body workouts, 3x/week.',
    data: {
      name: 'StrongLifts 5x5',
      sessions: [
        {
          name: 'Workout A',
          exercises: [
            { name: 'Squat', sets: 5, reps: 5, notes: 'Add 2.5kg (5lb) each workout while form holds up.' },
            { name: 'Bench Press', sets: 5, reps: 5, notes: 'Add 2.5kg (5lb) each workout while form holds up.' },
            { name: 'Barbell Row', sets: 5, reps: 5, notes: 'Add 2.5kg (5lb) each workout while form holds up.' }
          ]
        },
        {
          name: 'Workout B',
          exercises: [
            { name: 'Squat', sets: 5, reps: 5, notes: 'Same bar-weight progression as Workout A.' },
            { name: 'Overhead Press', sets: 5, reps: 5, notes: 'Add 2.5kg (5lb) each workout while form holds up.' },
            { name: 'Deadlift', sets: 1, reps: 5, notes: 'Just one top set — add 5kg (10lb) each workout.' }
          ]
        }
      ]
    }
  },
  {
    key: 'texas-method',
    label: 'Texas Method',
    description: 'Intermediate barbell program — volume, recovery and intensity days across the week.',
    data: {
      name: 'Texas Method',
      sessions: [
        {
          name: 'Volume Day (Mon)',
          exercises: [
            { name: 'Squat', sets: 5, reps: 5, notes: "Heaviest weekly squat volume — moderate-heavy across all 5 sets." },
            { name: 'Bench Press / Overhead Press', sets: 5, reps: 5, notes: 'Alternate emphasis weekly with the other press.' },
            { name: 'Chin-Ups or Back Extension', sets: 3, reps: '8-10' }
          ]
        },
        {
          name: 'Recovery Day (Wed)',
          exercises: [
            { name: 'Squat (light)', sets: 2, reps: 5, notes: "About 80-90% of Monday's top weight — focus on speed and form." },
            { name: 'Overhead Press / Bench Press', sets: 3, reps: 5, notes: "Whichever press you didn't emphasize Monday." },
            { name: 'Chin-Ups or Back Extension', sets: 3, reps: '8-10' }
          ]
        },
        {
          name: 'Intensity Day (Fri)',
          exercises: [
            { name: 'Squat', sets: 1, reps: 5, notes: "Heaviest set of the week — beat last Friday's weight." },
            { name: 'Bench Press / Overhead Press', sets: 1, reps: 5, notes: 'Heaviest single set of the week.' },
            { name: 'Deadlift', sets: 1, reps: 5, notes: 'Heaviest set of the week.' }
          ]
        }
      ]
    }
  },
  {
    key: 'ppl',
    label: 'Push / Pull / Legs',
    description: 'Classic 3-day split by movement pattern — repeat the cycle 2x/week for a 6-day split.',
    data: {
      name: 'Push Pull Legs',
      sessions: [
        {
          name: 'Push (Chest, Shoulders, Triceps)',
          exercises: [
            { name: 'Barbell Bench Press', sets: 4, reps: '6-8' },
            { name: 'Overhead Press', sets: 3, reps: '8-10' },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12' },
            { name: 'Lateral Raises', sets: 3, reps: '12-15' },
            { name: 'Triceps Pushdown', sets: 3, reps: '10-12' }
          ]
        },
        {
          name: 'Pull (Back, Biceps)',
          exercises: [
            { name: 'Deadlift', sets: 3, reps: 5, notes: 'Heaviest lift of the week — prioritize form.' },
            { name: 'Pull-Ups or Lat Pulldown', sets: 4, reps: '6-10' },
            { name: 'Barbell Row', sets: 3, reps: '8-10' },
            { name: 'Face Pulls', sets: 3, reps: 15 },
            { name: 'Barbell or Dumbbell Curl', sets: 3, reps: '10-12' }
          ]
        },
        {
          name: 'Legs (Quads, Hamstrings, Glutes)',
          exercises: [
            { name: 'Squat', sets: 4, reps: '6-8' },
            { name: 'Romanian Deadlift', sets: 3, reps: '8-10' },
            { name: 'Leg Press', sets: 3, reps: '10-12' },
            { name: 'Leg Curl', sets: 3, reps: '12-15' },
            { name: 'Calf Raises', sets: 4, reps: '15-20' }
          ]
        }
      ]
    }
  },
  {
    key: 'phul',
    label: 'PHUL',
    description: 'Power Hypertrophy Upper Lower — 2 heavy and 2 volume days, 4x/week.',
    data: {
      name: 'PHUL',
      sessions: [
        {
          name: 'Upper Power',
          exercises: [
            { name: 'Barbell Bench Press', sets: 3, reps: '3-5', notes: 'Heavy. Leave 1 rep in reserve.' },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '6-10' },
            { name: 'Bent-Over Row', sets: 3, reps: '3-5', notes: 'Heavy. Leave 1 rep in reserve.' },
            { name: 'Lat Pulldown', sets: 3, reps: '6-10' },
            { name: 'Overhead Press', sets: 2, reps: '5-8' },
            { name: 'Barbell Curl', sets: 2, reps: '6-10' },
            { name: 'Skullcrusher', sets: 2, reps: '6-10' }
          ]
        },
        {
          name: 'Lower Power',
          exercises: [
            { name: 'Squat', sets: 3, reps: '3-5', notes: 'Heavy. Leave 1 rep in reserve.' },
            { name: 'Deadlift', sets: 3, reps: '3-5', notes: 'Heavy. Leave 1 rep in reserve.' },
            { name: 'Leg Press', sets: 3, reps: '10-15' },
            { name: 'Leg Curl', sets: 3, reps: '6-10' },
            { name: 'Calf Raise', sets: 4, reps: '6-10' }
          ]
        },
        {
          name: 'Upper Hypertrophy',
          exercises: [
            { name: 'Incline Barbell Bench Press', sets: 3, reps: '8-12' },
            { name: 'Dumbbell Fly', sets: 3, reps: '8-12' },
            { name: 'Seated Cable Row', sets: 3, reps: '8-12' },
            { name: 'One-Arm Dumbbell Row', sets: 3, reps: '8-12' },
            { name: 'Dumbbell Lateral Raise', sets: 3, reps: '8-12' },
            { name: 'Incline Dumbbell Curl', sets: 3, reps: '8-12' },
            { name: 'Cable Triceps Extension', sets: 3, reps: '8-12' }
          ]
        },
        {
          name: 'Lower Hypertrophy',
          exercises: [
            { name: 'Front Squat', sets: 3, reps: '8-12' },
            { name: 'Barbell Lunge', sets: 3, reps: '8-12' },
            { name: 'Leg Extension', sets: 3, reps: '10-15' },
            { name: 'Leg Curl', sets: 3, reps: '10-15' },
            { name: 'Seated Calf Raise', sets: 3, reps: '8-12' },
            { name: 'Calf Press', sets: 3, reps: '8-12' }
          ]
        }
      ]
    }
  },
  {
    key: 'bwf-rr',
    label: 'Bodyweight Recommended Routine',
    description: 'r/bodyweightfitness full-body calisthenics — pull-up bar and dip bars, 3x/week.',
    data: {
      name: 'Bodyweight Recommended Routine',
      sessions: [
        {
          name: 'Strength (pairs, then core)',
          exercises: [
            { name: 'Pull-up progression', sets: 3, reps: '5-8', notes: 'Pair with squat. Rest 90s. Scap pulls, negatives, pull-ups. At 3x8, move to the next step.' },
            { name: 'Squat progression', sets: 3, reps: '5-8', notes: 'Assisted squat, squat, split squat, Bulgarian split squat. At 3x8, move to the next step.' },
            { name: 'Dip progression', sets: 3, reps: '5-8', notes: 'Pair with hinge. Rest 90s. Support hold, negatives, parallel-bar dips. At 3x8, move to the next step.' },
            { name: 'Hinge progression', sets: 3, reps: '5-8', notes: 'Romanian deadlift, single-leg RDL, toward Nordic curls. At 3x8, move to the next step.' },
            { name: 'Row progression', sets: 3, reps: '5-8', notes: 'Pair with push-up. Rest 90s. Vertical row, incline row, horizontal row. At 3x8, move to the next step.' },
            { name: 'Push-up progression', sets: 3, reps: '5-8', notes: 'Wall, incline, full, diamond, archer. At 3x8, move to the next step.' },
            { name: 'Plank', sets: 3, reps: '8-12', notes: 'Core triplet, 60s rest. Or hold 30s.' },
            { name: 'Pallof Press', sets: 3, reps: '8-12', notes: 'Core triplet. Each side.' },
            { name: 'Reverse Hyperextension', sets: 3, reps: '8-12', notes: 'Core triplet.' }
          ]
        }
      ]
    }
  }
];

function defaultState() {
  return {
    version: 1,
    unit: 'kg',
    restSeconds: 90,
    petInRest: true,
    restCountUp: false,
    bodyweight: '',
    routine: {
      name: 'My Routine',
      sessions: []
    },
    history: [],
    activities: [],
    measurements: [],
    activeWorkoutDraft: null,
    lastExportAt: null,
    ui: {
      activeTab: 'train',
      expandedSessionIds: [],
      expandedHistoryIds: [],
      historyViewMode: 'sessions',
      historyExerciseFilter: '',
      historyMetric: 'top',
      backupSnoozeUntil: null,
      lastSport: { sport: 'pickleball', intensity: 'casual', minutes: 60 }
    }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      routine: { ...base.routine, ...(parsed.routine || {}) },
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      measurements: Array.isArray(parsed.measurements) ? parsed.measurements : [],
      ui: { ...base.ui, ...(parsed.ui || {}) }
    };
  } catch (e) {
    console.error('Failed to load saved data, starting fresh.', e);
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

// If there's an in-progress workout, always land on the Train tab so it's not missed.
if (state.activeWorkoutDraft) state.ui.activeTab = 'train';

// Ask the browser not to evict our storage. Fire and forget, never blocks render.
// null = unknown or unsupported, true = kept, false = may be cleared.
let storagePersisted = null;
(function requestPersistentStorage() {
  const sm = navigator.storage;
  if (!sm || !sm.persisted) return;
  const set = (v) => { if (storagePersisted !== v) { storagePersisted = v; if (typeof render === 'function') render(); } };
  sm.persisted().then((p) => {
    if (p || !sm.persist) return set(p);
    return sm.persist().then(set);
  }).catch(() => {});
})();

// Rest timer lives outside persisted state — it doesn't need to survive a reload.
// Counts down to a fixed end time so it stays correct when the phone throttles a hidden tab.
let restState = { running: false, remaining: 0, duration: Number(state.restSeconds) || 90, endsAt: 0, pb: false, alerted: false };
let restIntervalHandle = null;

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function escapeHtml(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function formatDate(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) +
    ' · ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

function formatMMSS(totalSeconds) {
  const t = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function unitLabel() {
  return escapeHtml(state.unit || 'kg');
}

// First number found in a reps value like "8-12" or "10" — used to pre-fill a set's rep input.
function parseRepsLow(targetReps) {
  const m = String(targetReps == null ? '' : targetReps).match(/\d+/);
  return m ? m[0] : '';
}

// Find the most recent logged sets for an exercise (by id, falling back to name)
// so a new workout can be pre-filled with the last weight used.
function lastLoggedSets(exerciseId, name) {
  for (const entry of state.history) {
    const ex = entry.exercises.find(e => e.exerciseId === exerciseId) ||
      entry.exercises.find(e => e.name === name);
    if (ex) return ex.sets;
  }
  return null;
}

function allKnownExerciseNames() {
  const byKey = new Map();
  const add = (n) => { const k = exerciseKey(n); if (k && !byKey.has(k)) byKey.set(k, String(n).trim()); };
  for (const s of state.routine.sessions) for (const e of s.exercises) add(e.name);
  for (const h of state.history) for (const e of h.exercises) add(e.name);
  return Array.from(byKey.values()).sort((a, b) => a.localeCompare(b));
}

// ---------- Progress & stats (all derived from history, nothing extra stored) ----------

function isNum(v) {
  return v != null && v !== '' && !isNaN(Number(v));
}

function roundWeight(n) {
  return Math.round(n * 100) / 100;
}

function weightIncrement() {
  return /lb/i.test(state.unit || '') ? 5 : 2.5;
}

// Heaviest completed set, or null for bodyweight / nothing completed.
function topWeight(sets) {
  const w = sets.filter(s => s.completed && isNum(s.weight) && Number(s.weight) > 0).map(s => Number(s.weight));
  return w.length ? Math.max(...w) : null;
}

// Optional per-exercise step overrides the global one. 0 means hold the weight.
function stepFor(ex) {
  return isNum(ex.step) && Number(ex.step) >= 0 ? Number(ex.step) : weightIncrement();
}

// Next workout's weights: last session's, plus one step if every set was completed.
// With no history, falls back to the exercise's optional start weight.
function progressionFor(ex) {
  const prev = lastLoggedSets(ex.id, ex.name);
  if (!prev || !prev.length) {
    if (!isNum(ex.startWeight) || Number(ex.startWeight) <= 0) return null;
    const start = roundWeight(Number(ex.startWeight));
    const n = Number(ex.targetSets) || 1;
    return { weights: Array(n).fill(start), last: null, next: start, up: false, planned: true };
  }
  const inc = prev.every(s => s.completed) ? stepFor(ex) : 0;
  const weights = prev.map(s => isNum(s.weight) && Number(s.weight) > 0 ? roundWeight(Number(s.weight) + inc) : null);
  const used = prev.filter(s => isNum(s.weight) && Number(s.weight) > 0).map(s => Number(s.weight));
  const last = used.length ? Math.max(...used) : null;
  return { weights, last, next: last == null ? null : roundWeight(last + inc), up: inc > 0 && last != null };
}

// One key for matching exercise names everywhere: trimmed, case-folded.
function exerciseKey(name) {
  return String(name == null ? '' : name).trim().toLowerCase();
}

// Per-session metrics for the By Exercise charts.
function e1rmOf(sets) {
  let best = null;
  for (const s of sets) {
    if (!s.completed || !isNum(s.weight) || !isNum(s.reps)) continue;
    const w = Number(s.weight), r = Number(s.reps);
    if (w <= 0 || r < 1 || r > 10) continue;
    const v = w * (1 + r / 30);
    if (best == null || v > best) best = v;
  }
  return best == null ? null : Math.round(best * 10) / 10;
}

function volumeOf(sets) {
  let v = 0;
  for (const s of sets) {
    if (s.completed && isNum(s.reps) && isNum(s.weight)) v += Number(s.reps) * Number(s.weight);
  }
  return v > 0 ? Math.round(v * 10) / 10 : null;
}

// Best completed weight for an exercise name across history, or null if none.
function bestDoneWeight(name) {
  const key = exerciseKey(name);
  let best = null;
  for (const h of state.history) {
    for (const ex of h.exercises) {
      if (exerciseKey(ex.name) !== key) continue;
      const t = topWeight(ex.sets);
      if (t != null && (best == null || t > best)) best = t;
    }
  }
  return best;
}

function entryVolume(entry) {
  let v = 0;
  for (const ex of entry.exercises) {
    for (const s of ex.sets) {
      if (s.completed && isNum(s.reps) && isNum(s.weight)) v += Number(s.reps) * Number(s.weight);
    }
  }
  return v;
}

function entrySetCounts(entry) {
  let done = 0, total = 0;
  for (const ex of entry.exercises) {
    for (const s of ex.sets) { total++; if (s.completed) done++; }
  }
  return { done, total };
}

function formatVolume(v) {
  return v >= 10000 ? (v / 1000).toFixed(1) + 'k' : Math.round(v).toLocaleString();
}

function formatDuration(ms) {
  const m = Math.max(1, Math.round(ms / 60000));
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)}h ${m % 60}m`;
}

// Walk history oldest-first. A PR is a completed set heavier than any earlier one for that exercise.
function prsByEntry() {
  const best = new Map();
  const out = new Map();
  for (let i = state.history.length - 1; i >= 0; i--) {
    const entry = state.history[i];
    const prs = [];
    for (const ex of entry.exercises) {
      const key = exerciseKey(ex.name);
      const top = topWeight(ex.sets);
      if (top == null) continue;
      if (best.has(key) && top > best.get(key)) prs.push({ name: ex.name, weight: top, gain: roundWeight(top - best.get(key)) });
      if (!best.has(key) || top > best.get(key)) best.set(key, top);
    }
    out.set(entry.id, prs);
  }
  return out;
}

function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

// Weeks start on Monday.
function startOfWeek(d) {
  const x = startOfDay(d);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}

function daysAgo(iso) {
  return Math.round((startOfDay(new Date()) - startOfDay(new Date(iso))) / 86400000);
}

function relativeDay(iso) {
  const n = daysAgo(iso);
  if (n <= 0) return 'today';
  if (n === 1) return 'yesterday';
  if (n < 14) return `${n} days ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

// Consecutive weeks with at least one session. This week counts once it has one.
// Sports count as trained days. Drop activities here to keep the pet and week card lifting-only.
function trainedEntries() {
  return [...state.history, ...state.activities];
}

function lastTrainedDate() {
  const dates = trainedEntries().map(e => e.date).filter(Boolean);
  return dates.length ? dates.reduce((a, b) => (Date.parse(a) >= Date.parse(b) ? a : b)) : null;
}

function weekStreak() {
  const weeks = new Set(trainedEntries().map(h => startOfWeek(new Date(h.date)).getTime()));
  const w = startOfWeek(new Date());
  if (!weeks.has(w.getTime())) w.setDate(w.getDate() - 7);
  let n = 0;
  while (weeks.has(w.getTime())) { n++; w.setDate(w.getDate() - 7); }
  return n;
}

// ---------- Pet ----------
// Everything here is derived from state.history. Nothing is stored.
const PET_NAME = 'Bebi';
const PET_FORMS = {
  baby: { name: 'Baby', color: '#FFD166', sheet: './pet/baby.png', walk: './pet/baby-walk.png' },
  push: { name: 'Brawler', color: '#FF7A59', sheet: './pet/brawler.png', walk: './pet/brawler-walk.png' },
  pull: { name: 'Climber', color: '#3EC7C2', sheet: './pet/climber.png', walk: './pet/climber-walk.png' },
  legs: { name: 'Stomper', color: '#A58BFF', sheet: './pet/stomper.png', walk: './pet/stomper-walk.png' }
};
const PET_STAGES = [
  { name: 'Sleeping', at: 0, scale: 0.7 },
  { name: 'Hatchling', at: 1, scale: 0.75 },
  { name: 'Cub', at: 10, scale: 0.9 },
  { name: 'Junior', at: 25, scale: 0.9 },
  { name: 'Adult', at: 50, scale: 1 },
  { name: 'Legend', at: 100, scale: 1 }
];
const PET_FORM_AT = 25;
// Checked in this order, first match wins, so "leg press" is legs and "romanian deadlift" is legs.
const PET_KEYWORDS = [
  ['legs', ['squat', 'lunge', 'leg press', 'leg curl', 'leg extension', 'calf', 'rdl', 'romanian', 'hip thrust', 'glute', 'split squat', 'step-up']],
  ['pull', ['row', 'pull-up', 'pullup', 'chin', 'pulldown', 'curl', 'deadlift', 'face pull', 'shrug', 'rear delt']],
  ['push', ['bench', 'press', 'dip', 'push-up', 'pushup', 'fly', 'flye', 'triceps', 'tricep', 'skullcrusher', 'lateral raise', 'raise']]
];

function petStage(n) {
  let i = 0;
  PET_STAGES.forEach((s, k) => { if (n >= s.at) i = k; });
  return { stage: PET_STAGES[i], index: i, next: PET_STAGES[i + 1] || null };
}

// Completed sets per movement pattern. Newest-first entries; the oldest 25 once there are that many.
function petSetCounts(entries) {
  const counts = { push: 0, pull: 0, legs: 0 };
  const used = entries.length >= PET_FORM_AT ? entries.slice(-PET_FORM_AT) : entries;
  for (const entry of used) {
    for (const ex of entry.exercises) {
      const name = ex.name.toLowerCase();
      const hit = PET_KEYWORDS.find(([, words]) => words.some(w => name.includes(w)));
      if (hit) counts[hit[0]] += ex.sets.filter(s => s.completed).length;
    }
  }
  return counts;
}

// Tie-break: legs, then push, then pull. Nothing matched means push.
function petLeaning(counts) {
  let top = 'push';
  let best = -1;
  for (const k of ['legs', 'push', 'pull']) {
    if (counts[k] > best) { best = counts[k]; top = k; }
  }
  return best > 0 ? top : 'push';
}

function petFormOf(entries) {
  return entries.length < PET_FORM_AT ? 'baby' : petLeaning(petSetCounts(entries));
}

function petForm() {
  return petFormOf(state.history);
}

// Rows: 0 idle, 1 happy, 2 sleepy, 3 celebrate.
function petMood() {
  const lastDate = lastTrainedDate();
  if (!lastDate) return { key: 'sleepy', row: 2, daysAgo: null, line: `Log your first workout to wake ${PET_NAME}.` };
  const d = daysAgo(lastDate);
  if (d <= 0) {
    const prs = prsByEntry();
    if (state.history.some(h => daysAgo(h.date) <= 0 && (prs.get(h.id) || []).length)) {
      return { key: 'celebrate', row: 3, daysAgo: d, line: `New PB today. ${PET_NAME} is losing it.` };
    }
    return { key: 'happy', row: 1, daysAgo: d, line: 'Fed today. Bouncing around.' };
  }
  if (d <= 2) return { key: 'content', row: 0, daysAgo: d, line: `Trained ${d} day${d === 1 ? '' : 's'} ago. Happy and resting.` };
  if (d <= 6) return { key: 'sleepy', row: 2, daysAgo: d, line: `${d} days since your last session. Getting sleepy.` };
  return { key: 'hibernating', row: 2, daysAgo: d, line: 'Hibernating. Log a workout to wake it up.' };
}

const PET_FRAME_MS = { celebrate: 220, happy: 200, content: 250, sleepy: 400, hibernating: 600 };

// Static sprite for the card and the finish screen. The sheet is animated by CSS.
function petSprite(form, row, size, mood) {
  return `<div class="pet-sprite pet-${mood}" style="--sheet:url(${PET_FORMS[form].sheet});--row:${row};--size:${size}px"></div>`;
}

function renderPetCard() {
  const n = state.history.length;
  const { stage, next } = petStage(n);
  const form = petForm();
  const f = PET_FORMS[form];
  const mood = petMood();
  const label = n >= PET_FORM_AT ? `${f.name} · ${stage.name}` : stage.name;
  const pct = next ? Math.round((n - stage.at) / (next.at - stage.at) * 100) : 100;
  const toNext = next ? `${next.at - n} session${next.at - n === 1 ? '' : 's'} to ${next.name}` : 'Fully evolved';
  let statsLine = '', aria = `Open ${PET_NAME}`;
  if (n) {
    const { volume, sessions, prCount } = statNumbers();
    const sLbl = `session${sessions === 1 ? '' : 's'}`, pLbl = `PR${prCount === 1 ? '' : 's'}`;
    statsLine = `<p class="pet-stats"><b>${formatVolume(volume)}</b> ${unitLabel()} · <b>${sessions}</b> ${sLbl} · <b${prCount ? ' class="up"' : ''}>${prCount}</b> ${pLbl}</p>`;
    aria += `. ${formatVolume(volume)} ${unitLabel()} this week, ${sessions} ${sLbl} and ${prCount} ${pLbl} this month.`;
  }
  return `
    <button class="card pet-card" data-action="open-pet" aria-label="${aria}" style="--pet:${f.color}">
      <div class="pet-tile">
        <div class="pet-wrap${stage.name === 'Legend' ? ' legend' : ''}" style="--scale:${stage.scale}">${petSprite(form, mood.row, 84, mood.key)}</div>
      </div>
      <div class="pet-info">
        <div class="row between"><strong>${PET_NAME}</strong><span class="pet-stage">${label}</span></div>
        <p class="muted pet-line">${escapeHtml(mood.line)}</p>
        <div class="pet-bar"><span style="width:${pct}%"></span></div>
        <p class="pet-next">${toNext}</p>
        ${statsLine}
      </div>
    </button>`;
}

function renderPetSheet() {
  const n = state.history.length;
  const { stage, next } = petStage(n);
  const form = petForm();
  const f = PET_FORMS[form];
  const mood = petMood();
  const counts = petSetCounts(state.history);
  const pct = next ? Math.round((n - stage.at) / (next.at - stage.at) * 100) : 100;
  const label = n >= PET_FORM_AT ? `${f.name} · ${stage.name}` : stage.name;
  const formLine = n >= PET_FORM_AT
    ? `${f.name}, set by your first ${PET_FORM_AT} sessions.`
    : `Leaning ${PET_FORMS[petLeaning(counts)].name} · push ${counts.push} · pull ${counts.pull} · legs ${counts.legs} sets. Form is set at ${PET_FORM_AT} sessions.`;
  const last = lastTrainedDate();
  const thumb = (key, reached, sub, glow) => `
    <div class="pet-evo${reached ? '' : ' locked'}">
      <div class="pet-evo-art${glow ? ' legend' : ''}" style="--pet:${PET_FORMS[key].color}">
        <div class="pet-thumb" style="background-image:url(${PET_FORMS[key].sheet})"></div>
        ${reached ? '' : '<span class="pet-q">?</span>'}
      </div>
      <span class="pet-evo-name">${reached ? (glow ? 'Legend' : PET_FORMS[key].name) : '?'}</span>
      <span class="muted pet-evo-sub">${sub}</span>
    </div>`;
  const chosen = n >= PET_FORM_AT ? form : null;
  let trainingBlock = '';
  if (n) {
    const { volume, sessions, prCount } = statNumbers();
    trainingBlock = `
      <p class="eyebrow mt-3">Training</p>
      <div class="stat-grid flat">
        <div class="stat"><span class="stat-value">${formatVolume(volume)}</span><span class="stat-label">${unitLabel()} this week</span></div>
        <div class="stat"><span class="stat-value">${sessions}</span><span class="stat-label">sessions this month</span></div>
        <div class="stat"><span class="stat-value ${prCount ? 'up' : ''}">${prCount}</span><span class="stat-label">PRs this month</span></div>
      </div>`;
  }
  return `
    <div class="pet-sheet" style="--pet:${f.color}">
      <button class="pet-playground" data-action="pet-tap" aria-label="Play with ${PET_NAME}">
        <div class="pet-floor"></div>
        <div class="pet-shadow"></div>
        <div class="pet-actor"></div>
      </button>
      <div class="row between mt-3"><h2>${PET_NAME}</h2><span class="pet-stage">${label}</span></div>
      <div class="pet-bar mt-2"><span style="width:${pct}%"></span></div>
      <p class="pet-next">${next ? `${n} of ${next.at} sessions to ${next.name}` : 'Fully evolved'}</p>
      <p class="eyebrow mt-3">Mood</p>
      <p>${escapeHtml(mood.line)}</p>
      <p class="muted">${last ? `Last trained ${relativeDay(last)}` : 'No sessions yet'}</p>
      ${trainingBlock}
      <p class="eyebrow mt-3">Form</p>
      <p>${escapeHtml(formLine)}</p>
      <p class="eyebrow mt-3">Evolution path</p>
      <div class="pet-evo-row">
        ${thumb('baby', true, 'Start')}
        ${thumb('push', chosen === 'push', `${PET_FORM_AT} sessions`)}
        ${thumb('pull', chosen === 'pull', `${PET_FORM_AT} sessions`)}
        ${thumb('legs', chosen === 'legs', `${PET_FORM_AT} sessions`)}
        ${thumb(chosen || 'baby', n >= 100, '100 sessions', true)}
      </div>
    </div>`;
}

// Playground loop. render() rebuilds #app, so each tick looks the element up again.
const petPlay = { x: null, tx: null, dir: 1, mode: 'pause', until: 0, tapUntil: 0, last: 0, raf: 0, form: null };
const PET_ACTOR = 112;

function petReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function petLoopStart() {
  if (petPlay.raf) return;
  petPlay.last = performance.now();
  petPlay.mode = 'pause';
  petPlay.until = petPlay.last + 800;
  petPlay.x = null;
  petPlay.raf = requestAnimationFrame(petTick);
}

function petTick(now) {
  const field = document.querySelector('.pet-playground');
  if (!sheet || sheet.kind !== 'pet' || !field) { petPlay.raf = 0; return; }
  petPlay.raf = requestAnimationFrame(petTick);
  const dt = Math.min(0.1, (now - petPlay.last) / 1000);
  petPlay.last = now;
  const reduced = petReduced();
  const form = petForm();
  const f = PET_FORMS[form];
  const mood = petMood();
  const maxX = Math.max(0, field.clientWidth - PET_ACTOR);
  if (petPlay.x == null) petPlay.x = reduced ? maxX / 2 : Math.random() * maxX;
  petPlay.x = Math.min(petPlay.x, maxX);

  const tapping = now < petPlay.tapUntil;
  if (!reduced && !tapping) {
    if (petPlay.mode === 'walk') {
      const speed = mood.key === 'hibernating' ? 18 : 44;
      const step = speed * dt * petPlay.dir;
      petPlay.x += step;
      if ((petPlay.dir > 0 && petPlay.x >= petPlay.tx) || (petPlay.dir < 0 && petPlay.x <= petPlay.tx)) {
        petPlay.x = petPlay.tx;
        petPlay.mode = 'pause';
        petPlay.until = now + 1500 + Math.random() * 2500;
      }
    } else if (now >= petPlay.until) {
      petPlay.tx = Math.random() * maxX;
      petPlay.dir = petPlay.tx >= petPlay.x ? 1 : -1;
      petPlay.mode = Math.abs(petPlay.tx - petPlay.x) < 8 ? 'pause' : 'walk';
      petPlay.until = now + 1500;
    }
  }

  const walking = !reduced && !tapping && petPlay.mode === 'walk';
  const actor = field.querySelector('.pet-actor');
  const shadow = field.querySelector('.pet-shadow');
  let frame, row, sheetUrl, lift = 0, squash = 1;
  if (tapping) {
    row = 3; sheetUrl = f.sheet;
    frame = reduced ? 0 : Math.floor(now / 220) % 4;
  } else if (walking) {
    row = 0; sheetUrl = f.walk;
    frame = Math.floor(now / 160) % 4;
    if (form === 'pull') lift = 10;
    if (form === 'legs') squash = 1 - 0.07 * Math.abs(Math.sin(now / 160 * Math.PI / 2));
  } else {
    row = mood.row; sheetUrl = f.sheet;
    frame = reduced ? 0 : Math.floor(now / PET_FRAME_MS[mood.key]) % 4;
  }
  const flip = walking && petPlay.dir < 0 ? -1 : 1;
  actor.style.width = actor.style.height = PET_ACTOR + 'px';
  actor.style.backgroundImage = `url(${sheetUrl})`;
  actor.style.backgroundSize = `${PET_ACTOR * 4}px ${PET_ACTOR * (walking ? 1 : 4)}px`;
  actor.style.backgroundPosition = `${-frame * PET_ACTOR}px ${walking ? 0 : -row * PET_ACTOR}px`;
  actor.style.opacity = mood.key === 'hibernating' && !tapping ? 0.5 : 1;
  actor.style.transform = `translate(${petPlay.x}px, ${-lift}px) scale(${flip}, ${squash})`;
  shadow.style.transform = `translateX(${petPlay.x + PET_ACTOR / 2}px)`;
  shadow.style.display = lift ? 'block' : 'none';
}

function petTap() {
  const field = document.querySelector('.pet-playground');
  if (!field) return;
  petPlay.tapUntil = performance.now() + 1000;
  if (navigator.vibrate) navigator.vibrate(20);
  const heart = document.createElement('span');
  heart.className = 'pet-heart';
  heart.textContent = '♥';
  heart.style.left = ((petPlay.x || 0) + PET_ACTOR / 2) + 'px';
  field.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
}

// Shown on the finish screen when the last session moved the pet to a new stage or form.
function renderPetEvolution(entry) {
  if (!state.history.length || state.history[0].id !== entry.id) return '';
  const n = state.history.length;
  const before = petStage(n - 1);
  const after = petStage(n);
  if (before.index === after.index) return '';
  const form = petForm();
  const f = PET_FORMS[form];
  const formChanged = petFormOf(state.history.slice(1)) !== form;
  const title = formChanged
    ? `${PET_NAME} evolved into ${f.name}!`
    : `${PET_NAME} grew into ${/^[AEIOU]/.test(after.stage.name) ? 'an' : 'a'} ${after.stage.name}!`;
  const sub = after.next
    ? `${after.next.at - n} more session${after.next.at - n === 1 ? '' : 's'} to ${after.next.name}.`
    : 'Fully evolved.';
  return `
    <div class="card pet-evolved" style="--pet:${f.color}">
      <div>
        <strong>${title}</strong>
        <p class="muted">${sub}</p>
      </div>
    </div>`;
}

// The session after the last one logged, in routine order. Skips sessions with no exercises.
function nextSession() {
  const sessions = state.routine.sessions.filter(s => s.exercises.length);
  if (!sessions.length) return null;
  const last = state.history[0];
  if (!last) return sessions[0];
  let i = sessions.findIndex(s => s.id === last.sessionId);
  if (i === -1) i = sessions.findIndex(s => s.name === last.sessionName);
  return sessions[(i + 1) % sessions.length];
}

function lastDoneFor(session) {
  const h = state.history.find(e => e.sessionId === session.id) ||
    state.history.find(e => e.sessionName === session.name);
  return h ? h.date : null;
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

function sparkline(values) {
  if (values.length < 2) return '';
  const min = Math.min(...values);
  const span = (Math.max(...values) - min) || 1;
  const pts = values.map((v, i) =>
    `${(i / (values.length - 1) * 100).toFixed(2)},${(30 - (v - min) / span * 28).toFixed(2)}`).join(' ');
  return `<svg class="sparkline" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}"/></svg>`;
}

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function downloadJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// ---------- Rest timer ----------

function beep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch (e) { /* audio not available, ignore */ }
}

function clearRestInterval() {
  if (restIntervalHandle) {
    clearInterval(restIntervalHandle);
    restIntervalHandle = null;
  }
}

// A static notification shows when rest ends while the app is minimised.
// Web notifications can't tick, so it shows the end time instead.
function showRestNotification() {
  if (!('Notification' in window) || Notification.permission !== 'granted' || !navigator.serviceWorker) return;
  const ends = new Date(restState.endsAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  navigator.serviceWorker.ready.then((reg) => reg.showNotification('Rest · ' + formatMMSS(restState.duration), {
    body: 'Ends ' + ends,
    tag: 'rest',
    silent: true,
    icon: 'icons/icon-192.png'
  })).catch(() => {});
}

function closeRestNotification() {
  if (!navigator.serviceWorker) return;
  navigator.serviceWorker.ready.then((reg) => reg.getNotifications({ tag: 'rest' }))
    .then((list) => list.forEach((n) => n.close())).catch(() => {});
}

function tickRestTimer() {
  if (!restState.running) return;
  restState.remaining = Math.max(0, Math.ceil((restState.endsAt - Date.now()) / 1000));
  if (restState.remaining <= 0 && state.restCountUp) {
    // Stopwatch mode: alert once at the target, then keep counting up until skipped.
    if (!restState.alerted) {
      restState.alerted = true;
      closeRestNotification();
      beep();
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      showToast('Rest target reached');
    }
  } else if (restState.remaining <= 0) {
    clearRestInterval();
    restState.running = false;
    closeRestNotification();
    beep();
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    updateRestBannerDom();
    showToast('Rest done — next set!');
    setTimeout(() => { if (!restState.running) render(); }, 400);
    return;
  }
  updateRestBannerDom();
}

function startRestTimer() {
  clearRestInterval();
  const duration = Number(state.restSeconds) || 90;
  restState = { running: true, remaining: duration, duration, endsAt: Date.now() + duration * 1000, pb: false, alerted: false };
  restIntervalHandle = setInterval(tickRestTimer, 1000);
  // Called from a tap, so the permission prompt is allowed here.
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().then(() => { if (restState.running) showRestNotification(); }).catch(() => {});
  } else {
    showRestNotification();
  }
}

function adjustRestTimer(deltaSeconds) {
  if (!restState.running) return;
  restState.endsAt = Math.max(Date.now(), restState.endsAt + deltaSeconds * 1000);
  restState.remaining = Math.max(0, Math.ceil((restState.endsAt - Date.now()) / 1000));
  restState.duration = state.restCountUp ? Math.max(1, restState.duration + deltaSeconds) : Math.max(restState.duration, restState.remaining);
  if (restState.remaining > 0) restState.alerted = false;
  updateRestBannerDom();
  showRestNotification();
}

function skipRestTimer() {
  clearRestInterval();
  restState.running = false;
  restState.remaining = 0;
  closeRestNotification();
  render();
}

function stopRestTimerSilently() {
  clearRestInterval();
  if (restState.running) closeRestNotification();
  restState = { running: false, remaining: 0, duration: Number(state.restSeconds) || 90, endsAt: 0, pb: false, alerted: false };
}

// Catch up straight away when the app comes back to the foreground.
document.addEventListener('visibilitychange', () => { if (!document.hidden) tickRestTimer(); });

function updateRestBannerDom() {
  const remEl = document.getElementById('rest-remaining');
  const barEl = document.getElementById('rest-progress-bar');
  if (!remEl || !barEl) return;
  remEl.innerHTML = restTimeHtml();
  barEl.style.width = restPct() + '%';
}

// Stopwatch mode shows time elapsed since the set ended, with the target as a quiet reference.
function restElapsed() {
  return Math.max(0, Math.floor((Date.now() - (restState.endsAt - restState.duration * 1000)) / 1000));
}

function restTimeHtml() {
  if (!state.restCountUp) return formatMMSS(restState.remaining);
  return formatMMSS(restElapsed()) + ' <span class="rest-target muted">/ ' + formatMMSS(restState.duration) + '</span>';
}

function restPct() {
  if (!restState.duration) return 0;
  const f = state.restCountUp ? restElapsed() : restState.remaining;
  return Math.max(0, Math.min(100, (f / restState.duration) * 100));
}

function restPet() {
  const form = petForm();
  const pet = restState.pb ? petSprite(form, 3, 40, 'celebrate') : petSprite(form, 2, 40, 'sleepy').replace('pet-sprite', 'pet-sprite still');
  return `<span class="rest-pet" style="--pet:${PET_FORMS[form].color}" aria-hidden="true">${pet}</span>`;
}

function renderRestBanner() {
  if (!restState.running) return '';
  const pct = restPct();
  return `
    <div class="rest-banner" id="rest-banner">
      <div class="row between">
        <span class="rest-label">${state.petInRest ? restPet() : ''}Rest</span>
        <span id="rest-remaining" class="rest-remaining-text">${restTimeHtml()}</span>
      </div>
      <div class="rest-progress-track"><div class="rest-progress-fill" id="rest-progress-bar" style="width:${pct}%"></div></div>
      <div class="row mt-2">
        <button class="btn small" data-action="rest-sub15">−15s</button>
        <button class="btn small" data-action="rest-add15">+15s</button>
        <button class="btn small ghost" data-action="rest-skip">Skip rest</button>
      </div>
    </div>
  `;
}

// ---------- Rendering ----------

// Lucide-style outline icons (1.5px stroke, inherits currentColor)
const ICONS = {
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  up: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
  down: '<path d="M12 5v14m-6-6 6 6 6-6"/>',
  chevDown: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  reorder: '<path d="m21 16-4 4-4-4M17 20V4M3 8l4-4 4 4M7 4v16"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
}


function render() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === state.ui.activeTab);
  });
  const app = document.getElementById('app');
  let html;
  switch (state.ui.activeTab) {
    case 'routine': html = renderRoutineTab(); break;
    case 'history': html = renderHistoryTab(); break;
    case 'settings': html = renderSettingsTab(); break;
    default: html = renderTrainTab();
  }
  app.innerHTML = renderUpdateBanner() + html + renderSheet();
  document.body.classList.toggle('sheet-open', !!sheet);
  justChecked = null;
  if (sheet && sheet.focusName) {
    sheet.focusName = false;
    const el = document.getElementById('sheet-ex-name');
    if (el) el.focus();
  }
}

// ---------- Update banner ----------
let updateReady = false;
function renderUpdateBanner() {
  if (!updateReady) return '';
  return `
    <div class="card update-banner" role="status">
      <p><strong>A new version of Beban Book is ready.</strong></p>
      <button class="btn primary block mt-2" data-action="update-app">Update now</button>
    </div>`;
}

// ---------- Install ----------
// Chrome's menu install says "already installed" for any page on an origin that has an
// installed app (other apps live on hurrymeow.github.io). The page prompt checks scope correctly.
let installEvent = null;
const INSTALL_DECLINED = 'heavyho.installDeclined';
const isStandalone = () => matchMedia('(display-mode: standalone)').matches;

function installDeclined() {
  try { return localStorage.getItem(INSTALL_DECLINED) === '1'; } catch { return false; }
}

const BACKUP_MIN_ENTRIES = 10;
const BACKUP_MIN_DAYS = 14;
const BACKUP_SNOOZE_DAYS = 7;

function unbackedEntries() {
  const since = state.lastExportAt ? new Date(state.lastExportAt).getTime() : 0;
  return trainedEntries().filter(e => e.date && new Date(e.date).getTime() > since);
}

function renderBackupCard() {
  const snooze = state.ui.backupSnoozeUntil;
  if (snooze && new Date(snooze).getTime() > Date.now()) return '';
  const entries = unbackedEntries();
  if (!entries.length) return '';
  const oldest = Math.max(...entries.map(e => daysAgo(e.date)));
  if (entries.length < BACKUP_MIN_ENTRIES && oldest < BACKUP_MIN_DAYS) return '';
  return `
    <div class="card">
      <h3>Back up your log</h3>
      <p class="muted">${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} since your last backup.</p>
      <div class="row install-row">
        <button class="btn primary" data-action="export-data">Back up</button>
        <button class="btn" data-action="backup-later">Later</button>
      </div>
    </div>`;
}

function renderInstallCard() {
  if (!installEvent || installDeclined() || isStandalone()) return '';
  return `
    <div class="card">
      <h3>Put Beban Book on your home screen</h3>
      <p class="muted">Open it like any other app. It works without internet too.</p>
      <div class="row install-row">
        <button class="btn primary" data-action="install-app">Install app</button>
        <button class="btn" data-action="install-decline">Not now</button>
      </div>
    </div>`;
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
  render();
});
window.addEventListener('appinstalled', () => { installEvent = null; render(); });

async function handleInstall() {
  const e = installEvent;
  installEvent = null;
  render();
  if (e) await e.prompt().catch(() => {});
}

function renderInstallRow() {
  if (isStandalone()) return '';
  if (installEvent) return `
    <div class="set-row"><span>Install app</span>
      <button class="btn small" data-action="install-app">Install</button></div>`;
  return `
    <div class="set-row col"><span>Install app</span>
      <span class="muted">Android: reload and wait for an Install button here. iPhone: Share › Add to Home Screen.</span></div>`;
}

// ---------- Share ----------
// Installed apps hide the address bar, so this is the only way to find the link.
function renderShareRow() {
  return `
    <div class="set-row"><span>Share Beban Book <span class="muted">link only</span></span>
      <button class="btn small" data-action="share-app">Share</button></div>`;
}

async function handleShareApp() {
  const url = new URL('./', location.href).href;
  if (navigator.share) {
    try { await navigator.share({ title: 'Beban Book', url }); return; }
    catch (err) { if (err && err.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); showToast('Link copied.'); }
  catch { showToast(url); }
}

function handleDeclineInstall() {
  try { localStorage.setItem(INSTALL_DECLINED, '1'); } catch { /* storage blocked */ }
  render();
}

let settingsFrom = 'train'; // tab the gear was tapped on, so Back returns there
let finishSummary = null; // { entryId } of the session just finished, until dismissed

function renderTrainTab() {
  if (state.activeWorkoutDraft) return renderActiveWorkout(state.activeWorkoutDraft);
  if (finishSummary) return renderFinishSummary();

  const sessions = state.routine.sessions;
  const next = nextSession();
  if (!next) {
    if (sessions.length) {
      return `
        <div class="top-bar"><h1>Train</h1><button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button></div>
        ${renderInstallCard()}
        ${renderPetCard()}
        <div class="empty-state">
          <p>Your sessions have no exercises yet.</p>
          <button class="btn primary mt-3" data-action="go-routine">Add exercises</button>
        </div>`;
    }
    return `
      <div class="top-bar"><h1>Train</h1><button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button></div>
      ${renderInstallCard()}
      ${renderPetCard()}
      ${renderSportButton()}
      <div class="card hero">
        <p class="eyebrow">Get started</p>
        <h2>Pick a program</h2>
        <p class="muted">One tap sets up your routine. You can edit everything later.</p>
        <div class="mt-3">${renderTemplateRows()}</div>
        <button class="btn ghost block mt-3" data-action="build-own">Or build your own</button>
      </div>`;
  }

  const others = sessions.filter(s => s !== next && s.exercises.length);
  return `
    <div class="top-bar">
      <div>
        <h1>Train</h1>
        <p class="muted">${greeting()}. ${escapeHtml(next.name)} is up.</p>
      </div>
      <button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button>
    </div>
    ${renderInstallCard()}
    ${renderBackupCard()}
    ${renderPetCard()}
    ${renderWeekCard()}
    ${renderNextUpCard(next)}
    ${others.length ? `
      <div class="card">
        <p class="eyebrow">Or pick another</p>
        ${others.map(s => {
          const last = lastDoneFor(s);
          return `
          <div class="row between other-row">
            <div>
              <h3>${escapeHtml(s.name)}</h3>
              <p class="muted">${s.exercises.length} exercise${s.exercises.length === 1 ? '' : 's'} · ${last ? 'last ' + relativeDay(last) : 'not done yet'}</p>
            </div>
            <button class="btn small" data-action="start-session" data-session-id="${s.id}">Start</button>
          </div>`;
        }).join('')}
      </div>` : ''}
    ${renderSportButton()}
  `;
}

function renderSportButton() {
  return `<button class="btn block mt-3" data-action="open-sport">${icon('plus')} Log a sport</button>`;
}

function renderWeekCard() {
  const trained = new Set(trainedEntries().map(h => startOfDay(new Date(h.date)).getTime()));
  const today = startOfDay(new Date()).getTime();
  const day = startOfWeek(new Date());
  let count = 0;
  const dots = [];
  for (let i = 0; i < 7; i++) {
    const t = day.getTime();
    const on = trained.has(t);
    if (on) count++;
    dots.push(`<div class="day ${on ? 'on' : ''} ${t === today ? 'today' : ''} ${t > today ? 'future' : ''}">
      <span class="dot">${on ? icon('check') : ''}</span><span class="day-label">${'MTWTFSS'[i]}</span></div>`);
    day.setDate(day.getDate() + 1);
  }
  const streak = weekStreak();
  const last = lastTrainedDate();
  const sub = last ? `Last trained ${relativeDay(last)}` : 'Your first session lights up a day.';
  return `
    <div class="card">
      <div class="row between">
        <div>
          <h3>${count} session${count === 1 ? '' : 's'} this week</h3>
          <p class="muted">${sub}</p>
        </div>
        ${streak > 1 ? `<span class="pill">${streak}-week streak</span>` : ''}
      </div>
      <div class="week-strip">${dots.join('')}</div>
    </div>`;
}

function statNumbers() {
  const weekStart = startOfWeek(new Date()).getTime();
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const prs = prsByEntry();
  let volume = 0, sessions = 0, prCount = 0;
  for (const h of state.history) {
    const t = new Date(h.date).getTime();
    if (t >= weekStart) volume += entryVolume(h);
    if (t >= monthStart) { sessions++; prCount += (prs.get(h.id) || []).length; }
  }
  return { volume, sessions, prCount };
}

function renderNextUpCard(s) {
  const last = lastDoneFor(s);
  return `
    <div class="card hero">
      <p class="eyebrow">Next up</p>
      <h2>${escapeHtml(s.name)}</h2>
      <p class="muted">${s.exercises.length} exercise${s.exercises.length === 1 ? '' : 's'} · ${last ? 'last done ' + relativeDay(last) : 'first time'}</p>
      <ul class="lift-list">
        ${s.exercises.map(ex => {
          const p = progressionFor(ex);
          let target = '<span class="muted">new</span>';
          if (p && p.planned) {
            target = `<strong>${p.next}</strong>`;
          } else if (p && p.last != null) {
            target = p.up
              ? `<span class="muted">${p.last} →</span> <strong class="up">${p.next}</strong>`
              : `<strong>${p.last}</strong>`;
          } else if (p) {
            target = '<span class="muted">—</span>';
          }
          if (isNum(ex.goalWeight) && Number(ex.goalWeight) > 0) {
            const goal = Number(ex.goalWeight);
            target += p && p.next != null && p.next >= goal
              ? ` <span class="up goal">${icon('check')}${goal}</span>`
              : ` <span class="muted goal">/${goal}</span>`;
          }
          return `
          <li>
            <span class="lift-name">${escapeHtml(ex.name)}</span>
            <span class="lift-scheme">${escapeHtml(ex.targetSets)}×${escapeHtml(ex.targetReps)}</span>
            <span class="lift-target">${target}</span>
          </li>`;
        }).join('')}
      </ul>
      <button class="btn primary block mt-3" data-action="start-session" data-session-id="${s.id}">Start ${escapeHtml(s.name)}</button>
    </div>`;
}

// Hero for the finish screen. Celebrates on a PB or an evolution, else happy.
function renderFinishPet(entry, prs, evolved) {
  const form = petForm();
  const { stage } = petStage(state.history.length);
  const celebrate = prs.length > 0 || evolved;
  return `
    <div class="pet-tile hero" style="--pet:${PET_FORMS[form].color}">
      <div class="pet-wrap${stage.name === 'Legend' ? ' legend' : ''}" style="--scale:${stage.scale}">${petSprite(form, celebrate ? 3 : 1, 96, celebrate ? 'celebrate' : 'happy')}</div>
    </div>`;
}

function renderFinishSummary() {
  const entry = state.history.find(h => h.id === finishSummary.entryId);
  if (!entry) { finishSummary = null; return renderTrainTab(); }
  const prs = prsByEntry().get(entry.id) || [];
  const { done, total } = entrySetCounts(entry);
  const duration = entry.startedAt ? formatDuration(new Date(entry.date) - new Date(entry.startedAt)) : '—';
  const next = nextSession();
  const evolved = renderPetEvolution(entry);
  return `
    <div class="summary">
      ${renderFinishPet(entry, prs, !!evolved)}
      <h1>${escapeHtml(entry.sessionName)} done</h1>
      <p class="muted">${formatDate(entry.date)}</p>
      <p class="muted">${PET_NAME} ate ${formatVolume(entryVolume(entry))} ${unitLabel()}.</p>
    </div>
    <div class="stat-grid">
      <div class="stat"><span class="stat-value">${duration}</span><span class="stat-label">duration</span></div>
      <div class="stat"><span class="stat-value">${formatVolume(entryVolume(entry))}</span><span class="stat-label">${unitLabel()} lifted</span></div>
      <div class="stat"><span class="stat-value">${done}/${total}</span><span class="stat-label">sets done</span></div>
    </div>
    ${evolved}
    ${renderHealthSummary(entry)}
    <div class="card">
      ${prs.length ? `
        <p class="eyebrow">New personal bests</p>
        <ul class="lift-list">
          ${prs.map(pr => `
            <li>
              <span class="lift-name">${escapeHtml(pr.name)}</span>
              <span class="lift-target"><strong class="up">${pr.weight}${unitLabel()}</strong> <span class="muted">+${pr.gain}</span></span>
            </li>`).join('')}
        </ul>
      ` : `
        <p class="eyebrow">Logged</p>
        <p class="muted">No new bests today. Weights carry over to next time.</p>
      `}
      ${next ? `<p class="muted mt-2">Next time: <strong>${escapeHtml(next.name)}</strong></p>` : ''}
    </div>
    <button class="btn primary block" data-action="dismiss-summary">Done</button>
  `;
}

let justChecked = null; // "exerciseId:setIndex" of the set just ticked, so only it animates

function renderActiveWorkout(draft) {
  let done = 0, total = 0;
  for (const ex of draft.exercises) for (const set of ex.sets) { total++; if (set.done) done++; }
  const pct = total ? Math.round(done / total * 100) : 0;
  return `
    <div class="top-bar">
      <div>
        <h1>${escapeHtml(draft.sessionName)}</h1>
        <p class="muted">Started ${formatDate(draft.startedAt)}</p>
      </div>
      <button class="btn ghost" data-action="cancel-workout">Cancel</button>
    </div>
    <div class="progress-strip">
      <div class="row between">
        <span class="muted">${done === total && total ? 'All sets done' : 'Progress'}</span>
        <span class="mono">${done}/${total} sets</span>
      </div>
      <div class="rest-progress-track"><div class="rest-progress-fill" style="width:${pct}%"></div></div>
      ${renderRestBanner()}
    </div>
    <div class="card">
      ${draft.exercises.map(ex => `
        <div class="exercise-row">
          <div class="row between">
            <h3>${escapeHtml(ex.name)}</h3>
            ${ex.sets.length && ex.sets.every(set => set.done)
              ? `<span class="pill success">${icon('check')} done</span>`
              : `<span class="pill">target ${ex.targetSets}x${escapeHtml(ex.targetReps)}</span>`}
          </div>
          ${ex.notes ? `<p class="muted">${escapeHtml(ex.notes)}</p>` : ''}
          <div class="row muted set-head">
            <span class="num-col">#</span>
            <span class="grow">Reps</span>
            <span class="grow">Weight (${unitLabel()})</span>
            <span class="chk-col"></span>
          </div>
          ${ex.sets.map((set, i) => `
            <div class="set-row ${set.done ? 'done' : ''}">
              <div class="set-num">${i + 1}</div>
              <input type="number" inputmode="numeric" min="0" placeholder="reps"
                data-field="set-reps" data-exercise-id="${ex.exerciseId}" data-set-index="${i}"
                value="${escapeHtml(set.reps)}">
              <input type="number" inputmode="decimal" min="0" step="0.5" placeholder="${unitLabel()}"
                data-field="set-weight" data-exercise-id="${ex.exerciseId}" data-set-index="${i}"
                value="${escapeHtml(set.weight)}">
              <button class="check-btn ${set.done ? 'checked' : ''} ${justChecked === ex.exerciseId + ':' + i ? 'pop' : ''}"
                data-action="toggle-set-done" data-exercise-id="${ex.exerciseId}" data-set-index="${i}"aria-label="Mark set done">${icon('check')}</button>
            </div>
          `).join('')}
          <div class="row mt-2">
            <button class="btn small" data-action="add-set" data-exercise-id="${ex.exerciseId}">+ Add set</button>
            <button class="btn small ghost" data-action="remove-set" data-exercise-id="${ex.exerciseId}">− Remove set</button>
          </div>
        </div>
      `).join('')}
    </div>
    <button class="btn primary block" data-action="finish-workout">Finish Session</button>
  `;
}

function renderRoutineTab() {
  const r = state.routine;
  const empty = r.sessions.length === 0;
  return `
    <div class="top-bar routine-head">
      <input type="text" id="routine-name-input" class="title-input" data-field="routine-name"
        value="${escapeHtml(r.name)}" placeholder="Routine name" aria-label="Routine name" enterkeyhint="done">
      ${routineReorder
        ? '<button class="btn small primary" data-action="reorder-done">Done</button>'
        : '<button class="icon-btn head-btn" data-action="open-routine-menu" aria-label="Add sessions">' + icon('plus') + '</button>'}
      <button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button>
    </div>
    ${routineReorder ? '<p class="muted reorder-hint">Use the arrows to reorder sessions and exercises.</p>' : ''}
    ${empty ? renderQuickStartPanel() : ''}
    ${r.sessions.map((s, sIdx) => renderSessionCard(s, sIdx, r.sessions.length)).join('')}
    ${routineReorder ? '' : '<button class="btn dashed block" data-action="add-session">+ Add session</button>'}
    ${routineReorder || empty ? '' : renderRoutineTools()}
  `;
}

// Reorder and share sit below the sessions so the header + only adds
function renderRoutineTools() {
  const hasExercises = state.routine.sessions.some(s => s.exercises.length);
  const tool = (action, iconName, label) => `<button class="btn small" data-action="${action}">${icon(iconName)}${label}</button>`;
  return `
    <div class="row wrap routine-tools">
      ${tool('reorder-start', 'reorder', 'Reorder')}
      ${hasExercises ? tool('share-routine', 'share', 'Send') + tool('download-routine', 'download', 'Save file') : ''}
    </div>
  `;
}

let quickStartMode = 'templates'; // not saved: an empty routine always opens on Templates

function renderQuickStartPanel() {
  const mode = quickStartMode;
  return `
    <div class="card">
      <h3>Quick start</h3>
      <p class="muted">Pick a template or paste a routine someone shared with you.</p>
      ${hasAiKey() ? `<button class="btn block mt-3" data-action="open-ai-create">${icon('sparkle')} Build with AI</button>` : ''}
      <div class="tabs-toggle mt-3">
        <button class="${mode === 'templates' ? 'active' : ''}" data-action="quickstart-tab" data-mode="templates">Templates</button>
        <button class="${mode === 'json' ? 'active' : ''}" data-action="quickstart-tab" data-mode="json">Paste JSON</button>
      </div>
      ${mode === 'templates' ? renderTemplateRows() : renderImportJsonForm()}
    </div>
  `;
}

let previewTemplateKey = null; // template row expanded to show its sessions

function renderTemplateRows() {
  return `
    ${ROUTINE_TEMPLATES.map(t => {
      const open = previewTemplateKey === t.key;
      const exCount = t.data.sessions.reduce((n, s) => n + s.exercises.length, 0);
      return `
      <div class="exercise-row">
        <div class="row between">
          <button class="disclosure" data-action="toggle-template-preview" data-template="${t.key}" aria-expanded="${open}">
            <span class="disclosure-text">
              <h3>${escapeHtml(t.label)}</h3>
              <span class="muted">${t.data.sessions.length} session${t.data.sessions.length === 1 ? '' : 's'} · ${exCount} exercises</span>
            </span>
            ${icon('chevDown')}
          </button>
          <button class="btn small" data-action="use-template" data-template="${t.key}">Use</button>
        </div>
        <p class="muted mt-1">${escapeHtml(t.description)}</p>
        ${open ? t.data.sessions.map(s => `
          <div class="tpl-session">
            <p class="sheet-section">${escapeHtml(s.name)}</p>
            ${s.exercises.map(ex => `
              <div class="tpl-ex">
                <span>${escapeHtml(ex.name)}${ex.notes ? `<span class="muted block">${escapeHtml(ex.notes)}</span>` : ''}</span>
                <span class="muted tpl-sr">${ex.sets} × ${escapeHtml(String(ex.reps))}</span>
              </div>
            `).join('')}
          </div>
        `).join('') : ''}
      </div>
    `; }).join('')}
  `;
}

function renderImportJsonForm() {
  return `
    <p class="muted">Open a saved .json file, or paste JSON below. Importing adds sessions without deleting anything.</p>
    <button class="btn block mt-3" data-action="open-routine-file">${icon('folder')} Open file</button>
    <input type="file" id="routine-file-input" accept="application/json,.json" hidden>
    <textarea id="import-json-textarea" class="mt-2" rows="9">${escapeHtml(JSON.stringify(SAMPLE_ROUTINE, null, 2))}</textarea>
    <button class="btn primary block mt-3" data-action="import-routine-json">Import</button>
    <div class="row mt-2">
      <button class="btn small ghost" data-action="copy-sample-routine">Copy sample</button>
      <button class="btn small ghost" data-action="download-sample-routine">Download sample</button>
    </div>
  `;
}

function sessionSetCount(s) {
  return s.exercises.reduce((n, ex) => n + (Number(ex.targetSets) || 0), 0);
}

function sessionStats(s) {
  const n = s.exercises.length;
  if (!n) return 'No exercises yet';
  const sets = sessionSetCount(s);
  return `${n} exercise${n === 1 ? '' : 's'} · ${sets} set${sets === 1 ? '' : 's'}`;
}

function sessionSummary(s) {
  return s.exercises.map(ex => ex.name || 'Untitled').join(' · ');
}

function exerciseTarget(ex) {
  return `${ex.targetSets || '–'} × ${ex.targetReps || '–'}`;
}

function renderSessionCard(s, sIdx, total) {
  const expanded = state.ui.expandedSessionIds.includes(s.id);
  return `
    <div class="card">
      <div class="row">
        <button class="disclosure" data-action="toggle-session-expand" data-session-id="${s.id}" aria-expanded="${expanded}">
          <span class="disclosure-text">
            <h3 data-session-title="${s.id}">${escapeHtml(s.name) || 'Untitled session'}</h3>
            <span class="muted">${sessionStats(s)}</span>
            ${!expanded && s.exercises.length ? `<span class="muted session-names">${escapeHtml(sessionSummary(s))}</span>` : ''}
          </span>
          ${routineReorder ? '' : icon('chevDown')}
        </button>
        ${routineReorder ? `
          <div class="row reorder-inline">
            <button class="icon-btn" data-action="move-session-up" data-session-id="${s.id}" ${sIdx === 0 ? 'disabled' : ''} aria-label="Move up">${icon('up')}</button>
            <button class="icon-btn" data-action="move-session-down" data-session-id="${s.id}" ${sIdx === total - 1 ? 'disabled' : ''} aria-label="Move down">${icon('down')}</button>
          </div>` : ''}
      </div>
      ${expanded ? `
        <hr class="divider">
        <label class="field-label" for="session-name-${s.id}">Session name</label>
        <input type="text" id="session-name-${s.id}" data-field="session-name" data-session-id="${s.id}" value="${escapeHtml(s.name)}">
        <div class="ex-list mt-3">
        ${s.exercises.map((ex, eIdx) => `
          <div class="ex-line-wrap">
            <button class="ex-line" data-action="edit-exercise" data-session-id="${s.id}" data-exercise-id="${ex.id}">
              <span class="ex-line-text">
                <span class="ex-line-name">${escapeHtml(ex.name) || '<span class="muted">Untitled</span>'}</span>
                ${ex.notes ? `<span class="muted ex-line-notes">${escapeHtml(ex.notes)}</span>` : ''}
              </span>
              <span class="ex-line-target">${escapeHtml(exerciseTarget(ex))}</span>
            </button>
            ${routineReorder ? `
              <div class="row reorder-inline">
                <button class="icon-btn" data-action="move-exercise-up" data-session-id="${s.id}" data-exercise-id="${ex.id}" ${eIdx === 0 ? 'disabled' : ''} aria-label="Move up">${icon('up')}</button>
                <button class="icon-btn" data-action="move-exercise-down" data-session-id="${s.id}" data-exercise-id="${ex.id}" ${eIdx === s.exercises.length - 1 ? 'disabled' : ''} aria-label="Move down">${icon('down')}</button>
              </div>` : ''}
          </div>
        `).join('')}
        </div>
        ${routineReorder ? '' : `
        <div class="row between mt-3">
          <button class="btn small" data-action="add-exercise" data-session-id="${s.id}">+ Add exercise</button>
          <button class="btn small ghost danger-text" data-action="delete-session" data-session-id="${s.id}">${icon('trash')} Delete session</button>
        </div>`}
      ` : ''}
    </div>
  `;
}

// ---------- Bottom sheet ----------
// One sheet at a time. Opening pushes a history entry so Android back closes it.
let sheet = null;          // { kind: 'menu' | 'templates' | 'import' | 'exercise', sessionId, exerciseId, isNew }
let sheetAnimate = false;  // slide in only on first open, not on re-renders
let routineReorder = false;

function openSheet(next) {
  if (!sheet) {
    sheetAnimate = true;
    history.pushState({ sheet: true }, '');
  }
  sheet = next;
  render();
  if (next.kind === 'pet') petLoopStart();
}

function closeSheet() {
  if (!sheet) return;
  if (history.state && history.state.sheet) history.back(); // popstate finishes the close
  else dismissSheet();
}

function dismissSheet() {
  if (!sheet) return;
  if (sheet.kind === 'exercise' && sheet.isNew) {
    const s = findSession(sheet.sessionId);
    const ex = s && s.exercises.find(x => x.id === sheet.exerciseId);
    if (ex && !ex.name.trim()) {
      s.exercises = s.exercises.filter(x => x !== ex);
      saveState();
    }
  }
  sheet = null;
  render();
}

window.addEventListener('popstate', () => { if (sheet) dismissSheet(); });

function renderSheet() {
  if (!sheet) return '';
  let body = '';
  switch (sheet.kind) {
    case 'menu': body = renderRoutineMenu(); break;
    case 'templates': body = `<h2>Use a template</h2><p class="muted">Adds that program's sessions. Nothing existing is deleted.</p><div class="mt-3">${renderTemplateRows()}</div>`; break;
    case 'import': body = `<h2>Import a routine</h2>${renderImportJsonForm()}`; break;
    case 'exercise': body = renderExerciseSheet(); break;
    case 'ai': body = renderAiSheet(); break;
    case 'pet': body = renderPetSheet(); break;
    case 'sport': body = renderSportSheet(); break;
    case 'measure': body = renderMeasureSheet(); break;
    case 'edit-entry': body = renderEditEntrySheet(); break;
    case 'rename-exercise': body = renderRenameSheet(); break;
  }
  const anim = sheetAnimate ? ' sheet-enter' : '';
  sheetAnimate = false;
  return `
    <div class="sheet-backdrop${anim}" data-action="close-sheet"></div>
    <div class="sheet${anim}" role="dialog" aria-modal="true">
      <div class="sheet-handle" aria-hidden="true"></div>
      ${body}
    </div>
  `;
}

function sheetItem(action, iconName, label, sub) {
  return `
    <button class="sheet-item" data-action="${action}">
      ${icon(iconName)}
      <span class="disclosure-text"><span>${label}</span>${sub ? `<span class="muted">${sub}</span>` : ''}</span>
    </button>
  `;
}

function renderRoutineMenu() {
  const hasExercises = state.routine.sessions.some(s => s.exercises.length);
  return `
    <p class="sheet-section">Add sessions</p>
    ${sheetItem('open-templates', 'grid', 'Use a template', ROUTINE_TEMPLATES.map(t => t.label).join(', '))}
    ${sheetItem('open-import', 'clipboard', 'Import a routine', 'Paste JSON someone sent you, or open a saved file.')}
    ${hasAiKey() ? `
      <p class="sheet-section">AI</p>
      ${hasExercises ? sheetItem('open-ai-adjust', 'sparkle', 'Adjust with AI', 'Describe a change. Kept exercises keep their history.') : ''}
      ${sheetItem('open-ai-create', 'sparkle', 'New routine with AI', 'Replaces this routine. Workout history is kept.')}
    ` : ''}
  `;
}

const PROGRESSION_FIELDS = ['startWeight', 'step', 'goalWeight'];

function hasProgression(ex) {
  return PROGRESSION_FIELDS.some(k => isNum(ex[k]));
}

function progressionInput(ex, ids, key, label, placeholder) {
  const v = isNum(ex[key]) ? ex[key] : '';
  return `
        <div class="grow">
          <label class="field-label" for="sheet-ex-${key}">${label} (${unitLabel()})</label>
          <input type="number" id="sheet-ex-${key}" min="0" step="0.5" inputmode="decimal" placeholder="${placeholder}"
            data-field="progression" data-key="${key}" ${ids} value="${escapeHtml(v)}">
        </div>`;
}

// ---------- Sports ----------
const pad2 = (n) => String(n).padStart(2, '0');
function toLocalInput(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function openSportSheet(entry) {
  const def = state.ui.lastSport || { sport: 'pickleball', intensity: 'casual', minutes: 60 };
  const f = entry
    ? { editId: entry.id, sport: entry.sport, name: entry.sport === 'other' ? entry.name : '', minutes: entry.minutes, intensity: entry.intensity, start: toLocalInput(new Date(entry.startedAt)), startTouched: true }
    : { editId: null, sport: def.sport, name: '', minutes: def.minutes, intensity: def.intensity, start: toLocalInput(new Date(Date.now() - def.minutes * 60000)), startTouched: false };
  openSheet({ kind: 'sport', form: f });
}

function sportDraftEntry(f) {
  return { sport: f.sport, intensity: f.intensity, minutes: Number(f.minutes) };
}

function sportKcalLine(f) {
  const est = Health.estimateActivity(sportDraftEntry(f), state.bodyweight, state.unit);
  return est ? `~${est.kcal} kcal active` : 'Add bodyweight in Settings to estimate calories';
}

function renderSportSheet() {
  const f = sheet.form;
  const chips = Object.entries(Health.SPORTS).map(([k, v]) =>
    `<button class="chip${f.sport === k ? ' active' : ''}" data-action="sport-pick" data-sport="${k}">${v.label}</button>`).join('');
  const seg = (k, label) => `<button class="${f.intensity === k ? 'active' : ''}" data-action="sport-intensity" data-intensity="${k}">${label}</button>`;
  return `
    <h2>${f.editId ? 'Edit sport session' : 'Log a sport'}</h2>
    <div class="chip-row mt-3">${chips}</div>
    ${f.sport === 'other' ? `<input type="text" class="mt-2" data-field="sport-name" placeholder="Sport name" value="${escapeHtml(f.name)}">` : ''}
    <div class="row mt-3">
      <div class="grow">
        <label class="field-label" for="sport-minutes">Minutes</label>
        <input type="number" id="sport-minutes" min="1" inputmode="numeric" data-field="sport-minutes" value="${escapeHtml(f.minutes)}">
      </div>
      <div class="grow">
        <label class="field-label">Intensity</label>
        <div class="tabs-toggle">${seg('casual', 'Casual')}${seg('match', 'Match')}</div>
      </div>
    </div>
    <label class="field-label mt-3" for="sport-start">Start</label>
    <input type="datetime-local" id="sport-start" data-field="sport-start" value="${escapeHtml(f.start)}">
    <p class="muted mt-3" id="sport-kcal">${sportKcalLine(f)}</p>
    <div class="row between mt-4">
      <button class="btn ghost" data-action="close-sheet">Cancel</button>
      <button class="btn primary" data-action="sport-save">Save</button>
    </div>
  `;
}

function saveSport() {
  const f = sheet.form;
  const minutes = Math.round(Number(f.minutes));
  const start = new Date(f.start);
  if (!(minutes > 0) || isNaN(start)) { showToast('Add minutes and a start time.'); return; }
  const name = f.sport === 'other' ? (f.name.trim() || 'Other') : Health.SPORTS[f.sport].label;
  const fields = {
    sport: f.sport, name, minutes, intensity: f.intensity,
    startedAt: start.toISOString(),
    date: new Date(start.getTime() + minutes * 60000).toISOString()
  };
  let entry;
  if (f.editId) {
    entry = state.activities.find(a => a.id === f.editId);
    if (!entry) return;
    if (entry.gh?.name && Health.isConnected()) Health.queueDelete(entry.gh.name);
    Object.assign(entry, fields);
    if (Health.isConnected()) entry.gh = { state: 'pending' }; else delete entry.gh;
  } else {
    entry = { id: uid(), ...fields };
    if (Health.isConnected()) entry.gh = { state: 'pending' };
    state.activities.unshift(entry);
  }
  state.activities.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  state.ui.lastSport = { sport: f.sport, intensity: f.intensity, minutes };
  saveState();
  closeSheet();
  showToast('Sport session saved.');
  if (Health.isConnected()) sendToHealth({ interactive: true });
}

// ---------- Edit a past workout ----------
function openEditEntry(entry) {
  const draft = entry.exercises.map(ex => ({
    exerciseId: ex.exerciseId,
    name: ex.name,
    sets: ex.sets.map(s => ({ reps: s.reps ?? '', weight: s.weight ?? '', completed: !!s.completed }))
  }));
  openSheet({ kind: 'edit-entry', entryId: entry.id, draft });
}

function renameCounts(oldKey, newKey) {
  let sessions = 0, routine = 0;
  for (const h of state.history) if (h.exercises.some(e => exerciseKey(e.name) === oldKey)) sessions++;
  for (const r of state.routine.sessions) routine += r.exercises.filter(e => exerciseKey(e.name) === oldKey).length;
  const draft = state.activeWorkoutDraft && state.activeWorkoutDraft.exercises.some(e => exerciseKey(e.name) === oldKey);
  return { sessions, routine, draft: !!draft };
}

function renameTarget() {
  const nv = String(sheet.value || '').trim();
  const nk = exerciseKey(nv);
  if (!nk) return null;
  const other = allKnownExerciseNames().find(n => exerciseKey(n) === nk && nk !== sheet.oldKey);
  return { name: other || nv, merge: !!other, same: nk === sheet.oldKey && nv === sheet.oldName };
}

function renderRenameSheet() {
  const t = renameTarget();
  const c = renameCounts(sheet.oldKey, t ? exerciseKey(t.name) : '');
  const label = t && t.merge ? `Merge into ${escapeHtml(t.name)}` : 'Rename';
  return `
    <h2>Rename ${escapeHtml(sheet.oldName)}</h2>
    <label class="field-label" for="rename-input">New name</label>
    <input type="text" id="rename-input" data-field="rename-value" value="${escapeHtml(sheet.value)}" maxlength="80" autocomplete="off">
    <p class="muted mt-2">${t && !t.same ? `Updates ${c.sessions} logged session${c.sessions === 1 ? '' : 's'} and ${c.routine} routine exercise${c.routine === 1 ? '' : 's'}${c.draft ? ', plus the workout in progress' : ''}.` : 'Type a new name.'}</p>
    <div class="row between mt-4">
      <button class="btn ghost" data-action="close-sheet">Cancel</button>
      <button class="btn primary" data-action="rename-save" ${t && !t.same ? '' : 'disabled'}>${label}</button>
    </div>
  `;
}

function saveRename() {
  const t = renameTarget();
  if (!t || t.same) return;
  const ok = (e) => exerciseKey(e.name) === sheet.oldKey;
  for (const h of state.history) for (const e of h.exercises) if (ok(e)) e.name = t.name;
  for (const r of state.routine.sessions) for (const e of r.exercises) if (ok(e)) e.name = t.name;
  if (state.activeWorkoutDraft) for (const e of state.activeWorkoutDraft.exercises) if (ok(e)) e.name = t.name;
  state.ui.historyExerciseFilter = t.name;
  saveState();
  closeSheet();
  showToast(t.merge ? `Merged into ${t.name}` : 'Renamed');
}

function renderEditEntrySheet() {
  const entry = state.history.find(h => h.id === sheet.entryId);
  if (!entry) return '';
  const noGhCopy = entry.gh?.state === 'done' && !entry.gh.name;
  return `
    <h2>Edit ${escapeHtml(entry.sessionName)}</h2>
    <p class="muted">${formatDate(entry.date)}</p>
    ${noGhCopy ? '<p class="muted mt-2">The Google Health copy won\'t update.</p>' : ''}
    ${sheet.draft.map((ex, ei) => `
      <h3 class="mt-3">${escapeHtml(ex.name)}</h3>
      ${ex.sets.map((s, si) => `
        <div class="row mt-2">
          <span class="set-num" style="width:24px">${si + 1}</span>
          <input type="number" class="grow" min="0" inputmode="numeric" placeholder="Reps" aria-label="Reps, set ${si + 1}" data-field="edit-reps" data-ei="${ei}" data-si="${si}" value="${escapeHtml(s.reps)}">
          <input type="number" class="grow" min="0" step="0.5" inputmode="decimal" placeholder="${unitLabel()}" aria-label="Weight, set ${si + 1}" data-field="edit-weight" data-ei="${ei}" data-si="${si}" value="${escapeHtml(s.weight)}">
          <input type="checkbox" class="set-check" aria-label="Done, set ${si + 1}" data-field="edit-done" data-ei="${ei}" data-si="${si}" ${s.completed ? 'checked' : ''}>
          <button class="icon-btn" data-action="edit-del-set" data-ei="${ei}" data-si="${si}" aria-label="Remove set ${si + 1}">${icon('trash')}</button>
        </div>
      `).join('')}
      <button class="btn small ghost mt-2" data-action="edit-add-set" data-ei="${ei}">${icon('plus')} Add set</button>
    `).join('')}
    <div class="row between mt-4">
      <button class="btn ghost" data-action="close-sheet">Cancel</button>
      <button class="btn primary" data-action="edit-save">Save</button>
    </div>
  `;
}

function saveEditEntry() {
  const entry = state.history.find(h => h.id === sheet.entryId);
  if (!entry) { closeSheet(); return; }
  const num = (v) => (v === '' || v == null || isNaN(Number(v))) ? null : Number(v);
  entry.exercises = sheet.draft.map(ex => ({
    exerciseId: ex.exerciseId,
    name: ex.name,
    sets: ex.sets.map(s => ({ reps: num(s.reps), weight: num(s.weight), completed: !!s.completed }))
  }));
  const resend = entry.gh?.state === 'done' && entry.gh.name && Health.isConnected();
  if (resend) {
    Health.queueDelete(entry.gh.name);
    entry.gh = { state: 'pending' };
  }
  saveState();
  closeSheet();
  showToast('Workout updated.');
  if (resend) sendToHealth({ interactive: true });
}

function renderSportCard(entry) {
  const expanded = state.ui.expandedHistoryIds.includes(entry.id);
  const est = Health.estimateActivity(entry, state.bodyweight, state.unit);
  return `
    <div class="card" id="h-${entry.id}">
      <button class="disclosure" data-action="toggle-history-expand" data-entry-id="${entry.id}" aria-expanded="${expanded}">
        <span class="disclosure-text">
          <h3>${escapeHtml(entry.name)}</h3>
          <span class="muted">${formatDate(entry.date)}</span>
          <span class="muted mono">${entry.minutes} min · ${entry.intensity === 'match' ? 'Match' : 'Casual'}${est ? ` · ~${est.kcal} kcal` : ''}</span>
        </span>
        ${icon('chevDown')}
      </button>
      ${expanded ? `
        <div class="history-detail">
          ${renderHealthEntryStatus(entry)}
          <div class="row between mt-3">
            <button class="btn small ghost" data-action="edit-activity" data-entry-id="${entry.id}">Edit</button>
            <button class="btn small ghost danger-text" data-action="delete-activity" data-entry-id="${entry.id}">${icon('trash')} Delete entry</button>
          </div>
        </div>` : ''}
    </div>`;
}

function renderExerciseSheet() {
  const s = findSession(sheet.sessionId);
  const ex = s && s.exercises.find(x => x.id === sheet.exerciseId);
  if (!ex) return '';
  const ids = `data-session-id="${s.id}" data-exercise-id="${ex.id}"`;
  return `
    <h2>${sheet.isNew ? 'New exercise' : 'Edit exercise'}</h2>
    <label class="field-label mt-3" for="sheet-ex-name">Name</label>
    <input type="text" id="sheet-ex-name" placeholder="e.g. Squat" data-field="exercise-name" ${ids} value="${escapeHtml(ex.name)}">
    <div class="row mt-3">
      <div class="grow">
        <label class="field-label" for="sheet-ex-sets">Sets</label>
        <input type="number" id="sheet-ex-sets" min="1" inputmode="numeric" data-field="target-sets" ${ids} value="${ex.targetSets}">
      </div>
      <div class="grow">
        <label class="field-label" for="sheet-ex-reps">Reps</label>
        <input type="text" id="sheet-ex-reps" inputmode="numeric" placeholder="e.g. 8-12" data-field="target-reps" ${ids} value="${escapeHtml(ex.targetReps)}">
      </div>
    </div>
    <label class="field-label mt-3" for="sheet-ex-notes">Notes</label>
    <input type="text" id="sheet-ex-notes" placeholder="Optional" data-field="exercise-notes" ${ids} value="${escapeHtml(ex.notes || '')}">
    <details class="progression mt-3"${hasProgression(ex) ? ' open' : ''}>
      <summary class="disclosure"><span class="grow">Progression <span class="muted">(optional)</span></span>${icon('chevDown')}</summary>
      <div class="row mt-2">
        ${progressionInput(ex, ids, 'startWeight', 'Start', '')}
        ${progressionInput(ex, ids, 'step', 'Step', String(weightIncrement()))}
        ${progressionInput(ex, ids, 'goalWeight', 'Goal', '')}
      </div>
      <p class="muted mt-2">Start is used until you log this exercise. Step 0 holds the weight.</p>
    </details>
    <div class="row between mt-4">
      <button class="btn ghost danger-text" data-action="delete-exercise" ${ids}>${icon('trash')} Delete</button>
      <button class="btn primary" data-action="close-sheet">Done</button>
    </div>
  `;
}

// ---------- Body measurements (cm) ----------
function todayLocalDate() {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function formatShortDate(ymd) {
  const d = new Date(ymd + 'T00:00:00');
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function measurementsAsc() {
  return state.measurements.filter(m => m && /^\d{4}-\d{2}-\d{2}$/.test(m.date)).slice().sort((a, b) => a.date.localeCompare(b.date));
}

function ratioOf(shoulder, waist) {
  return isNum(shoulder) && isNum(waist) && Number(waist) > 0 ? Number(shoulder) / Number(waist) : null;
}

function renderBodyView() {
  const asc = measurementsAsc();
  const add = `<button class="btn primary" data-action="open-measure">Add measurement</button>`;
  if (asc.length === 0) {
    return `<div class="empty-state"><p>No measurements yet.</p>
      <p>Tape at the navel after a relaxed breath out. Shoulders at the widest point of the delts, arms relaxed.</p>
      <div class="mt-3">${add}</div></div>`;
  }
  const withVal = (k) => asc.filter(m => isNum(m[k]));
  const lastWaist = withVal('waist').slice(-1)[0];
  const lastShoulder = withVal('shoulder').slice(-1)[0];
  const ratio = ratioOf(lastShoulder && lastShoulder.shoulder, lastWaist && lastWaist.waist);
  const rows = asc.map(m => ({ ...m, ratio: ratioOf(m.shoulder, m.waist) })).filter(r => r.ratio != null);
  const delta = (arr, fmt) => arr.length >= 2 ? fmt(arr[arr.length - 1] - arr[0]) : null;
  const sign = (v, d) => (v > 0 ? '+' : '') + v.toFixed(d);
  const ratioDelta = delta(rows.map(r => r.ratio), v => sign(v, 2));
  const waistVals = withVal('waist').map(m => Number(m.waist));
  const waistDelta = delta(waistVals, v => sign(v, 1) + ' cm');
  const shortDate = (m) => m ? formatShortDate(m.date) : '';
  return `
    <div class="card">
      <div class="stat-grid flat">
        <div class="stat"><span class="stat-value">${ratio != null ? ratio.toFixed(2) : '–'}</span><span class="stat-label">shoulder ÷ waist${ratioDelta ? ` (${ratioDelta} since first)` : ''}</span></div>
        <div class="stat"><span class="stat-value">${lastWaist ? Number(lastWaist.waist) : '–'}</span><span class="stat-label">waist cm${lastWaist ? ' · ' + shortDate(lastWaist) : ''}</span></div>
        <div class="stat"><span class="stat-value">${lastShoulder ? Number(lastShoulder.shoulder) : '–'}</span><span class="stat-label">shoulders cm${lastShoulder ? ' · ' + shortDate(lastShoulder) : ''}</span></div>
      </div>
      ${rows.length >= 2 ? `<p class="muted mt-2">Ratio trend</p>${sparkline(rows.map(r => r.ratio))}` : ''}
      ${waistVals.length >= 2 ? `<p class="muted mt-2">Waist trend${waistDelta ? ' (' + waistDelta + ' since first)' : ''}</p>${sparkline(waistVals)}` : ''}
    </div>
    <div class="row between mt-3"><h2>Entries</h2>${add}</div>
    ${asc.slice().reverse().map(m => {
      const r = ratioOf(m.shoulder, m.waist);
      const bits = [isNum(m.waist) ? `Waist ${Number(m.waist)} cm` : '', isNum(m.shoulder) ? `Shoulders ${Number(m.shoulder)} cm` : '', r != null ? `Ratio ${r.toFixed(2)}` : ''].filter(Boolean);
      return `
        <div class="card">
          <div class="row between">
            <p class="muted">${formatShortDate(m.date)}</p>
            <div class="row">
              <button class="btn small ghost" data-action="edit-measure" data-entry-id="${escapeHtml(m.id)}">Edit</button>
              <button class="btn small ghost danger-text" data-action="delete-measure" data-entry-id="${escapeHtml(m.id)}" aria-label="Delete measurement">${icon('trash')}</button>
            </div>
          </div>
          <p>${bits.join(' · ')}</p>
        </div>`;
    }).join('')}
  `;
}

function openMeasureSheet(entry) {
  const f = entry
    ? { editId: entry.id, date: entry.date, waist: entry.waist ?? '', shoulder: entry.shoulder ?? '' }
    : { editId: null, date: todayLocalDate(), waist: '', shoulder: '' };
  openSheet({ kind: 'measure', form: f });
}

function renderMeasureSheet() {
  const f = sheet.form;
  return `
    <h2>${f.editId ? 'Edit measurement' : 'Add measurement'}</h2>
    <label class="field-label mt-3" for="measure-date">Date</label>
    <input type="date" id="measure-date" data-field="measure-date" value="${escapeHtml(f.date)}">
    <div class="row mt-3">
      <div class="grow">
        <label class="field-label" for="measure-waist">Waist (cm)</label>
        <input type="number" id="measure-waist" min="0" step="0.1" inputmode="decimal" data-field="measure-waist" value="${escapeHtml(f.waist)}">
      </div>
      <div class="grow">
        <label class="field-label" for="measure-shoulder">Shoulders (cm)</label>
        <input type="number" id="measure-shoulder" min="0" step="0.1" inputmode="decimal" data-field="measure-shoulder" value="${escapeHtml(f.shoulder)}">
      </div>
    </div>
    <p class="muted mt-2">Fill in one or both. Saving on a date that already has an entry updates it.</p>
    <div class="row between mt-4">
      <button class="btn ghost" data-action="close-sheet">Cancel</button>
      <button class="btn primary" data-action="measure-save">Save</button>
    </div>
  `;
}

function saveMeasure() {
  const f = sheet.form;
  const num = (v) => { const n = parseFloat(v); return v !== '' && isFinite(n) && n > 0 ? Math.round(n * 10) / 10 : null; };
  const waist = num(f.waist), shoulder = num(f.shoulder);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) { showToast('Pick a date.'); return; }
  if (waist == null && shoulder == null) { showToast('Add a waist or shoulder reading.'); return; }
  let entry = f.editId ? state.measurements.find(m => m.id === f.editId) : null;
  // Merge into any other entry on the same date.
  const same = state.measurements.find(m => m.date === f.date && m !== entry);
  if (entry) {
    if (same) {
      same.waist = waist ?? same.waist ?? null;
      same.shoulder = shoulder ?? same.shoulder ?? null;
      state.measurements = state.measurements.filter(m => m !== entry);
    } else {
      Object.assign(entry, { date: f.date, waist, shoulder });
    }
  } else if (same) {
    if (waist != null) same.waist = waist;
    if (shoulder != null) same.shoulder = shoulder;
  } else {
    state.measurements.push({ id: uid(), date: f.date, waist, shoulder });
  }
  saveState();
  closeSheet();
  showToast('Measurement saved.');
}

// Month shown in the History calendar. Not persisted; resets to the current month.
let historyCalMonth = null;

function dayKeyOf(iso) {
  const d = new Date(iso);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function renderHistoryCalendar() {
  const now = new Date();
  if (!historyCalMonth) historyCalMonth = { y: now.getFullYear(), m: now.getMonth() };
  const { y, m } = historyCalMonth;
  const days = new Map();
  for (const e of [...state.history, ...state.activities]) {
    if (isNaN(new Date(e.date).getTime())) continue;
    const k = dayKeyOf(e.date);
    const d = days.get(k) || { lift: false, sport: false };
    if (e.sport) d.sport = true; else d.lift = true;
    days.set(k, d);
  }
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7;
  const total = new Date(y, m + 1, 0).getDate();
  const todayKey = dayKeyOf(now);
  let cells = '';
  for (let i = 0; i < lead; i++) cells += '<span class="cal-cell"></span>';
  let count = 0;
  for (let d = 1; d <= total; d++) {
    const k = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    const info = days.get(k);
    const cls = 'cal-cell' + (info ? (info.lift ? ' lift' : ' sport') : '') + (k === todayKey ? ' today' : '');
    if (info) count++;
    cells += info
      ? `<button class="${cls}" data-action="cal-day" data-day="${k}" aria-label="${k}, trained">${d}</button>`
      : `<span class="${cls}">${d}</span>`;
  }
  const label = first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const atNow = y === now.getFullYear() && m === now.getMonth();
  return `
    <div class="card cal">
      <div class="row between">
        <button class="icon-btn" data-action="cal-nav" data-dir="-1" aria-label="Previous month">${icon('chevDown')}</button>
        <button class="cal-title" data-action="cal-today" ${atNow ? 'disabled' : ''}>${label}</button>
        <button class="icon-btn" data-action="cal-nav" data-dir="1" aria-label="Next month">${icon('chevDown')}</button>
      </div>
      <div class="cal-grid">${['M','T','W','T','F','S','S'].map(x => `<span class="cal-dow">${x}</span>`).join('')}${cells}</div>
      <p class="muted cal-foot"><span><span class="mono">${count}</span> day${count === 1 ? '' : 's'} trained</span><span class="cal-key"><i class="lift"></i>Lift <i class="sport"></i>Sport</span></p>
    </div>`;
}

function renderHistoryTab() {
  const mode = state.ui.historyViewMode;
  const toggle = `
    <div class="tabs-toggle">
      <button class="${mode === 'sessions' ? 'active' : ''}" data-action="history-view" data-mode="sessions">By Session</button>
      <button class="${mode === 'exercise' ? 'active' : ''}" data-action="history-view" data-mode="exercise">By Exercise</button>
      <button class="${mode === 'body' ? 'active' : ''}" data-action="history-view" data-mode="body">Body</button>
    </div>
  `;

  if (mode === 'body') return `<div class="top-bar"><h1>History</h1><button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button></div>${toggle}${renderBodyView()}`;

  if (state.history.length === 0 && state.activities.length === 0) {
    return `<div class="top-bar"><h1>History</h1><button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button></div>${toggle}<div class="empty-state"><p>No sessions logged yet.</p><p>Finish a workout from the Train tab and it'll show up here.</p></div>`;
  }

  if (mode === 'exercise') {
    const names = allKnownExerciseNames();
    const fk = exerciseKey(state.ui.historyExerciseFilter);
    const selected = names.find(n => exerciseKey(n) === fk) || names[0] || '';
    const selKey = exerciseKey(selected);
    const metric = ['top', 'e1rm', 'volume'].includes(state.ui.historyMetric) ? state.ui.historyMetric : 'top';
    const prs = prsByEntry();
    const rows = [];
    // oldest first, so progression reads top-to-bottom
    for (let i = state.history.length - 1; i >= 0; i--) {
      const entry = state.history[i];
      const ex = entry.exercises.find(e => exerciseKey(e.name) === selKey);
      if (ex) rows.push({ date: entry.date, sets: ex.sets, top: topWeight(ex.sets), e1rm: e1rmOf(ex.sets), volume: volumeOf(ex.sets), pr: (prs.get(entry.id) || []).some(p => exerciseKey(p.name) === selKey) });
    }
    const tops = rows.map(r => r[metric === 'top' ? 'top' : metric]).filter(t => t != null);
    const metricLabel = metric === 'top' ? unitLabel() : metric === 'e1rm' ? `e1RM ${unitLabel()}` : `volume ${unitLabel()}`;
    const fmt = (v) => metric === 'volume' ? formatVolume(v) : v;
    return `
      <div class="top-bar"><h1>History</h1><button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button></div>
      ${toggle}
      <div class="card">
        <label class="field-label">Exercise</label>
        <select id="exercise-filter">
          ${names.map(n => `<option value="${escapeHtml(n)}" ${n === selected ? 'selected' : ''}>${escapeHtml(n)}</option>`).join('')}
        </select>
        ${selected ? '<button class="btn small ghost mt-2" data-action="rename-exercise">Rename</button>' : ''}
      </div>
      ${rows.length ? `
        <div class="tabs-toggle">
          <button class="${metric === 'top' ? 'active' : ''}" data-action="history-metric" data-metric="top">Top weight</button>
          <button class="${metric === 'e1rm' ? 'active' : ''}" data-action="history-metric" data-metric="e1rm">e1RM</button>
          <button class="${metric === 'volume' ? 'active' : ''}" data-action="history-metric" data-metric="volume">Volume</button>
        </div>` : ''}
      ${tops.length ? `
        <div class="card">
          <div class="stat-grid flat">
            <div class="stat"><span class="stat-value">${fmt(Math.max(...tops))}</span><span class="stat-label">best ${metricLabel}</span></div>
            <div class="stat"><span class="stat-value">${fmt(tops[tops.length - 1])}</span><span class="stat-label">latest ${metricLabel}</span></div>
            <div class="stat"><span class="stat-value">${rows.length}</span><span class="stat-label">sessions</span></div>
          </div>
          ${sparkline(tops)}
        </div>` : ''}
      ${rows.length && !tops.length ? '<p class="muted">Nothing to chart for this metric yet.</p>' : ''}
      ${rows.length === 0 ? '<p class="muted">No logged sets for this exercise yet.</p>' : rows.map(r => `
        <div class="card">
          <div class="row between"><p class="muted">${formatDate(r.date)}</p>${r.pr ? '<span class="pill success">PR</span>' : ''}</div>
          <p>${r.sets.map(s => `${escapeHtml(s.reps)}${s.weight != null && s.weight !== '' ? ' @ ' + escapeHtml(s.weight) + unitLabel() : ''}`).join(', ')}</p>
        </div>
      `).join('')}
    `;
  }

  const prs = prsByEntry();
  return `
    <div class="top-bar"><h1>History</h1><button class="icon-btn gear-btn" data-action="open-settings" aria-label="Settings">${icon('gear')}</button></div>
    ${toggle}
    ${renderHistoryCalendar()}
    ${[...state.history, ...state.activities].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).map(entry => {
      if (entry.sport) return renderSportCard(entry);
      const expanded = state.ui.expandedHistoryIds.includes(entry.id);
      const prCount = (prs.get(entry.id) || []).length;
      const { done } = entrySetCounts(entry);
      return `
      <div class="card" id="h-${entry.id}">
        <button class="disclosure" data-action="toggle-history-expand" data-entry-id="${entry.id}" aria-expanded="${expanded}">
          <span class="disclosure-text">
            <h3>${escapeHtml(entry.sessionName)}</h3>
            <span class="muted">${formatDate(entry.date)}</span>
            <span class="muted mono">${formatVolume(entryVolume(entry))} ${unitLabel()} volume · ${done} sets${kcalText(entry)}${prCount ? ` · <span class="up">${prCount} PR${prCount === 1 ? '' : 's'}</span>` : ''}</span>
          </span>
          ${icon('chevDown')}
        </button>
        ${expanded ? `
          <div class="history-detail">
            ${entry.exercises.map(ex => `
              <p><strong>${escapeHtml(ex.name)}:</strong> ${ex.sets.map(s => `${escapeHtml(s.reps)}${s.weight != null && s.weight !== '' ? '@' + escapeHtml(s.weight) + unitLabel() : ''}${s.completed ? '' : ' (skipped)'}`).join(', ')}</p>
            `).join('')}
            ${renderHealthEntryStatus(entry)}
            <div class="row mt-3">
              <button class="btn small ghost" data-action="edit-history-entry" data-entry-id="${entry.id}">Edit</button>
              <button class="btn small ghost danger-text" data-action="delete-history-entry" data-entry-id="${entry.id}">${icon('trash')} Delete entry</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
    }).join('')}
  `;
}

function renderSettingsTab() {
  return `
    <div class="top-bar settings-head">
      <button class="icon-btn" data-action="close-settings" aria-label="Back">${icon('back')}</button>
      <h1>Settings</h1>
    </div>
    <p class="set-label">Workout</p>
    <div class="card set-card">
      <label class="set-row"><span>Weight unit</span>
        <input type="text" data-field="unit" value="${escapeHtml(state.unit)}" maxlength="6"></label>
      <label class="set-row"><span>Rest timer <span class="muted">sec</span></span>
        <input type="number" min="0" step="5" data-field="rest-seconds" value="${escapeHtml(state.restSeconds)}"></label>
      <label class="set-row"><span>Rest as stopwatch <span class="muted">counts up</span></span>
        <input type="checkbox" class="set-check" data-field="rest-count-up"${state.restCountUp ? ' checked' : ''}></label>
      <label class="set-row"><span>Show ${PET_NAME} during rest</span>
        <input type="checkbox" class="set-check" data-field="pet-in-rest"${state.petInRest ? ' checked' : ''}></label>
      <label class="set-row"><span>Bodyweight <span class="muted">${unitLabel()}</span></span>
        <input type="number" inputmode="decimal" min="0" step="0.1" data-field="bodyweight" value="${escapeHtml(state.bodyweight)}" placeholder="–"></label>
    </div>
    <p class="set-note">Unit is a label only. Bodyweight feeds calorie estimates.</p>
    <p class="set-label">Connections</p>
    <div class="card set-card">
      ${renderHealthSettings()}
      ${renderAiSettings()}
    </div>
    <p class="set-note">Your Gemini key stays on this device. On the free tier Google may use prompts to improve its products.</p>
    <p class="set-label">Data</p>
    <div class="card set-card">
      <div class="set-row col"><span>Backup</span><span class="muted">Data lives only in this browser.</span>
        <span class="muted">Last backup: ${state.lastExportAt ? relativeDay(state.lastExportAt) : 'Never'}</span>
        ${storagePersisted === null ? '' : `<span class="muted">Storage: ${storagePersisted ? 'kept' : 'may be cleared by the browser'}</span>`}
        <div class="row set-pair">
          <button class="btn" data-action="export-data">Export</button>
          <button class="btn" data-action="import-data">Import</button>
        </div></div>
    </div>
    <p class="set-label">App</p>
    <div class="card set-card">
      ${renderShareRow()}
      ${renderInstallRow()}
    </div>
    <button class="btn ghost danger-text block mt-3" data-action="clear-all-data">Erase all data</button>
  `;
}

// ---------- Mutations ----------

function findSession(sessionId) {
  return state.routine.sessions.find(s => s.id === sessionId);
}

function handleStartSession(sessionId) {
  const s = findSession(sessionId);
  if (!s) return;
  if (s.exercises.length === 0) {
    showToast('Add exercises to this session first.');
    return;
  }
  stopRestTimerSilently();
  const draft = {
    sessionId: s.id,
    sessionName: s.name,
    startedAt: new Date().toISOString(),
    exercises: s.exercises.map(ex => {
      const prog = progressionFor(ex);
      const numSets = Number(ex.targetSets) || 1;
      const sets = [];
      for (let i = 0; i < numSets; i++) {
        const w = prog && prog.weights[i];
        sets.push({
          reps: parseRepsLow(ex.targetReps),
          weight: w != null ? String(w) : '',
          done: false
        });
      }
      return { exerciseId: ex.id, name: ex.name, targetSets: ex.targetSets, targetReps: ex.targetReps, notes: ex.notes || '', sets };
    })
  };
  state.activeWorkoutDraft = draft;
  saveState();
  render();
}

function handleFinishWorkout() {
  const draft = state.activeWorkoutDraft;
  if (!draft) return;
  stopRestTimerSilently();
  const entry = {
    id: uid(),
    sessionId: draft.sessionId,
    sessionName: draft.sessionName,
    startedAt: draft.startedAt,
    date: new Date().toISOString(),
    exercises: draft.exercises.map(ex => ({
      exerciseId: ex.exerciseId,
      name: ex.name,
      sets: ex.sets.map(s => ({
        reps: s.reps === '' ? null : Number(s.reps),
        weight: s.weight === '' ? null : Number(s.weight),
        completed: !!s.done
      }))
    }))
  };
  if (Health.isConnected()) entry.gh = { state: 'pending' };
  state.history.unshift(entry);
  state.activeWorkoutDraft = null;
  saveState();
  finishSummary = { entryId: entry.id };
  if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
  render();
  window.scrollTo(0, 0);
  if (entry.gh) sendToHealth({ interactive: true });
}

function handleCancelWorkout() {
  if (!confirm('Discard this workout? Nothing will be saved.')) return;
  stopRestTimerSilently();
  state.activeWorkoutDraft = null;
  saveState();
  render();
}

function exportData() {
  const stamp = new Date().toISOString().slice(0, 10);
  state.lastExportAt = new Date().toISOString();
  saveState();
  render();
  downloadJson(`beban-book-backup-${stamp}.json`, state);
}

function importDataFromFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || typeof parsed !== 'object' || !parsed.routine) {
        alert('That file doesn\'t look like a Gym Companion backup.');
        return;
      }
      if (!confirm('Import this backup? It will replace all data currently in this browser.')) return;
      const base = defaultState();
      state = {
        ...base,
        ...parsed,
        routine: { ...base.routine, ...(parsed.routine || {}) },
        activities: Array.isArray(parsed.activities) ? parsed.activities : [],
        measurements: Array.isArray(parsed.measurements) ? parsed.measurements : [],
        ui: { ...base.ui, ...(parsed.ui || {}) }
      };
      saveState();
      render();
      showToast('Backup imported.');
    } catch (e) {
      alert('Could not read that file as JSON.');
    }
  };
  reader.readAsText(file);
}

// Shared JSON uses short keys: start, step, goal. All optional.
const SHARED_PROGRESSION_KEYS = { start: 'startWeight', step: 'step', goal: 'goalWeight' };

function progressionFromShared(e) {
  const out = {};
  for (const [shared, key] of Object.entries(SHARED_PROGRESSION_KEYS)) {
    const v = e[shared] != null ? e[shared] : e[key];
    if (isNum(v) && Number(v) >= 0) out[key] = Number(v);
  }
  return out;
}

function progressionForSharing(e) {
  const out = {};
  for (const [shared, key] of Object.entries(SHARED_PROGRESSION_KEYS)) {
    if (isNum(e[key])) out[shared] = Number(e[key]);
  }
  return out;
}

function sessionsFromRoutineData(routineData) {
  return routineData.sessions.map(s => ({
    id: uid(),
    name: String(s.name || 'Untitled Session'),
    exercises: Array.isArray(s.exercises) ? s.exercises.map(e => ({
      id: uid(),
      name: String(e.name || ''),
      targetSets: Number(e.sets != null ? e.sets : e.targetSets) || 3,
      targetReps: String(e.reps != null ? e.reps : (e.targetReps != null ? e.targetReps : '10')),
      notes: e.notes ? String(e.notes) : '',
      ...progressionFromShared(e)
    })) : []
  }));
}

// Adds a routine's sessions to the current routine (never deletes existing ones).
function applyRoutineData(routineData, confirmMessage) {
  const newSessions = sessionsFromRoutineData(routineData);
  if (newSessions.length === 0) {
    alert('No sessions found.');
    return false;
  }
  const wasEmpty = state.routine.sessions.length === 0;
  const msg = confirmMessage || `Import ${newSessions.length} session(s) into your routine? Existing sessions are kept.`;
  if (!wasEmpty && !confirm(msg)) return false;
  state.routine.sessions.push(...newSessions);
  state.ui.expandedSessionIds.push(...newSessions.map(s => s.id));
  if (wasEmpty && routineData.name) state.routine.name = String(routineData.name);
  saveState();
  return true;
}

// Routine only, in the same shape the Paste JSON importer accepts. Excludes ids and workout history.
function routineForSharing() {
  return {
    name: state.routine.name,
    sessions: state.routine.sessions
      .filter(s => s.exercises.length)
      .map(s => ({
        name: s.name,
        exercises: s.exercises.map(e => ({
          name: e.name,
          sets: e.targetSets,
          reps: /^\d+$/.test(e.targetReps) ? Number(e.targetReps) : e.targetReps,
          ...(e.notes ? { notes: e.notes } : {}),
          ...progressionForSharing(e)
        }))
      }))
  };
}

function routineShareFilename() {
  const slug = state.routine.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'routine';
  return `beban-book-${slug}.json`;
}

function copyRoutineJson() {
  const text = JSON.stringify(routineForSharing(), null, 2);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast('Routine JSON copied.'))
      .catch(() => alert('Could not copy — your browser blocked clipboard access.'));
  } else {
    alert('Clipboard access isn\'t available here — use Download .json instead.');
  }
}

function importRoutineFromJsonText(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (e) {
    alert('That is not valid JSON.');
    return false;
  }
  const routineData = parsed && parsed.routine && Array.isArray(parsed.routine.sessions)
    ? parsed.routine
    : parsed;
  if (!routineData || !Array.isArray(routineData.sessions)) {
    alert('JSON must have a "sessions" array (each with a "name" and "exercises").');
    return false;
  }
  return applyRoutineData(routineData);
}

// ---------- AI routine builder (optional) ----------
// Uses the user's own Gemini key. The browser calls Gemini directly. Without a key none of this shows.
// The key has its own localStorage entry so backups and "Erase all data" never touch it.
const AI_KEY_STORE = 'ironlog.geminiKey';
const AI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';
// Tried in order. Falls back on 429, 5xx, network errors, timeouts and unparseable output.
const AI_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
const AI_TIMEOUT_MS = 60000;
const AI_MAX_SESSIONS = 7;
const AI_MAX_EXERCISES = 12;

const AI_SYSTEM_PROMPT = `You are a strength coach writing gym routines for the Beban Book app. Answer with JSON matching the schema.
- reply: one or two short sentences to the user. Say what you built or changed. If the goal is vague, ask one question here and still return your best routine.
- sessions: one per training day, in the order they should be trained. 1 to ${AI_MAX_SESSIONS} sessions, up to 10 exercises each.
- sets: 1 to 10. reps: text, such as "10", "8-12" or "30s".
- notes: optional. One short cue at most. Leave empty otherwise.
- Use common gym exercise names. When an exercise from the user's known list fits, use that exact name.
- Respect any schedule, equipment, time limit or injury the user states.
- When you are given an existing routine: copy the id of every session and exercise you keep, unchanged. Leave id empty for anything new. Change only what the user asks for.`;

const AI_SCHEMA = {
  type: 'OBJECT',
  properties: {
    reply: { type: 'STRING' },
    name: { type: 'STRING' },
    sessions: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          id: { type: 'STRING' },
          name: { type: 'STRING' },
          exercises: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                id: { type: 'STRING' },
                name: { type: 'STRING' },
                sets: { type: 'INTEGER' },
                reps: { type: 'STRING' },
                notes: { type: 'STRING' }
              },
              required: ['name', 'sets', 'reps']
            }
          }
        },
        required: ['name', 'exercises']
      }
    }
  },
  required: ['reply', 'name', 'sessions']
};

// { mode: 'create' | 'adjust', turns: [{ role, text, display }], draft, input, busy, error }. Not saved.
let aiChat = null;

function loadAiKey() {
  try { return localStorage.getItem(AI_KEY_STORE) || ''; } catch { return ''; }
}

function hasAiKey() {
  return !!loadAiKey();
}

function saveAiKey(key) {
  try {
    if (key) localStorage.setItem(AI_KEY_STORE, key);
    else localStorage.removeItem(AI_KEY_STORE);
  } catch { /* storage blocked */ }
}

function openAiChat(mode) {
  if (!aiChat || aiChat.mode !== mode) {
    aiChat = { mode, turns: [], draft: null, input: '', busy: false, error: '' };
  }
  openSheet({ kind: 'ai' });
}

// The current routine with ids, so the model can say which exercises it kept.
function routineForAi() {
  return {
    name: state.routine.name,
    sessions: state.routine.sessions.map(s => ({
      id: s.id,
      name: s.name,
      exercises: s.exercises.map(ex => ({
        id: ex.id, name: ex.name, sets: Number(ex.targetSets) || 3, reps: String(ex.targetReps || ''), notes: ex.notes || ''
      }))
    }))
  };
}

function aiFirstPrompt(mode, text) {
  const known = allKnownExerciseNames().slice(0, 80);
  const knownLine = known.length ? `\n\nExercises I already log (reuse these exact names when they fit): ${known.join(', ')}` : '';
  if (mode === 'adjust') {
    return `My current routine:\n${JSON.stringify(routineForAi())}\n\nChange it: ${text}${knownLine}`;
  }
  return `Build me a routine. My goal: ${text}${knownLine}`;
}

// Cleans the model's JSON into the draft shape. Throws when it is not a usable routine.
function parseAiRoutine(text) {
  const raw = JSON.parse(text);
  if (!raw || !Array.isArray(raw.sessions)) throw new Error('No sessions in the answer');
  const str = (v) => (v == null ? '' : String(v).trim());
  const sessions = raw.sessions.slice(0, AI_MAX_SESSIONS).map(s => ({
    id: str(s && s.id),
    name: str(s && s.name) || 'Session',
    exercises: (Array.isArray(s && s.exercises) ? s.exercises : [])
      .filter(e => e && str(e.name))
      .slice(0, AI_MAX_EXERCISES)
      .map(e => ({
        id: str(e.id),
        name: str(e.name),
        sets: Math.min(10, Math.max(1, Math.round(Number(e.sets)) || 3)),
        reps: str(e.reps) || '10',
        notes: str(e.notes)
      }))
  })).filter(s => s.exercises.length);
  if (!sessions.length) throw new Error('No exercises in the answer');
  return { reply: str(raw.reply), name: str(raw.name), sessions };
}

function geminiText(json) {
  const cand = json && json.candidates && json.candidates[0];
  if (!cand) {
    const reason = json && json.promptFeedback && json.promptFeedback.blockReason;
    throw new Error(reason ? `Blocked: ${reason}` : 'No answer returned');
  }
  const parts = (cand.content && cand.content.parts) || [];
  const text = parts.filter(p => typeof p.text === 'string' && !p.thought).map(p => p.text).join('');
  if (!text) throw new Error(`Empty answer (${cand.finishReason || 'unknown'})`);
  return text;
}

async function callGemini(contents) {
  const key = loadAiKey();
  let lastErr = new Error('No model available');
  for (const model of AI_MODELS) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), AI_TIMEOUT_MS);
    try {
      const res = await fetch(`${AI_ENDPOINT}/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: AI_SYSTEM_PROMPT }] },
          contents,
          generationConfig: { responseMimeType: 'application/json', responseSchema: AI_SCHEMA, temperature: 0.4 }
        }),
        signal: ctrl.signal
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const err = new Error((json && json.error && json.error.message) || `HTTP ${res.status}`);
        // Other 4xx (bad key, bad request) fail the same way on every model.
        if (res.status !== 429 && res.status < 500) err.stop = true;
        throw err;
      }
      const text = geminiText(json);
      return { text, routine: parseAiRoutine(text) };
    } catch (err) {
      if (err.stop) throw err;
      lastErr = err.name === 'AbortError' ? new Error('Timed out') : err;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

function aiErrorMessage(err) {
  const msg = (err && err.message) || 'Unknown error';
  if (err && err.stop && /api key|permission|unauthori[sz]ed/i.test(msg)) {
    return 'Gemini rejected your key. Check it in Settings.';
  }
  if (err && err.stop) return `Gemini refused the request: ${msg}`;
  return `Couldn't get a routine from Gemini (${msg}). Try again.`;
}

async function sendAiMessage() {
  const c = aiChat;
  const text = c ? c.input.trim() : '';
  if (!text || c.busy) return;
  const turns = [...c.turns, { role: 'user', text: c.turns.length ? text : aiFirstPrompt(c.mode, text), display: text }];
  c.busy = true;
  c.error = '';
  render();
  try {
    const { text: out, routine } = await callGemini(turns.map(t => ({ role: t.role, parts: [{ text: t.text }] })));
    c.turns = [...turns, { role: 'model', text: out, display: routine.reply || 'Here is a draft.' }];
    c.draft = routine;
    c.input = '';
  } catch (err) {
    c.error = aiErrorMessage(err);
  }
  c.busy = false;
  if (aiChat === c && sheet && sheet.kind === 'ai') render();
}

// Keeps the ids of sessions and exercises the model kept, so their history and PRs stay linked.
function sessionsFromAiDraft(draft, keepIds) {
  const oldSessions = new Map(state.routine.sessions.map(s => [s.id, s]));
  const oldExercises = new Map(state.routine.sessions.flatMap(s => s.exercises.map(ex => [ex.id, ex])));
  const used = new Set();
  const keep = (id, known) => {
    if (keepIds && id && known.has(id) && !used.has(id)) { used.add(id); return id; }
    return uid();
  };
  return draft.sessions.map(s => ({
    id: keep(s.id, oldSessions),
    name: s.name,
    exercises: s.exercises.map(e => {
      const id = keep(e.id, oldExercises);
      // A kept exercise also keeps fields the model never sees, such as start, step and goal weights.
      return { ...(oldExercises.get(id) || {}), id, name: e.name, targetSets: e.sets, targetReps: e.reps, notes: e.notes };
    })
  }));
}

function applyAiDraft() {
  const c = aiChat;
  if (!c || !c.draft) return;
  if (state.activeWorkoutDraft) {
    alert('Finish or cancel your current workout first.');
    return;
  }
  const adjust = c.mode === 'adjust';
  if (!adjust && state.routine.sessions.length &&
      !confirm('Replace your current routine with this one? Your workout history is kept.')) return;
  state.routine.sessions = sessionsFromAiDraft(c.draft, adjust);
  if (!adjust && c.draft.name) state.routine.name = c.draft.name;
  state.ui.expandedSessionIds = [];
  state.ui.activeTab = 'routine';
  saveState();
  aiChat = null;
  closeSheet();
  render();
  showToast(adjust ? 'Routine updated.' : 'Routine created.');
}

// Tags each drafted exercise against the current routine. Only used when adjusting.
function aiExerciseTag(e, oldById) {
  const old = e.id && oldById.get(e.id);
  if (!old) return 'New';
  const same = old.name === e.name && Number(old.targetSets) === e.sets &&
    String(old.targetReps) === e.reps && (old.notes || '') === e.notes;
  return same ? '' : 'Changed';
}

function renderAiPreview(c) {
  const d = c.draft;
  const adjust = c.mode === 'adjust';
  const oldById = new Map(state.routine.sessions.flatMap(s => s.exercises.map(ex => [ex.id, ex])));
  const keptIds = new Set(d.sessions.flatMap(s => s.exercises.map(e => e.id)));
  const removed = adjust ? [...oldById.values()].filter(ex => !keptIds.has(ex.id)) : [];
  return `
    <div class="ai-preview">
      <h3>${escapeHtml(adjust ? state.routine.name : (d.name || 'New routine'))}</h3>
      ${d.sessions.map(s => `
        <p class="ai-session">${escapeHtml(s.name)}</p>
        ${s.exercises.map(e => {
          const tag = adjust ? aiExerciseTag(e, oldById) : '';
          return `
          <div class="ai-ex">
            <span>${escapeHtml(e.name)}${tag ? ` <span class="ai-tag${tag === 'New' ? ' new' : ''}">${tag}</span>` : ''}</span>
            <span class="ex-line-target">${escapeHtml(e.sets + ' × ' + e.reps)}</span>
          </div>
          ${e.notes ? `<p class="muted ai-note">${escapeHtml(e.notes)}</p>` : ''}`;
        }).join('')}
      `).join('')}
      ${removed.length ? `<p class="muted mt-2">Removed: ${removed.map(ex => escapeHtml(ex.name)).join(', ')}</p>` : ''}
    </div>
  `;
}

function renderAiSheet() {
  const c = aiChat;
  if (!c) return '';
  const adjust = c.mode === 'adjust';
  const first = !c.turns.length;
  const placeholder = !first
    ? 'Refine it, e.g. "shorter sessions" or "swap squats, my knee hurts"'
    : adjust
      ? 'e.g. "add more back work" or "make it 3 days"'
      : 'e.g. 3 days a week, dumbbells at home, bigger arms, bad left knee';
  return `
    <h2>${adjust ? 'Adjust with AI' : 'Build with AI'}</h2>
    <p class="muted">${adjust
      ? 'Say what to change. Exercises you keep keep their history.'
      : 'Describe your goal, schedule, equipment and any injuries.'}</p>
    ${c.turns.length ? `<div class="ai-log">${c.turns.map(t => `
      <p class="ai-msg ${t.role}">${escapeHtml(t.display)}</p>`).join('')}</div>` : ''}
    ${c.draft ? renderAiPreview(c) : ''}
    ${c.error ? `<p class="ai-error mt-2">${escapeHtml(c.error)}</p>` : ''}
    <textarea id="ai-input" class="ai-input mt-3" rows="3" data-field="ai-input"
      placeholder="${escapeHtml(placeholder)}" ${c.busy ? 'disabled' : ''}>${escapeHtml(c.input)}</textarea>
    <div class="row mt-3">
      <button class="btn ${c.draft ? '' : 'primary '}grow" data-action="ai-send" ${c.busy ? 'disabled' : ''}>
        ${c.busy ? 'Thinking…' : first ? 'Suggest a routine' : 'Refine'}</button>
      ${c.draft ? `<button class="btn primary grow" data-action="ai-apply" ${c.busy ? 'disabled' : ''}>
        ${adjust ? 'Apply changes' : 'Use this routine'}</button>` : ''}
    </div>
  `;
}

// ---------- Google Health ----------
// The browser talks to Google Health directly. See health.js and the README.

let healthStatus = {}; // { busy, needsSignIn, error } for the latest send

function healthEntries() {
  return [...state.history, ...state.activities];
}

function entryEstimate(entry) {
  if (entry.sport) return Health.estimateActivity(entry, state.bodyweight, state.unit);
  return Health.estimate(entry, state.bodyweight, state.unit);
}

function kcalText(entry) {
  const est = entryEstimate(entry);
  return est ? ` · ~${est.kcal} kcal` : '';
}

// Tap handlers call this directly, so a needed sign-in popup is not blocked.
async function sendToHealth({ interactive = false } = {}) {
  if (!Health.isConnected() || healthStatus.busy) return;
  healthStatus = { busy: true };
  render();
  try {
    if (!Health.validToken()) {
      if (!interactive) { healthStatus = { needsSignIn: true }; return; }
      await Health.getToken();
    }
    healthStatus = await Health.sync({ entries: healthEntries(), weight: state.bodyweight, unit: state.unit, save: saveState });
  } catch (e) {
    healthStatus = { needsSignIn: true, error: e.message };
  } finally {
    healthStatus.busy = false;
    if (healthStatus.needsSignIn && !healthStatus.error && interactive) healthStatus.error = 'Google sign-in expired';
    render();
  }
}

async function connectHealth() {
  try {
    await Health.getToken();
    showToast('Connected to Google Health.');
  } catch (e) {
    showToast(e.message);
  }
  render();
}

let healthCheck = null; // { entryId, text } from the latest "Check in Google Health"

async function checkInHealth(entryId) {
  const entry = healthEntries().find(h => h.id === entryId);
  if (!entry) return;
  healthCheck = { entryId, text: 'Asking Google…' };
  render();
  try {
    if (!Health.validToken()) await Health.getToken();
    const points = await Health.check(entry);
    const start = Date.parse(entry.startedAt || entry.date);
    const mine = points.find(p => p.name === entry.gh?.name)
      || points.find(p => Math.abs(Date.parse(p.exercise?.interval?.startTime) - start) < 1000);
    if (mine) {
      if (!entry.gh?.name) { entry.gh = { state: 'done', name: mine.name }; saveState(); }
      const ex = mine.exercise || {};
      healthCheck = { entryId, text: `Google has it: ${ex.exerciseType || '?'}, ${ex.metricsSummary?.caloriesKcal ?? '?'} kcal, ${formatDate(ex.interval?.startTime)}. Look under Health → Exercise for that day.` };
    } else {
      healthCheck = { entryId, text: `Google has no session at this time (${points.length} other${points.length === 1 ? '' : 's'} nearby). Tap Resend.`, missing: true };
    }
  } catch (e) {
    healthCheck = { entryId, text: `Check failed: ${e.message}` };
  }
  render();
}

function healthStateLine(entry) {
  if (!Health.isConnected() || !entry.gh) return '';
  if (entry.gh.state === 'done') {
    const chk = healthCheck?.entryId === entry.id ? healthCheck : null;
    return `
      <p class="muted">${icon('check')} Sent to Google Health</p>
      ${chk ? `<p class="muted mt-2">${escapeHtml(chk.text)}</p>` : ''}
      <div class="row wrap mt-2">
        <button class="btn small" data-action="health-check" data-entry-id="${entry.id}">Check in Google Health</button>
        ${chk?.missing ? `<button class="btn small" data-action="health-resend" data-entry-id="${entry.id}">Resend</button>` : ''}
      </div>`;
  }
  if (healthStatus.busy) return '<p class="muted">Sending to Google Health…</p>';
  const why = entry.gh.state === 'failed' ? `Google rejected it: ${escapeHtml(entry.gh.error || 'unknown error')}`
    : healthStatus.error ? `Not sent yet: ${escapeHtml(healthStatus.error)}` : 'Not sent yet.';
  return `
    <p class="muted">${why}</p>
    <button class="btn small mt-2" data-action="health-send">Send to Google Health</button>`;
}

function renderHealthSummary(entry) {
  const est = entryEstimate(entry);
  const kcal = est
    ? `<p class="eyebrow">Calories burned</p>
       <p><strong>~${est.kcal} kcal</strong> <span class="muted">active, est. at ${est.met} MET over ${est.minutes} min</span></p>`
    : `<p class="muted">Add your bodyweight in Settings to estimate calories burned.</p>`;
  return `<div class="card">${kcal}${healthStateLine(entry) ? `<div class="mt-2">${healthStateLine(entry)}</div>` : ''}</div>`;
}

function renderHealthEntryStatus(entry) {
  if (!Health.isConnected()) return '';
  if (!entry.gh) return `<button class="btn small mt-2" data-action="health-send-past">Send unsent workouts to Google Health</button>`;
  return `<div class="mt-2">${healthStateLine(entry)}</div>`;
}

function renderHealthSettings() {
  const connected = Health.isConnected();
  const unsent = connected ? Health.unsent(healthEntries()).length : 0;
  const waiting = connected ? Health.waitingCount(healthEntries()) : 0;
  if (!connected) return `
    <div class="set-row"><span>Google Health <span class="muted block">Logs workouts with calories</span></span>
      <button class="btn small" data-action="health-connect">Connect</button></div>`;
  return `
    <div class="set-row col">
      <div class="row between"><span>Google Health <span class="muted block">Connected${waiting ? ` · ${waiting} waiting` : ''}</span></span>
        <button class="btn small ghost danger-text" data-action="health-disconnect">Disconnect</button></div>
      ${waiting || unsent ? `<div class="row wrap">
        ${waiting ? '<button class="btn small primary" data-action="health-send">Send now</button>' : ''}
        ${unsent ? `<button class="btn small" data-action="health-send-past">Send ${unsent} past</button>` : ''}
      </div>` : ''}
    </div>`;
}

function renderAiSettings() {
  const key = loadAiKey();
  if (key) return `
    <div class="set-row"><span>Gemini AI <span class="muted block">Key ··${escapeHtml(key.slice(-4))}</span></span>
      <span class="row"><button class="btn small" data-action="ai-key-test">Test</button>
      <button class="btn small ghost danger-text" data-action="ai-key-remove">Remove</button></span></div>`;
  return `
    <div class="set-row col"><span>Gemini AI <span class="muted block">Drafts routines from a goal. Needs your free key.</span></span>
      <div class="row">
        <input type="password" id="ai-key-input" autocomplete="off" spellcheck="false" placeholder="Paste key" aria-label="Gemini API key">
        <button class="btn small primary" data-action="ai-key-save">Save</button>
      </div>
      <a class="set-link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Get a free key at aistudio.google.com</a>
    </div>`;
}

async function testAiKey() {
  try {
    const res = await fetch(`${AI_ENDPOINT}/${encodeURIComponent(AI_MODELS[0])}`, { headers: { 'x-goog-api-key': loadAiKey() } });
    if (res.ok) { showToast('Key works.'); return; }
    const json = await res.json().catch(() => null);
    alert(`Gemini rejected the key: ${(json && json.error && json.error.message) || 'HTTP ' + res.status}`);
  } catch {
    alert('Could not reach Gemini. Check your connection.');
  }
}

function clearAllData() {
  if (!confirm('Erase ALL routines and history from this browser? This cannot be undone.')) return;
  if (!confirm('Really sure? This is permanent.')) return;
  stopRestTimerSilently();
  state = defaultState();
  saveState();
  render();
}

// ---------- Event delegation ----------

document.addEventListener('click', (e) => {
  const tabBtn = e.target.closest('.tab-btn');
  if (tabBtn) {
    state.ui.activeTab = tabBtn.dataset.tab;
    finishSummary = null;
    routineReorder = false;
    quickStartMode = 'templates';
    if (sheet) closeSheet();
    saveState();
    render();
    return;
  }

  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  const sessionId = target.dataset.sessionId;
  const exerciseId = target.dataset.exerciseId;
  const setIndex = target.dataset.setIndex != null ? Number(target.dataset.setIndex) : null;

  switch (action) {
    case 'start-session':
      handleStartSession(sessionId);
      break;
    case 'finish-workout':
      handleFinishWorkout();
      break;
    case 'update-app':
      window.location.reload();
      break;
    case 'open-pet':
      openSheet({ kind: 'pet' });
      break;
    case 'pet-tap':
      petTap();
      break;
    case 'install-app':
      handleInstall();
      break;
    case 'install-decline':
      handleDeclineInstall();
      break;
    case 'open-settings':
    case 'close-settings':
      if (action === 'open-settings') settingsFrom = state.ui.activeTab;
      state.ui.activeTab = action === 'open-settings' ? 'settings' : settingsFrom;
      saveState();
      render();
      window.scrollTo(0, 0);
      break;
    case 'share-app':
      handleShareApp();
      break;
    case 'cancel-workout':
      handleCancelWorkout();
      break;
    case 'dismiss-summary':
      finishSummary = null;
      render();
      break;
    case 'go-routine':
      state.ui.activeTab = 'routine';
      saveState();
      render();
      break;
    case 'build-own': {
      const s = { id: uid(), name: 'Session 1', exercises: [] };
      state.routine.sessions.push(s);
      state.ui.expandedSessionIds.push(s.id);
      state.ui.activeTab = 'routine';
      saveState();
      render();
      break;
    }
    case 'toggle-set-done': {
      const ex = state.activeWorkoutDraft.exercises.find(x => x.exerciseId === exerciseId);
      ex.sets[setIndex].done = !ex.sets[setIndex].done;
      const nowDone = ex.sets[setIndex].done;
      if (nowDone) justChecked = exerciseId + ':' + setIndex;
      saveState();
      if (nowDone) {
        startRestTimer();
        const w = Number(ex.sets[setIndex].weight);
        const prev = bestDoneWeight(ex.name);
        if (w > 0 && prev != null && w > prev) restState.pb = true;
      }
      render();
      break;
    }
    case 'add-set': {
      const ex = state.activeWorkoutDraft.exercises.find(x => x.exerciseId === exerciseId);
      const last = ex.sets[ex.sets.length - 1];
      ex.sets.push({ reps: last ? last.reps : parseRepsLow(ex.targetReps), weight: last ? last.weight : '', done: false });
      saveState();
      render();
      break;
    }
    case 'remove-set': {
      const ex = state.activeWorkoutDraft.exercises.find(x => x.exerciseId === exerciseId);
      if (ex.sets.length > 1) ex.sets.pop();
      saveState();
      render();
      break;
    }
    case 'rest-add15':
      adjustRestTimer(15);
      break;
    case 'rest-sub15':
      adjustRestTimer(-15);
      break;
    case 'rest-skip':
      skipRestTimer();
      break;
    case 'add-session': {
      const s = { id: uid(), name: `Session ${state.routine.sessions.length + 1}`, exercises: [] };
      state.routine.sessions.push(s);
      state.ui.expandedSessionIds.push(s.id);
      saveState();
      render();
      break;
    }
    case 'delete-session': {
      if (!confirm('Delete this session and its exercises?')) break;
      state.routine.sessions = state.routine.sessions.filter(s => s.id !== sessionId);
      saveState();
      render();
      break;
    }
    case 'move-session-up':
    case 'move-session-down': {
      const list = state.routine.sessions;
      const idx = list.findIndex(s => s.id === sessionId);
      const swapWith = action === 'move-session-up' ? idx - 1 : idx + 1;
      if (swapWith < 0 || swapWith >= list.length) break;
      [list[idx], list[swapWith]] = [list[swapWith], list[idx]];
      saveState();
      render();
      break;
    }
    case 'toggle-session-expand': {
      const i = state.ui.expandedSessionIds.indexOf(sessionId);
      if (i === -1) state.ui.expandedSessionIds.push(sessionId);
      else state.ui.expandedSessionIds.splice(i, 1);
      saveState();
      render();
      break;
    }
    case 'add-exercise': {
      const s = findSession(sessionId);
      const ex = { id: uid(), name: '', targetSets: 3, targetReps: '10', notes: '' };
      s.exercises.push(ex);
      saveState();
      openSheet({ kind: 'exercise', sessionId, exerciseId: ex.id, isNew: true, focusName: true });
      break;
    }
    case 'edit-exercise':
      openSheet({ kind: 'exercise', sessionId, exerciseId });
      break;
    case 'delete-exercise': {
      const s = findSession(sessionId);
      s.exercises = s.exercises.filter(ex => ex.id !== exerciseId);
      saveState();
      if (sheet) closeSheet();
      else render();
      break;
    }
    case 'close-sheet':
      closeSheet();
      break;
    case 'open-routine-menu':
      openSheet({ kind: 'menu' });
      break;
    case 'open-routine-file':
      document.getElementById('routine-file-input').click();
      break;
    case 'open-templates':
      openSheet({ kind: 'templates' });
      break;
    case 'open-import':
      openSheet({ kind: 'import' });
      break;
    case 'open-ai-create':
      openAiChat('create');
      break;
    case 'open-ai-adjust':
      openAiChat('adjust');
      break;
    case 'ai-send':
      sendAiMessage();
      break;
    case 'ai-apply':
      applyAiDraft();
      break;
    case 'ai-key-save': {
      const key = document.getElementById('ai-key-input').value.trim();
      if (!key) break;
      saveAiKey(key);
      render();
      testAiKey();
      break;
    }
    case 'ai-key-test':
      testAiKey();
      break;
    case 'ai-key-remove':
      if (!confirm('Remove your Gemini key from this browser?')) break;
      saveAiKey('');
      aiChat = null;
      render();
      break;
    case 'reorder-start':
      routineReorder = true;
      closeSheet();
      render();
      break;
    case 'reorder-done':
      routineReorder = false;
      render();
      break;
    case 'move-exercise-up':
    case 'move-exercise-down': {
      const s = findSession(sessionId);
      const idx = s.exercises.findIndex(ex => ex.id === exerciseId);
      const swapWith = action === 'move-exercise-up' ? idx - 1 : idx + 1;
      if (swapWith < 0 || swapWith >= s.exercises.length) break;
      [s.exercises[idx], s.exercises[swapWith]] = [s.exercises[swapWith], s.exercises[idx]];
      saveState();
      render();
      break;
    }
    case 'toggle-history-expand': {
      const entryId = target.dataset.entryId;
      const i = state.ui.expandedHistoryIds.indexOf(entryId);
      if (i === -1) state.ui.expandedHistoryIds.push(entryId);
      else state.ui.expandedHistoryIds.splice(i, 1);
      saveState();
      render();
      break;
    }
    case 'delete-history-entry': {
      const entryId = target.dataset.entryId;
      if (!confirm('Delete this logged session?')) break;
      const gone = state.history.find(h => h.id === entryId);
      state.history = state.history.filter(h => h.id !== entryId);
      saveState();
      if (gone?.gh?.name && Health.isConnected()) {
        Health.queueDelete(gone.gh.name);
        sendToHealth({ interactive: true });
      }
      render();
      break;
    }
    case 'edit-history-entry': {
      const h = state.history.find(x => x.id === target.dataset.entryId);
      if (h) openEditEntry(h);
      break;
    }
    case 'edit-add-set': {
      const ex = sheet && sheet.draft[Number(target.dataset.ei)];
      if (ex) { const last = ex.sets[ex.sets.length - 1]; ex.sets.push({ reps: last ? last.reps : '', weight: last ? last.weight : '', completed: true }); render(); }
      break;
    }
    case 'edit-del-set': {
      const ex = sheet && sheet.draft[Number(target.dataset.ei)];
      if (ex) { ex.sets.splice(Number(target.dataset.si), 1); render(); }
      break;
    }
    case 'edit-save':
      if (sheet && sheet.kind === 'edit-entry') saveEditEntry();
      break;
    case 'open-sport':
      openSportSheet();
      break;
    case 'edit-activity': {
      const a = state.activities.find(x => x.id === target.dataset.entryId);
      if (a) openSportSheet(a);
      break;
    }
    case 'delete-activity': {
      const entryId = target.dataset.entryId;
      if (!confirm('Delete this sport session?')) break;
      const gone = state.activities.find(a => a.id === entryId);
      state.activities = state.activities.filter(a => a.id !== entryId);
      saveState();
      if (gone?.gh?.name && Health.isConnected()) {
        Health.queueDelete(gone.gh.name);
        sendToHealth({ interactive: true });
      }
      render();
      break;
    }
    case 'sport-pick':
      sheet.form.sport = target.dataset.sport;
      render();
      break;
    case 'sport-intensity':
      sheet.form.intensity = target.dataset.intensity;
      render();
      break;
    case 'sport-save':
      saveSport();
      break;
    case 'open-measure':
      openMeasureSheet();
      break;
    case 'edit-measure': {
      const m = state.measurements.find(x => x.id === target.dataset.entryId);
      if (m) openMeasureSheet(m);
      break;
    }
    case 'delete-measure':
      if (!confirm('Delete this measurement?')) break;
      state.measurements = state.measurements.filter(m => m.id !== target.dataset.entryId);
      saveState();
      render();
      break;
    case 'measure-save':
      saveMeasure();
      break;
    case 'history-metric':
      state.ui.historyMetric = target.dataset.metric;
      saveState();
      render();
      break;
    case 'rename-exercise': {
      const names = allKnownExerciseNames();
      const k = exerciseKey(state.ui.historyExerciseFilter);
      const cur = names.find(n => exerciseKey(n) === k) || names[0];
      if (cur) openSheet({ kind: 'rename-exercise', oldName: cur, oldKey: exerciseKey(cur), value: cur });
      break;
    }
    case 'rename-save':
      if (sheet && sheet.kind === 'rename-exercise') saveRename();
      break;
    case 'cal-nav': {
      const d = new Date(historyCalMonth.y, historyCalMonth.m + Number(target.dataset.dir), 1);
      historyCalMonth = { y: d.getFullYear(), m: d.getMonth() };
      render();
      break;
    }
    case 'cal-today':
      historyCalMonth = null;
      render();
      break;
    case 'cal-day': {
      const hit = [...state.history, ...state.activities].filter(e => dayKeyOf(e.date) === target.dataset.day);
      if (!hit.length) break;
      for (const e of hit) if (!state.ui.expandedHistoryIds.includes(e.id)) state.ui.expandedHistoryIds.push(e.id);
      saveState();
      render();
      const el = document.getElementById('h-' + hit[0].id);
      if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
      break;
    }
    case 'history-view': {
      state.ui.historyViewMode = target.dataset.mode;
      saveState();
      render();
      break;
    }
    case 'health-connect':
      connectHealth();
      break;
    case 'health-disconnect':
      if (!confirm('Disconnect Google Health? Workouts already sent stay there.')) break;
      Health.disconnect();
      healthStatus = {};
      render();
      break;
    case 'health-send':
      sendToHealth({ interactive: true });
      break;
    case 'health-check':
      checkInHealth(target.dataset.entryId);
      break;
    case 'health-resend': {
      const entry = healthEntries().find(h => h.id === target.dataset.entryId);
      if (!entry) break;
      entry.gh = { state: 'pending' };
      healthCheck = null;
      saveState();
      sendToHealth({ interactive: true });
      break;
    }
    case 'health-send-past': {
      const list = Health.unsent(healthEntries());
      if (!list.length) { showToast('Nothing to send.'); break; }
      list.forEach(h => { h.gh = { state: 'pending' }; });
      saveState();
      sendToHealth({ interactive: true });
      break;
    }
    case 'export-data':
      exportData();
      break;
    case 'backup-later':
      state.ui.backupSnoozeUntil = new Date(Date.now() + BACKUP_SNOOZE_DAYS * 86400000).toISOString();
      saveState();
      render();
      break;
    case 'import-data':
      document.getElementById('import-file-input').click();
      break;
    case 'clear-all-data':
      clearAllData();
      break;
    case 'toggle-template-preview':
      previewTemplateKey = previewTemplateKey === target.dataset.template ? null : target.dataset.template;
      render();
      break;
    case 'quickstart-tab':
      quickStartMode = target.dataset.mode;
      render();
      break;
    case 'import-routine-json': {
      const text = document.getElementById('import-json-textarea').value;
      if (importRoutineFromJsonText(text)) {
        if (sheet) closeSheet();
        render();
        showToast('Routine imported.');
      }
      break;
    }
    case 'share-routine':
      closeSheet();
      if (navigator.share) {
        navigator.share({ title: state.routine.name, text: JSON.stringify(routineForSharing(), null, 2) })
          .catch(err => { if (err && err.name !== 'AbortError') copyRoutineJson(); });
      } else {
        copyRoutineJson();
      }
      break;
    case 'download-routine':
      closeSheet();
      downloadJson(routineShareFilename(), routineForSharing());
      break;
    case 'download-sample-routine':
      downloadJson('beban-book-sample-routine.json', SAMPLE_ROUTINE);
      break;
    case 'copy-sample-routine': {
      const text = JSON.stringify(SAMPLE_ROUTINE, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast('Sample JSON copied.'))
          .catch(() => alert('Could not copy — your browser blocked clipboard access.'));
      } else {
        alert('Clipboard access isn\'t available here — use Download sample instead.');
      }
      break;
    }
    case 'use-template': {
      const tpl = ROUTINE_TEMPLATES.find(t => t.key === target.dataset.template);
      if (!tpl) break;
      const msg = `Add "${tpl.label}" (${tpl.data.sessions.length} session${tpl.data.sessions.length === 1 ? "" : "s"}) to your routine? Existing sessions are kept.`;
      if (applyRoutineData(tpl.data, msg)) {
        if (sheet) closeSheet();
        render();
        showToast(`${tpl.label} added.`);
      }
      break;
    }
  }
});

document.addEventListener('input', (e) => {
  const field = e.target.dataset.field;
  if (!field) return;
  const sessionId = e.target.dataset.sessionId;
  const exerciseId = e.target.dataset.exerciseId;
  const setIndex = e.target.dataset.setIndex != null ? Number(e.target.dataset.setIndex) : null;

  if (field === 'rename-value') {
    if (sheet && sheet.kind === 'rename-exercise') {
      sheet.value = e.target.value;
      const t = renameTarget();
      const btn = document.querySelector('[data-action="rename-save"]');
      if (btn) { btn.disabled = !t || t.same; btn.textContent = t && t.merge ? `Merge into ${t.name}` : 'Rename'; }
      const c = renameCounts(sheet.oldKey, '');
      const note = document.querySelector('.sheet p.muted');
      if (note) note.textContent = t && !t.same ? `Updates ${c.sessions} logged session${c.sessions === 1 ? '' : 's'} and ${c.routine} routine exercise${c.routine === 1 ? '' : 's'}${c.draft ? ', plus the workout in progress' : ''}.` : 'Type a new name.';
    }
    return;
  }
  if (field.startsWith('edit-')) {
    const st = sheet && sheet.kind === 'edit-entry' && sheet.draft[Number(e.target.dataset.ei)]?.sets[Number(e.target.dataset.si)];
    if (!st) return;
    if (field === 'edit-reps') st.reps = e.target.value;
    if (field === 'edit-weight') st.weight = e.target.value;
    if (field === 'edit-done') st.completed = e.target.checked;
    return;
  }

  if (field.startsWith('measure-')) {
    const f = sheet && sheet.kind === 'measure' && sheet.form;
    if (f) f[field.slice(8)] = e.target.value;
    return;
  }

  if (field.startsWith('sport-')) {
    const f = sheet && sheet.form;
    if (!f) return;
    if (field === 'sport-name') f.name = e.target.value;
    if (field === 'sport-start') { f.start = e.target.value; f.startTouched = true; }
    if (field === 'sport-minutes') {
      f.minutes = e.target.value;
      const m = Number(f.minutes);
      // Until the start is edited by hand, keep it at "now minus minutes".
      if (!f.startTouched && m > 0) {
        f.start = toLocalInput(new Date(Date.now() - m * 60000));
        const st = document.getElementById('sport-start');
        if (st) st.value = f.start;
      }
    }
    const k = document.getElementById('sport-kcal');
    if (k) k.textContent = sportKcalLine(f);
    return;
  }

  switch (field) {
    case 'routine-name':
      state.routine.name = e.target.value;
      saveState();
      break;
    case 'session-name': {
      const s = findSession(sessionId);
      s.name = e.target.value;
      const title = document.querySelector(`[data-session-title="${sessionId}"]`);
      if (title) title.textContent = s.name || 'Untitled session';
      saveState();
      break;
    }
    case 'exercise-name': {
      const s = findSession(sessionId);
      const ex = s.exercises.find(x => x.id === exerciseId);
      ex.name = e.target.value;
      saveState();
      break;
    }
    case 'exercise-notes': {
      const s = findSession(sessionId);
      const ex = s.exercises.find(x => x.id === exerciseId);
      ex.notes = e.target.value;
      saveState();
      break;
    }
    case 'target-sets': {
      const s = findSession(sessionId);
      const ex = s.exercises.find(x => x.id === exerciseId);
      ex.targetSets = e.target.value === '' ? '' : Number(e.target.value);
      saveState();
      break;
    }
    case 'target-reps': {
      const s = findSession(sessionId);
      const ex = s.exercises.find(x => x.id === exerciseId);
      ex.targetReps = e.target.value;
      saveState();
      break;
    }
    case 'progression': {
      const s = findSession(sessionId);
      const ex = s.exercises.find(x => x.id === exerciseId);
      const key = e.target.dataset.key;
      if (!PROGRESSION_FIELDS.includes(key)) break;
      if (isNum(e.target.value)) ex[key] = Number(e.target.value);
      else delete ex[key];
      saveState();
      break;
    }
    case 'set-reps': {
      const ex = state.activeWorkoutDraft.exercises.find(x => x.exerciseId === exerciseId);
      ex.sets[setIndex].reps = e.target.value;
      saveState();
      break;
    }
    case 'set-weight': {
      const ex = state.activeWorkoutDraft.exercises.find(x => x.exerciseId === exerciseId);
      ex.sets[setIndex].weight = e.target.value;
      saveState();
      break;
    }
    case 'unit':
      state.unit = e.target.value;
      saveState();
      break;
    case 'rest-count-up':
      state.restCountUp = e.target.checked;
      saveState();
      break;
    case 'pet-in-rest':
      state.petInRest = e.target.checked;
      saveState();
      break;
    case 'rest-seconds':
      state.restSeconds = e.target.value === '' ? '' : Number(e.target.value);
      saveState();
      break;
    case 'bodyweight':
      state.bodyweight = e.target.value === '' ? '' : Number(e.target.value);
      saveState();
      break;
    case 'ai-input':
      if (aiChat) aiChat.input = e.target.value;
      break;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet) closeSheet();
  else if (e.key === 'Enter' && e.target.classList.contains('title-input')) e.target.blur();
});

// Changes that should trigger a full re-render (blur/change rather than every keystroke)
document.addEventListener('change', (e) => {
  if (e.target.id === 'exercise-filter') {
    state.ui.historyExerciseFilter = e.target.value;
    saveState();
    render();
    return;
  }
  if (e.target.id === 'routine-file-input' && e.target.files[0]) {
    e.target.files[0].text().then(text => {
      if (importRoutineFromJsonText(text)) {
        if (sheet) closeSheet();
        render();
        showToast('Routine imported.');
      }
    });
    e.target.value = '';
    return;
  }
  if (e.target.id === 'import-file-input' && e.target.files[0]) {
    importDataFromFile(e.target.files[0]);
    e.target.value = '';
    return;
  }
  const field = e.target.dataset.field;
  // The exercise sheet stays open while editing. The list behind it re-renders on close.
  if (sheet && sheet.kind === 'exercise') return;
  if (field === 'target-sets' || field === 'target-reps' || field === 'unit' || field === 'rest-seconds' ||
      field === 'session-name' || field === 'exercise-name' || field === 'routine-name' || field === 'exercise-notes') {
    render();
  }
});

// ---------- Init ----------

render();

// Connected phones load Google sign-in early, so Finish can open its popup at once.
if (Health.isConnected()) {
  Health.preload().catch(() => {});
  if (Health.validToken() && Health.waitingCount(healthEntries())) sendToHealth();
}

// ---------- Updates ----------
// A new deploy ships a new sw.js. It installs, takes over at once and fires
// controllerchange. The open page still runs the old code, so offer a reload
// instead of reloading mid-workout. The installed app can sit in the background
// for days, so also check when it comes back to the foreground.
const UPDATE_CHECK_MS = 30 * 60 * 1000;
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  // The first install also fires controllerchange. That is not an update.
  let hadController = !!sw.controller;
  sw.addEventListener('controllerchange', () => {
    if (hadController) { updateReady = true; render(); }
    hadController = true;
  });

  window.addEventListener('load', () => {
    sw.register('sw.js').then((reg) => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
      setInterval(check, UPDATE_CHECK_MS);
    }).catch(() => {});
  });
}
