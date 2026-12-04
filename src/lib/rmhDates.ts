// Ronald McDonald House monthly card delivery: last Tuesday of each month,
// 6:00–7:00 PM Eastern, unless a month is listed in RMH_DATE_OVERRIDES.

export const RMH_TIME = '6:00 – 7:00 PM';
export const RMH_TIME_COMPACT = '6:00–7:00 PM';

const TIME_ZONE = 'America/New_York';
const END_HOUR = 19;

/**
 * One-off changes, keyed by month ("YYYY-MM").
 * Value is the date to use instead ("YYYY-MM-DD"), or null to skip that month.
 */
export const RMH_DATE_OVERRIDES: Record<string, string | null> = {
  '2026-12': '2026-12-22',
};

export interface RmhDate {
  iso: string;
  year: number;
  day: number;
  weekday: string;
  weekdayShort: string;
  month: string;
  monthShort: string;
}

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
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get('year'), month: get('month'), day: get('day'), hour: get('hour') };
}

function lastTuesday(year: number, month: number): number {
  const last = new Date(Date.UTC(year, month, 0));
  return last.getUTCDate() - ((last.getUTCDay() - 2 + 7) % 7);
}

function toRmhDate(iso: string): RmhDate {
  const [year, month, day] = iso.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  const monthName = MONTHS[month - 1];
  return {
    iso,
    year,
    day,
    weekday,
    weekdayShort: weekday.slice(0, 3),
    month: monthName,
    monthShort: monthName.slice(0, 3),
  };
}

/** Next `count` delivery dates; a date stays upcoming until the event ends at 7 PM Eastern. */
export function getUpcomingRmhDates(count = 3, now: Date = new Date()): RmhDate[] {
  const et = easternNow(now);
  const today = `${et.year}-${pad(et.month)}-${pad(et.day)}`;
  const dates: RmhDate[] = [];
  let { year, month } = et;

  for (let i = 0; dates.length < count && i < count + 24; i++) {
    const key = `${year}-${pad(month)}`;
    const override = Object.prototype.hasOwnProperty.call(RMH_DATE_OVERRIDES, key)
      ? RMH_DATE_OVERRIDES[key]
      : undefined;
    if (override !== null) {
      const iso = override ?? `${key}-${pad(lastTuesday(year, month))}`;
      if (iso > today || (iso === today && et.hour < END_HOUR)) dates.push(toRmhDate(iso));
    }
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
  return dates;
}
