'use strict';
/* SI: private self-improvement app. All data lives in localStorage on this device. */

const CATS = ['Physique', 'Money', 'Social', 'Knowledge', 'Looks', 'Routines', 'General'];
const CATCOL = { Physique: '#ff7a59', Money: '#6ee7a8', Social: '#6fb5ff', Knowledge: '#b794f6', Looks: '#ff8fc7', Routines: '#5eead4', General: '#d8d8d2' };
const CATICON = {
  Physique: '<svg viewBox="0 0 24 24"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>',
  Money: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.4c-.6-.9-1.6-1.3-2.8-1.3-1.5 0-2.6.7-2.6 1.9 0 2.7 5.6 1.3 5.6 3.9 0 1.2-1.1 2-2.9 2-1.3 0-2.4-.5-3-1.5M12 6.5v1.6M12 15.9v1.6"/></svg>',
  Social: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.6a3 3 0 0 1 0 5.8M18 14.2c1.8.7 3 2.3 3 4.8"/></svg>',
  Knowledge: '<svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13.5"/></svg>',
  Routines: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/></svg>',
  General: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/></svg>',
  Looks: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
};
const MILESTONES = [7, 30, 100, 200, 365];
const KEY = 'si-data-v1';
const DOW = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DOW_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// every question belongs to a group: 'Day' (general) or one of the five categories
const GROUPS = ['Day', ...CATS];
const REFLECTION = [
  { id: 'mood', cat: 'Day', label: 'Mood', q: 'How is your mood today?', type: 'emoji' },
  { id: 'energy', cat: 'Day', label: 'Energy', q: 'How was your energy?', type: 'emoji' },
  { id: 'sleep', cat: 'Day', label: 'Sleep', q: 'How did you sleep last night?', type: 'abc', opts: ['Great (7h or more)', 'Okay (5 to 7h)', 'Bad (under 5h)'] },
  { id: 'calm', cat: 'Day', label: 'Calm', q: 'How calm and relaxed did you feel?', type: 'emoji' },
  { id: 'motivation', cat: 'Day', label: 'Motivation', q: 'How motivated were you today?', type: 'slider', lo: 'No drive', hi: 'Unstoppable' },
  { id: 'satisfaction', cat: 'Day', label: 'Satisfaction', q: 'How satisfied are you with your day overall?', type: 'slider', lo: 'Not at all', hi: 'Very' },
  { id: 'body', cat: 'Physique', label: 'Body feeling', q: 'How does your body feel (soreness, health)?', type: 'slider', lo: 'Bad', hi: 'Great' },
  { id: 'training', cat: 'Physique', label: 'Activity', q: 'How was your physical activity today?', type: 'abc', opts: ['Strong session', 'Light movement', 'Almost none'] },
  { id: 'diet', cat: 'Physique', label: 'Diet', q: 'How did you eat today?', type: 'abc', opts: ['Healthy', 'Okay', 'Poor'] },
  { id: 'moneywork', cat: 'Money', label: 'Income work', q: 'How productive were you on making money?', type: 'slider', lo: 'Not at all', hi: 'Very productive' },
  { id: 'spend', cat: 'Money', label: 'Spending', q: 'How was your spending today?', type: 'abc', opts: ['On plan', 'A few extras', 'Overspent'] },
  { id: 'moneyconf', cat: 'Money', label: 'Money outlook', q: 'How confident do you feel about your money progress?', type: 'slider', lo: 'Worried', hi: 'Confident' },
  { id: 'social', cat: 'Social', label: 'Connection', q: 'How did you feel around people?', type: 'abc', opts: ['Connected', 'Neutral', 'Withdrawn'] },
  { id: 'convo', cat: 'Social', label: 'Conversations', q: 'How good were your conversations today?', type: 'slider', lo: 'Awkward', hi: 'Great' },
  { id: 'reach', cat: 'Social', label: 'Reaching out', q: 'Did you reach out to or help someone?', type: 'abc', opts: ['Yes, more than once', 'Once', 'No'] },
  { id: 'learn', cat: 'Knowledge', label: 'Learning', q: 'How much did you learn today?', type: 'slider', lo: 'Nothing', hi: 'A lot' },
  { id: 'focus', cat: 'Knowledge', label: 'Focus', q: 'How was your focus?', type: 'abc', opts: ['Sharp', 'Average', 'Scattered'] },
  { id: 'deep', cat: 'Knowledge', label: 'Deep work', q: 'How much deep work did you do?', type: 'abc', opts: ['2 hours or more', 'Under 2 hours', 'None'] },
  { id: 'lookconf', cat: 'Looks', label: 'Confidence', q: 'How confident did you feel about how you looked?', type: 'slider', lo: 'Not at all', hi: 'Very' },
  { id: 'groom', cat: 'Looks', label: 'Care routine', q: 'Did you do your grooming and skincare routine?', type: 'abc', opts: ['Fully', 'Partly', 'Skipped'] },
  { id: 'posture', cat: 'Looks', label: 'Posture', q: 'How was your posture and body language?', type: 'abc', opts: ['Strong', 'Okay', 'Slouched'] },
];
const EMOJI = ['😞', '😕', '😐', '🙂', '😄'];

/* ---------- state ---------- */
const defaults = () => ({
  habits: [], logs: {}, rests: {},
  sick: { periods: [] }, // sick mode: [{ from, to }], to = null while it is still on
  water: { goal: 2500, quick: [150, 250, 500], glass: 250, flask: 1000, log: {}, hist: {} },
  goals: [], reflections: {}, celebrated: {},
  settings: { pin: null, dayStart: 0, sound: true, haptics: true, lockAfter: 30, lastExport: null },
  income: { goal: 1000, sources: [] },
  subs: [],
  nutrition: { goal: { kcal: 3250, protein: 145 }, logs: {}, supps: [], supplog: {} },
  wheel: { vals: { Day: 5, Physique: 5, Money: 5, Social: 5, Knowledge: 5, Looks: 5 }, log: [], snaps: [] },
  lifts: {}, // gym weights: { 'dayIndex:exercise name': { 'YYYY-MM-DD': kg } }
});
let S = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return merge(JSON.parse(raw));
  } catch (e) { /* storage blocked: start empty */ }
  return defaults();
}
// fill in anything an older save is missing, one level deep
function merge(data) {
  const d = defaults();
  for (const k in d) {
    if (data[k] === undefined) continue;
    d[k] = d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) ? Object.assign(d[k], data[k]) : data[k];
  }
  return d;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 10);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
// a "day" can start later than midnight (setting), so late-night logging still counts for the day before
const today = () => { const d = new Date(); d.setHours(d.getHours() - (S.settings.dayStart || 0)); return fmt(d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return fmt(d); };
const dowMon = s => (parse(s).getDay() + 6) % 7; // Mon = 0
const weekStart = s => addDays(s, -dowMon(s));
const buzz = (n = 12) => { if (!S.settings.haptics) return; try { navigator.vibrate && navigator.vibrate(n); } catch (e) { /* unsupported on iOS */ } };

let audioCtx;
function tone(freq = 660, dur = .12, vol = .05) {
  if (!S.settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) { /* audio unavailable */ }
}

/* ---------- habit logic ---------- */
const isWeekly = h => h.period === 'week';
const habitActive = (h, d) => d >= h.created && (!h.archived || d < h.archived);
// daily habits are due on their weekdays; weekly habits can be logged on any day of the week
const habitDue = (h, d) => habitActive(h, d) && (isWeekly(h) || !h.days || h.days.includes(dowMon(d)));
const isFuture = d => d > today();
// sick mode freezes streaks: sick days are skipped, they neither build nor break a run
const isSick = d => S.sick.periods.some(p => d >= p.from && (!p.to || d <= p.to));
const sickNow = () => S.sick.periods.some(p => !p.to);
const weekSick = d => weekDays(d).some(isSick);
const isRest = (h, d) => (S.rests[d] || []).includes(h.id);
const value = (h, d) => (S.logs[d] && S.logs[d][h.id]) || 0;
const isMax = h => h.type === 'num' && h.mode === 'max';
const isOver = (h, d) => isMax(h) && value(h, d) > h.target;
const isDone = (h, d) => isWeekly(h) ? value(h, d) > 0 : h.type === 'num' ? (isMax(h) ? value(h, d) > 0 && value(h, d) <= h.target : value(h, d) >= h.target) : value(h, d) >= 1;
const hProgress = (h, d) => isWeekly(h) ? (value(h, d) > 0 ? 1 : 0) : h.type === 'num' ? (isMax(h) ? (isDone(h, d) ? 1 : 0) : Math.min(1, value(h, d) / h.target)) : (value(h, d) ? 1 : 0);
// weekly habits: progress is counted over Monday to Sunday and never counts against a single day
const weekDays = d => Array.from({ length: 7 }, (_, i) => addDays(weekStart(d), i));
function weekValue(h, d) {
  return weekDays(d).reduce((a, x) => a + (x > today() ? 0 : h.type === 'num' ? value(h, x) : (value(h, x) >= 1 ? 1 : 0)), 0);
}
const weekDone = (h, d) => isMax(h) ? weekValue(h, d) > 0 && weekValue(h, d) <= h.target : weekValue(h, d) >= h.target;
const weekOver = (h, d) => isMax(h) && weekValue(h, d) > h.target;
// a weekly habit only joins a day's completion when you logged it that day, so it lifts a day but never hurts it
const dueForDay = (h, d) => isWeekly(h) ? habitActive(h, d) && value(h, d) > 0 : habitDue(h, d);
function restsUsedThisPeriod(h, d) {
  const per = h.restPer === 'month';
  let n = 0;
  for (const day in S.rests) {
    if (!S.rests[day].includes(h.id)) continue;
    if (per ? day.slice(0, 7) === d.slice(0, 7) : weekStart(day) === weekStart(d)) n++;
  }
  return n;
}
function dayStats(d, cat) {
  if (isSick(d)) return { due: 0, done: 0, rest: 0, ratio: 0, complete: false, sick: true };
  const due = S.habits.filter(h => dueForDay(h, d) && (!cat || h.cat === cat));
  if (!due.length) return { due: 0, done: 0, rest: 0, ratio: 0, complete: false };
  let done = 0, rest = 0;
  due.forEach(h => { if (isDone(h, d)) done++; else if (isRest(h, d)) rest++; });
  const progress = due.reduce((a, h) => a + (isRest(h, d) && !isDone(h, d) ? 1 : hProgress(h, d)), 0);
  return { due: due.length, done, rest, ratio: progress / due.length, complete: done + rest === due.length };
}
function streakInfo(upTo = today()) {
  const dates = Object.keys(S.logs).concat(Object.keys(S.rests), S.habits.map(h => h.created)).sort();
  if (!dates.length) return { cur: 0, best: 0 };
  const start = dates[0];
  let cur = 0, best = 0, run = 0;
  for (let d = start; d <= upTo; d = addDays(d, 1)) {
    const st = dayStats(d);
    if (!st.due) continue;
    if (st.complete) { run++; best = Math.max(best, run); }
    else if (d === upTo) { /* today still open: do not break the run yet */ }
    else run = 0;
  }
  cur = run;
  return { cur, best };
}
// share of due days in the last 30 that were done or rested (null if the habit had no due days yet)
function rate30(h) {
  const t = today(); let due = 0, ok = 0;
  if (isWeekly(h)) { // the last four finished weeks, plus this one if it is already met
    for (let i = 0; i <= 4; i++) {
      const w = addDays(weekStart(t), -7 * i);
      if (addDays(w, 6) < h.created) continue;
      const done = weekDone(h, w);
      if ((i === 0 || weekSick(w)) && !done) continue;
      due++; if (done) ok++;
    }
    return due ? Math.round(ok / due * 100) : null;
  }
  for (let i = 0; i < 30; i++) {
    const d = addDays(t, -i);
    if (!habitDue(h, d) || isSick(d)) continue;
    if (i === 0 && !isDone(h, d) && !isRest(h, d)) continue; // today is still open
    due++; if (isDone(h, d) || isRest(h, d)) ok++;
  }
  return due ? Math.round(ok / due * 100) : null;
}
function habitStreak(h) {
  let run = 0, best = 0;
  const t = today();
  if (isWeekly(h)) {
    for (let w = weekStart(h.created); w <= t; w = addDays(w, 7)) {
      if (weekDone(h, w)) { run++; best = Math.max(best, run); }
      else if (weekStart(t) !== w && !weekSick(w)) run = 0;
    }
    return { cur: run, best };
  }
  for (let d = h.created; d <= t; d = addDays(d, 1)) {
    if (!habitDue(h, d) || isSick(d)) continue;
    if (isDone(h, d) || isRest(h, d)) { run++; best = Math.max(best, run); }
    else if (d !== t) run = 0;
  }
  return { cur: run, best };
}

/* ---------- ui state ---------- */
let heatCat = 'All', heatInfo = '', heatOff = 0;
let tab = 'today', calMonth = new Date(), selDay = today(), goalCat = 'All', habitCat = 'All';

const IC = {
  today: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4" class="o"/></svg>',
  goals: '<svg viewBox="0 0 24 24" class="o"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6" class="f"/></svg>',
  income: '<svg viewBox="0 0 24 24" class="o"><path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/></svg>',
  stats: '<svg viewBox="0 0 24 24"><rect x="3" y="12" width="4.5" height="9" rx="1.2"/><rect x="9.8" y="3" width="4.5" height="18" rx="1.2"/><rect x="16.5" y="8" width="4.5" height="13" rx="1.2"/></svg>',
  habits: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M8 12.5l2.7 2.7L16 9.5" class="o"/></svg>',
  nutrition: '<svg viewBox="0 0 24 24"><path d="M12 21c-4.5 0-7-3-7-7 0-4.5 4-9 7-11 3 2 7 6.5 7 11 0 4-2.5 7-7 7z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" class="o"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>',
};
IC.body = '<svg viewBox="0 0 24 24" class="o"><path d="M6.5 8v8M17.5 8v8M3.5 10v4M20.5 14v-4M6.5 12h11"/></svg>';
IC.growth = '<svg viewBox="0 0 24 24" class="o"><path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7z"/><path d="M12 8v8M8.5 12H15.5"/></svg>';
IC.well = '<svg viewBox="0 0 24 24" class="o"><path d="M12 20.5S3.5 15.2 3.5 9.1A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.5 2.5c0 6.1-8.5 11.4-8.5 11.4z"/></svg>';
IC.flame = '<svg viewBox="0 0 24 24" class="o"><path d="M12 3c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2 1-3.4 2-4.5.3 1.6 1 2.4 1.8 2.8C10 8.7 10.5 5.7 12 3z"/></svg>';
IC.plus = '<svg viewBox="0 0 24 24" class="o"><path d="M12 5v14M5 12h14"/></svg>';
IC.tick = '<svg viewBox="0 0 24 24" class="o"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
IC.plan = IC.calendar; IC.me = IC.gear;
IC.glass = '<svg viewBox="0 0 24 24" class="o"><path d="M6.5 3h11l-1.4 17a1.5 1.5 0 0 1-1.5 1.4H9.4A1.5 1.5 0 0 1 7.9 20z"/><path d="M7.2 10h9.6"/></svg>';
IC.flask = '<svg viewBox="0 0 24 24" class="o"><path d="M9.5 2.5h5M10 2.5v4L6 11.5V20a1.8 1.8 0 0 0 1.8 1.8h8.4A1.8 1.8 0 0 0 18 20v-8.5l-4-5v-4"/><path d="M6 14h12"/></svg>';
IC.undo = '<svg viewBox="0 0 24 24" class="o"><path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" transform="translate(0 -3)"/></svg>';
IC.back = '<svg viewBox="0 0 24 24" class="o"><path d="M15 5l-7 7 7 7"/></svg>';
IC.sound = '<svg viewBox="0 0 24 24" class="o"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
IC.vibe = '<svg viewBox="0 0 24 24" class="o"><rect x="8" y="4" width="8" height="16" rx="2.5"/><path d="M4 9v6M20 9v6M2 11v2M22 11v2"/></svg>';
IC.moon = '<svg viewBox="0 0 24 24" class="o"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
IC.drop = '<svg viewBox="0 0 24 24" class="o"><path d="M12 3c3.5 4.2 6 7.3 6 10.5a6 6 0 0 1-12 0C6 10.3 8.5 7.2 12 3z"/></svg>';
IC.lock = '<svg viewBox="0 0 24 24" class="o"><rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
IC.save = '<svg viewBox="0 0 24 24" class="o"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';
IC.sun = '<svg viewBox="0 0 24 24" class="o"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>';
const TABS = [['today', 'Today'], ['plan', 'Plan'], ['well', 'Wellbeing'], ['body', 'Body'], ['growth', 'Growth']];
// old screen names still work: they open the right tab and section
const ALIAS = { habits: ['plan', 'habits'], calendar: ['plan', 'cal'], nutrition: ['body', 'food'], gallery: ['body', 'gym'], goals: ['growth', 'goals'], income: ['growth', 'income'], stats: ['growth', 'stats'], more: ['me'] };
const sub = { plan: 'cal', body: 'gym', growth: 'wheel' };
let gymDay = 0, wbDay = null;
function renderTabs() {
  const el = $('#tabs');
  if (el.children.length !== TABS.length) el.innerHTML = TABS.map(([id, label]) => `<button data-tab="${id}" aria-label="${label}">${IC[id]}</button>`).join('');
  const idx = TABS.findIndex(t => t[0] === tab);
  el.style.setProperty('--i', Math.max(0, idx)); el.classList.toggle('none', idx < 0);
  [...el.children].forEach((b, k) => b.classList.toggle('on', k === idx));
}
let lastTab = null, lastPop = null;
const prevAnim = {};
function go(t) { const a = ALIAS[t]; if (a) { tab = a[0]; if (a[1]) sub[a[0]] = a[1]; } else tab = t; render(); window.scrollTo({ top: 0 }); }
// bars and rings are rebuilt on every render, so animate them from their previous value
const prevCount = {};
const cnt = (key, n, extra = '') => `<span data-count="${n}" data-ck="${key}" ${extra}>${extra.includes('loc') ? Number(n).toLocaleString('en-GB') : n}</span>`;
const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
// numbers count up from zero when a screen opens, and from their old value when they change
function runCounts(enter) {
  document.querySelectorAll('[data-count]').forEach(el => {
    const key = el.dataset.ck, to = Number(el.dataset.count), prev = prevCount[key];
    prevCount[key] = to;
    const from = enter || prev === undefined ? 0 : prev;
    const show = v => { el.textContent = el.dataset.fmt === 'loc' ? Math.round(v).toLocaleString('en-GB') : String(Math.round(v)); };
    if (from === to || reduceMotion()) { show(to); return; }
    const t0 = performance.now(), dur = enter ? 650 : 450;
    show(from);
    (function tick(now) {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      show(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  });
}
function runAnims(enter) {
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.dataset.key, to = el.dataset.to, p = el.dataset.prop;
    // when a screen opens, bars and the water level rise from empty; otherwise they glide from their last value
    const from = enter && p !== 'offset' ? 0 : prevAnim[key];
    prevAnim[key] = to;
    if (from === undefined || from === to) return;
    if (reduceMotion() || !el.animate) return;
    const prop = p === 'offset' ? 'strokeDashoffset' : p, unit = p === 'offset' ? '' : '%';
    // the inline style already holds the final value; the animation just plays from the old one
    el.animate([{ [prop]: from + unit }, { [prop]: to + unit }], { duration: p === 'height' ? 900 : 600, easing: 'cubic-bezier(.32,.72,0,1)' });
  });
}
const pillPos = {};
// the highlight of a segmented control glides from the old option to the new one
function slidePills() {
  document.querySelectorAll('.subseg[data-k]').forEach(sg => {
    const on = sg.querySelector('button.on'); if (!on) return;
    const k = sg.dataset.k, pill = document.createElement('i'); pill.className = 'spill';
    const to = { left: on.offsetLeft, width: on.offsetWidth }, from = pillPos[k];
    pill.style.left = to.left + 'px'; pill.style.width = to.width + 'px'; sg.prepend(pill);
    if (from && !reduceMotion() && (from.left !== to.left) && pill.animate) pill.animate([{ left: from.left + 'px', width: from.width + 'px' }, { left: to.left + 'px', width: to.width + 'px' }], { duration: 420, easing: 'cubic-bezier(.32,.72,0,1)' });
    pillPos[k] = to;
  });
}
function render() {
  renderTabs();
  const v = $('#view');
  const enter = tab !== lastTab; lastTab = tab;
  try {
    ({ today: viewToday, plan: viewPlan, well: viewWell, body: viewBody, growth: viewGrowth, me: viewMore })[tab](v);
  } catch (err) {
    v.innerHTML = `<h1>Something went wrong</h1><div class="glass card"><div class="meta">${esc(err.message)}</div><div class="actions"><button class="btn primary" data-act="export">Save backup</button><button class="btn" data-tab="today">Home</button></div></div>`;
  }
  v.classList.toggle('enter', enter);
  if (enter) {
    [...v.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 9)));
    v.querySelectorAll('.tile,.goalcard,.card.flat').forEach((c, i) => c.style.setProperty('--j', Math.min(i, 8)));
  }
  const hs = $('.heatscroll'); if (hs) hs.scrollLeft = hs.scrollWidth;
  slidePills();
  runAnims(enter); runCounts(enter);
  lastPop = null; lastDrop = false;
}
// smooth folds: when a section opens, its contents ease in one after another
document.addEventListener('toggle', e => {
  const d = e.target;
  if (!(d instanceof HTMLDetailsElement) || !d.open || reduceMotion()) return;
  [...d.children].forEach((c, i) => c.animate && c.animate(
    [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }],
    { duration: 280, delay: i * 22, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'backwards' }));
}, true);
// fold cards close with a smooth collapse instead of snapping shut
document.addEventListener('click', e => {
  const s = e.target.closest('details.fold > summary');
  if (!s || reduceMotion()) return;
  const d = s.parentElement;
  if (!d.open || d.dataset.closing) return;
  e.preventDefault();
  d.dataset.closing = '1';
  const from = d.getBoundingClientRect().height, to = s.getBoundingClientRect().height;
  d.style.overflow = 'hidden';
  d.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 260, easing: 'cubic-bezier(.32,.72,0,1)' }).onfinish = () => {
    d.open = false; d.style.overflow = ''; delete d.dataset.closing;
  };
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]');
  if (t) { buzz(8); go(t.dataset.tab); }
});


