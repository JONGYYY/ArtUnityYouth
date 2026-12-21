'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../../components/layout/Layout';
import { longDate, windowBadge, windowRange, type WindowStatus } from '../../../lib/eventDates';
import { MLK_CONTEST, MLK_ENTRY_MAILTO } from './contest';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as any } },
};

const highlights = [
  { icon: '🎒', text: 'Open to middle school students and up' },
  { icon: '⏱️', text: '10 SSL hours for every participant' },
  { icon: '📜', text: 'A certificate for every participant' },
  { icon: '🏆', text: 'Awards for the top three winners' },
  { icon: '🌐', text: 'Winning artwork featured on our website' },
  { icon: '🎨', text: 'All skill levels welcome' },
];

const include = [
  'Your name',
  'Your grade and school',
  'The title of your artwork',
  'A short description of your artwork',
  'A parent or guardian’s name and contact info',
];

export default function MlkContestClient({ status }: { status: WindowStatus }) {
  const closed = status.phase === 'closed';
  const label = closed
    ? 'Past Event'
    : status.phase === 'open'
      ? `Entries open now · ${windowBadge(status)}`
      : `Upcoming · ${windowBadge(status)}`;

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
              <motion.div variants={fadeUp}>
                <div className="relative w-full rounded-sm overflow-hidden shadow-card-hover border border-ink/10">
                  <Image
                    src={MLK_CONTEST.flyer}
                    alt="Annual Martin Luther King Jr. Art Contest flyer: entries open January 4 to 29, 2027"
                    width={1275}
                    height={1650}
                    className="w-full h-auto"
                    priority
                  />
                </div>
                <a
                  href={MLK_CONTEST.printFlyer}
                  download="ArtUnity-Youth-MLK-Art-Contest-Flyer.png"
                  className="inline-block mt-4 font-body text-sm font-semibold tracking-widest uppercase text-rust hover:text-ink underline underline-offset-4"
                >
                  Download printable flyer
                </a>
              </motion.div>

              {/* Details */}
              <div>
                <motion.span variants={fadeUp} className="label-accent block mb-3 text-ochre">
                  {label}
                </motion.span>
                <motion.h1
                  variants={fadeUp}
                  className="font-display text-4xl sm:text-5xl text-ink mb-5 leading-none tracking-wide"
                >
                  ANNUAL MARTIN LUTHER KING JR.
                  <br />
                  ART CONTEST
                </motion.h1>

                <motion.div variants={fadeUp} className="mb-6 font-body">
                  {closed ? (
                    <div className="text-sm text-ink/70">
                      Entries for this contest have closed. Thank you to every young artist who took part!{' '}
                      <Link href="/events" className="font-semibold text-rust hover:text-ink underline underline-offset-4">
                        See upcoming events
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="text-xs tracking-widest uppercase text-ink/40 mb-0.5">Entries accepted</div>
                      <div className="font-accent text-xl text-rust">{windowRange(status)}</div>
                      <div className="text-sm text-ink/60">
                        {status.phase === 'before'
                          ? `Entries open ${longDate(status.opens)}. Send yours by ${longDate(status.closes)}.`
                          : `Send your entry by ${longDate(status.closes)}.`}
                      </div>
                    </>
                  )}
                </motion.div>

                <motion.p variants={fadeUp} className="font-body text-base text-ink/70 leading-relaxed mb-5">
                  Calling all young artists! Our annual art contest honors{' '}
                  <strong className="text-ink">Dr. Martin Luther King Jr.</strong> and his impact on our
                  history. Create a piece of art that reflects his legacy and helps us celebrate{' '}
                  <strong className="text-ink">diversity and inclusion</strong> in our community.
                </motion.p>
                <motion.p variants={fadeUp} className="font-body text-base text-ink/70 leading-relaxed mb-8">
                  Entries are judged on <strong className="text-ink">creativity</strong> and on how well the
                  artwork reflects <strong className="text-ink">Dr. King&apos;s contributions to our society</strong>.
                  Every participant earns 10 SSL hours and a certificate, the top three artists win awards, and
                  the winning artwork will be featured right here on our website.
                </motion.p>

                <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {highlights.map((h) => (
                    <div
                      key={h.text}
                      className="flex items-start gap-3 bg-parch/60 border border-ink/10 rounded-sm px-4 py-3"
                    >
                      <span className="text-xl leading-none">{h.icon}</span>
                      <span className="font-body text-sm text-ink/70 leading-snug">{h.text}</span>
                    </div>
                  ))}
                </motion.div>

                {!closed && (
                  <motion.div variants={fadeUp} className="bg-parch border border-ink/10 rounded-sm p-6 sm:p-8">
                    <h2 className="font-heading text-2xl text-ink mb-2">How to Enter</h2>
                    <p className="font-body text-sm text-ink/70 leading-relaxed mb-4">
                      Email a photo or scan of your artwork to{' '}
                      <a
                        href={MLK_ENTRY_MAILTO}
                        className="font-semibold text-rust hover:text-ink underline underline-offset-4"
                      >
                        {MLK_CONTEST.email}
                      </a>
                      . In your email, please include:
                    </p>
                    <ul className="font-body text-sm text-ink/70 leading-relaxed mb-6 space-y-1">
                      {include.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-teal font-semibold">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={MLK_ENTRY_MAILTO}
                      className="inline-flex items-center justify-center gap-2 font-body font-semibold tracking-widest uppercase rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust bg-rust text-cream hover:bg-ink text-sm px-8 py-4"
                    >
                      ✉ Email Your Entry
                    </a>
                    <p className="font-body text-xs text-ink/50 mt-3">
                      The button opens your email app with the details to fill in. Don&apos;t forget to attach
                      your artwork!
                    </p>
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
