'use client';

import { motion } from 'framer-motion';

export const VOLUNTEER_CENTER_AGENCY_URL =
  'https://montgomerycountymd.galaxydigital.com/agency/detail/?agency_id=156198';

export default function GiveBackStatement({ className = '' }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={className}
    >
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
      <a
        href={VOLUNTEER_CENTER_AGENCY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 inline-block font-body text-sm font-semibold text-rust hover:text-ink underline underline-offset-4 transition-colors"
      >
        Find Volunteer Opportunities ↗
      </a>
    </motion.div>
  );
}