function heatHtml() {
  const t = today(), tt = parse(t);
  const ms = new Date(tt.getFullYear(), tt.getMonth() - heatOff, 1);
  const first = fmt(ms), last = fmt(new Date(ms.getFullYear(), ms.getMonth() + 1, 0));
  const dayCell = d => {
    if (d > t) return '<i class="fut"></i>';
    let bg = '';
    if (isSick(d)) return `<i class="sick ${d === t ? 'tdy' : ''}" data-act="heatday" data-d="${d}"></i>`;
    if (heatCat === 'All') {
      const st = dayStats(d);
      if (st.due && (st.done || st.rest || st.ratio > 0)) {
        let best = null, bestScore = -1;
        CATS.forEach(c => { const cs = dayStats(d, c); const sc = cs.due ? cs.ratio * 100 + cs.done : -1; if (sc > bestScore) { bestScore = sc; best = c; } });
        bg = `background:${CATCOL[best]};opacity:${(.3 + st.ratio * .7).toFixed(2)}`;
      }
    } else {
      const st = dayStats(d, heatCat);
      if (st.due && (st.done || st.rest || st.ratio > 0)) bg = `background:${CATCOL[heatCat]};opacity:${(.25 + st.ratio * .75).toFixed(2)}`;
    }
    return `<i style="${bg}" class="${d === t ? 'tdy' : ''}" data-act="heatday" data-d="${d}"></i>`;
  };
  // one month at a time, Monday first; the arrows move back through up to two years
  const pad = (ms.getDay() + 6) % 7;
  let cells = '<i class="pad"></i>'.repeat(pad);
  for (let d = first; d <= last; d = addDays(d, 1)) cells += dayCell(d);
  const label = ms.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const cats = ['All', ...CATS];
  return `<div class="heatwrap"><div class="cats">${cats.map(c => `<button class="${heatCat === c ? 'on' : ''}" data-act="heatcat" data-c="${c}">${c === 'All' ? c : `<b class="dot" style="background:${CATCOL[c]}"></b>${c}`}</button>`).join('')}</div>
    <div class="heatscroll heatmonth">
      <div class="heatnav"><button data-act="heatprev" aria-label="Previous month" ${heatOff >= 24 ? 'disabled' : ''}>‹</button><b>${label}</b><button data-act="heatnext" aria-label="Next month" ${heatOff === 0 ? 'disabled' : ''}>›</button></div>
      <div class="heatgrid">${cells}</div></div>
    <div class="heatinfo">${heatInfo || 'Tap a square to see that day. Use the arrows to view other months.'}</div></div>`;
}

/* ---------- today ---------- */
const WAVE = '<svg class="wave %c" viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0Z"/></svg>';
let lastDrop = false;
// a round glass that fills with a moving wave; the level glides to its new height
function waterFill(pct, key) {
  const h = Math.min(100, Math.round(pct * 100));
  return `<div class="wcirc ${pct >= 1 ? 'full' : ''}">
    <div class="wfill" data-key="${key}" data-prop="height" data-to="${h}" style="height:${h}%">${WAVE.replace('%c', 'w1')}${WAVE.replace('%c', 'w2')}</div>
    <i class="bub b1"></i><i class="bub b2"></i><i class="bub b3"></i>
    <span class="wpct">${cnt('wpct' + key, Math.round(pct * 100))}%</span>${lastDrop ? '<i class="wdrop"></i><i class="wsplash"></i>' : ''}</div>`;
}
const barHtml = (key, pct, cls = '', style = '', fill = '') => `<div class="bar ${cls}" style="${style}"><i data-key="${key}" data-prop="width" data-to="${pct}" style="width:${pct}%;${fill ? 'background:' + fill : ''}"></i></div>`;
function weekDots(h, d) {
  return weekDays(d).map(x => `<i class="${value(h, x) >= 1 ? 'on' : ''} ${x === today() ? 'tdy' : ''}"></i>`).join('');
}
function habitRow(h, d) {
  const wk = isWeekly(h), col = CATCOL[h.cat] || '#fff', hs = habitStreak(h);
  const done = wk ? weekDone(h, d) : isDone(h, d), rest = !wk && isRest(h, d) && !done;
  const loggedToday = wk && value(h, d) > 0;
  const unit = wk && h.type === 'bool' ? '×' : ' ' + esc(h.unit);
  const wv = wk ? weekValue(h, d) : 0;
  let check;
  if (h.type === 'bool') check = `<button class="tcheck ${wk ? (loggedToday ? 'on' : '') : done ? 'on' : rest ? 'rest' : ''}" data-act="toggle" data-id="${h.id}">${rest ? '☾' : '✓'}</button>`;
  else check = `<button class="tcheck ${done ? 'on' : rest ? 'rest' : ''} ${(wk ? weekOver(h, d) : isOver(h, d)) ? 'over' : ''}" data-act="${done ? 'noop' : 'inc'}" data-id="${h.id}">${done ? '✓' : rest ? '☾' : '+'}</button>`;
  const shown = wk ? wv : value(h, d), over = wk ? weekOver(h, d) : isOver(h, d);
  const num = h.type === 'num' ? `<div class="tnum"><div class="stepper"><button data-act="dec" data-id="${h.id}">−</button><span class="val" data-act="typeval" data-id="${h.id}">${Math.round(shown * 10) / 10}<small> / ${h.target} ${esc(h.unit)}${wk ? ' wk' : ''}</small></span><button data-act="inc" data-id="${h.id}">+</button></div>
    ${barHtml('hb:' + h.id + d, Math.min(100, Math.round(shown / h.target * 100)), over ? 'red' : '', 'margin-top:8px')}</div>`
    : wk ? `<div class="tnum"><div class="wkrow"><b>${wv}<small> / ${h.target}× this week</small></b></div><div class="wdots" style="--c:${col}">${weekDots(h, d)}</div></div>` : '';
  const streakTxt = hs.cur ? '🔥 ' + hs.cur + (wk ? (hs.cur === 1 ? ' week' : ' weeks') : (hs.cur === 1 ? ' day' : ' days')) : (wk ? 'Weekly' : h.cat);
  return `<div class="tile ${done ? 'done' : ''} ${lastPop === h.id ? 'pop' : ''} ${isFuture(d) ? 'future' : ''}" style="--c:${col}">
    <div class="ttop"><div class="ticon">${CATICON[h.cat] || ''}</div>${check}</div>
    <div class="tbody" data-act="detail" data-id="${h.id}"><div class="tname">${esc(h.name)}</div>
      <div class="tmeta">${streakTxt}${isMax(h) ? ' · max' : ''}${over ? ' · <span style="color:#ff8a8a">over</span>' : ''}${wk && h.type === 'num' && value(h, d) ? ' · today ' + value(h, d) : ''}</div></div>${num}</div>`;
}
const tiles = html => `<div class="tiles">${html}</div>`;
function detailSheet(h) {
  const d = selDay, hs = habitStreak(h), col = CATCOL[h.cat];
  const wk = isWeekly(h);
  const sched = wk ? (h.type === 'bool' ? `${h.target}× per week` : `${h.target} ${h.unit} per week`) : !h.days ? 'Every day' : h.days.slice().sort().map(i => DOW_NAMES[i]).join(', ');
  const rest = !wk && isRest(h, d) && !isDone(h, d);
  const left = h.restLimit ? Math.max(0, h.restLimit - restsUsedThisPeriod(h, d) + (rest ? 1 : 0)) : 0;
  openSheet(`<div class="dhead" style="--c:${col}"><div class="ticon big">${CATICON[h.cat] || ''}</div><div><h3 style="margin:0">${esc(h.name)}</h3><div class="meta">${h.cat}</div></div></div>
    ${h.desc ? `<div class="desc">${esc(h.desc)}</div>` : '<div class="desc dim">No description yet. Tap Edit to add details, for example a weekly plan.</div>'}
    <div class="facts"><div><span>Schedule</span><b>${sched}</b></div>
      ${wk ? `<div><span>This week</span><b>${Math.round(weekValue(h, d) * 10) / 10}${h.type === 'bool' ? '×' : ' ' + esc(h.unit)} of ${h.target}</b></div>` : h.type === 'num' ? `<div><span>${isMax(h) ? 'Daily limit' : 'Daily goal'}</span><b>${h.target} ${esc(h.unit)}</b></div>` : ''}
      <div><span>Streak</span><b>🔥 ${hs.cur}${wk ? ' wk' : ''} (best ${hs.best})</b></div>
      <div><span>Last 30 days</span><b>${rate30(h) === null ? '–' : rate30(h) + '%'}</b></div>
      ${h.restLimit && !wk ? `<div><span>Rest days left</span><b>${left} this ${h.restPer}</b></div>` : ''}</div>
    <div class="actions">${h.restLimit && !wk ? `<button class="btn" data-act="rest" data-id="${h.id}">${rest ? 'Undo rest day' : 'Take rest day'}</button>` : ''}<button class="btn" data-act="edit" data-id="${h.id}">Edit</button></div>
    <div class="actions"><button class="btn" data-act="archive" data-id="${h.id}">Archive</button><button class="btn primary" data-act="closesheet">Close</button></div>`);
}
function sickCard() {
  const on = sickNow();
  return `<div class="glass card row ${on ? 'sickon' : ''}"><div class="grow"><div class="name">${on ? '🤒 Sick mode is on' : 'Sick mode'}</div>
    <div class="meta">${on ? 'Streaks are frozen. Get well soon.' : 'Freeze all streaks while you are ill'}</div></div>
    <button class="btn small ${on ? 'primary' : ''}" data-act="sick">${on ? 'Turn off' : 'Turn on'}</button></div>`;
}
/* ---------- shell helpers ---------- */
const seg = (t, opts) => `<div class="seg subseg" data-k="${t}">${opts.map(([val, label]) => `<button type="button" class="${sub[t] === val ? 'on' : ''}" data-act="sub" data-t="${t}" data-v="${val}">${label}</button>`).join('')}</div>`;
function embed(fn) {
  const d = document.createElement('div'); fn(d);
  d.querySelectorAll(':scope > h1, :scope > p.sub, .plansfold, .hbtn').forEach(e => e.remove());
  return d.innerHTML;
}
const head = (label, title, extra = '') => `<div class="phead"><div><div class="mono">${label}</div><h1>${title}</h1></div>${extra}</div>`;
const dayRing = (pct, key) => {
  const r = 46, c = 2 * Math.PI * r;
  return `<div class="dring"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" class="rbg"/><circle cx="55" cy="55" r="${r}" class="rfg" data-key="${key}" data-prop="offset" data-to="${(c * (1 - pct / 100)).toFixed(1)}" style="stroke-dasharray:${c.toFixed(1)};stroke-dashoffset:${(c * (1 - pct / 100)).toFixed(1)}"/></svg><b>${cnt(key + 'n', pct)}<small>%</small></b></div>`;
};

/* ---------- life wheel (your own 1 to 10 ratings per area) ---------- */
const WGROUPS = ['Day', 'Physique', 'Money', 'Social', 'Knowledge', 'Looks'];
const WNAME = { Day: 'Wellbeing', Physique: 'Physique', Money: 'Money', Social: 'Social', Knowledge: 'Knowledge', Looks: 'Looks' };
const WCOL = Object.assign({}, CATCOL, { Day: '#d6d6db' });
const wval = g => (S.wheel.vals[g] == null ? 5 : S.wheel.vals[g]);
function wheelData() { return WGROUPS.map(g => ({ g, v: wval(g) })); }
function setWheel(g, v) {
  const from = wval(g); if (from === v) return;
  S.wheel.vals[g] = v; const t = today();
  S.wheel.log.push({ d: t, g, from, to: v, at: Date.now() });
  if (S.wheel.log.length > 300) S.wheel.log.shift();
  S.wheel.snaps = S.wheel.snaps.filter(x => x.d !== t); S.wheel.snaps.push({ d: t, v: Object.assign({}, S.wheel.vals) });
  buzz(6); tone(520 + v * 40, .06); save(); render();
}
function wheelSvg(data, size = 300) {
  const n = data.length, cx = size / 2, cy = size / 2, R = size * .33;
  const pt = (i, k) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k]; };
  const ring = k => data.map((_, i) => pt(i, k).join(',')).join(' ');
  const poly = data.map((d, i) => pt(i, d.v / 10).join(',')).join(' ');
  const axes = data.map((_, i) => `<line x1="${cx}" y1="${cy}" x2="${pt(i, 1)[0]}" y2="${pt(i, 1)[1]}" class="wax"/>`).join('');
  const dots = data.map((d, i) => `<circle cx="${pt(i, d.v / 10)[0]}" cy="${pt(i, d.v / 10)[1]}" r="4.5" class="wdot"/>`).join('');
  const labels = data.map((d, i) => { const [x, y] = pt(i, 1.36); const a = x < cx - 8 ? 'end' : x > cx + 8 ? 'start' : 'middle';
    return `<text x="${x}" y="${y - 2}" text-anchor="${a}" class="wl">${WNAME[d.g].toUpperCase()}</text><text x="${x}" y="${y + 17}" text-anchor="${a}" class="wv">${d.v}</text>`; }).join('');
  return `<svg viewBox="-34 -16 ${size + 68} ${size + 32}" class="wheel">${[.25, .5, .75, 1].map(k => `<polygon points="${ring(k)}" class="wring"/>`).join('')}${axes}<polygon points="${poly}" class="warea"/>${dots}${labels}</svg>`;
}
function wheelCard(full) {
  const data = wheelData();
  const avg = (mean(data.map(d => d.v))).toFixed(1);
  const low = data.slice().sort((a, b) => a.v - b.v)[0];
  const log = S.wheel.log.slice().reverse().slice(0, 12);
  const avgs = S.wheel.snaps.map(x => mean(WGROUPS.map(g => x.v[g] == null ? 5 : x.v[g])) * 10);
  return `<div class="glass card wcard"><div class="clabel"><span class="mono">LIFE WHEEL</span><span class="mono dimm">NOW · AVG ${avg}</span></div>
    ${wheelSvg(data, full ? 320 : 280)}
    <div class="meta wlow">Lowest right now: <b style="color:var(--text)">${WNAME[low.g]}</b> (${low.v}/10)</div>
    ${full ? '' : `<button class="btn small" data-tab="growth" style="margin-top:12px">Rate your areas</button>`}</div>
    ${full ? `<div class="sect"><span class="mono">RATE YOUR AREAS</span><span class="mono dimm">TAP 1 TO 10</span></div>
    <div class="glass card sgroup">${data.map(d => `<div class="rate"><div class="rtop"><b class="dot" style="background:${WCOL[d.g]}"></b><span>${WNAME[d.g]}</span><em>${d.v}<small>/10</small></em></div>
      <div class="pips" style="--c:${WCOL[d.g]}">${Array.from({ length: 10 }, (_, k) => `<button class="${k < d.v ? 'on' : ''}" data-act="wpip" data-g="${d.g}" data-v="${k + 1}" aria-label="${WNAME[d.g]} ${k + 1}"></button>`).join('')}</div></div>`).join('')}</div>
    <div class="sect"><span class="mono">CHANGE LOG</span><span class="mono dimm">${S.wheel.log.length} CHANGES</span></div>
    ${avgs.length >= 2 ? `<div class="glass card"><div class="meta" style="margin-bottom:6px">Average rating over time</div>${spark(avgs)}</div>` : ''}
    <div class="glass card sgroup">${log.length ? log.map(l => `<div class="logrow"><b class="dot" style="background:${WCOL[l.g]}"></b><span class="grow">${WNAME[l.g]}</span><span class="chg ${l.to > l.from ? 'up' : 'down'}">${l.from} → ${l.to}</span><span class="meta">${parse(l.d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></div>`).join('') : '<div class="meta" style="padding:14px 0">No changes yet. Tap the bars above to rate an area. Every change is saved here.</div>'}</div>` : ''}`;
}

