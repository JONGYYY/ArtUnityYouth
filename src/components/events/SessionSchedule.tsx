import Link from 'next/link';
import type { ReactNode } from 'react';
import { dateBadge, longDate, type SessionDate } from '../../lib/eventDates';

export function scheduleLabel(dates: SessionDate[]) {
  return dates.length ? `Upcoming · ${dateBadge(dates)}` : 'Past Event';
}

/** "December 22, 2026, 4:00–5:00 PM" list for sign-up tags. */
export function signupDates(dates: SessionDate[]) {
  return dates.map((d) => `${longDate(d)}, ${d.time}`).join('; ');
}

const box = 'bg-parch/60 border border-ink/10 rounded-sm px-5 py-4';

export default function SessionSchedule({ dates, extra }: { dates: SessionDate[]; extra?: ReactNode }) {
  if (!dates.length) {
    return (
      <div className={`${box} mb-6`}>
        <div className="font-body text-sm text-ink/70">
          This event has ended.{' '}
          <Link href="/events" className="font-semibold text-rust hover:text-ink underline underline-offset-4">
            See upcoming events
          </Link>
        </div>
      </div>
    );
  }

  const count = dates.length + (extra ? 1 : 0);
  return (
    <>
      <div className={`grid grid-cols-1 ${count > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-4 mb-6`}>
        {dates.map((d) => (
          <div key={d.date} className={box}>
            <div className="text-xs tracking-widest uppercase text-ink/40 mb-1">When</div>
            <div className="font-accent text-lg text-rust leading-tight">{longDate(d)}</div>
            <div className="font-body text-sm text-ink/60">{d.timeSpaced}</div>
            {d.note && <div className="font-body text-xs text-ink/50 mt-1">{d.note}</div>}
          </div>
        ))}
        {extra}
      </div>
      {dates.length > 1 && (
        <p className="font-body text-sm font-semibold text-ink/70 -mt-2 mb-6">
          Next: {longDate(dates[0])} · {dates[0].time}
        </p>
      )}
    </>
  );
}
