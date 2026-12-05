'use client';

import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import type { SiteStats } from '../../lib/content';

const DURATION_MS = 1800;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const format = (n: number) => `${n.toLocaleString('en-US')}+`;

// Server HTML (and no-JS) carries the final values; the count-up only runs on the client.
function CountUp({ value, start }: { value: number; start: boolean }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value);
      return;
    }
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION_MS);
      setShown(Math.round(value * easeOutCubic(t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  // The invisible final value reserves the width so counting never shifts the layout.
  return (
    <span className="inline-grid tabular-nums">
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {format(value)}
      </span>
      <span className="col-start-1 row-start-1" aria-hidden>
        {format(shown)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}

export default function ImpactStats({ stats, updatedLabel }: { stats: SiteStats; updatedLabel: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const items = [
    { value: stats.peopleImpacted,    label: 'People Impacted',    border: 'border-r border-b sm:border-b-0' },
    { value: stats.artEvents,         label: 'Art Events',         border: 'border-b sm:border-b-0 sm:border-r' },
    { value: stats.volunteers,        label: 'Volunteers',         border: 'border-r' },
    { value: stats.communityPartners, label: 'Community Partners', border: '' },
  ];

  return (
    <div ref={ref} className="relative grid grid-cols-2 sm:grid-cols-4 border border-ink/10 rounded-sm mb-8">
      <div className="absolute left-3 top-0 -translate-y-1/2 flex items-center gap-1.5 bg-cream px-2 font-body text-[10px] uppercase tracking-widest text-ink/50 whitespace-nowrap">
        <span className="relative flex h-2 w-2" aria-hidden>
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span className="font-semibold text-emerald-700">Live impact</span>
        <span className="text-ink/40">· Updated {updatedLabel}</span>
      </div>
      {items.map((s) => (
        <div key={s.label} className={`px-2 lg:px-1 py-6 text-center border-ink/10 ${s.border}`}>
          <div className="font-display text-[2.55rem] lg:text-[2.2rem] xl:text-[2.75rem] text-rust mb-1 leading-none">
            <CountUp value={s.value} start={inView} />
          </div>
          <div className="font-body text-[11px] sm:text-[10px] xl:text-[11px] text-ink/50 tracking-wide xl:tracking-normal uppercase leading-tight text-balance">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