/* ---------- today ---------- */
/* ---------- today ---------- */
function viewToday(v) {
  const d = selDay, isToday = d === today();
  const due = S.habits.filter(h => habitDue(h, d));
  const st = dayStats(d), si = streakInfo();
  const hr = new Date().getHours(), greeting = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const pct = st.due ? Math.round(st.ratio * 100) : 0;
  const dateTxt = parse(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const open = due.filter(h => !(isWeekly(h) ? weekDone(h, d) : isDone(h, d))).length;
  v.innerHTML = `
    ${head(isToday ? dateTxt.toUpperCase() : 'EDITING A PAST DAY', isToday ? greeting : dateTxt, `${isToday ? '' : '<button class="btn small" data-act="gotoday">Today</button>'}<button class="gearbtn" data-tab="me" aria-label="Settings">${IC.gear}</button>`)}
    ${sickNow() ? `<button class="sickpill" data-tab="me">${IC.moon}<span>Sick mode is on. Streaks are frozen.</span></button>` : ''}
    <div class="glass card hero3">
      ${dayRing(pct, 'ring' + d)}
      <div class="streakbox"><span class="flame">${IC.flame}</span><b>${cnt('h-streak', si.cur)}</b><span>day streak</span></div>
    </div>
    ${waterCard(d)}
    <div class="sect"><span class="mono">HABITS</span><span class="mono dimm">${due.length - open}/${due.length} DONE</span></div>
    ${due.length ? tiles(due.map(h => habitRow(h, d)).join('')) : '<div class="glass card emptyviz"><span class="eic">' + IC.habits + '</span><div class="cititle">No habits today</div><div class="meta">Add habits in Plan.</div></div>'}
    <button class="glass card checkin" data-act="reflect"><div class="ciring">${S.reflections[d] ? `<b>${rOverall(S.reflections[d])}</b>` : IC.sun}</div>
      <div class="grow"><div class="mono">DAILY CHECK-IN</div><div class="cititle">${S.reflections[d] ? 'Day score ' + rOverall(S.reflections[d]) : 'How was your day?'}</div><div class="meta">${S.reflections[d] ? 'Tap to edit your answers' : '20 quick taps, no typing'}</div></div>
      <span class="chev">›</span></button>
    <div class="sect"><span class="mono">LIFE WHEEL</span></div>
    ${wheelCard(false)}`;
}

/* ---------- calendar ---------- */
function viewCalendar(v) {
  const y = calMonth.getFullYear(), m = calMonth.getMonth();
  const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  let cells = DOW.map(x => `<div class="dow">${x}</div>`).join('') + '<div></div>'.repeat(lead);
  for (let i = 1; i <= days; i++) {
    const d = `${y}-${pad(m + 1)}-${pad(i)}`, st = dayStats(d);
    let style = '', cls = 'day';
    if (st.due) {
      if (st.complete && st.done > 0) cls += ' complete';
      else if (st.complete) cls += ' restonly';
      else if (st.ratio > 0) style = `background:rgba(214,214,219,${(.15 + st.ratio * .75).toFixed(2)});color:${st.ratio > .55 ? '#0b0b0c' : 'inherit'}`;
    }
    if (isSick(d)) cls += ' sick';
    if (d === today()) cls += ' today';
    if (d === selDay) cls += ' sel';
    if (isFuture(d)) cls += ' fut';
    cells += `<button class="${cls}" style="${style}" data-act="pick" data-d="${d}">${i}</button>`;
  }
  const sel = selDay, due = S.habits.filter(h => habitDue(h, sel));
  v.innerHTML = `
    <div class="cal-head"><button data-act="prevm">‹</button><h1 data-act="calToday" style="cursor:pointer"  style="margin:0;font-size:22px">${first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h1><button data-act="nextm">›</button></div>
    <div class="glass cal">${cells}</div>
    <div class="legend"><span><i style="background:var(--ok)"></i>Complete</span><span><i style="background:var(--accent)"></i>Partly done (brighter = more)</span><span><i style="background:var(--rest)"></i>Rest only</span><span><i style="background:var(--sick)"></i>Sick day</span></div>
    <h2>${parse(sel).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
    ${due.length ? tiles(due.map(h => habitRow(h, sel)).join('')) : '<div class="glass empty">No habits due on this day.</div>'}
    <p class="hint">Tap a habit to tick it for any past day. Tap the month name to jump back to today.</p>`;
}

/* ---------- goals ---------- */
// a thin ring that shows the goal progress, replaces the old bar
function goalRing(pct, col) {
  const r = 26, c = 2 * Math.PI * r;
  return `<svg class="gring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="${r}" class="gring-bg"/><circle cx="32" cy="32" r="${r}" class="gring-fg" style="stroke:${col};stroke-dasharray:${c.toFixed(1)};stroke-dashoffset:${(c * (1 - pct / 100)).toFixed(1)}"/></svg>`;
}
function goalPct(g) { return g.done ? 1 : g.mode === 'num' ? Math.min(1, g.progress / g.target) : Math.min(1, (g.progress || 0) / 100); }
function viewGoals(v) {
  const cats = ['All', ...CATS.filter(c => c !== 'Routines' && c !== 'General')];
  const all = S.goals, active = all.filter(g => !g.done), doneN = all.length - active.length;
  const avg = active.length ? Math.round(mean(active.map(g => goalPct(g) * 100))) : (all.length ? 100 : 0);
  const list = all.filter(g => goalCat === 'All' || g.cat === goalCat).sort((a, b) => (a.done - b.done) || (a.deadline || '9').localeCompare(b.deadline || '9'));
  const card = g => {
    const left = g.deadline ? Math.ceil((parse(g.deadline) - parse(today())) / 864e5) : null;
    const pct = Math.round(goalPct(g) * 100);
    let status = 'On track', sc = 'ok';
    if (g.done) { status = 'Done'; sc = 'ok'; }
    else if (left !== null && left < 0) { status = 'Overdue'; sc = 'bad'; }
    else if (left !== null && g.created) {
      const total = Math.max(1, (parse(g.deadline) - parse(g.created)) / 864e5), elapsed = total - left;
      if (pct / 100 < (elapsed / total) * .8 && elapsed / total > .15) { status = 'Behind'; sc = 'warn'; }
    }
    const col = CATCOL[g.cat] || 'var(--accent)';
    const dl = left === null ? '' : left < 0 ? -left + ' days over' : left === 0 ? 'Due today' : left + ' days left';
    return `<div class="glass card goalc ${g.done ? 'isdone' : ''}" style="--c:${col}">
      <div class="g2top"><div class="g2ring">${goalRing(pct, col)}<b>${cnt('g' + g.id, pct)}%</b></div>
        <div class="grow" data-act="editgoal" data-id="${g.id}"><div class="gtitle">${esc(g.title)}</div>
          <div class="gmeta"><span class="gchip" style="--c:${col}">${g.cat}</span><span class="gstat ${sc}">${status}</span>${dl ? `<span class="meta">${dl}</span>` : ''}</div>
          ${g.mode === 'num' ? `<div class="meta" style="margin-top:4px">${g.progress} / ${g.target} ${esc(g.unit || '')}</div>` : ''}</div></div>
      ${g.done ? '' : `<div class="g2btns">${g.mode === 'num' ? `<button class="sq" data-act="gdec" data-id="${g.id}">−</button><button class="sq on" data-act="ginc" data-id="${g.id}">+</button>` : `<button class="sq" data-act="gpdec" data-id="${g.id}">−10%</button><button class="sq on" data-act="gpinc" data-id="${g.id}">+10%</button><button class="sq on gcheck" data-act="gdone" data-id="${g.id}">${IC.tick} Done</button>`}</div>`}</div>`;
  };
  v.innerHTML = `<div class="glass card hero3"><div class="dring"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" class="rbg"/><circle cx="55" cy="55" r="46" class="rfg" style="stroke-dasharray:289;stroke-dashoffset:${(289 * (1 - avg / 100)).toFixed(1)}"/></svg><b>${avg}<small>%</small></b></div>
      <div class="gsum"><div><b>${active.length}</b><span>active</span></div><div><b>${doneN}</b><span>done</span></div></div></div>
    <div class="chiprow">${cats.map(c => `<button class="${goalCat === c ? 'on' : ''}" data-act="gcat" data-c="${c}">${c === 'All' ? c : `<b class="dot" style="background:${CATCOL[c]}"></b>${c}`}</button>`).join('')}</div>
    ${list.length ? list.map(card).join('') : `<div class="glass card emptyviz"><span class="eic">${IC.goals}</span><div class="cititle">No goals here yet</div><div class="meta">Set a target with a deadline and track it.</div></div>`}
    <button class="btn primary wide" data-act="newgoal">${IC.plus} New goal</button>`;
}


/* ---------- income ---------- */
const mkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
function srcValue(src, mk) {
  if (src.entries[mk] !== undefined) return src.entries[mk];
  if (!src.recurring) return 0;
  const prev = Object.keys(src.entries).filter(k => k <= mk).sort().pop();
  return prev ? src.entries[prev] : 0;
}
const incomeTotal = mk => S.income.sources.reduce((a, s) => a + srcValue(s, mk), 0);
const eur = n => '€' + Math.round(n).toLocaleString('en-GB');
function smooth(pts) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], mx = (x0 + x1) / 2;
    d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  return d;
}
function incomeChart(vals, goal, col = '#6ee7a8', gid = 'ig') {
  const W = 360, H = 170, padT = 14, padB = 8;
  const max = Math.max(goal, ...vals, 1) * 1.1;
  const x = i => i * (W / (vals.length - 1)), y = v => padT + (H - padT - padB) * (1 - v / max);
  const pts = vals.map((v, i) => [x(i), y(v)]);
  const line = smooth(pts);
  const last = pts[pts.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    ${goal ? `<line x1="0" x2="${W}" y1="${y(goal)}" y2="${y(goal)}" stroke="rgba(255,255,255,.25)" stroke-dasharray="4 5"/>` : ''}
    <path d="${line} L${W},${H} L0,${H} Z" fill="url(#${gid})"/>
    <path d="${line}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke" class="draw"/>
    <circle cx="${last[0] - 4}" cy="${last[1]}" r="5" fill="#000" stroke="${col}" stroke-width="2.4" vector-effect="non-scaling-stroke"/></svg>`;
}
function viewIncome(v) {
  const now = new Date();
  const months = Array.from({ length: 12 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - 11 + i, 1));
  const vals = months.map(m => incomeTotal(mkey(m)));
  const cur = vals[11], prev = vals[10], goal = S.income.goal;
  const pct = goal ? Math.min(100, Math.round(cur / goal * 100)) : 0;
  const diff = prev ? Math.round((cur - prev) / prev * 100) : null;
  const total12 = vals.reduce((a, b) => a + b, 0), net = cur - subTotal();
  const mk = mkey(now), have = S.income.sources.length > 0;
  const axis = `<div class="axis">${months.map((m, i) => i % 2 ? '' : `<span>${m.toLocaleDateString('en-GB', { month: 'short' })}</span>`).join('')}</div>`;
  v.innerHTML = `<div class="glass card incc"><div class="clabel"><span class="mono">THIS MONTH</span>${diff === null ? '' : `<span class="deltapill ${diff >= 0 ? 'up' : 'down'}">${diff >= 0 ? '▲' : '▼'} ${Math.abs(diff)}%</span>`}</div>
      <div class="irow"><div class="bigno big"><small>€</small>${cnt('inc', Math.round(cur), 'data-fmt="loc"')}</div>
        <div class="dring sm"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" class="rbg"/><circle cx="55" cy="55" r="46" class="rfg" style="stroke-dasharray:289;stroke-dashoffset:${(289 * (1 - pct / 100)).toFixed(1)}"/></svg><b>${pct}<small>%</small></b></div></div>
      <div class="meta">Goal ${eur(goal)} per month</div>
      ${have ? `<div style="margin-top:10px">${incomeChart(vals, goal)}</div>${axis}` : ''}</div>
    <div class="grid2">
      <div class="glass card tilecard"><div class="mono">AFTER SUBSCRIPTIONS</div><div class="bigno" style="margin-top:8px">${eur(net)}</div><div class="meta">${eur(subTotal())} subscriptions</div></div>
      <div class="glass card tilecard"><div class="mono">LAST 12 MONTHS</div><div class="bigno" style="margin-top:8px">${eur(total12)}</div><div class="meta">avg ${eur(total12 / 12)} a month</div></div></div>
    <div class="sect"><span class="mono">SOURCES</span><button class="chipbtn" data-act="newsrc">${IC.plus} Add</button></div>
    ${have ? `<div class="glass card sgroup">${S.income.sources.map(sr => { const a = srcValue(sr, mk), sh = cur ? Math.round(a / cur * 100) : 0;
      return `<div class="srow col" data-act="editsrc" data-id="${sr.id}"><div class="row" style="width:100%"><div class="grow"><div class="name">${esc(sr.name)}</div><div class="meta">${sr.recurring ? 'Monthly, recurring' : 'One month only'}</div></div><b class="amt">${eur(a)}</b></div>${barHtml('src' + sr.id, sh, 'green')}</div>`; }).join('')}</div>`
      : `<div class="glass card emptyviz"><span class="eic">${IC.income}</span><div class="cititle">No income yet</div><div class="meta">Add a source to see your income graph.</div></div>`}
    <button class="btn wide" data-act="incgoal">Set monthly goal</button>
    ${subsHtml()}`;
}
function sourceSheet(sr) {
  const n = sr || { name: '', recurring: true, entries: {} };
  const mk = mkey(new Date());
  openSheet(`<h3>${sr ? 'Edit source' : 'New income source'}</h3>
    <label>Name</label><input id="sname" value="${esc(n.name)}" placeholder="e.g. TikTok, Tutoring, Job">
    <label>Month</label><input id="smonth" type="month" value="${mk}">
    <label>Amount for that month (€)</label><input id="samount" type="number" inputmode="decimal" value="${sr ? srcValue(sr, mk) : ''}" placeholder="0">
    <label>Repeats</label>${segHtml('srec', [['1', 'Every month'], ['0', 'This month only']], n.recurring ? '1' : '0')}
    <p class="hint">Recurring sources carry forward until you change the amount in a later month.</p>
    <div class="actions">${sr ? '<button class="btn danger" data-act="delsrc" data-id="' + sr.id + '">Delete</button>' : ''}<button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savesrc" data-id="${sr ? sr.id : ''}">Save</button></div>`);
}


/* ---------- reflection insights ---------- */
const METRICS = REFLECTION.map(q => [q.id, q.label]);
const mLabel = id => (METRICS.find(m => m[0] === id) || [0, id])[1];
// every answer becomes a score from 0 (worst) to 4 (best); A/B/C answers map to 4, 2, 0
function rScore(r, id) {
  if (!r || r[id] == null) return null;
  const q = REFLECTION.find(x => x.id === id);
  if (q && q.type === 'abc') return (2 - r[id]) * 2;
  if (q && q.type === 'slider') return r[id] / 10 * 4;
  return r[id];
}
// rating of one group (0 to 100): average of its answered questions
function rGroup(r, g) {
  const v = REFLECTION.filter(q => q.cat === g).map(q => rScore(r, q.id)).filter(x => x !== null);
  return v.length ? Math.round(mean(v) / 4 * 100) : null;
}
// overall day score: every group (Day + 5 categories) counts equally
function rOverall(r) {
  const v = GROUPS.map(g => rGroup(r, g)).filter(x => x !== null);
  return v.length ? Math.round(mean(v)) : null;
}
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const reflDates = () => Object.keys(S.reflections).sort();
function periodAvg(from, to, id) {
  const v = reflDates().filter(d => d >= from && d <= to).map(d => id ? rScore(S.reflections[d], id) : rOverall(S.reflections[d])).filter(x => x !== null);
  return v.length ? mean(v) : null;
}
function periodGroup(from, to, g) {
  const v = reflDates().filter(d => d >= from && d <= to).map(d => rGroup(S.reflections[d], g)).filter(x => x !== null);
  return v.length ? mean(v) : null;
}
function computeInsights() {
  const dates = reflDates();
  if (dates.length < 7) return null;
  const out = [];
  const t = today();
  // habits vs how you felt
  S.habits.forEach(h => {
    const days = dates.filter(d => d <= t && habitDue(h, d) && !isRest(h, d) && !isSick(d));
    const yes = days.filter(d => isDone(h, d)), no = days.filter(d => !isDone(h, d));
    if (yes.length < 3 || no.length < 3) return;
    let best = null;
    METRICS.forEach(([id]) => {
      const a = yes.map(d => rScore(S.reflections[d], id)).filter(x => x !== null), b = no.map(d => rScore(S.reflections[d], id)).filter(x => x !== null);
      if (a.length < 3 || b.length < 3) return;
      const diff = mean(a) - mean(b);
      if (!best || Math.abs(diff) > Math.abs(best.diff)) best = { id, diff };
    });
    if (best && Math.abs(best.diff) >= .5) out.push({ w: Math.abs(best.diff), text: `On days you did <b>${esc(h.name)}</b>, your ${mLabel(best.id).toLowerCase()} was ${best.diff > 0 ? 'higher' : 'lower'} by ${Math.abs(best.diff).toFixed(1)} of 4 points (${yes.length} days vs ${no.length}).`, good: best.diff > 0 });
  });
  // does finishing a category's habits show up in that category's rating?
  CATS.forEach(c => {
    const hs = S.habits.filter(h => h.cat === c);
    if (!hs.length) return;
    const full = [], part = [];
    dates.forEach(d => {
      const due = hs.filter(h => !isWeekly(h) && habitDue(h, d) && !isSick(d));
      const g = rGroup(S.reflections[d], c);
      if (!due.length || g === null) return;
      (due.every(h => isDone(h, d) || isRest(h, d)) ? full : part).push(g);
    });
    if (full.length >= 3 && part.length >= 3) {
      const diff = mean(full) - mean(part);
      if (Math.abs(diff) >= 10) out.push({ w: Math.abs(diff) / 25, text: `On days you finished all your <b>${c}</b> habits, your ${c} rating was ${Math.round(Math.abs(diff))} points ${diff > 0 ? 'higher' : 'lower'} (${full.length} vs ${part.length} days).`, good: diff > 0 });
    }
  });
  // water goal vs mood and energy
  const wy = dates.filter(d => (S.water.log[d] || 0) >= S.water.goal), wn = dates.filter(d => (S.water.log[d] || 0) < S.water.goal);
  if (wy.length >= 3 && wn.length >= 3) {
    const f = d => (rScore(S.reflections[d], 'energy') + rScore(S.reflections[d], 'mood')) / 2;
    const diff = mean(wy.filter(d => !isNaN(f(d))).map(f)) - mean(wn.filter(d => !isNaN(f(d))).map(f));
    if (Math.abs(diff) >= .5) out.push({ w: Math.abs(diff), text: `On days you hit your water goal, your mood and energy were ${diff > 0 ? 'higher' : 'lower'} by ${Math.abs(diff).toFixed(1)} points.`, good: diff > 0 });
  }
  // sleep vs the day
  const good = dates.filter(d => rScore(S.reflections[d], 'sleep') === 4), bad = dates.filter(d => { const x = rScore(S.reflections[d], 'sleep'); return x !== null && x < 4; });
  if (good.length >= 3 && bad.length >= 3) {
    let best = null;
    ['focus', 'learn', 'mood', 'energy'].forEach(id => {
      const a = good.map(d => rScore(S.reflections[d], id)).filter(x => x !== null), b = bad.map(d => rScore(S.reflections[d], id)).filter(x => x !== null);
      if (a.length < 3 || b.length < 3) return;
      const diff = mean(a) - mean(b);
      if (!best || Math.abs(diff) > Math.abs(best.diff)) best = { id, diff };
    });
    if (best && Math.abs(best.diff) >= .5) out.push({ w: Math.abs(best.diff), text: `After a great night of sleep, your ${mLabel(best.id).toLowerCase()} was ${best.diff > 0 ? 'higher' : 'lower'} by ${Math.abs(best.diff).toFixed(1)} points.`, good: best.diff > 0 });
  }
  // best and worst weekday
  const byDow = {};
  dates.forEach(d => { const o = rOverall(S.reflections[d]); if (o !== null) (byDow[dowMon(d)] = byDow[dowMon(d)] || []).push(o); });
  const ds = Object.keys(byDow).filter(k => byDow[k].length >= 2).map(k => [k, mean(byDow[k])]).sort((a, b) => b[1] - a[1]);
  if (ds.length >= 3 && ds[0][1] - ds[ds.length - 1][1] >= 10)
    out.push({ w: (ds[0][1] - ds[ds.length - 1][1]) / 25, text: `Your best day is usually <b>${DOW_NAMES[ds[0][0]]}</b> (${Math.round(ds[0][1])}%), your toughest is <b>${DOW_NAMES[ds[ds.length - 1][0]]}</b> (${Math.round(ds[ds.length - 1][1])}%).`, good: null });
  return out.sort((a, b) => b.w - a.w).slice(0, 5);
}
function spark(vals, w = 300, h = 54) {
  const pts = vals.map((v, i) => v === null ? null : [i * (w / (vals.length - 1)), h - 4 - (h - 8) * v / 100]).filter(Boolean);
  if (pts.length < 2) return '';
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" preserveAspectRatio="none"><path d="${smooth(pts)}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke" class="draw"/></svg>`;
}
function insightsHtml() {
  const dates = reflDates();
  if (dates.length < 3) return `<div class="glass empty">Answer the daily reflection for a few days. After 3 days you see trends, after 7 days the app starts to show what actually helps you feel better.<br><b>${dates.length} of 7 days so far.</b></div>`;
  const t = today();
  const days14 = Array.from({ length: 14 }, (_, i) => addDays(t, i - 13));
  const series = days14.map(d => S.reflections[d] ? rOverall(S.reflections[d]) : null);
  const thisW = periodAvg(addDays(t, -6), t), lastW = periodAvg(addDays(t, -13), addDays(t, -7));
  const delta = thisW !== null && lastW !== null ? Math.round(thisW - lastW) : null;
  const grow = GROUPS.map(g => {
    const a = periodGroup(addDays(t, -6), t, g), b = periodGroup(addDays(t, -13), addDays(t, -7), g);
    if (a === null) return '';
    const col = g === 'Day' ? 'var(--accent)' : CATCOL[g];
    return `<div class="mrow cat"><span><b class="dot" style="background:${col}"></b>${g === 'Day' ? 'Day' : g}</span><div class="bar"><i style="width:${a}%;background:${col}"></i></div><b>${Math.round(a)}</b>${b === null ? '<em></em>' : a - b > 3 ? `<em class="up">▲ ${Math.round(a - b)}</em>` : a - b < -3 ? `<em class="down">▼ ${Math.round(b - a)}</em>` : '<em>steady</em>'}</div>`;
  }).join('');
  const rows = GROUPS.map(g => {
    const qs = REFLECTION.filter(q => q.cat === g).map(q => {
      const a = periodAvg(addDays(t, -6), t, q.id);
      return a === null ? '' : `<div class="mrow"><span>${q.label}</span><div class="bar"><i style="width:${a / 4 * 100}%"></i></div><b>${Math.round(a / 4 * 100)}</b><em></em></div>`;
    }).join('');
    return qs ? `<div class="meta" style="margin:12px 0 2px">${g}</div>${qs}` : '';
  }).join('');
  const ins = computeInsights();
  return `<div class="glass card"><div class="row"><div class="grow"><div class="meta">Wellbeing, last 7 days</div><div class="mval" style="font-size:44px;margin-top:4px">${thisW === null ? '–' : cnt('s-well', Math.round(thisW)) + '%'}</div></div>
      ${delta === null ? '' : `<div class="${delta >= 0 ? 'up' : 'down'}" style="font-size:15px">${delta >= 0 ? '▲' : '▼'} ${Math.abs(delta)} pts vs last week</div>`}</div>
      ${spark(series)}<div class="meta" style="margin-top:6px">Last 14 days</div></div>
    <div class="glass card"><div class="meta" style="margin-bottom:10px">Rating per area, last 7 days (0 to 100)</div>${grow}
      <details><summary>All questions</summary>${rows}</details></div>
    <h2>What helps you <span>patterns</span></h2>
    ${ins === null ? `<div class="glass empty">Patterns unlock after 7 reflections (${dates.length} so far). Then the app compares your good and bad days with your habits.</div>`
      : ins.length ? ins.map(i => `<div class="glass card insight ${i.good === true ? 'pos' : i.good === false ? 'neg' : ''}">${i.text}</div>`).join('') + '<p class="hint">These are patterns in your own data, not proof of cause. More days make them more reliable.</p>'
      : '<div class="glass empty">No clear pattern yet. Keep logging habits and reflections, it takes a few weeks to see differences.</div>'}`;
}
function showSummary(d) {
  const r = S.reflections[d], o = rOverall(r);
  const avg = periodAvg(addDays(d, -14), addDays(d, -1));
  const ra = avg === null ? null : Math.round(avg);
  const cmp = ra === null ? 'This is your first score to compare against.' : o >= ra + 3 ? `Above your 14-day average of ${ra}%.` : o <= ra - 3 ? `Below your 14-day average of ${ra}%.` : `Right around your 14-day average of ${ra}%.`;
  const gs = GROUPS.map(g => [g, rGroup(r, g)]).filter(x => x[1] !== null);
  const cs = gs.filter(x => x[0] !== 'Day');
  const high = cs.slice().sort((a, b) => b[1] - a[1])[0], low = cs.slice().sort((a, b) => a[1] - b[1])[0];
  const ins = computeInsights();
  const tip = ins && ins.length ? ins[0].text : `Keep going: after ${Math.max(0, 7 - reflDates().length)} more reflection(s) the app shows which habits lift your mood.`;
  openSheet(`<h3>Day score</h3><div class="mval" style="font-size:64px;margin:6px 0">${cnt('daysc', o)}%</div><div class="meta" style="font-size:14px">${cmp}</div>
    <div style="margin-top:14px">${gs.map(([g, v]) => { const col = g === 'Day' ? 'var(--accent)' : CATCOL[g]; return `<div class="mrow cat"><span><b class="dot" style="background:${col}"></b>${g}</span><div class="bar"><i style="width:${v}%;background:${col}"></i></div><b>${v}</b><em></em></div>`; }).join('')}</div>
    ${high && low && high[0] !== low[0] ? `<div class="facts"><div><span>Strongest area</span><b>${high[0]}</b></div><div><span>Needs attention</span><b>${low[0]}</b></div></div>` : ''}
    <div class="desc" style="margin-top:12px">${tip}</div>
    <div class="actions"><button class="btn primary" data-act="closesheet">Close</button></div>`);
  delete prevCount.daysc; runCounts(false);
}
/* ---------- stats ---------- */
const colChart = (arr, cls = '') => `<div class="cols ${cls}">${arr.map(x => `<div class="col ${x.hi ? 'hi' : ''}"><em>${x.v === null ? '' : x.v}</em><div class="colbar"><i style="height:${Math.max(4, x.h)}%"></i></div><span>${x.l}</span></div>`).join('')}</div>`;
function viewStats(v) {
  const t = today(), si = streakInfo();
  const last7 = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
  const week = last7.map(d => ({ d, r: dayStats(d) }));
  const withDue = week.filter(x => x.r.due);
  const weekPct = withDue.length ? Math.round(withDue.reduce((a, x) => a + x.r.ratio, 0) / withDue.length * 100) : 0;
  const months = Array.from({ length: 6 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 5 + i); return d; });
  const monthly = months.map(md => {
    const n = new Date(md.getFullYear(), md.getMonth() + 1, 0).getDate(); let sum = 0, c = 0;
    for (let i = 1; i <= n; i++) { const d = `${md.getFullYear()}-${pad(md.getMonth() + 1)}-${pad(i)}`; if (d > t) break; const s = dayStats(d); if (s.due) { sum += s.ratio; c++; } }
    return { label: md.toLocaleDateString('en-GB', { month: 'short' }), r: c ? Math.round(sum / c * 100) : 0 };
  });
  const maxW = Math.max(S.water.goal, ...last7.map(d => S.water.log[d] || 0));
  const start = addDays(weekStart(t), -52 * 7);
  let heat = '';
  for (let d = start; d <= addDays(weekStart(t), 6); d = addDays(d, 1)) {
    if (d > t) { heat += '<i style="opacity:.25"></i>'; continue; }
    const s = dayStats(d);
    const bg = !s.due ? '' : s.complete && s.done ? 'background:var(--ok)' : s.ratio > 0 ? `background:rgba(214,214,219,${(.2 + s.ratio * .8).toFixed(2)})` : s.complete ? 'background:var(--rest)' : '';
    heat += `<i style="${bg}" title="${d}"></i>`;
  }
  const perHabit = S.habits.filter(h => !h.archived).map(h => ({ h, s: habitStreak(h), r: rate30(h) })).sort((a, b) => b.s.cur - a.s.cur);
  const catRows = CATS.map(c => {
    const rs = S.habits.filter(h => h.cat === c && !h.archived).map(rate30).filter(x => x !== null);
    if (!rs.length) return '';
    const val = Math.round(mean(rs));
    return `<div class="arow"><div class="atop"><b class="dot" style="background:${CATCOL[c]}"></b><span>${c}</span><b class="anum">${val}%</b></div>${barHtml('cr:' + c, val, '', '', CATCOL[c])}</div>`;
  }).join('');
  const ring = (pct, key, lab) => `<div class="glass card kpi">${dayRing(pct, key)}<span>${lab}</span></div>`;
  v.innerHTML = `<div class="kpis">${ring(weekPct, 'kw', 'This week')}
      <div class="glass card kpi"><span class="flame big">${IC.flame}</span><b>${cnt('s-streak', si.cur)}</b><span>Streak</span></div>
      <div class="glass card kpi"><span class="flame big dimf">${IC.growth}</span><b>${cnt('s-best', si.best)}</b><span>Best</span></div></div>
    <div class="sect"><span class="mono">LAST 7 DAYS</span></div>
    <div class="glass card">${colChart(week.map(x => ({ l: DOW[dowMon(x.d)], h: x.r.due ? x.r.ratio * 100 : 0, v: x.r.due ? Math.round(x.r.ratio * 100) : null, hi: x.d === t })))}</div>
    <div class="sect"><span class="mono">MONTHLY COMPLETION</span></div>
    <div class="glass card">${colChart(monthly.map((x, i) => ({ l: x.label, h: x.r, v: x.r + '%', hi: i === 5 })))}</div>
    <div class="sect"><span class="mono">THIS YEAR</span></div>
    <div class="glass card"><div class="heat">${heat}</div></div>
    ${catRows ? `<div class="sect"><span class="mono">BY CATEGORY</span><span class="mono dimm">LAST 30 DAYS</span></div><div class="glass card sgroup">${catRows}</div>` : ''}
    <div class="sect"><span class="mono">HABIT STREAKS</span></div>
    ${perHabit.length ? `<div class="glass card sgroup">${perHabit.map(({ h, s, r }) => `<div class="srow"><b class="dot" style="background:${CATCOL[h.cat]}"></b><div class="grow"><div class="name">${esc(h.name)}</div><div class="meta">Best ${s.best}${r === null ? '' : ' · ' + r + '% in 30 days'}</div></div><span class="streakpill">${IC.flame}${s.cur}${h.period === 'week' ? 'w' : ''}</span></div>`).join('')}</div>` : `<div class="glass card emptyviz"><span class="eic">${IC.habits}</span><div class="cititle">No habits yet</div><div class="meta">Add habits in Plan to see streaks.</div></div>`}
    <div class="sect"><span class="mono">WATER</span><span class="mono dimm">LAST 7 DAYS</span></div>
    <div class="glass card">${colChart(last7.map(d => ({ l: DOW[dowMon(d)], h: (S.water.log[d] || 0) / maxW * 100, v: null, hi: d === t })), 'blue')}</div>`;
}

