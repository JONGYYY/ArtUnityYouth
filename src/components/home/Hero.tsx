'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { FALLBACK_SLIDES, type CarouselSlide } from '../../lib/carousel-slides';

/* ── Carousel ─────────────────────────────────────────────────── */
const INTERVAL_MS = 10000;
// Above this many slides, show a "5 / N" counter instead of one dot per photo.
const MAX_DOTS = 12;

/* ── Variants ─────────────────────────────────────────────────── */
const wordReveal = {
  hidden:  { y: '110%', opacity: 0 },
  visible: (i: number) => ({
    y: '0%', opacity: 1,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as any },
  }),
};

const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: 0.55 + i * 0.12, ease: 'easeOut' },
  }),
};

const slideVariants = {
  enter:  { opacity: 0, scale: 1.04 },
  center: { opacity: 1, scale: 1,    transition: { duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] as any } },
  exit:   { opacity: 0, scale: 0.97, transition: { duration: 0.8, ease: 'easeIn' } },
};

// Slides come from the Homepage Carousel admin section (carousel_slides),
// or the built-in fallback list when that table is empty or unreachable.
export default function Hero({ slides }: { slides: CarouselSlide[] }) {
  const [index, setIndex]   = useState(0);
  const [paused, setPaused] = useState(false);
  const images = slides.length ? slides : FALLBACK_SLIDES;
  const current = images[index % images.length];

  const next = useCallback(() => setIndex(i => (i + 1) % images.length), [images.length]);
  const prev = useCallback(() => setIndex(i => (i - 1 + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(next, INTERVAL_MS);
    return () => clearTimeout(id);
  }, [index, paused, next]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-cream texture-dots">
      {/* Drifting blobs */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full animate-drift-a"
          style={{ background: 'radial-gradient(circle, rgba(217,79,43,0.13) 0%, transparent 70%)' }} />
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] rounded-full animate-drift-b"
          style={{ background: 'radial-gradient(circle, rgba(15,168,154,0.09) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full animate-drift-c"
          style={{ background: 'radial-gradient(circle, rgba(145,54,200,0.08) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── LEFT — text ─────────────────────────────────────
              overflow-visible so DIVERSE can bleed into the right col */}
          <div className="relative z-10 overflow-visible">

            {/* Eyebrow */}
            <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp} className="mb-6 sm:mb-7">
              {/* "!" because the unlayered .label-accent font-size otherwise beats Tailwind's text-* utilities */}
              <span className="label-accent block !text-[1.375rem] sm:!text-3xl leading-snug">
                <span className="inline-block mr-1.5 text-[1.15em] leading-none">✦</span>
                <span className="whitespace-nowrap">Youth-led · Nonprofit ·</span>{' '}
                <span className="whitespace-nowrap">Rockville, MD · Est. 2023</span>
              </span>
            </motion.div>

            {/* UNITING — clipped slide-up */}
            <div className="overflow-hidden leading-none">
              <motion.span
                custom={0} initial="hidden" animate="visible" variants={wordReveal}
                className="block font-display text-[clamp(3rem,7.5vw,6.75rem)] leading-[0.92] tracking-[0.01em] text-ink"
              >
                UNITING
              </motion.span>
            </div>

            {/* DIVERSE — NO clip, bigger, bleeds right */}
            <motion.span
              custom={1} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: 'easeOut' }}
              className="block font-display text-ink leading-none whitespace-nowrap"
              style={{ fontSize: 'clamp(4.125rem, 9.75vw, 8.25rem)' }}
            >
              DIVERSE
            </motion.span>

            {/* YOUTH — clipped slide-up */}
            <div className="overflow-hidden leading-none mb-5">
              <motion.span
                custom={2} initial="hidden" animate="visible" variants={wordReveal}
                className="block font-display text-[clamp(3rem,7.5vw,6.75rem)] leading-[0.92] tracking-[0.01em] text-ink"
              >
                YOUTH
              </motion.span>
            </div>

            {/* Subtitle */}
            <div className="flex flex-wrap gap-x-3 gap-y-1 items-center mb-10">
              {['THROUGH', 'THE', 'POWER', 'OF', 'ART'].map((word, i) => (
                <div key={word} className="overflow-hidden leading-none">
                  <motion.span
                    custom={3 + i} initial="hidden" animate="visible" variants={wordReveal}
                    className={`block font-display leading-none ${
                      word === 'ART' ? 'text-display-lg text-rust' : 'text-display-md text-ink/50'
                    }`}
                  >
                    {word}
                  </motion.span>
                </div>
              ))}
            </div>

            {/* Body */}
            <motion.p custom={0} initial="hidden" animate="visible" variants={fadeUp}
              className="font-body text-base text-ink/70 max-w-md leading-relaxed mb-10"
            >
              We bridge divides across race, class, and culture — organizing creative events
              for children that spark joy, build empathy, and leave a mark on communities.
            </motion.p>

            {/* CTAs */}
            <motion.div custom={1} initial="hidden" animate="visible" variants={fadeUp}
              className="flex flex-wrap gap-4 mb-5"
            >
              <Link href="/events"
                className="group inline-flex items-center justify-center gap-2 font-body font-semibold text-sm tracking-widest uppercase bg-rust text-cream px-8 py-4 rounded-sm hover:bg-ink transition-colors duration-200"
              >
                Explore Events
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
              <Link href="/get-involved"
                className="inline-flex items-center justify-center font-body font-semibold text-sm tracking-widest uppercase border border-ink/30 text-ink px-8 py-4 rounded-sm hover:border-rust hover:text-rust transition-colors duration-200"
              >
                Volunteer With Us
              </Link>
            </motion.div>

            {/* Friday sessions quick link */}
            <motion.div custom={2} initial="hidden" animate="visible" variants={fadeUp}>
              <Link href="/events/friday-sessions"
                className="group inline-flex items-center gap-2 font-body font-semibold text-sm tracking-widest uppercase text-teal hover:text-rust transition-colors duration-200"
              >
                <span className="text-lg leading-none">✦</span>
                Join our Weekly Friday Sessions
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </motion.div>
          </div>

          {/* ── RIGHT — carousel ─────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Stats — 2x2 on small screens, 4 across from sm up */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-ink/10 rounded-sm mb-8">
              {[
                { number: '3,000+', label: 'People Impacted',    border: 'border-r border-b sm:border-b-0' },
                { number: '70+',    label: 'Art Events',         border: 'border-b sm:border-b-0 sm:border-r' },
                { number: '150+',   label: 'Volunteers',         border: 'border-r' },
                { number: '50+',    label: 'Community Partners', border: '' },
              ].map(s => (
                <div key={s.label} className={`px-2 lg:px-1 py-6 text-center border-ink/10 ${s.border}`}>
                  <div className="font-display text-5xl lg:text-[2.6rem] xl:text-[3.25rem] text-rust mb-1 leading-none">{s.number}</div>
                  <div className="font-body text-[11px] sm:text-[10px] xl:text-[11px] text-ink/50 tracking-wide xl:tracking-normal uppercase leading-tight text-balance">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Image frame */}
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden shadow-card-hover border border-ink/10">
              <AnimatePresence mode="sync">
                <motion.div
                  key={current.id}
                  variants={slideVariants}
                  initial="enter" animate="center" exit="exit"
                  className="absolute inset-0 bg-parch"
                >
                  {/* Show the whole photo so faces near the edges of portrait and wide shots
                      aren't cropped; a blurred copy fills the frame around non-4:3 photos. */}
                  <Image
                    src={current.imageUrl}
                    alt=""
                    aria-hidden
                    fill
                    className="object-cover scale-125 blur-2xl opacity-80"
                    sizes="64px"
                    quality={40}
                    priority={index === 0}
                  />
                  <Image
                    src={current.imageUrl}
                    alt={current.caption}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Gradient + controls */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/60 to-transparent pointer-events-none" />
              <button onClick={prev} aria-label="Previous"
                className="absolute left-3 bottom-4 z-10 w-9 h-9 flex items-center justify-center bg-cream/20 hover:bg-cream/40 backdrop-blur-sm text-cream border border-cream/30 rounded-sm transition-colors"
              >←</button>
              <button onClick={next} aria-label="Next"
                className="absolute left-14 bottom-4 z-10 w-9 h-9 flex items-center justify-center bg-cream/20 hover:bg-cream/40 backdrop-blur-sm text-cream border border-cream/30 rounded-sm transition-colors"
              >→</button>
              <p className="absolute right-3 bottom-4 z-10 font-accent text-xs text-cream/70">
                {current.caption}
              </p>
            </div>

            {/* Dots + progress */}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {images.length > MAX_DOTS ? (
                <span className="font-body text-xs text-ink/60 tracking-widest tabular-nums" aria-live="polite">
                  {(index % images.length) + 1} / {images.length}
                </span>
              ) : (
                images.map((slide, i) => (
                  <button key={slide.id} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`}
                    className={`transition-all duration-300 rounded-full ${
                      i === index ? 'w-6 h-2 bg-rust' : 'w-2 h-2 bg-ink/20 hover:bg-ink/40'
                    }`}
                  />
                ))
              )}
              {!paused && (
                <div className="flex-1 h-px bg-ink/10 overflow-hidden rounded-full ml-2">
                  <motion.div
                    key={`p-${index}`}
                    className="h-full bg-rust/60 rounded-full"
                    initial={{ width: '0%' }} animate={{ width: '100%' }}
                    transition={{ duration: INTERVAL_MS / 1000, ease: 'linear' }}
                  />
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-xs text-ink/30 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-ink/20"
        />
      </motion.div>
    </section>
  );
}
