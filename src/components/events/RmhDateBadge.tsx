import { Fredoka } from 'next/font/google';
import type { CSSProperties } from 'react';
import { RMH_TIME, type RmhDate } from '../../lib/rmhDates';

const fredoka = Fredoka({ weight: ['600', '700'], subsets: ['latin'], display: 'swap' });

// The parent must set `containerType: 'inline-size'` and show the flyer full-width,
// top-aligned. Sizes are cqw of the flyer's width so the badge sits in the sky
// area of the 1189×1323 artwork at any rendered size.
export const rmhFlyerContainerStyle: CSSProperties = { containerType: 'inline-size' };

export default function RmhDateBadge({ date }: { date?: RmhDate }) {
  if (!date) return null;
  return (
    <div
      className={`${fredoka.className} pointer-events-none absolute flex flex-col items-center justify-center text-center`}
      style={{
        left: '59.9cqw',
        top: '3.2cqw',
        width: '38.2cqw',
        height: '10.9cqw',
        boxSizing: 'border-box',
        background: '#e03734',
        border: '0.42cqw solid #fff',
        borderRadius: '2.2cqw',
        boxShadow: '0.25cqw 0.5cqw 1cqw rgba(40, 20, 60, 0.35)',
        lineHeight: 1.15,
      }}
    >
      <span style={{ fontSize: '3.28cqw', fontWeight: 700, color: '#fff' }}>
        Next: {date.weekday}, {date.monthShort} {date.day}
      </span>
      <span style={{ fontSize: '3.03cqw', fontWeight: 600, color: '#ffec96' }}>{RMH_TIME}</span>
    </div>
  );
}