/* ---------- more / settings ---------- */
const optSeg = (k, opts) => `<div class="seg">${opts.map(([val, label]) => `<button type="button" class="${String(S.settings[k]) === String(val) ? 'on' : ''}" data-act="setopt" data-k="${k}" data-v="${val}">${label}</button>`).join('')}</div>`;
function viewPlan(v) {
  const body = sub.plan === 'habits' ? embed(viewHabits) : embed(viewCalendar);
  v.innerHTML = head('SCHEDULE', 'Plan', sub.plan === 'habits' ? '<button class="btn small primary" data-act="newhabit">+ Habit</button>' : '') +
    seg('plan', [['cal', 'Calendar'], ['habits', 'Habits']]) + body;
}
/* ---------- body: gym plan and food ---------- */
const GYM_SHORT = ['Chest', 'Back', 'Shoulders'];
function exCard(di, k, n, sets) {
  const key = liftKey(di, n), l = liftLatest(key);
  return `<div class="exrow ex2"><span class="exn">${k + 1}</span><div class="grow"><div class="name">${esc(n)}</div><div class="exmeta"><span class="setchip">${esc(sets)}</span><span class="meta liftnote">${esc(liftNote(key))}</span></div></div>
    <label class="kgbox kgbig"><input class="kginput" type="number" inputmode="decimal" step="0.5" min="0" max="999" data-lift="${esc(key)}" value="${l ? l.kg : ''}" placeholder="–" aria-label="Weight in kg for ${esc(n)}"><span>kg</span></label></div>`;
}
function gymHtml() {
  const plan = PHOTOS.find(p => p.id === 'plan'), d = plan.days[gymDay], t = today();
  const logged = d.ex.filter(([n]) => { const l = liftLatest(liftKey(gymDay, n)); return l && l.d === t; }).length;
  const hasData = Object.keys(S.lifts).length > 0;
  return `<div class="daypick">${plan.days.map((x, i) => `<button class="${i === gymDay ? 'on' : ''}" data-act="gday" data-i="${i}"><b>${i + 1}</b><span>${GYM_SHORT[i] || x.name}</span></button>`).join('')}</div>
    <div class="glass card gymhero"><div class="gh-l"><div class="mono">DAY ${gymDay + 1}</div><div class="gh-t">${esc(d.focus)}</div>
      <div class="meta">${d.ex.length} exercises · ${d.ex.length * 3} sets</div>
      <div class="gprog">${barHtml('gp' + gymDay + t, Math.round(logged / d.ex.length * 100))}<span class="meta">${logged}/${d.ex.length} weights logged today</span></div></div>
      ${bodyFigures(DAY_HOT[gymDay].front, DAY_HOT[gymDay].back)}</div>
    <div class="sect"><span class="mono">EXERCISES</span><span class="mono dimm">TYPE YOUR KG</span></div>
    ${d.ex.map(([n, sx], k) => exCard(gymDay, k, n, sx)).join('')}
    ${hasData ? `<div class="sect"><span class="mono">STRENGTH PROGRESS</span></div>${liftsHtml()}` : ''}`;
}
const rangeCard = (k, label, val, goal, max, step, unit) => `<div class="glass card nutc"><div class="clabel"><span class="mono">${label}</span><span class="mono dimm">GOAL ${goal} ${unit.toUpperCase()}</span></div>
  <div class="nutrow"><button class="rbtn" data-act="nstep" data-k="${k}" data-d="${-step}" aria-label="Less">−</button><div class="bigno"><span id="${k}v">${val}</span><small> ${unit}</small></div><button class="rbtn" data-act="nstep" data-k="${k}" data-d="${step}" aria-label="More">+</button></div>
  <div class="rwrap"><input type="range" class="bigrange ${val >= goal ? 'hit' : ''}" data-k="${k}" min="0" max="${max}" step="${step}" value="${val}" style="--p:${val / max * 100}%" aria-label="${label}"><i class="gmark" style="left:${Math.min(100, goal / max * 100)}%"></i></div>
  <div class="rtick"><span>0</span><span>${max}</span></div></div>`;
function foodHtml() {
  const d = nutDay(), g = S.nutrition.goal, t = today();
  const sup = S.nutrition.supps, log = S.nutrition.supplog[t] || {}, taken = sup.filter(x => log[x.id]).length;
  const mk = Math.max(100, Math.ceil(g.kcal * 1.5 / 50) * 50), mp = Math.max(10, Math.ceil(g.protein * 1.6 / 5) * 5);
  return `${rangeCard('kcal', 'CALORIES', d.kcal, g.kcal, mk, 50, 'kcal')}${rangeCard('protein', 'PROTEIN', d.protein, g.protein, mp, 5, 'g')}
    <div class="sect"><span class="mono">SUPPLEMENTS</span><span class="mono dimm">${sup.length ? taken + '/' + sup.length + ' TAKEN' : 'NONE YET'}</span></div>
    <div class="glass card sgroup">${sup.length ? sup.map(x => `<div class="srow"><button class="stick ${log[x.id] ? 'on' : ''}" data-act="supptoggle" data-id="${x.id}" aria-label="Taken">${IC.tick}</button><div class="grow" data-act="editsupp" data-id="${x.id}"><div class="name">${esc(x.name)}</div>${x.note ? `<div class="meta">${esc(x.note)}</div>` : ''}</div></div>`).join('') : '<div class="meta" style="padding:14px 0">Add the supplements you take. Then tick them off every day.</div>'}
      <button class="btn wide" data-act="newsupp">+ Add supplement</button></div>
    ${waterCard(t)}`;
}
function suppSheet(x) {
  openSheet(`<h3>${x ? 'Edit supplement' : 'New supplement'}</h3><label>Name</label><input id="suname" value="${x ? esc(x.name) : ''}" placeholder="e.g. Creatine, Vitamin D">
    <label>Note (optional)</label><input id="sunote" value="${x && x.note ? esc(x.note) : ''}" placeholder="e.g. 5 g with breakfast">
    <div class="actions">${x ? `<button class="btn danger" data-act="delsupp" data-id="${x.id}">Delete</button>` : ''}<button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savesupp" data-id="${x ? x.id : ''}">Save</button></div>`);
}
document.addEventListener('input', e => {
  const el = e.target.closest && e.target.closest('.bigrange'); if (!el) return;
  const k = el.dataset.k, val = Number(el.value), day = S.nutrition.logs[today()] = S.nutrition.logs[today()] || { kcal: 0, protein: 0 };
  day[k] = val; el.style.setProperty('--p', val / el.max * 100 + '%'); el.classList.toggle('hit', val >= S.nutrition.goal[k]);
  const out = document.getElementById(k + 'v'); if (out) out.textContent = val; buzz(3); save();
});
function viewBody(v) {
  v.innerHTML = head('TRAIN AND FUEL', 'Body') + seg('body', [['gym', 'Gym'], ['food', 'Food']]) + (sub.body === 'food' ? foodHtml() : gymHtml());
}

