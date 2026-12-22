'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../../components/layout/Layout';
import EventSignupForm from '../../../components/events/EventSignupForm';
import { longDate, seriesLabel, type SeriesStatus } from '../../../lib/eventDates';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as any } },
};

const box = 'bg-parch/60 border border-ink/10 rounded-sm px-5 py-4';

export default function RockvilleSundays({ status }: { status: SeriesStatus }) {
  const { next, first } = status;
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
                    src="/images/events/rockville-library-sundays/flyer.jpg"
                    alt="Sunday Card-Making at Rockville Memorial Library flyer: every Sunday, 4:00 – 6:00 PM, starting January 17, 2027"
                    width={1275}
                    height={1650}
                    className="w-full h-auto"
                    priority
                  />
                </div>
                <a
                  href="/images/events/rockville-library-sundays/flyer-print.jpg"
                  download="ArtUnity-Youth-Sunday-Card-Making-Flyer.jpg"
                  className="inline-block mt-4 font-body text-sm font-semibold tracking-widest uppercase text-rust hover:text-ink underline underline-offset-4"
                >
                  Download printable flyer
                </a>
              </motion.div>

              {/* Details */}
              <div>
                <motion.span variants={fadeUp} className="label-accent block mb-3 text-ochre">
                  New in 2027 · {seriesLabel(status)}
                </motion.span>
                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl text-ink mb-5 leading-none tracking-wide"
                >
                  SUNDAY CARD-MAKING
                  <br />
                  AT ROCKVILLE
                  <br />
                  MEMORIAL LIBRARY
                </motion.h1>

                <motion.p variants={fadeUp} className="font-body text-base text-ink/70 leading-relaxed mb-4">
                  New in 2027! ArtUnity Youth is adding a weekly Sunday card-making session at{' '}
                  <strong className="text-ink">Rockville Memorial Library</strong>, starting January 17, 2027.
                </motion.p>
                <motion.p variants={fadeUp} className="font-body text-base text-ink/70 leading-relaxed mb-6">
                  Each Sunday afternoon we&rsquo;ll make handmade cards that brighten someone&rsquo;s day, from
                  children and families to seniors and neighbors in our community. Just bring your creativity
                  and a friendly smile!
                </motion.p>

                <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className={box}>
                    <div className="text-xs tracking-widest uppercase text-ink/40 mb-1">When</div>
                    <div className="font-accent text-lg text-rust leading-tight">Every Sunday</div>
                    <div className="font-body text-sm text-ink/60">{next.timeSpaced}</div>
                    <div className="font-body text-xs text-ink/50 mt-1">Starting {first.month} {first.day}, {first.year}</div>
                  </div>
                  <div className={box}>
                    <div className="text-xs tracking-widest uppercase text-ink/40 mb-1">
                      {status.started ? 'Next session' : 'First session'}
                    </div>
                    <div className="font-accent text-lg text-rust leading-tight">{longDate(next)}</div>
                    <div className="font-body text-sm text-ink/60">{next.timeSpaced}</div>
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} className="mb-10">
                  <div className="text-xs tracking-widest uppercase text-ink/40 mb-1">Where</div>
                  <div className="font-body text-base text-ink/80">Rockville Memorial Library</div>
                  <div className="font-body text-sm text-ink/60">21 Maryland Ave, Rockville, MD 20850</div>
                </motion.div>

                {/* Sign-up */}
                <motion.div variants={fadeUp}>
                  <EventSignupForm event={`Sunday Card-Making — Rockville Memorial Library (every Sunday, ${next.time}; next ${longDate(next)})`}>
                    <p>Tell us which Sundays work for you in the notes, and we&rsquo;ll follow up with details.</p>
                  </EventSignupForm>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
