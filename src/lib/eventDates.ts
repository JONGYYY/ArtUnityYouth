// Dated one-off events. Each session drops off the site once it ends (Eastern time),
// so only upcoming dates are shown. Compute on the server and pass the result to
// client components so hydration matches.

const TIME_ZONE = 'America/New_York';

export interface EventSession {
  /** "YYYY-MM-DD" */
  date: string;
  /** 24-hour "HH:MM", Eastern */
  start: string;
  end: string;
  note?: string;
}

export const EVENT_SESSIONS = {
  traville: [
    { date: '2026-11-06', start: '16:00', end: '18:00' },
    { date: '2026-11-20', start: '16:00', end: '18:00' },
    { date: '2026-12-18', start: '16:00', end: '17:00', note: 'Experienced ArtUnity volunteers · up to 10 spots' },
  ],
  raphael: [
    { date: '2026-12-04', start: '16:00', end: '17:30' },
    { date: '2026-12-22', start: '16:00', end: '17:00' },
  ],
  cubScouts: [{ date: '2026-12-20', start: '16:30', end: '17:30' }],
  lunarNewYear: [{ date: '2027-01-24', start: '16:00', end: '18:00' }],
  valentines: [{ date: '2027-02-12', start: '16:00', end: '18:00' }],
} satisfies Record<string, EventSession[]>;

export type EventKey = keyof typeof EVENT_SESSIONS;

export interface SessionDate extends EventSession {
  year: number;
  day: number;
  weekday: string;
  weekdayShort: string;
  month: string;
  monthShort: string;
  /** "4:00–5:00 PM" */
  time: string;
  /** "4:00 – 5:00 PM" */
  timeSpaced: string;
}

export type UpcomingSchedules = Record<EventKey, SessionDate[]>;

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const pad = (n: number) => String(n).padStart(2, '0');