function viewGrowth(v) {
  const s = sub.growth;
  let body;
  if (s === 'goals') body = embed(viewGoals);
  else if (s === 'income') body = embed(viewIncome);
  else if (s === 'stats') body = embed(viewStats);
  else body = wheelCard(true);
  v.innerHTML = head('PROGRESS', 'Growth') + seg('growth', [['wheel', 'Wheel'], ['goals', 'Goals'], ['income', 'Income'], ['stats', 'Stats']]) + body;
}

/* ---------- wellbeing tab: daily review, conclusions and tips for tomorrow ---------- */
const TIPS = {
  mood: 'Start tomorrow with a 10 minute walk in daylight and message one person you like.',
  energy: 'Drink a big glass of water when you wake up, eat a real breakfast and keep caffeine before 2 pm.',
  sleep: 'Be in bed 45 minutes earlier, switch screens off 30 minutes before and keep the room cool and dark.',
  calm: 'Do 5 minutes of slow breathing (4 seconds in, 6 out) in the morning and before bed. Plan fewer things.',
  motivation: 'Pick one small win for the first hour and do it before you check your phone.',
  satisfaction: 'Write down the 3 things that matter tomorrow. Finishing those is enough.',
  body: 'Stretch for 10 minutes and take a lighter session if you are still sore.',
  training: 'Fix a time for your workout and pack your gym bag tonight.',
  diet: 'Prepare your meals tonight and plan the protein for each meal.',
  moneywork: 'Block one focused hour for income work first thing, for example filming or posting.',
  spend: 'Set a spending limit for tomorrow and skip unplanned purchases.',
  moneyconf: 'Open Growth and check your income numbers. Seeing small progress calms worry.',
  social: 'Meet or call one person tomorrow, even for 10 minutes.',
  convo: 'Ask two open questions in your next conversation and listen fully.',
  reach: 'Send one message to a friend or help someone with something small.',
  learn: 'Reserve 30 minutes for reading or a course with your phone out of reach.',
  focus: 'Put your phone in another room while you work and use 25 minute focus blocks.',
  deep: 'Plan one 2 hour deep work block in the morning with notifications off.',
  lookconf: 'Do your full care routine and wear something you feel good in.',
  groom: 'Do your grooming and skincare routine tonight before bed.',
  posture: 'Set 3 posture reminders and do 5 minutes of shoulder and neck mobility.',
};
function answerText(q, r) {
  const a = r[q.id];
  return q.type === 'emoji' ? EMOJI[a] : q.type === 'abc' ? q.opts[a] : a + '/10';
}
function analyse(d) {
  const r = S.reflections[d], o = rOverall(r);
  const strengths = [], problems = [];
  REFLECTION.forEach(q => { const sc = rScore(r, q.id); if (sc === null) return; if (sc >= 3.2) strengths.push({ q, sc }); else if (sc <= 1.2) problems.push({ q, sc }); });
  strengths.sort((a, b) => b.sc - a.sc); problems.sort((a, b) => a.sc - b.sc);
  const avg = periodAvg(addDays(d, -14), addDays(d, -1));
  const gs = WGROUPS.map(g => ({ g, v: rGroup(r, g), avg: periodGroup(addDays(d, -14), addDays(d, -1), g) })).filter(x => x.v !== null);
  const drops = gs.filter(x => x.avg !== null && x.v - x.avg <= -10).sort((a, b) => (a.v - a.avg) - (b.v - b.avg));
  const rises = gs.filter(x => x.avg !== null && x.v - x.avg >= 10).sort((a, b) => (b.v - b.avg) - (a.v - a.avg));
  const verdict = o >= 75 ? 'A strong day. Keep the same routine and protect what worked.' : o >= 55 ? 'A solid day with some room to improve.' : o >= 35 ? 'A mixed day. A few fixes tomorrow will lift it.' : 'A tough day. Be kind to yourself and keep tomorrow simple.';
  const missed = S.habits.filter(h => !h.archived && !isWeekly(h) && habitDue(h, d) && !isDone(h, d) && !isRest(h, d));
  const tips = problems.slice(0, 4).map(p => ({ title: p.q.label, text: TIPS[p.q.id] }));
  if (missed.length) tips.push({ title: 'Habits', text: `You missed ${missed.slice(0, 3).map(h => '<b>' + esc(h.name) + '</b>').join(', ')}. Do ${missed.length === 1 ? 'it' : 'them'} early tomorrow, before anything else.` });
  if ((S.water.log[d] || 0) < S.water.goal * .8) tips.push({ title: 'Water', text: `You drank ${S.water.log[d] || 0} of ${S.water.goal} ml. Have a glass right after waking and a flask by noon.` });
  if (o < 40 && tips.length > 3) tips.length = 3;
  const ins = computeInsights();
  return { o, avg, gs, drops, rises, strengths, problems, verdict, tips, pattern: ins && ins.length ? ins[0].text : null };
}
function viewWell(v) {
  const dates = reflDates(), t = today();
  const d = wbDay && S.reflections[wbDay] ? wbDay : (dates.length ? dates[dates.length - 1] : t);
  const has = !!S.reflections[d], idx = dates.indexOf(d);
  const todayDone = !!S.reflections[t];
  const cta = `<button class="glass card checkin" data-act="reflect"><div class="ciring">${IC.sun}</div><div class="grow"><div class="mono">DAILY CHECK-IN</div><div class="cititle">${todayDone ? 'Edit today' : 'Start today'}</div><div class="meta">20 quick taps, no typing</div></div><span class="chev">›</span></button>`;
  if (!has) {
    v.innerHTML = head('DAILY REVIEW', 'Wellbeing') + cta + `<div class="glass card emptyviz"><span class="eic">${IC.well}</span><div class="cititle">Your review appears here</div><div class="meta">Answer the check-in once. You get your day score, what went well, what went wrong and what to do tomorrow. After a week you also see patterns.</div></div>`;
    return;
  }
  const a = analyse(d);
  const dayLabel = d === t ? 'Today' : d === addDays(t, -1) ? 'Yesterday' : parse(d).toLocaleDateString('en-GB', { weekday: 'long' });
  const cmp = a.avg === null ? 'This is your first score to compare against.' : a.o >= a.avg + 3 ? `${Math.round(a.o - a.avg)} points above your 14-day average (${Math.round(a.avg)}).` : a.o <= a.avg - 3 ? `${Math.round(a.avg - a.o)} points below your 14-day average (${Math.round(a.avg)}).` : `Right around your 14-day average (${Math.round(a.avg)}).`;
  const series = Array.from({ length: 14 }, (_, i) => { const x = addDays(d, i - 13); return S.reflections[x] ? rOverall(S.reflections[x]) : null; });
  const word = x => x >= 70 ? 'Strong' : x >= 45 ? 'Okay' : 'Weak';
  v.innerHTML = head('DAILY REVIEW', 'Wellbeing') + (todayDone ? '' : cta) + `
    <div class="daynav"><button data-act="wbprev" ${idx <= 0 ? 'disabled' : ''} aria-label="Earlier">‹</button><b>${dayLabel} · ${parse(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</b><button data-act="wbnext" ${idx >= dates.length - 1 ? 'disabled' : ''} aria-label="Later">›</button></div>
    <div class="glass card hero3">${dayRing(a.o, 'wb' + d)}<div class="wbtxt"><div class="mono">DAY SCORE</div><div class="verdict">${a.verdict}</div><div class="meta">${cmp}</div></div></div>
    ${spark(series) ? `<div class="glass card"><div class="clabel"><span class="mono">LAST 14 DAYS</span></div>${spark(series)}</div>` : ''}
    <div class="sect"><span class="mono">AREAS</span></div>
    <div class="glass card sgroup">${a.gs.map(x => { const col = WCOL[x.g], dl = x.avg === null ? null : Math.round(x.v - x.avg);
      return `<div class="arow"><div class="atop"><b class="dot" style="background:${col}"></b><span>${WNAME[x.g]}</span><em class="${x.v >= 70 ? 'up' : x.v < 45 ? 'down' : ''}">${word(x.v)}</em><b class="anum">${x.v}</b>${dl === null || Math.abs(dl) < 4 ? '' : `<i class="${dl > 0 ? 'up' : 'down'}">${dl > 0 ? '▲' : '▼'}${Math.abs(dl)}</i>`}</div>${barHtml('wa:' + x.g + d, x.v, '', '', col)}</div>`; }).join('')}</div>
    <div class="sect"><span class="mono">CONCLUSIONS</span></div>
    <div class="glass card concl">
      ${a.strengths.length ? `<div class="chead good">${IC.tick}<span>What went well</span></div>${a.strengths.slice(0, 4).map(x => `<div class="crow"><span>${x.q.label}</span><em>${answerText(x.q, S.reflections[d])}</em></div>`).join('')}` : ''}
      ${a.problems.length ? `<div class="chead bad"><svg viewBox="0 0 24 24" class="o"><path d="M12 7v6M12 17v.5"/></svg><span>What held you back</span></div>${a.problems.slice(0, 5).map(x => `<div class="crow"><span>${x.q.label}</span><em>${answerText(x.q, S.reflections[d])}</em></div>`).join('')}` : '<div class="chead good">' + IC.tick + '<span>No problems found today</span></div>'}
      ${a.drops.length ? `<div class="cnote down">${a.drops.slice(0, 2).map(x => `<b>${WNAME[x.g]}</b> dropped ${Math.round(x.avg - x.v)} points below your normal`).join('. ')}.</div>` : ''}
      ${a.rises.length ? `<div class="cnote up">${a.rises.slice(0, 2).map(x => `<b>${WNAME[x.g]}</b> was ${Math.round(x.v - x.avg)} points above your normal`).join('. ')}.</div>` : ''}
      ${a.pattern ? `<div class="cnote">Pattern in your data: ${a.pattern}</div>` : ''}
    </div>
    <div class="sect"><span class="mono">FOR TOMORROW</span><span class="mono dimm">${a.tips.length} STEPS</span></div>
    <div class="glass card tomorrow">${a.tips.length ? a.tips.map((x, i) => `<div class="trow"><span class="tnumb">${i + 1}</span><div><div class="ttl">${x.title}</div><div class="meta" style="color:var(--text);opacity:.82">${x.text}</div></div></div>`).join('') : `<div class="trow"><span class="tnumb">✓</span><div><div class="ttl">Keep it going</div><div class="meta">Nothing to fix. Repeat what worked today.</div></div></div>`}</div>
    <div class="sect"><span class="mono">TRENDS AND PATTERNS</span></div>
    ${insightsHtml()}`;
}

const setRow = (ic, title, sub, right) => `<div class="srow"><span class="sic">${IC[ic]}</span><div class="grow"><div class="name">${title}</div>${sub ? `<div class="meta">${sub}</div>` : ''}</div>${right || ''}</div>`;
const numField = (id, val, unit) => `<label class="nf"><input id="${id}" type="number" inputmode="numeric" value="${val}"><span>${unit}</span></label>`;
function viewMore(v) {
  const archived = S.habits.filter(h => h.archived);
  const lastExp = S.settings.lastExport ? parse(S.settings.lastExport).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'never';
  const on = sickNow(), g = S.nutrition.goal;
  v.innerHTML = `<div class="phead"><div class="titlerow"><button class="gearbtn" data-tab="today" aria-label="Back">${IC.back}</button><div><div class="mono">PREFERENCES</div><h1>Settings</h1></div></div></div>
    <div class="sect"><span class="mono">HEALTH</span></div>
    <div class="glass card sgroup ${on ? 'sickon' : ''}">
      ${setRow('moon', on ? 'Sick mode is on' : 'Sick mode', on ? 'Streaks are frozen. Get well soon.' : 'Freeze all streaks while you are ill', `<button class="tog ${on ? 'on' : ''}" data-act="sick" aria-label="Sick mode"></button>`)}
    </div>
    <p class="hint">While it is on, habit streaks, the day streak and your 30-day rates are frozen. Sick days do not count and do not break anything.</p>
    <div class="sect"><span class="mono">GOALS</span></div>
    <div class="glass card sgroup">
      ${setRow('drop', 'Daily water goal', '', numField('wgoal', S.water.goal, 'ml'))}
      ${setRow('glass', 'Glass size', 'Glass button adds', numField('wglass', S.water.glass || 250, 'ml'))}
      ${setRow('flask', 'Flask size', 'Flask button adds', numField('wflask', S.water.flask || 1000, 'ml'))}
      ${setRow('nutrition', 'Calories', 'Daily target', numField('ngk', g.kcal, 'kcal'))}
      ${setRow('body', 'Protein', 'Daily target', numField('ngp', g.protein, 'g'))}
      <button class="btn primary wide" data-act="savewater">Save goals</button>
    </div>
    <div class="sect"><span class="mono">YOUR DAY</span></div>
    <div class="glass card sgroup">
      <div class="srow col">${setRow('sun', 'A new day starts at', 'Useful if you log after midnight')}${optSeg('dayStart', [[0, 'Midnight'], [2, '2 am'], [4, '4 am'], [6, '6 am']])}</div>
      ${setRow('sound', 'Sounds', '', `<button class="tog ${S.settings.sound ? 'on' : ''}" data-act="setopt" data-k="sound" data-v="${!S.settings.sound}" aria-label="Sounds"></button>`)}
      ${setRow('vibe', 'Haptics', 'May be ignored on iPhone', `<button class="tog ${S.settings.haptics ? 'on' : ''}" data-act="setopt" data-k="haptics" data-v="${!S.settings.haptics}" aria-label="Haptics"></button>`)}
    </div>
    <div class="sect"><span class="mono">SECURITY</span></div>
    <div class="glass card sgroup">
      ${setRow('lock', 'App lock', S.settings.pin ? '4-digit code is on' : 'Off', `<button class="btn small" data-act="setpin">${S.settings.pin ? 'Change' : 'Set code'}</button>${S.settings.pin ? '<button class="btn small danger" data-act="rmpin">Remove</button>' : ''}`)}
      ${S.settings.pin ? `<div class="srow col"><div class="meta">Lock again after leaving the app for</div>${optSeg('lockAfter', [[0, 'Right away'], [30, '30 sec'], [300, '5 min']])}</div>` : ''}
    </div>
    ${archived.length ? `<div class="sect"><span class="mono">ARCHIVED HABITS</span></div><div class="glass card sgroup">${archived.map(h => setRow('habits', esc(h.name), h.cat, `<button class="btn small" data-act="unarchive" data-id="${h.id}">Restore</button>`)).join('')}</div>` : ''}
    <div class="sect"><span class="mono">DATA BACKUP</span><span class="mono dimm">LAST: ${lastExp.toUpperCase()}</span></div>
    <div class="glass card sgroup">
      <div class="meta" style="padding:0 2px 4px">Your data lives only on this phone. If you delete the app or clear Safari data, it is gone.</div>
      <div class="bgrid"><button class="bbtn" data-act="export">${IC.save}<span>Export file</span></button><button class="bbtn" data-act="import"><svg viewBox="0 0 24 24" class="o"><path d="M12 15V4M7 8l5-5 5 5M5 20h14"/></svg><span>Import</span></button>
      <button class="bbtn" data-act="copybackup"><svg viewBox="0 0 24 24" class="o"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><span>Copy text</span></button><button class="bbtn" data-act="pastebackup"><svg viewBox="0 0 24 24" class="o"><rect x="5" y="5" width="14" height="16" rx="3"/><path d="M9 5a3 3 0 0 1 6 0M9 12h6M9 16h4"/></svg><span>Paste text</span></button></div>
      <input id="importfile" type="file" accept="application/json,.json" style="display:none">
    </div>
    <div class="sect"><span class="mono">ABOUT</span></div>
    <div class="glass card sgroup">${setRow('growth', 'SI app', 'Version 4.2')}<button class="btn danger wide" data-act="wipe">Delete all data</button></div>`;
}

