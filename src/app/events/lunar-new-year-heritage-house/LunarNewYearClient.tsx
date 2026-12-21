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

export default function LunarNewYearCelebration({ dates }: { dates: SessionDate[] }) {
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
              <motion.div variants={fadeUp} className="lg:sticky lg:top-28">
                <div className="relative w-full rounded-sm overflow-hidden shadow-card-hover border border-ink/10">
                  <Image
                    src="/images/events/lunar-new-year-2027/flyer.jpg"
                    alt="Lunar New Year Celebration at Heritage House flyer: Sunday, January 24, 4:00 – 6:00 PM"
                    width={1275}
                    height={1650}
                    className="w-full h-auto"
                    priority
                  />
                </div>
                <a
                  href="/images/events/lunar-new-year-2027/flyer-print.jpg"
                  download="ArtUnity-Youth-Lunar-New-Year-Flyer.jpg"
                  className="inline-block mt-4 font-body text-sm font-semibold tracking-widest uppercase text-rust hover:text-ink underline underline-offset-4"
                >
                  Download printable flyer
                </a>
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
                  LUNAR NEW YEAR
                  <br />
                  CELEBRATION WITH SENIORS
                  <br />
                  AT HERITAGE HOUSE
                </motion.h1>

                <motion.p variants={fadeUp} className="font-body text-base text-ink/70 leading-relaxed mb-4">
                  Let&rsquo;s welcome the Year of the Goat together! ArtUnity Youth volunteers will visit{' '}
                  <strong className="text-ink">Heritage House</strong> in Rockville for a festive afternoon of
                  card-making and art with the residents.
                </motion.p>
                <motion.p variants={fadeUp} className="font-body text-base text-ink/70 leading-relaxed mb-6">
                  Side by side with the seniors, we&rsquo;ll create red-and-gold Lunar New Year greeting cards
                  and festive artwork for their family and friends, and swap stories and New Year traditions
                  along the way. It&rsquo;s a warm, joyful way to share good wishes for the year ahead. Just bring
                  your creativity and a friendly smile!
                </motion.p>

                <motion.div variants={fadeUp}>
                  <SessionSchedule dates={dates} />
                </motion.div>

                <motion.div variants={fadeUp} className="mb-10">
                  <div className="text-xs tracking-widest uppercase text-ink/40 mb-1">Where</div>
                  <div className="font-body text-base text-ink/80">Heritage House</div>
                  <div className="font-body text-sm text-ink/60">95 Dawson Avenue, Rockville, MD 20850</div>
                </motion.div>

                {/* Sign-up */}
                {dates.length > 0 && (
                <motion.div variants={fadeUp}>
                  <EventSignupForm event={`Lunar New Year Celebration with Seniors — Heritage House (${signupDates(dates)})`}>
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
