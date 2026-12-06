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