/* ---------- plans and routines (built in the app, no pictures) ---------- */
const PHOTOS = [
  { id: 'plan', title: '3-day training plan', note: 'Chest and triceps, back and biceps, shoulders and torso.', cat: 'Physique',
    days: [
      { name: 'Day 1', focus: 'Chest, triceps, abs', ex: [['Chest press (machine)', '3 × 8–12'], ['Incline chest press', '3 × 8–12'], ['Butterfly (machine)', '3 × 12–15'], ['Dip machine', '3 × 10–12'], ['Abdominal press (machine)', '3 × 12–15']] },
      { name: 'Day 2', focus: 'Back, biceps', ex: [['Lat pull (machine)', '3 × 8–12'], ['Seated row (machine)', '3 × 8–12'], ['Lat pulldown', '3 × 10–12'], ['Biceps curl (machine)', '3 × 10–15']] },
      { name: 'Day 3', focus: 'Shoulders, rotators, torso, abs', ex: [['Shoulder press (machine)', '3 × 8–12'], ['Lateral raise (machine)', '3 × 12–15'], ['Reverse butterfly', '3 × 12–15'], ['Torso rotation', '3 × 12 per side'], ['Abdominal press (machine)', '3 × 12–15']] },
    ],
    extra: [] },
];
let photoCat = 'All';
const pill = n => `<span class="chip" style="position:static;display:inline-block">${esc(n)}</span>`;
function viewGallery(v) {
  const cats = ['All', ...new Set(PHOTOS.map(p => p.cat))];
  const shown = PHOTOS.filter(p => photoCat === 'All' || p.cat === photoCat);
  v.innerHTML = `<h1>Plans and routines</h1><p class="sub">Your training, muscle focus and evening routine.</p>
    <div class="cats">${cats.map(c => `<button class="${photoCat === c ? 'on' : ''}" data-act="pcat" data-c="${c}">${c}</button>`).join('')}</div>
    ${shown.map(p => `<div class="glass card flat row" data-act="photo" data-id="${p.id}"><div class="grow"><div class="name">${esc(p.title)}</div><div class="meta">${esc(p.note)}</div></div><span class="meta">›</span></div>`).join('')}`;
}
// anatomical body, front and back, with the trained muscles highlighted
const MUSCLE_PATHS = {
  front: [
    ['pecs', 'M70 92 Q88 88 98 100 Q96 120 88 124 Q72 122 66 110 Z'], ['pecs', 'M130 92 Q112 88 102 100 Q104 120 112 124 Q128 122 134 110 Z'],
    ['delt', 'M58 90 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0'], ['delt', 'M142 90 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0'],
    ['bic', 'M44 124 Q38 140 42 158 L50 158 Q54 140 50 124 Z'], ['bic', 'M156 124 Q162 140 158 158 L150 158 Q146 140 150 124 Z'],
    ['abs', 'M86 128 L114 128 L114 186 L86 186 Z'],
    ['obl', 'M66 132 L82 132 L82 186 L70 180 Z'], ['obl', 'M134 132 L118 132 L118 186 L130 180 Z'],
    ['quad', 'M74 226 Q82 224 94 226 L90 326 Q80 330 70 324 Z'], ['quad', 'M126 226 Q118 224 106 226 L110 326 Q120 330 130 324 Z'],
  ],
  back: [
    ['trap', 'M80 70 L100 62 L120 70 L110 96 L100 120 L90 96 Z'],
    ['lat', 'M72 100 Q66 140 88 178 L98 150 Z'], ['lat', 'M128 100 Q134 140 112 178 L102 150 Z'],
    ['delt', 'M58 90 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0'], ['delt', 'M142 90 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0'],
    ['tri', 'M44 124 Q38 140 42 158 L50 158 Q54 140 50 124 Z'], ['tri', 'M156 124 Q162 140 158 158 L150 158 Q146 140 150 124 Z'],
    ['ext', 'M96 96 L104 96 L104 200 L96 200 Z'],
    ['glu', 'M74 214 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0'], ['glu', 'M126 214 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0'],
    ['ham', 'M72 240 L90 240 L88 320 L72 320 Z'], ['ham', 'M128 240 L110 240 L112 320 L128 320 Z'],
    ['calf', 'M74 360 m-9 0 a9 22 0 1 0 18 0 a9 22 0 1 0 -18 0'], ['calf', 'M126 360 m-9 0 a9 22 0 1 0 18 0 a9 22 0 1 0 -18 0'],
  ],
};
const BODY_BASE = 'M100 14 m-22 0 a22 24 0 1 0 44 0 a22 24 0 1 0 -44 0 Z M92 52 L108 52 L108 72 L92 72 Z M62 78 Q100 70 138 78 L146 130 L140 200 L132 215 L68 215 L60 200 L54 130 Z M60 84 Q44 92 40 130 L34 200 L44 202 L52 140 L62 110 Z M140 84 Q156 92 160 130 L166 200 L156 202 L148 140 L138 110 Z M70 212 L66 330 L62 392 L80 394 L90 330 L98 216 Z M130 212 L134 330 L138 392 L120 394 L110 330 L102 216 Z';
function bodyView(view, hot) {
  const paths = MUSCLE_PATHS[view].map(([m, d]) => `<path d="${d}" class="${hot.includes(m) ? 'hot' : ''}"/>`).join('');
  return `<svg viewBox="0 0 200 410" class="anat" role="img" aria-label="${view} view"><defs><linearGradient id="hotgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#ff4d3d"/></linearGradient></defs><path d="${BODY_BASE}" class="skin"/>${paths}</svg>`;
}
function bodyFigures(hotFront, hotBack) {
  return `<div class="figs">${bodyView('front', hotFront)}${bodyView('back', hotBack)}</div>`;
}
const exRows = ex => ex.map(([n, s]) => `<div class="row" style="padding:7px 0"><div class="grow"><div class="name">${esc(n)}</div></div><span class="meta">${esc(s)}</span></div>`).join('');
const DAY_HOT = [
  { front: ['pecs', 'abs', 'obl', 'delt', 'bic'], back: ['tri'] },
  { front: ['bic'], back: ['lat', 'trap', 'delt', 'ext'] },
  { front: ['delt', 'abs', 'obl'], back: ['delt', 'trap', 'ext'] },
];

/* ---------- gym weights (kg per exercise, typed straight into the plan) ---------- */
const liftKey = (dayIdx, name) => `${dayIdx}:${name}`;
const liftLatest = key => { const h = S.lifts[key] || {}, ds = Object.keys(h).sort(); return ds.length ? { d: ds[ds.length - 1], kg: h[ds[ds.length - 1]] } : null; };
const liftNote = key => { const l = liftLatest(key); return l ? `Last: ${l.kg} kg · ${parse(l.d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : 'No weight yet'; };
function liftRow(dayIdx, name, sets) {
  const key = liftKey(dayIdx, name), l = liftLatest(key);
  return `<div class="exrow"><span class="exdot"></span><div class="grow"><div class="name">${esc(name)}</div><div class="meta">${esc(sets)}</div><div class="meta liftnote">${esc(liftNote(key))}</div></div>
    <label class="kgbox"><input class="kginput" type="number" inputmode="decimal" step="0.5" min="0" max="999" data-lift="${esc(key)}" value="${l ? l.kg : ''}" placeholder="–" aria-label="Weight in kg for ${esc(name)}"><span>kg</span></label></div>`;
}
// typing a weight logs it for today (clearing the field removes today's entry); no redraw, so the plan stays open
document.addEventListener('change', e => {
  const inp = e.target.closest && e.target.closest('.kginput');
  if (!inp) return;
  const key = inp.dataset.lift, raw = inp.value.replace(',', '.').trim(), kg = parseFloat(raw), t = today();
  if (raw === '') { if (S.lifts[key]) { delete S.lifts[key][t]; if (!Object.keys(S.lifts[key]).length) delete S.lifts[key]; } }
  else if (isNaN(kg) || kg < 0 || kg > 999) { toast('Enter a weight between 0 and 999 kg'); return; }
  else { (S.lifts[key] = S.lifts[key] || {})[t] = Math.round(kg * 10) / 10; inp.value = S.lifts[key][t]; }
  save();
  const n = inp.closest('.exrow').querySelector('.liftnote'); if (n) n.textContent = liftNote(key);
  if (raw !== '') { tone(660, .08); toast('Saved'); }
});
function liftChart(pts) {
  const W = 300, H = 130, L = 34, R = 12, T = 12, B = 22;
  const ys = pts.map(p => p.kg), t0 = parse(pts[0].d).getTime(), t1 = parse(pts[pts.length - 1].d).getTime();
  let lo = Math.min(...ys), hi = Math.max(...ys); if (hi === lo) { lo -= 1; hi += 1; } const padY = (hi - lo) * .15; lo = Math.max(0, lo - padY); hi += padY;
  const X = d => pts.length === 1 || t1 === t0 ? (L + W - R) / 2 : L + (parse(d).getTime() - t0) / (t1 - t0) * (W - L - R);
  const Y = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.d).toFixed(1)} ${Y(p.kg).toFixed(1)}`).join(' ');
  const area = `${line} L${X(pts[pts.length - 1].d).toFixed(1)} ${H - B} L${X(pts[0].d).toFixed(1)} ${H - B} Z`;
  const f = d => parse(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const r = v => Math.round(v * 10) / 10;
  return `<svg viewBox="0 0 ${W} ${H}" class="liftsvg" role="img" aria-label="Weight over time">
    <line x1="${L}" x2="${W - R}" y1="${Y(hi)}" y2="${Y(hi)}" class="lg"/><line x1="${L}" x2="${W - R}" y1="${Y(lo)}" y2="${Y(lo)}" class="lg"/>
    <text x="${L - 6}" y="${Y(hi) + 4}" text-anchor="end" class="lt">${r(hi)}</text><text x="${L - 6}" y="${Y(lo) + 4}" text-anchor="end" class="lt">${r(lo)}</text>
    ${pts.length > 1 ? `<path d="${area}" class="la"/><path d="${line}" class="ll"/>` : ''}
    ${pts.map(p => `<circle cx="${X(p.d).toFixed(1)}" cy="${Y(p.kg).toFixed(1)}" r="4" class="ld"><title>${f(p.d)}: ${p.kg} kg</title></circle>`).join('')}
    <text x="${L}" y="${H - 5}" class="lt">${f(pts[0].d)}</text>${pts.length > 1 ? `<text x="${W - R}" y="${H - 5}" text-anchor="end" class="lt">${f(pts[pts.length - 1].d)}</text>` : ''}</svg>`;
}
function liftsHtml() {
  const plan = PHOTOS.find(p => p.id === 'plan');
  const cards = [];
  plan.days.forEach((d, i) => d.ex.forEach(([n]) => {
    const h = S.lifts[liftKey(i, n)]; if (!h) return;
    const pts = Object.keys(h).sort().map(dd => ({ d: dd, kg: h[dd] })); if (!pts.length) return;
    const first = pts[0].kg, last = pts[pts.length - 1].kg, diff = Math.round((last - first) * 10) / 10, best = Math.max(...pts.map(p => p.kg));
    cards.push(`<div class="glass card"><div class="row"><div class="grow"><div class="name">${esc(n)}</div><div class="meta">${esc(d.name)} · Best ${best} kg · ${pts.length} ${pts.length === 1 ? 'entry' : 'entries'}</div></div>
      <div style="text-align:right"><b style="font-size:22px">${last} kg</b><div class="meta" style="color:${diff > 0 ? 'var(--ok)' : 'var(--dim)'}">${pts.length > 1 ? (diff > 0 ? '+' : '') + diff + ' kg' : 'first entry'}</div></div></div>${liftChart(pts)}</div>`);
  }));
  return cards.length ? cards.join('') : `<div class="glass card emptyviz"><span class="eic">${IC.body}</span><div class="cititle">No lifts yet</div><div class="meta">Open a training plan and type your kg next to an exercise. Your progress shows up here as a graph.</div><button class="btn primary" data-act="sub" data-t="body" data-v="plans">Open plans</button></div>`;
}
function planBody(p) {
  if (p.id === 'plan') return p.days.map((d, i) => `<details class="fold daycard" ${i === 0 ? 'open' : ''}><summary>${esc(d.name)} · ${esc(d.focus)}</summary>
      ${bodyFigures(DAY_HOT[i].front, DAY_HOT[i].back)}
      <div class="exlist">${d.ex.map(([n, s]) => liftRow(i, n, s)).join('')}</div></details>`).join('')
    + p.extra.map(x => `<details class="fold"><summary>${esc(x.title)}</summary><div style="margin-top:6px">${exRows(x.items)}</div></details>`).join('');
  if (p.runSteps) return `<div style="margin-top:6px">${p.runSteps.map(([n, s], i) => `<div class="row" style="padding:9px 0"><span class="stepnum">${i + 1}</span><div class="grow"><div class="name">${esc(n)}</div></div><span class="meta">${esc(s)}</span></div>`).join('')}</div>`;
  // evening routine as a mind map: a hub in the middle, steps branching off alternately left and right
  const branches = [...p.steps.map((s, i) => ({ n: i + 1, text: s })), ...p.extra.flatMap(x => x.items.map(([n, s]) => ({ n: '', text: n, sub: s, alt: true })))];
  return `<div class="mind"><div class="mhub"><span class="mhub-t">Before bed</span><span class="meta">8 steps, every night</span></div>
    <div class="mtree">${branches.map((b, i) => `<div class="mnode ${b.alt ? 'alt' : ''} ${i % 2 ? 'r' : 'l'}">${b.n ? `<span class="stepnum">${b.n}</span>` : ''}<div><div class="name">${esc(b.text)}</div>${b.sub ? `<div class="meta">${esc(b.sub)}</div>` : ''}</div></div>`).join('')}</div></div>`;
}
function photoViewer(p) {
  $('#modal-root').innerHTML = `<div class="lightbox"><div class="lbbar"><div class="grow"><div class="name">${esc(p.title)}</div><div class="meta">${esc(p.note)}</div></div>
    <button class="hbtn2" data-act="closesheet" aria-label="Close"><svg viewBox="0 0 24 24" class="o"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="lbscroll">${planBody(p)}</div></div>`;
}

/* ---------- nutrition (manual daily totals) ---------- */
const nutDay = () => S.nutrition.logs[today()] || { kcal: 0, protein: 0 };
// category filter that folds away, so the categories are not always on screen
const foldCats = (label, html) => `<details class="fold"><summary>${label}</summary><div class="cats" style="margin:10px 0 0">${html}</div></details>`;

function waterCard(d, compact) {
  const w = S.water.log[d] || 0, goal = S.water.goal, wp = w / goal, pct = Math.min(100, Math.round(wp * 100));
  const gl = S.water.glass || 250, fl = S.water.flask || 1000;
  const fl1 = fl % 1000 === 0 ? fl / 1000 + ' L' : fl + ' ml';
  const marks = Math.max(1, Math.min(12, Math.round(goal / gl)));
  const filled = Math.min(marks, Math.floor(w / gl));
  return `<div class="glass card wcardw ${wp >= 1 ? 'wfull' : ''}">
    <div class="clabel"><span class="mono">WATER</span><span class="mono dimm">${wp >= 1 ? 'GOAL REACHED' : Math.max(0, goal - w) + ' ML TO GO'}</span></div>
    <div class="wrow">
      <div class="wglass"><div class="wlvl" data-key="wg${d}" data-prop="height" data-to="${pct}" style="height:${pct}%"><i class="wv1"></i><i class="wv2"></i></div><i class="wshine"></i><i class="wbub b1"></i><i class="wbub b2"></i><i class="wbub b3"></i><span class="wpc">${cnt('wgp' + d, pct)}<small>%</small></span>${lastDrop ? '<i class="wdrop"></i>' : ''}</div>
      <div class="wside">
        <div class="bigno">${cnt('wml' + d, w)}<small> / ${goal} ml</small></div>
        <div class="drops">${Array.from({ length: marks }, (_, k) => `<i class="${k < filled ? 'on' : ''}"></i>`).join('')}</div>
        <div class="wbtns">
          <button class="wbtn" data-act="water" data-ml="${gl}" aria-label="Add a glass">${IC.glass}<b>+${gl}</b><small>glass</small></button>
          <button class="wbtn" data-act="water" data-ml="${fl}" aria-label="Add a flask">${IC.flask}<b>+${fl1}</b><small>flask</small></button>
        </div>
        <div class="wmini"><button data-act="watercustom">Custom amount</button><button data-act="water" data-ml="-1" aria-label="Undo last">${IC.undo} Undo</button></div>
      </div>
    </div></div>`;
}
function hydrationHtml(d) { return waterCard(d); }

function schedText(h) {
  if (isWeekly(h)) return h.type === 'bool' ? `${h.target}× per week` : `${h.target} ${h.unit} per week`;
  return !h.days ? 'Every day' : h.days.slice().sort().map(i => DOW_NAMES[i]).join(', ');
}
function viewHabits(v) {
  const d = selDay, active = S.habits.filter(h => !h.archived);
  const due = active.filter(h => habitDue(h, d)), other = active.filter(h => !habitDue(h, d));
  const cats = ['All', ...CATS];
  const shown = due.filter(h => habitCat === 'All' || h.cat === habitCat);
  const otherShown = other.filter(h => habitCat === 'All' || h.cat === habitCat);
  const groups = habitCat === 'All' ? CATS.map(c => [c, shown.filter(h => h.cat === c)]).filter(g => g[1].length) : [[habitCat, shown]];
  v.innerHTML = `<div class="chiprow">${cats.map(c => `<button class="${habitCat === c ? 'on' : ''}" data-act="hcat" data-c="${c}">${c === 'All' ? c : `<b class="dot" style="background:${CATCOL[c]}"></b>${c}`}</button>`).join('')}</div>
    ${shown.length ? groups.map(([c, list]) => `<div class="hgroup"><div class="hghead"><b class="dot" style="background:${CATCOL[c]}"></b>${c}<span>${list.length}</span></div>${tiles(list.map(h => habitRow(h, d)).join(''))}</div>`).join('') : `<div class="glass card emptyviz"><span class="eic">${IC.habits}</span><div class="cititle">${S.habits.length ? 'Nothing due today' : 'No habits yet'}</div><div class="meta">${S.habits.length ? 'Your other habits are listed below.' : 'Tap + Habit to create your first one.'}</div></div>`}
    ${otherShown.length ? `<div class="sect"><span class="mono">NOT DUE TODAY</span><span class="mono dimm">TAP TO EDIT</span></div>
      <div class="glass card sgroup">${otherShown.map(h => `<div class="srow" data-act="detail" data-id="${h.id}"><span class="sic" style="color:${CATCOL[h.cat]}">${CATICON[h.cat] || ''}</span><div class="grow"><div class="name">${esc(h.name)}</div><div class="meta">${schedText(h)} · ${h.cat}</div></div><span class="chev">›</span></div>`).join('')}</div>` : ''}`;
}

// Stats page now holds the calendar, the year heat map and the stats
function viewStatsAll(v) {
  const cal = document.createElement('div'), st = document.createElement('div');
  viewCalendar(cal); viewStats(st);
  cal.querySelector('h1') && cal.querySelector('h1').remove();
  st.querySelector('h1') && st.querySelector('h1').remove();
  st.querySelector('p.sub') && st.querySelector('p.sub').remove();
  v.innerHTML = `<h1>Stats</h1><p class="sub">Your year at a glance. Open a section to see it.</p>
    <details class="fold"><summary>Calendar</summary>${cal.innerHTML}</details>
    <details class="fold"><summary>Gym weights</summary><div style="margin-top:10px">${liftsHtml()}</div></details>
    <details class="fold"><summary>Progress and stats</summary>${st.innerHTML}</details>`;
}

// Goals page now holds goals, income and monthly subscriptions
function viewGoalsAll(v) { viewGoals(v); }
const subTotal = () => S.subs.reduce((a, s) => a + s.amount, 0);
function subsHtml() {
  return `<div class="sect"><span class="mono">SUBSCRIPTIONS</span><button class="chipbtn" data-act="newsub">${IC.plus} Add</button></div>
    <div class="glass card sgroup">${S.subs.length ? S.subs.map(x => `<div class="srow" data-act="editsub" data-id="${x.id}"><span class="sic">${IC.income}</span><div class="grow"><div class="name">${esc(x.name)}</div></div><b class="amt">${eur(x.amount)}</b></div>`).join('') + `<div class="srow"><div class="grow meta">Total per month</div><b class="amt">${eur(subTotal())}</b></div>` : '<div class="meta" style="padding:14px 0">No subscriptions yet.</div>'}</div>`;
}
function subSheet(s) {
  openSheet(`<h3>${s ? 'Edit subscription' : 'New subscription'}</h3>
    <label>Name</label><input id="subname" value="${esc(s ? s.name : '')}" placeholder="e.g. Spotify, Gym">
    <label>Amount per month (€)</label><input id="subamt" type="number" inputmode="decimal" value="${s ? s.amount : ''}" placeholder="0">
    <div class="actions">${s ? `<button class="btn danger" data-act="delsub" data-id="${s.id}">Delete</button>` : ''}<button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savesub" data-id="${s ? s.id : ''}">Save</button></div>`);
}

