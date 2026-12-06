'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../../components/layout/Layout';
import EventSignupForm from '../../../components/events/EventSignupForm';
import SessionSchedule, { scheduleLabel, signupDates } from '../../../components/events/SessionSchedule';
import type { SessionDate } from '../../../lib/eventDates';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as any } },
};

export default function TravilleCardMaking({ dates }: { dates: SessionDate[] }) {
  return (
    <Layout>
      <section className="pt-36 pb-24 bg-cream texture-dots">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Link
                href="/events"
                className="font-body text-sm font-semibold tracking-widest uppercase text-rust hover:text-ink transition-colors"
              >
                ← Back to Events
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-6">
              {/* Flyer */}
              <motion.div
                variants={fadeUp}
                className="relative w-full rounded-sm overflow-hidden shadow-card-hover border border-ink/10 lg:sticky lg:top-28"
              >
                <Image
                  src="/images/events/traville-card-making/flyer.jpg"
                  alt="Card-Making with Senior Residents at The Gardens of Traville flyer"
                  width={1080}
                  height={1620}
                  className="w-full h-auto"
                  priority
                />
              </motion.div>

              {/* Details */}
              <div>
                <motion.span variants={fadeUp} className="label-accent block mb-3 text-ochre">
                  {scheduleLabel(dates)}
                </motion.span>
                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl text-ink mb-5 leading-none tracking-wide"
                >
                  CARD-MAKING WITH
                  <br />
                  SENIOR RESIDENTS
                  <br />
                  AT THE GARDENS OF TRAVILLE
                </motion.h1>

                <motion.p variants={fadeUp} className="font-body text-base text-ink/70 leading-relaxed mb-6">
                  Join ArtUnity Youth at{' '}
                  <strong className="text-ink">The Gardens of Traville Senior Apartments</strong> to create
                  greeting cards together with the residents, share stories, and bring some joy to their day!
                </motion.p>

                <motion.div variants={fadeUp}>
                  <SessionSchedule dates={dates} />
                </motion.div>

                <motion.div variants={fadeUp} className="mb-10">
                  <div className="text-xs tracking-widest uppercase text-ink/40 mb-1">Where</div>
                  <div className="font-body text-base text-ink/80">The Gardens of Traville Senior Apartments</div>
                  <div className="font-body text-sm text-ink/60">14431 Traville Gardens Circle, Rockville, MD 20850</div>
                </motion.div>

                {/* Sign-up */}
                {dates.length > 0 && (
                <motion.div variants={fadeUp}>
                  <EventSignupForm event={`Card-Making with Senior Residents — The Gardens of Traville (${signupDates(dates)})`}>
                    <p>The December 18 session is for experienced ArtUnity volunteers only (up to 10 spots).</p>
                    <p>
                      First time with ArtUnity? Please sign up for our{' '}
                      <Link href="/events/friday-sessions" className="underline hover:text-rust transition-colors">
                        weekly card-making sessions at the Rockville Library
                      </Link>{' '}
                      to get started.
                    </p>
                  </EventSignupForm>
                </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