function easternNow(now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return {
    today: `${get('year')}-${pad(get('month'))}-${pad(get('day'))}`,
    minutes: get('hour') * 60 + get('minute'),
  };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

function clock(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return { text: `${((h + 11) % 12) + 1}:${pad(m)}`, meridiem: h < 12 ? 'AM' : 'PM' };
}

function timeRange(start: string, end: string, sep: string) {
  const s = clock(start);
  const e = clock(end);
  const from = s.meridiem === e.meridiem ? s.text : `${s.text} ${s.meridiem}`;
  return `${from}${sep}${e.text} ${e.meridiem}`;
}

function toSessionDate(session: EventSession): SessionDate {
  const [year, month, day] = session.date.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  const monthName = MONTHS[month - 1];
  return {
    ...session,
    year,
    day,
    weekday,
    weekdayShort: weekday.slice(0, 3),
    month: monthName,
    monthShort: monthName.slice(0, 3),
    time: timeRange(session.start, session.end, '–'),
    timeSpaced: timeRange(session.start, session.end, ' – '),
  };
}

/** Sessions that haven't ended yet, in date order. */
export function upcomingSessions(sessions: EventSession[], now: Date = new Date()): SessionDate[] {
  const et = easternNow(now);
  return sessions
    .filter((s) => s.date > et.today || (s.date === et.today && et.minutes < toMinutes(s.end)))
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(toSessionDate);
}

export function getUpcomingSchedules(now: Date = new Date()): UpcomingSchedules {
  return Object.fromEntries(
    Object.entries(EVENT_SESSIONS).map(([key, sessions]) => [key, upcomingSessions(sessions, now)]),
  ) as UpcomingSchedules;
}

/** "Nov 6, 20 & Dec 18" */
export function dateBadge(dates: SessionDate[]): string {
  const parts = dates.map((d, i) =>
    i > 0 && dates[i - 1].month === d.month ? `${d.day}` : `${d.monthShort} ${d.day}`,
  );
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} & ${parts[parts.length - 1]}` : parts[0] ?? '';
}

/** Consecutive dates sharing weekday and time, e.g. "Fri, Nov 6 & Nov 20 · 4:00–6:00 PM". */
export function dateLines(dates: SessionDate[]): string[] {
  const groups: SessionDate[][] = [];
  for (const d of dates) {
    const last = groups[groups.length - 1];
    if (last && last[0].weekday === d.weekday && last[0].time === d.time) last.push(d);
    else groups.push([d]);
  }
  return groups.map(
    (g) => `${g[0].weekdayShort}, ${g.map((d) => `${d.monthShort} ${d.day}`).join(' & ')} · ${g[0].time}`,
  );
}

/** "Tuesday, December 22, 2026" */
export const longDate = (d: SessionDate) => `${d.weekday}, ${d.month} ${d.day}, ${d.year}`;

// Multi-day windows, such as a contest's entry period. A window stays listed through
// 11:59 PM Eastern on its closing day.

export interface EventWindow {
  /** "YYYY-MM-DD" */
  opens: string;
  closes: string;
}

export const EVENT_WINDOWS = {
  mlkContest: { opens: '2027-01-04', closes: '2027-01-29' },
} satisfies Record<string, EventWindow>;

export type WindowKey = keyof typeof EVENT_WINDOWS;

export interface WindowStatus {
  phase: 'before' | 'open' | 'closed';
  opens: SessionDate;
  closes: SessionDate;
}

export type WindowStatuses = Record<WindowKey, WindowStatus>;

const allDay = (date: string) => toSessionDate({ date, start: '00:00', end: '23:59' });

export function windowStatus(window: EventWindow, now: Date = new Date()): WindowStatus {
  const { today } = easternNow(now);
  const phase = today > window.closes ? 'closed' : today < window.opens ? 'before' : 'open';
  return { phase, opens: allDay(window.opens), closes: allDay(window.closes) };
}

export function getWindowStatuses(now: Date = new Date()): WindowStatuses {
  return Object.fromEntries(
    Object.entries(EVENT_WINDOWS).map(([key, w]) => [key, windowStatus(w, now)]),
  ) as WindowStatuses;
}

/** "Jan 4 – 29", or "Jan 25 – Feb 3" across months. */
export function windowBadge({ opens, closes }: WindowStatus): string {
  const end = opens.month === closes.month ? `${closes.day}` : `${closes.monthShort} ${closes.day}`;
  return `${opens.monthShort} ${opens.day} – ${end}`;
}

/** "January 4 – 29, 2027", widening to "December 28, 2026 – January 5, 2027" across years. */
export function windowRange({ opens, closes }: WindowStatus): string {
  if (opens.year !== closes.year) return `${opens.month} ${opens.day}, ${opens.year} – ${closes.month} ${closes.day}, ${closes.year}`;
  const end = opens.month === closes.month ? `${closes.day}` : `${closes.month} ${closes.day}`;
  return `${opens.month} ${opens.day} – ${end}, ${closes.year}`;
}

// Weekly series. Each week's session stays "next" until it ends (Eastern), then the
// series rolls forward to the following week.

export interface WeeklySeries {
  /** First session, "YYYY-MM-DD" */
  starts: string;
  /** 24-hour "HH:MM", Eastern */
  start: string;
  end: string;
}

export const WEEKLY_SERIES = {
  rockvilleSundays: { starts: '2027-01-17', start: '16:00', end: '18:00' },
} satisfies Record<string, WeeklySeries>;

export type SeriesKey = keyof typeof WEEKLY_SERIES;

export interface SeriesStatus {
  /** False until the first session has ended */
  started: boolean;
  first: SessionDate;
  next: SessionDate;
}

export type SeriesStatuses = Record<SeriesKey, SeriesStatus>;

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

export function seriesStatus(series: WeeklySeries, now: Date = new Date()): SeriesStatus {
  const et = easternNow(now);
  const session = (date: string) => ({ date, start: series.start, end: series.end });
  let next = series.starts;
  while (next < et.today || (next === et.today && et.minutes >= toMinutes(series.end))) {
    next = addDays(next, 7);
  }
  return {
    started: next !== series.starts,
    first: toSessionDate(session(series.starts)),
    next: toSessionDate(session(next)),
  };
}

export function getSeriesStatuses(now: Date = new Date()): SeriesStatuses {
  return Object.fromEntries(
    Object.entries(WEEKLY_SERIES).map(([key, s]) => [key, seriesStatus(s, now)]),
  ) as SeriesStatuses;
}

/** "Starts Sun, Jan 17" before the first session, then "Next: Sun, Jan 24". */
export function seriesLabel({ started, next }: SeriesStatus): string {
  return `${started ? 'Next:' : 'Starts'} ${next.weekdayShort}, ${next.monthShort} ${next.day}`;
}