/* ---------- modal helpers ---------- */
let pendingAsk = null;
function ask(title, text, yes, fn) {
  pendingAsk = fn;
  openSheet(`<h3>${title}</h3><div class="desc">${text}</div><div class="actions"><button class="btn" data-act="closesheet">Cancel</button><button class="btn danger" data-act="askyes">${yes}</button></div>`);
}
function openSheet(html) {
  const root = $('#modal-root'), ex = root.querySelector('.sheet');
  if (ex && !root.querySelector('.scrim.out')) {   // already open: swap the content, no slide again
    ex.innerHTML = `<div class="grab"></div>${html}`; ex.style.transform = '';
    ex.classList.remove('swap'); void ex.offsetWidth; ex.classList.add('swap'); return;
  }
  root.innerHTML = `<div class="scrim" data-act="closesheet"><div class="glass sheet"><div class="grab"></div>${html}</div></div>`;
}
function closeSheet() {
  const root = $('#modal-root'), sc = root.querySelector('.scrim');
  if (!sc || sc.classList.contains('out')) return;
  if (reduceMotion()) { root.innerHTML = ''; return; }
  sc.classList.add('out');
  setTimeout(() => { if (sc.isConnected && sc.classList.contains('out')) root.innerHTML = ''; }, 230);
}
// drag the sheet down to close it, like iOS
(() => {
  let y0 = null, dy = 0, sh = null, t0 = 0;
  document.addEventListener('touchstart', e => {
    sh = e.target.closest && e.target.closest('.sheet');
    if (!sh || sh.scrollTop > 0 || e.target.closest('input,textarea,select')) { sh = null; return; }
    y0 = e.touches[0].clientY; dy = 0; t0 = Date.now(); sh.style.transition = 'none';
  }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!sh || y0 === null) return;
    dy = Math.max(0, e.touches[0].clientY - y0);
    sh.style.transform = `translateY(${dy * .9}px)`;
    const sc = sh.parentElement; if (sc) sc.style.background = `rgba(0,0,0,${Math.max(.1, .5 - dy / 700)})`;
  }, { passive: true });
  document.addEventListener('touchend', () => {
    if (!sh || y0 === null) return;
    const fast = dy / Math.max(1, Date.now() - t0) > .6, sc = sh.parentElement;
    sh.style.transition = 'transform .38s cubic-bezier(.32,.72,0,1)';
    if (dy > 120 || (fast && dy > 40)) { sh.style.transform = 'translateY(105%)'; sc && (sc.style.background = 'rgba(0,0,0,0)'); setTimeout(() => { $('#modal-root').innerHTML = ''; }, 300); }
    else { sh.style.transform = ''; sc && (sc.style.background = ''); }
    y0 = null; sh = null;
  });
})();
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast glass'; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), 2300);
}
const segHtml = (name, opts, sel, multi) => `<div class="seg" data-seg="${name}" ${multi ? 'data-multi="1"' : ''}>${opts.map(([v, l]) => `<button type="button" data-v="${v}" class="${(multi ? sel.includes(v) : sel === v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('.seg[data-seg] button');
  if (!b) return;
  const seg = b.parentElement;
  if (seg.dataset.multi) b.classList.toggle('on');
  else { seg.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); }
  if (seg.dataset.seg === 'type' || seg.dataset.seg === 'period') {
    const wk = segVal('period') === 'week', num = segVal('type') === 'num';
    $('#numfields').style.display = num ? 'block' : 'none';
    $('#weekfields').style.display = wk && !num ? 'block' : 'none';
    $('#dayfields').style.display = wk ? 'none' : 'block';
    $('#targetlabel').textContent = wk ? 'Weekly target' : 'Daily target';
  }
  if (seg.dataset.seg === 'unit') $('#hunit').value = '';
  if (seg.dataset.seg === 'gmode') $('#gnumfields').style.display = b.dataset.v === 'num' ? 'block' : 'none';
});
const segVal = n => { const b = $(`[data-seg="${n}"] button.on`); return b ? b.dataset.v : null; };
const segVals = n => [...document.querySelectorAll(`[data-seg="${n}"] button.on`)].map(b => b.dataset.v);

const HABIT_TEMPLATES = [
  { name: 'Gym', cat: 'Physique', type: 'bool', desc: 'Mon: chest\nTue: back\nThu: legs\nFri: shoulders and arms' },
  { name: 'Tennis', cat: 'Physique', type: 'bool' },
  { name: 'Workouts per week', cat: 'Physique', type: 'bool', period: 'week', target: 4 },
  { name: 'Cardio minutes', cat: 'Physique', type: 'num', period: 'week', target: 150, unit: 'min' },
  { name: 'Videos per week', cat: 'Money', type: 'bool', period: 'week', target: 5 },
  { name: 'Calories under', cat: 'Physique', type: 'num', mode: 'max', target: 2500, unit: 'kcal' },
  { name: 'Protein', cat: 'Physique', type: 'num', target: 120, unit: 'g' },
  { name: 'Steps', cat: 'Physique', type: 'num', target: 10000, unit: 'steps' },
  { name: 'Post a video', cat: 'Money', type: 'bool' },
  { name: 'Save money', cat: 'Money', type: 'num', target: 10, unit: '€' },
  { name: 'Read', cat: 'Knowledge', type: 'num', target: 20, unit: 'min' },
  { name: 'Learn English', cat: 'Knowledge', type: 'num', target: 15, unit: 'min' },
  { name: 'Call a friend', cat: 'Social', type: 'bool' },
  { name: 'Skincare', cat: 'Looks', type: 'bool' },
  { name: 'Evening routine', cat: 'Routines', type: 'bool', desc: '1. Wash hands\n2. Wash face with clean hands\n3. Apply cleanser\n4. Brush teeth\n5. Apply moisturizer\n6. Castor oil on eyebrows and lashes\n7. Jaw exercise\n8. Eye exercise\n9. Whitening strip\nWhen needed: dye eyebrows' },
  { name: 'Training plan', cat: 'Routines', type: 'bool', desc: 'Day 1: chest, triceps, abs\nChest press, incline press, butterfly, dips machine, ab crunch (3 sets each)\nDay 2: back, biceps\nLat pulldown, seated row, lat pulldown, biceps curls (3 sets each)\nDay 3: shoulders, rotators, torso, abs\nShoulder press, lateral raise, reverse butterfly, torso rotation, ab crunch (3 sets each)\nExtras: calf raises, back extensions' },
  { name: 'Calf raises and back extensions', cat: 'Physique', type: 'bool', desc: 'Calf raises: 3 x 15-20\nBack extensions: 3 x 12-15' },
  { name: 'Jaw and eye exercise', cat: 'Looks', type: 'bool' },
  { name: 'Whitening strip', cat: 'Looks', type: 'bool' },
  { name: 'Dye eyebrows', cat: 'Looks', type: 'bool', period: 'week', target: 1 },
  { name: 'Make the bed', cat: 'General', type: 'bool' },
  { name: 'Plan the day', cat: 'General', type: 'bool' },
  { name: 'No phone before bed', cat: 'General', type: 'bool' },
];
const UNITS = ['kcal', 'ml', 'l', 'reps', 'sets', 'min', 'h', 'km', 'steps', 'g', 'kg', '€', 'pages'];
function habitSheet(h, isNew) {
  const editing = h && !isNew;
  const nh = h || { name: '', cat: 'Physique', type: 'bool', unit: 'min', target: 30, days: null, restLimit: 0, restPer: 'week' };
  const dayList = nh.days || [0, 1, 2, 3, 4, 5, 6];
  const known = UNITS.includes(nh.unit);
  openSheet(`<h3>${editing ? 'Edit habit' : 'New habit'}</h3>
    ${editing ? '' : `<label style="margin-top:0">Quick start</label><div class="seg tpl">${HABIT_TEMPLATES.map((t, i) => `<button type="button" data-act="tpl" data-i="${i}">${esc(t.name)}</button>`).join('')}</div>`}
    <label>Name</label><input id="hname" value="${esc(nh.name)}" placeholder="e.g. Workout">
    <label>Category</label>${segHtml('cat', CATS.map(c => [c, c]), nh.cat)}
    <label>Repeats</label>${segHtml('period', [['day', 'Daily'], ['week', 'Weekly']], nh.period || 'day')}
    <label>Type</label>${segHtml('type', [['bool', 'Yes / No'], ['num', 'Number']], nh.type)}
    <div id="weekfields" style="display:${nh.period === 'week' && nh.type === 'bool' ? 'block' : 'none'}">
      <label>Times per week</label><input id="hweek" type="number" inputmode="numeric" min="1" max="7" value="${nh.period === 'week' && nh.type === 'bool' ? nh.target : 3}">
      <p class="hint" style="margin:6px 0 0">Tick it on the days you do it. It counts as done once you reach this number in a week (Monday to Sunday).</p>
    </div>
    <div id="numfields" style="display:${nh.type === 'num' ? 'block' : 'none'}">
      <label>Type of target</label>${segHtml('hmode', [['min', 'Reach at least'], ['max', 'Stay under']], nh.mode || 'min')}
      <label id="targetlabel">${nh.period === 'week' ? 'Weekly target' : 'Daily target'}</label><input id="htarget" type="number" inputmode="decimal" value="${nh.target}">
      <label>Unit</label>${segHtml('unit', UNITS.map(u => [u, u]), known ? nh.unit : '')}
      <input id="hunit" value="${known ? '' : esc(nh.unit)}" placeholder="or type your own unit" style="margin-top:8px">
      <label>Step size for + and − (optional)</label><input id="hstep" type="number" inputmode="decimal" value="${nh.step || ''}" placeholder="automatic">
    </div>
    <label>Description (optional)</label><textarea id="hdesc" rows="4" placeholder="e.g. Mon: chest, Tue: legs, Wed: back ...">${esc(nh.desc || '')}</textarea>
    <div id="dayfields" style="display:${nh.period === 'week' ? 'none' : 'block'}">
    <label>Days</label>${segHtml('days', DOW_NAMES.map((n, i) => [i, n]), dayList.map(String), true)}
    <label>Rest days allowed (0 = none)</label><input id="hrest" type="number" inputmode="numeric" min="0" value="${nh.restLimit || 0}">
    <label>Per</label>${segHtml('restper', [['week', 'Week'], ['month', 'Month']], nh.restPer || 'week')}
    </div>
    <label>Start date</label><input id="hstart" type="date" value="${editing ? nh.created : today()}" max="${today()}">
    <div class="actions">${editing ? '<button class="btn danger" data-act="delhabit" data-id="' + h.id + '">Delete</button>' : ''}<button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savehabit" data-id="${editing ? h.id : ''}">Save</button></div>`);
}
function goalSheet(g) {
  const ng = g || { title: '', cat: 'Physique', deadline: '', mode: 'bool', target: 10, progress: 0, unit: '', desc: '' };
  openSheet(`<h3>${g ? 'Edit goal' : 'New goal'}</h3>
    <label>Goal</label><input id="gtitle" value="${esc(ng.title)}" placeholder="e.g. Post 30 videos">
    <label>Category</label>${segHtml('gcat', CATS.map(c => [c, c]), ng.cat)}
    <label>Notes (optional)</label><textarea id="gdesc" rows="3" placeholder="Why it matters, the plan, steps ...">${esc(ng.desc || '')}</textarea>
    <label>Deadline</label><input id="gdead" type="date" value="${ng.deadline || ''}">
    <label>Progress</label>${segHtml('gmode', [['bool', 'Done / not done'], ['num', 'Counted']], ng.mode)}
    <div id="gnumfields" style="display:${ng.mode === 'num' ? 'block' : 'none'}">
      <label>Target number</label><input id="gtarget" type="number" inputmode="decimal" value="${ng.target}">
      <label>Unit (optional)</label><input id="gunit" value="${esc(ng.unit || '')}" placeholder="videos, EUR, kg">
    </div>
    <div class="actions">${g ? '<button class="btn danger" data-act="delgoal" data-id="' + g.id + '">Delete</button>' : ''}<button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savegoal" data-id="${g ? g.id : ''}">Save</button></div>`);
}
let reflDraft = {}, reflStep = 0;
function reflectSheet() {
  const q = REFLECTION[reflStep];
  const cur = reflDraft[q.id];
  let body;
  if (q.type === 'emoji') body = `<div class="emoji-row">${EMOJI.map((e, i) => `<button class="${cur === i ? 'on' : ''}" data-act="ans" data-v="${i}">${e}</button>`).join('')}</div>`;
  else if (q.type === 'abc') body = `<div class="abc">${q.opts.map((o, i) => `<button class="${cur === i ? 'on' : ''}" data-act="ans" data-v="${i}"><b>${'ABC'[i]}</b>  ${o}</button>`).join('')}</div>`;
  else body = `<div class="sl"><div class="slval" id="rval">${cur == null ? 'Drag to rate' : cur}</div>
    <input type="range" id="rslider" min="0" max="10" step="1" value="${cur == null ? 5 : cur}" style="--p:${(cur == null ? 5 : cur) * 10}%" class="${cur == null ? 'untouched' : ''}">
    <div class="sllab"><span>${q.lo}</span><span>${q.hi}</span></div></div>`;
  const last = reflStep === REFLECTION.length - 1;
  openSheet(`<div class="row" style="justify-content:space-between"><span class="chip" style="background:${q.cat === 'Day' ? 'var(--accent-soft)' : 'color-mix(in srgb,' + CATCOL[q.cat] + ' 25%,transparent)'};color:${q.cat === 'Day' ? 'var(--accent)' : CATCOL[q.cat]}">${q.cat === 'Day' ? 'Your day' : q.cat}</span><span class="meta">Question ${reflStep + 1} of ${REFLECTION.length}</span></div><div class="bar" style="margin:12px 0 18px"><i style="width:${(reflStep + 1) / REFLECTION.length * 100}%"></i></div>
    <h3>${q.q}</h3>${body}
    <div class="actions"><button class="btn" data-act="${reflStep ? 'rprev' : 'closesheet'}">${reflStep ? 'Back' : 'Cancel'}</button><button class="btn primary" data-act="rnext">${last ? 'Finish' : cur != null ? 'Next' : 'Skip'}</button></div>`);
}
document.addEventListener('input', e => {
  if (e.target.id !== 'rslider') return;
  const v = parseInt(e.target.value);
  reflDraft[REFLECTION[reflStep].id] = v;
  e.target.style.setProperty('--p', v * 10 + '%'); e.target.classList.remove('untouched');
  $('#rval').textContent = v; buzz(4);
  const n = $('.actions .primary'); if (n && reflStep < REFLECTION.length - 1) n.textContent = 'Next';
});
/* ---------- celebrations ---------- */
function celebrate(msg) {
  toast(msg); tone(660, .12); setTimeout(() => tone(880, .18), 120); setTimeout(() => tone(1175, .25), 260);
  buzz([20, 40, 20]);
  const c = $('#fx'), ctx = c.getContext('2d');
  c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const cols = ['#d6d6db', '#4ade80', '#ffffff', '#ffffff'];
  const ps = Array.from({ length: 90 }, () => ({
    x: innerWidth / 2, y: innerHeight * .55, vx: (Math.random() - .5) * 9, vy: -Math.random() * 11 - 3,
    s: Math.random() * 4 + 2, c: cols[(Math.random() * cols.length) | 0], life: 1,
  }));
  (function frame() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    let alive = false;
    ps.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .28; p.life -= .011;
      if (p.life > 0) { alive = true; ctx.globalAlpha = p.life; ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); }
    });
    if (alive) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
  })();
}
function checkMilestone() {
  const si = streakInfo();
  if (MILESTONES.includes(si.cur) && dayStats(today()).complete && S.celebrated['s' + si.cur] !== today()) {
    S.celebrated['s' + si.cur] = today(); save();
    celebrate(`🔥 ${si.cur}-day streak!`);
  } else if (dayStats(selDay).complete && dayStats(selDay).done > 0 && S.celebrated['d' + selDay] === undefined) {
    S.celebrated['d' + selDay] = 1; save();
    tone(784, .15); buzz(25);
  }
}

