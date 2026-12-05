'use client';

import { motion } from 'framer-motion';
import { HeartIcon } from '@heroicons/react/24/solid';

export const VOLUNTEER_CENTER_AGENCY_URL =
  'https://montgomerycountymd.galaxydigital.com/agency/detail/?agency_id=156198';

export default function GiveBackCard({ className = '' }: { className?: string }) {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`relative overflow-hidden rounded-sm border border-ink/10 border-l-4 border-l-teal bg-white/70 shadow-card px-5 py-4 sm:px-6 lg:py-5 ${className}`}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex-1 min-w-0">
          <h2 className="font-heading text-2xl text-ink leading-tight mb-1.5">Give Back Through Art</h2>
          <div className="space-y-1.5 font-body text-sm text-ink/70 leading-relaxed max-w-4xl">
            <p>
              ArtUnity Youth is a 501(c)(3) nonprofit organization approved by Montgomery County Public
              Schools (MCPS) for Student Service Learning (SSL) hours.
            </p>
            <p>
              Join our volunteer events to develop your artistic skills, meet new friends, and create
              artwork that benefits our community. You can also browse and register for our volunteer
              opportunities through the Montgomery County Volunteer Center website.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 lg:items-center lg:shrink-0">
          <div className="flex items-center gap-2" aria-label="Montgomery County Volunteer Center">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rust/10">
              <HeartIcon className="h-4 w-4 text-rust" aria-hidden="true" />
            </span>
            <span className="leading-none">
              <span className="block font-body text-xs text-ink/70">Montgomery County</span>
              <span className="block font-body text-[11px] font-semibold tracking-[0.18em] text-teal">
                VOLUNTEER CENTER
              </span>
            </span>
          </div>
          <a
            href={VOLUNTEER_CENTER_AGENCY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-rust px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-widest text-cream transition-colors duration-200 hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust"
          >
            Find Volunteer Opportunities ↗
          </a>
        </div>
      </div>
    </motion.aside>
  );
}
