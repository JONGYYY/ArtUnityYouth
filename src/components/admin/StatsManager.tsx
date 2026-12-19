'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SiteStats } from '../../lib/content';

type Key = 'peopleImpacted' | 'artEvents' | 'volunteers' | 'communityPartners';

const FIELDS: { key: Key; label: string }[] = [
  { key: 'peopleImpacted', label: 'People Impacted' },
  { key: 'artEvents', label: 'Art Events' },
  { key: 'volunteers', label: 'Volunteers' },
  { key: 'communityPartners', label: 'Community Partners' },
];

export default function StatsManager({
  stats,
  updatedLabel,
  tableReady,
}: {
  stats: SiteStats;
  updatedLabel: string;
  tableReady: boolean;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<Key, string>>({
    peopleImpacted: String(stats.peopleImpacted),
    artEvents: String(stats.artEvents),
    volunteers: String(stats.volunteers),
    communityPartners: String(stats.communityPartners),
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const save = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch('/api/admin/site-stats', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(FIELDS.map((f) => [f.key, Number(values[f.key])]))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Save failed');
      setMsg('Saved! The home page now shows the new numbers.');
      router.refresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-4xl tracking-wide text-ink mb-2">SITE STATS</h1>
      <p className="font-body text-ink/60 mb-8">
        The impact numbers on the home page. Each is shown with a &quot;+&quot; after it. The
        &quot;Updated&quot; date next to the Live dot shows the latest website update: a save here, a
        new event or Friday session, or a site deploy.
      </p>

      {!tableReady && (
        <div className="mb-8 rounded-sm border border-ochre/40 bg-ochre/10 px-5 py-4 font-body text-sm text-ink/80">
          The Site Stats table isn&apos;t set up yet. Run <code>supabase/site-stats.sql</code> in your
          Supabase SQL editor to start editing these numbers. Until then the home page shows the values below.
        </div>
      )}

      <div className="rounded-sm border border-ink/10 bg-white p-6 max-w-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label className="font-body text-sm text-ink/70" htmlFor={`stat-${f.key}`}>
                {f.label}
              </label>
              <input
                id={`stat-${f.key}`}
                type="number"
                min={0}
                step={1}
                inputMode="numeric"
                className="mt-1 w-full rounded-sm border-ink/20 text-sm"
                value={values[f.key]}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              />
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            onClick={save}
            disabled={busy}
            className="rounded-sm bg-rust text-cream px-5 py-2.5 font-body text-sm font-semibold uppercase tracking-widest hover:bg-ink transition-colors disabled:opacity-60"
          >
            {busy ? 'Saving…' : 'Save stats'}
          </button>
          <span className="font-body text-xs text-ink/50">Last updated {updatedLabel}</span>
          {msg && <span className="font-body text-sm text-ink/70">{msg}</span>}
        </div>
      </div>
    </div>
  );
}