/* ---------- actions ---------- */
function addWater(d, ml) {
  const cur = S.water.log[d] || 0, hist = S.water.hist[d] = S.water.hist[d] || [];
  if (ml < 0) {
    const last = hist.pop();
    S.water.log[d] = Math.max(0, cur - (last === undefined ? cur : last));
  } else { hist.push(ml); S.water.log[d] = cur + ml; lastDrop = true; }
  if (ml > 0 && cur < S.water.goal && cur + ml >= S.water.goal) celebrate('💧 Water goal reached!');
  buzz(); tone(480, .1); save(); render();
}
function setLog(h, d, val) {
  (S.logs[d] = S.logs[d] || {})[h.id] = Math.max(0, val);
  if (S.rests[d]) S.rests[d] = S.rests[d].filter(x => x !== h.id);
}
function numStep(h) { return h.step || ({ kcal: 50, ml: 100, min: 5, g: 10, steps: 500, '€': 5 })[h.unit] || 1; }
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  const h = S.habits.find(x => x.id === id), g = S.goals.find(x => x.id === id);
  const d = selDay;
  switch (a) {
    case 'toggle': case 'inc': case 'dec': case 'typeval': case 'rest':
      if (isFuture(d)) { toast('You cannot log the future'); return; }
      /* falls through to the real handlers below */
    default: break;
  }
  switch (a) {
    case 'toggle': { const was = isDone(h, d); setLog(h, d, was ? 0 : 1); buzz(); tone(was ? 420 : 620, .09); if (!was) lastPop = h.id; save(); render(); checkMilestone(); break; }
    case 'inc': { const was = isDone(h, d); setLog(h, d, value(h, d) + numStep(h)); buzz(6); if (!was && isDone(h, d)) lastPop = h.id; save(); render(); checkMilestone(); break; }
    case 'dec': setLog(h, d, value(h, d) - numStep(h)); buzz(6); save(); render(); break;
    case 'rest': {
      const r = S.rests[d] = S.rests[d] || [];
      if (r.includes(h.id)) S.rests[d] = r.filter(x => x !== h.id);
      else if (restsUsedThisPeriod(h, d) < h.restLimit) { r.push(h.id); if (S.logs[d]) delete S.logs[d][h.id]; }
      else toast('No rest days left for this period');
      buzz(); save(); closeSheet(); render(); checkMilestone(); break;
    }
    case 'typeval':
      openSheet(`<h3>${esc(h.name)}</h3><label>Value for this day (${esc(h.unit)})</label><input id="tval" type="number" inputmode="decimal" value="${value(h, d) || ''}" placeholder="0">
        <div class="actions"><button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savetval" data-id="${h.id}">Save</button></div>`);
      setTimeout(() => { const i = $('#tval'); i && i.focus(); }, 350); break;
    case 'savetval': { const was = isDone(h, d); setLog(h, d, Math.max(0, parseFloat($('#tval').value) || 0)); if (!was && isDone(h, d)) lastPop = h.id; save(); closeSheet(); render(); checkMilestone(); break; }
    case 'heatcat': heatCat = el.dataset.c; heatInfo = ''; { const sx = $('.heatscroll').scrollLeft; render(); $('.heatscroll').scrollLeft = sx; } break;
    case 'heatprev': heatOff = Math.min(heatOff + 1, 24); heatInfo = ''; render(); break;
    case 'heatnext': heatOff = Math.max(0, heatOff - 1); heatInfo = ''; render(); break;
    case 'heatday': {
      const dd = el.dataset.d, st = heatCat === 'All' ? dayStats(dd) : dayStats(dd, heatCat);
      heatInfo = isSick(dd) ? `${parse(dd).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}: sick day, streaks frozen` : `${parse(dd).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}: ` + (st.due ? `${st.done}/${st.due} done${st.rest ? ', ' + st.rest + ' rest' : ''}${st.complete ? ' ✓' : ''}` : 'no habits due');
      $('.heatinfo').textContent = heatInfo; break;
    }
    case 'more': go('more'); break;
    case 'sub': sub[el.dataset.t] = el.dataset.v; lastTab = null; render(); break;
    case 'wpip': setWheel(el.dataset.g, +el.dataset.v); break;
    case 'newsub': subSheet(); break;
    case 'editsub': subSheet(S.subs.find(x => x.id === id)); break;
    case 'savesub': {
      const name = $('#subname').value.trim();
      if (!name) { toast('Please enter a name'); break; }
      let s = S.subs.find(x => x.id === id);
      if (!s) { s = { id: uid() }; S.subs.push(s); }
      s.name = name; s.amount = Math.max(0, parseFloat($('#subamt').value) || 0);
      save(); closeSheet(); render(); break;
    }
    case 'gpinc': {
      if (!g) break;
      g.progress = Math.min(100, (g.progress || 0) + 10);
      if (g.progress >= 100) { g.done = true; toast('Goal reached: ' + g.title); }
      save(); render(); break;
    }
    case 'gpdec': if (g) { g.progress = Math.max(0, (g.progress || 0) - 10); save(); render(); } break;
    case 'delsub': S.subs = S.subs.filter(x => x.id !== id); save(); closeSheet(); render(); break;
    case 'savenut':
      S.nutrition.logs[today()] = { kcal: Math.max(0, parseInt($('#nkcal').value) || 0), protein: Math.max(0, parseFloat($('#nprot').value) || 0) };
      save(); toast('Saved'); render(); break;
    case 'nutgoal':
      openSheet(`<h3>Daily goal</h3>
        <label>Calories per day</label><input id="ngkcal" type="number" inputmode="numeric" value="${S.nutrition.goal.kcal}">
        <label>Protein per day (g)</label><input id="ngprot" type="number" inputmode="numeric" value="${S.nutrition.goal.protein}">
        <div class="actions"><button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savenutgoal">Save</button></div>`); break;
    case 'savenutgoal':
      S.nutrition.goal = { kcal: Math.max(0, parseInt($('#ngkcal').value) || 0), protein: Math.max(0, parseInt($('#ngprot').value) || 0) };
      save(); closeSheet(); render(); break;
    case 'newsrc': sourceSheet(); break;
    case 'editsrc': sourceSheet(S.income.sources.find(x => x.id === id)); break;
    case 'savesrc': {
      const name = $('#sname').value.trim();
      if (!name) { toast('Please enter a name'); break; }
      const mk = $('#smonth').value || mkey(new Date());
      const amt = Math.max(0, parseFloat($('#samount').value) || 0);
      let sr = S.income.sources.find(x => x.id === id);
      if (!sr) { sr = { id: uid(), name, recurring: true, entries: {} }; S.income.sources.push(sr); }
      sr.name = name; sr.recurring = segVal('srec') !== '0'; sr.entries[mk] = amt;
      save(); closeSheet(); render(); break;
    }
    case 'delsrc': ask('Delete income source', 'All months of this source are removed from your income graph.', 'Delete', () => { S.income.sources = S.income.sources.filter(x => x.id !== id); save(); render(); }); break;
    case 'incgoal':
      openSheet(`<h3>Monthly income goal</h3><label>Goal per month (€)</label><input id="igoal" type="number" inputmode="numeric" value="${S.income.goal}">
        <div class="actions"><button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="saveigoal">Save</button></div>`); break;
    case 'saveigoal': S.income.goal = Math.max(1, parseInt($('#igoal').value) || 1000); save(); closeSheet(); render(); break;
    case 'detail': detailSheet(h); break;
    case 'photo': photoViewer(PHOTOS.find(x => x.id === id)); break;
    case 'photozoom': el.classList.toggle('zoom'); break;
    case 'pcat': photoCat = el.dataset.c; render(); break;
    case 'noop': break;
    case 'edit': closeSheet(); habitSheet(h); break;
    case 'newhabit': habitSheet(); break;
    case 'savehabit': {
      const name = $('#hname').value.trim();
      if (!name) { toast('Please enter a name'); break; }
      const type = segVal('type');
      const obj = {
        id: h ? h.id : uid(), name, cat: segVal('cat') || 'Physique', type, period: segVal('period') === 'week' ? 'week' : 'day',
        unit: $('#hunit').value.trim() || segVal('unit') || 'min', mode: segVal('hmode') || 'min', target: Math.max(1, parseFloat(segVal('period') === 'week' && type === 'bool' ? $('#hweek').value : $('#htarget').value) || 1),
        step: parseFloat($('#hstep').value) > 0 ? parseFloat($('#hstep').value) : null,
        days: segVals('days').length === 7 ? null : segVals('days').map(Number),
        restLimit: Math.max(0, parseInt($('#hrest').value) || 0), restPer: segVal('restper') || 'week',
        created: ($('#hstart').value && $('#hstart').value <= today()) ? $('#hstart').value : (h ? h.created : today()), desc: $('#hdesc').value.trim(),
      };
      if (h && h.archived) obj.archived = h.archived;
      if (obj.days && !obj.days.length) obj.days = null;
      if (obj.period === 'week') { obj.days = null; obj.restLimit = 0; }
      if (h) Object.assign(h, obj); else S.habits.push(obj);
      save(); closeSheet(); render(); break;
    }
    case 'askyes': { const f = pendingAsk; pendingAsk = null; closeSheet(); if (f) f(); break; }
    case 'delhabit': ask('Delete habit', 'This removes the habit and all its history for good. Archiving keeps the history.', 'Delete', () => { S.habits = S.habits.filter(x => x.id !== id); save(); render(); }); break;
    case 'archive': h.archived = today(); save(); closeSheet(); render(); toast('Habit archived'); break;
    case 'unarchive': delete h.archived; save(); render(); toast('Habit restored'); break;
    case 'closesheet': if (el.classList.contains('scrim') && e.target !== el) break; closeSheet(); break;
    case 'hcat': habitCat = el.dataset.c; render(); break;
    case 'gcat': goalCat = el.dataset.c; render(); break;
    case 'gotoday': selDay = today(); render(); break;
    case 'pick': selDay = el.dataset.d; render(); break;
    case 'prevm': calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1); render(); break;
    case 'nextm': calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1); render(); break;
    case 'water': {
      const ml = parseInt(el.dataset.ml);
      if (isFuture(selDay)) { toast('You cannot log the future'); break; }
      addWater(selDay, ml); break;
    }
    case 'watercustom':
      openSheet(`<h3>Add water</h3><label>Amount (ml)</label><input id="wcustom" type="number" inputmode="numeric" placeholder="e.g. 330">
        <div class="actions"><button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="savewcustom">Add</button></div>`);
      setTimeout(() => { const i = $('#wcustom'); i && i.focus(); }, 350); break;
    case 'savewcustom': { const ml = parseInt($('#wcustom').value); closeSheet(); if (ml > 0) addWater(selDay, ml); break; }
    case 'savewater': {
      const num = (id, d) => parseInt($(id).value) > 0 ? parseInt($(id).value) : d;
      S.water.goal = num('#wgoal', 2500); S.water.glass = num('#wglass', 250); S.water.flask = num('#wflask', 1000);
      S.nutrition.goal.kcal = num('#ngk', 3250); S.nutrition.goal.protein = num('#ngp', 145);
      save(); toast('Saved'); render(); break;
    }
    case 'gday': gymDay = +el.dataset.i; render(); break;
    case 'nstep': {
      const k = el.dataset.k, day = S.nutrition.logs[today()] = S.nutrition.logs[today()] || { kcal: 0, protein: 0 };
      day[k] = Math.max(0, day[k] + Number(el.dataset.d)); buzz(5); save(); render(); break;
    }
    case 'supptoggle': { const l = S.nutrition.supplog[today()] = S.nutrition.supplog[today()] || {}; l[id] = !l[id]; if (l[id]) tone(700, .08); buzz(6); save(); render(); break; }
    case 'newsupp': suppSheet(); break;
    case 'editsupp': suppSheet(S.nutrition.supps.find(x => x.id === id)); break;
    case 'savesupp': {
      const name = $('#suname').value.trim(); if (!name) { toast('Enter a name'); break; }
      const note = $('#sunote').value.trim();
      if (id) { const x = S.nutrition.supps.find(y => y.id === id); x.name = name; x.note = note; } else S.nutrition.supps.push({ id: Date.now().toString(36), name, note });
      save(); closeSheet(); render(); break;
    }
    case 'delsupp': S.nutrition.supps = S.nutrition.supps.filter(x => x.id !== id); save(); closeSheet(); render(); break;
    case 'wbprev': { const ds = reflDates(), cur = wbDay && S.reflections[wbDay] ? wbDay : ds[ds.length - 1], i = ds.indexOf(cur); if (i > 0) wbDay = ds[i - 1]; render(); break; }
    case 'wbnext': { const ds = reflDates(), cur = wbDay && S.reflections[wbDay] ? wbDay : ds[ds.length - 1], i = ds.indexOf(cur); if (i < ds.length - 1) wbDay = ds[i + 1]; render(); break; }
    case 'newgoal': goalSheet(); break;
    case 'editgoal': goalSheet(g); break;
    case 'savegoal': {
      const title = $('#gtitle').value.trim();
      if (!title) { toast('Please enter a goal'); break; }
      const mode = segVal('gmode');
      const obj = { id: g ? g.id : uid(), title, cat: segVal('gcat') || 'Physique', deadline: $('#gdead').value || '', mode,
        target: Math.max(1, parseFloat($('#gtarget').value) || 1), unit: $('#gunit').value.trim(), desc: $('#gdesc').value.trim(), progress: g ? g.progress : 0, done: g ? g.done : false, created: g ? (g.created || today()) : today() };
      if (g) Object.assign(g, obj); else S.goals.push(obj);
      save(); closeSheet(); render(); break;
    }
    case 'delgoal': ask('Delete goal', 'This goal will be removed for good.', 'Delete', () => { S.goals = S.goals.filter(x => x.id !== id); save(); render(); }); break;
    case 'gdone': g.done = true; save(); render(); celebrate('🎯 Goal completed!'); break;
    case 'ginc': {
      const step = Math.max(1, Math.round(g.target / 20)); g.progress += step;
      if (g.progress >= g.target) { g.progress = g.target; g.done = true; celebrate('🎯 Goal completed!'); }
      buzz(8); save(); render(); break;
    }
    case 'gdec': g.progress = Math.max(0, g.progress - Math.max(1, Math.round(g.target / 20))); save(); render(); break;
    case 'reflect': reflDraft = Object.assign({}, S.reflections[selDay] || {}); reflStep = 0; reflectSheet(); break;
    case 'ans': reflDraft[REFLECTION[reflStep].id] = parseInt(el.dataset.v); buzz(6); tone(600, .06);
      if (reflStep < REFLECTION.length - 1) { reflStep++; setTimeout(reflectSheet, 180); } else reflectSheet(); break;
    case 'rnext':
      if (reflStep < REFLECTION.length - 1) { reflStep++; reflectSheet(); }
      else { S.reflections[selDay] = reflDraft; wbDay = selDay; save(); closeSheet(); go('well'); toast('Day score ' + rOverall(reflDraft) + '. Your review is ready'); }
      break;
    case 'rprev': reflStep--; reflectSheet(); break;
    case 'setpin': pinSetup(); break;
    case 'sick': {
      const t = today();
      if (sickNow()) {
        const p = S.sick.periods.find(x => !x.to);
        p.to = addDays(t, -1);
        if (p.to < p.from) S.sick.periods.splice(S.sick.periods.indexOf(p), 1); // turned on and off the same day
        toast('Welcome back. Streaks are running again');
      } else { S.sick.periods.push({ from: t, to: null }); toast('Sick mode on. Streaks are frozen'); }
      save(); render(); break;
    }
    case 'rmpin': ask('Remove app lock', 'Anyone with your phone can then open the app.', 'Remove', () => { S.settings.pin = null; save(); render(); }); break;
    case 'export': exportBackup(); break;
    case 'copybackup':
      (navigator.clipboard ? navigator.clipboard.writeText(JSON.stringify(S)) : Promise.reject()).then(() => { S.settings.lastExport = today(); save(); toast('Backup copied. Paste it into Notes.'); }, () => toast('Copy is not available here'));
      break;
    case 'pastebackup':
      openSheet(`<h3>Restore from text</h3><label>Paste your backup here</label><textarea id="pasted" rows="6" placeholder='{"habits": ...'></textarea>
        <div class="actions"><button class="btn" data-act="closesheet">Cancel</button><button class="btn primary" data-act="dopaste">Restore</button></div>`); break;
    case 'dopaste': {
      try { restore($('#pasted').value); closeSheet(); } catch (err) { toast('That text is not a valid backup'); }
      break;
    }
    case 'import': $('#importfile').click(); break;
    case 'wipe': ask('Delete all data', 'Habits, history, goals, income and reflections are erased from this phone. Save a backup first if unsure.', 'Delete everything', () => { localStorage.removeItem(KEY); S = defaults(); render(); toast('All data deleted'); }); break;
    case 'setopt': {
      const k = el.dataset.k; let v = el.dataset.v;
      S.settings[k] = v === 'true' ? true : v === 'false' ? false : isNaN(v) ? v : Number(v);
      if (k === 'dayStart') selDay = today();
      save(); render(); break;
    }
    case 'tpl': habitSheet(HABIT_TEMPLATES[+el.dataset.i], true); break;
    case 'calToday': selDay = today(); calMonth = new Date(); render(); break;
  }
});
function restore(text) {
  const data = JSON.parse(text);
  if (!data || !Array.isArray(data.habits)) throw new Error('not a backup');
  S = merge(data); save(); selDay = today(); render(); toast('Backup restored');
}
async function exportBackup() {
  const json = JSON.stringify(S, null, 2), name = `si-backup-${today()}.json`;
  S.settings.lastExport = today(); save();
  try {
    const file = new File([json], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'SI backup' }); return; }
  } catch (err) { if (err && err.name === 'AbortError') return; }
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' })), a2 = document.createElement('a');
  a2.href = url; a2.download = name; document.body.appendChild(a2); a2.click(); a2.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
document.addEventListener('change', e => {
  if (e.target.id !== 'importfile' || !e.target.files[0]) return;
  const rd = new FileReader();
  rd.onload = () => { try { restore(rd.result); } catch (err) { toast('That file is not a valid backup'); } };
  rd.readAsText(e.target.files[0]);
});

/* ---------- lock ---------- */
async function hash(s) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('si:' + s));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) { return 'p:' + btoa(s); }
}
function pinPad(title, onDone) {
  let code = '';
  const root = $('#lock-root');
  const draw = () => {
    root.innerHTML = `<div class="lock"><div style="font-size:42px">🔒</div><div class="name">${title}</div>
      <div class="dots" id="dots">${[0, 1, 2, 3].map(i => `<i class="${i < code.length ? 'f' : ''}"></i>`).join('')}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button data-k="${k}">${k}</button>`).join('')}</div>
      ${S.settings.pin && title.startsWith('Enter') ? '' : '<button class="btn" id="pincancel">Cancel</button>'}</div>`;
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
      buzz(6);
      const k = b.dataset.k;
      if (k === '⌫') code = code.slice(0, -1); else if (code.length < 4) code += k;
      draw();
      if (code.length === 4) {
        const ok = await onDone(code);
        if (ok === false) { code = ''; const l = $('.lock'); l.classList.add('shake'); setTimeout(draw, 400); }
      }
    });
    const c = $('#pincancel'); if (c) c.onclick = () => { root.innerHTML = ''; };
  };
  draw();
}
function pinSetup() {
  pinPad('Choose a 4-digit code', first => {
    pinPad('Repeat the code', async second => {
      if (second !== first) { toast('Codes did not match'); return false; }
      S.settings.pin = await hash(first); save(); $('#lock-root').innerHTML = ''; toast('Lock enabled'); render();
    });
  });
}
function lockIfNeeded() {
  if (!S.settings.pin) { $('#lock-root').innerHTML = ''; return; }
  pinPad('Enter your code', async c => {
    if ((await hash(c)) === S.settings.pin) { $('#lock-root').innerHTML = ''; return true; }
    buzz([30, 30, 30]); return false;
  });
}
let hiddenAt = 0, knownToday = today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  if (S.settings.pin && Date.now() - hiddenAt >= (S.settings.lockAfter ?? 30) * 1000) lockIfNeeded();
  // the app stayed open past the start of a new day: jump to it
  const t = today();
  if (t !== knownToday) { if (selDay === knownToday) selDay = t; knownToday = t; render(); }
});
// pull a sheet down by its grab bar to close it
(function () {
  let startY = 0, dy = 0, sheet = null;
  document.addEventListener('touchstart', e => {
    const g = e.target.closest('.grab'); if (!g) return;
    sheet = g.parentElement; startY = e.touches[0].clientY; dy = 0; sheet.style.transition = 'none';
  }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!sheet) return; dy = Math.max(0, e.touches[0].clientY - startY); sheet.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  document.addEventListener('touchend', () => {
    if (!sheet) return;
    const sh = sheet; sheet = null;
    if (dy > 110) closeSheet(); else { sh.style.transition = 'transform .35s cubic-bezier(.22,.9,.3,1)'; sh.style.transform = ''; }
  });
})();

/* ---------- boot ---------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { /* offline cache optional */ });
render();
lockIfNeeded();
// ask iOS not to evict our storage, and nudge toward a backup now and then
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { /* not supported */ }
if (S.habits.length && (!S.settings.lastExport || parse(today()) - parse(S.settings.lastExport) > 14 * 864e5)) setTimeout(() => toast('Tip: save a backup in Settings'), 2500);
