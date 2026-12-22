'use client';

import { motion } from 'framer-motion';
import Layout from '../../components/layout/Layout';
import Link from 'next/link';
import SmartImage from '../../components/common/SmartImage';
import Button from '../../components/common/Button';
import { getUpcomingFriday, formatFridayLong } from '../../lib/friday';
import type { EventItem, SessionInfo } from '../../lib/content';
import { RMH_TIME_COMPACT, type RmhDate } from '../../lib/rmhDates';
import RmhDateBadge, { rmhFlyerContainerStyle } from '../../components/events/RmhDateBadge';
import {
  dateBadge,
  dateLines,
  longDate,
  seriesLabel,
  windowBadge,
  windowRange,
  type SeriesStatuses,
  type SessionDate,
  type UpcomingSchedules,
  type WindowStatuses,
} from '../../lib/eventDates';
import { MLK_CONTEST } from './mlk-art-contest/contest';
import GiveBackStatement from '../../components/events/GiveBackStatement';

const tilts = [1.5, -1.2, 1.8, -1.5, 1.1, -1.8, 1.4, -1.0];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const cardVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
function ScheduleLines({ dates }: { dates: SessionDate[] }) {
  if (dates.length === 1) {
    return (
      <p className="font-accent text-sm text-rust mb-1">
        {longDate(dates[0])} · {dates[0].time}
      </p>
    );
  }
  const lines = dateLines(dates);
  return (
    <>
      {lines.map((line, i) => (
        <p key={line} className={`font-accent text-sm text-rust${i === lines.length - 1 ? ' mb-1' : ''}`}>
          {line}
        </p>
      ))}
      <p className="font-body text-xs font-semibold text-ink/70 mb-1">
        Next: {longDate(dates[0])} · {dates[0].time}
      </p>
    </>
  );
}

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function EventsClient({
  upcomingEvents,
  pastEvents,
  sessionInfo,
  rmhDates,
  schedules,
  windows,
  series,
}: {
  upcomingEvents: EventItem[];
  pastEvents: EventItem[];
  sessionInfo: SessionInfo;
  rmhDates: RmhDate[];
  schedules: UpcomingSchedules;
  windows: WindowStatuses;
  series: SeriesStatuses;
}) {
  const fridayDate = formatFridayLong(getUpcomingFriday());
  return (
    <Layout>
      {/* ── Page header ─────────────────────────────────────── */}
      <section className="pt-28 pb-4 bg-cream texture-dots">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <span className="label-accent block mb-1">What&apos;s Happening</span>
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <h1 className="font-display text-[clamp(1.95rem,4.55vw,3.9rem)] leading-[0.95] tracking-[0.01em] text-ink">EVENTS</h1>
              <p className="font-body text-base text-ink/60 leading-relaxed">
                Give Back Through Art
              </p>
            </div>
          </motion.div>
          <GiveBackStatement className="mt-4" />
        </div>
      </section>

      {/* ── Past / Key Events ─────────────────────────────────── */}
      <section id="past" className="pt-4 pb-20 bg-parch texture-dots">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-3">
            <h2 className="font-heading text-3xl text-ink">Key Events</h2>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 xl:gap-x-4 xl:gap-y-2"
          >
            {pastEvents.map((ev, i) => (
              <motion.article
                key={ev.id}
                variants={cardVariant}
                whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
                style={{ rotate: tilts[i % tilts.length] }}
                className="polaroid cursor-pointer xl:!p-1.5 xl:!pb-[18px]"
              >
                <Link href={ev.href ?? `/events/${ev.slug}`} className="block focus-visible:outline-none">
                  <div className="relative w-full aspect-[4/3] xl:aspect-[7/5] bg-parch overflow-hidden">
                    <SmartImage
                      src={ev.coverImage}
                      alt={ev.title}
                      placeholderText={ev.title}
                      className="object-cover object-[center_20%]"
                      fill
                      sizes="(max-width:768px) 100vw, (max-width:1280px) 33vw, 20vw"
                    />
                  </div>
                  <div className="pt-4 xl:pt-2 pb-1 px-1">
                    <h3 className="font-heading text-base text-ink mb-0.5">{ev.title}</h3>
                    {ev.date && <p className="font-accent text-sm text-rust mb-0.5">{ev.date}</p>}
                    {ev.location && <p className="font-body text-xs text-ink/50 mb-1">{ev.location}</p>}
                    <p className="font-body text-xs text-ink/60 leading-relaxed xl:leading-[1.4] line-clamp-2">
                      {ev.description}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Upcoming ─────────────────────────────────────────── */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="font-heading text-3xl text-ink">Upcoming</h2>
            <Button variant="outline" size="sm" href="#past">
              See Past Events
            </Button>
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {/* Always-present next Friday session (updates weekly) */}
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[0] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/friday-sessions" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src="/images/events/friday-cards/group-photo.png"
                    alt="Weekly Friday Art & Kindness Sessions"
                    placeholderText="Friday Art & Kindness Sessions"
                    className="object-cover"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-rust text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    Next up
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Weekly Friday Art &amp; Kindness Sessions</h3>
                  <p className="font-accent text-sm text-rust mb-1">{fridayDate}</p>
                  <p className="font-body text-xs text-ink/60 mb-0.5">🕓 {sessionInfo.time}</p>
                  <p className="font-body text-xs text-ink/50 mb-2">📍 {sessionInfo.location}</p>
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-3">
                    Every Friday, youth and neighbors gather to hand-illustrate encouragement cards for children, families, seniors, and community members.
                  </p>
                </div>
              </Link>
            </motion.article>

            {/* Weekly Sunday card-making at Rockville Memorial Library */}
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[6] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/rockville-library-sundays" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src="/images/events/rockville-library-sundays/flyer.jpg"
                    alt="Sunday Card-Making at Rockville Memorial Library flyer"
                    placeholderText="Sunday Card-Making"
                    className="object-cover object-[center_45%]"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-teal text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    {seriesLabel(series.rockvilleSundays)}
                  </span>
                  <span className="absolute top-2 right-2 bg-rust text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    New in 2027
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Sunday Card-Making at Rockville Memorial Library</h3>
                  <p className="font-accent text-sm text-rust mb-1">
                    Every Sunday · {series.rockvilleSundays.next.time}
                  </p>
                  <p className="font-body text-xs font-semibold text-ink/70 mb-1">
                    {series.rockvilleSundays.started ? 'Next' : 'Starts'}: {longDate(series.rockvilleSundays.next)}
                  </p>
                  <p className="font-body text-xs font-semibold text-ink/70 mb-1">21 Maryland Ave, Rockville, MD 20850</p>
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    New in 2027: make handmade cards every Sunday afternoon to brighten someone&rsquo;s day
                    in our community.
                  </p>
                </div>
              </Link>
            </motion.article>

            {/* Card-Making with Senior Residents at The Gardens of Traville */}
            {schedules.traville.length > 0 && (
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[1] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/traville-card-making" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src="/images/events/traville-card-making/flyer.jpg"
                    alt="Card-Making with Senior Residents at The Gardens of Traville"
                    placeholderText="Card-Making at The Gardens of Traville"
                    className="object-cover object-top"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-teal text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    {dateBadge(schedules.traville)}
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Card-Making with Senior Residents at The Gardens of Traville</h3>
                  <ScheduleLines dates={schedules.traville} />
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    Create greeting cards together with senior residents at The Gardens of Traville, share
                    stories, and brighten their day.
                  </p>
                </div>
              </Link>
            </motion.article>
            )}

            {/* Cub Scout Pack 291 holiday card-making event */}
            {schedules.cubScouts.length > 0 && (
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[3] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/cub-scout-pack-291" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src="/images/events/cub-scouts/flyer-dec-20-430-530.jpg"
                    alt="Holiday Card-Making Event with Cub Scout Pack 291"
                    placeholderText="Cub Scout Pack 291"
                    className="object-cover"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-teal text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    {dateBadge(schedules.cubScouts)}
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Holiday Card-Making with Cub Scout Pack 291</h3>
                  <ScheduleLines dates={schedules.cubScouts} />
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    Partner with Cub Scout Pack 291 to help ~25 K–5 scouts make handmade holiday cards
                    for senior centers and hospitals. A great leadership opportunity.
                  </p>
                </div>
              </Link>
            </motion.article>
            )}

            {/* Volunteer Card-Making at Raphael House */}
            {schedules.raphael.length > 0 && (
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[2] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/raphael-house-card-making" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src="/images/events/raphael-house/flyer-dec22.jpg"
                    alt="Volunteer Card-Making Event at Raphael House"
                    placeholderText="Card-Making at Raphael House"
                    className="object-cover object-top"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-teal text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    {dateBadge(schedules.raphael)}
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Volunteer Card-Making Event at Raphael House</h3>
                  <ScheduleLines dates={schedules.raphael} />
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    Experienced ArtUnity Volunteers, join us at Raphael House Assisted Living to create
                    greeting cards together with the residents!
                  </p>
                </div>
              </Link>
            </motion.article>
            )}

            {/* Annual Martin Luther King Jr. Art Contest */}
            {windows.mlkContest.phase !== 'closed' && (
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[5] }}
              className="polaroid cursor-pointer"
            >
              <Link href={MLK_CONTEST.href} className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src={MLK_CONTEST.flyer}
                    alt={`${MLK_CONTEST.title} flyer`}
                    placeholderText="MLK Art Contest"
                    className="object-cover object-top"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-teal text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    {windowBadge(windows.mlkContest)}
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">{MLK_CONTEST.title}</h3>
                  <p className="font-accent text-sm text-rust mb-1">Entries open {windowRange(windows.mlkContest)}</p>
                  <p className="font-body text-xs font-semibold text-ink/70 mb-1">
                    Middle school &amp; up · 10 SSL hours + a certificate
                  </p>
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    Create art that honors Dr. King and celebrates diversity. Awards for the top three,
                    and winners go on our website!
                  </p>
                </div>
              </Link>
            </motion.article>
            )}

            {/* Lunar New Year Celebration with Seniors at Heritage House */}
            {schedules.lunarNewYear.length > 0 && (
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[3] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/lunar-new-year-heritage-house" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src="/images/events/lunar-new-year-2027/flyer.jpg"
                    alt="Lunar New Year Celebration at Heritage House flyer"
                    placeholderText="Lunar New Year Celebration"
                    className="object-cover object-[center_45%]"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-teal text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    {dateBadge(schedules.lunarNewYear)}
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Lunar New Year Celebration with Seniors at Heritage House</h3>
                  <ScheduleLines dates={schedules.lunarNewYear} />
                  <p className="font-body text-xs font-semibold text-ink/70 mb-1">95 Dawson Avenue, Rockville, MD 20850</p>
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    Welcome the Year of the Goat with senior residents: make Lunar New Year cards and festive
                    art, and share stories and traditions together.
                  </p>
                </div>
              </Link>
            </motion.article>
            )}

            {/* Valentine's Card-Making with Seniors at The Gardens of Traville */}
            {schedules.valentines.length > 0 && (
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[1] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/valentines-card-making" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                  <SmartImage
                    src="/images/events/valentines-2027/flyer.jpg"
                    alt="Valentine's Card-Making at The Gardens of Traville flyer"
                    placeholderText="Valentine's Card-Making"
                    className="object-cover object-[center_50%]"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span className="absolute top-2 left-2 bg-teal text-cream font-body text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm">
                    {dateBadge(schedules.valentines)}
                  </span>
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Valentine&rsquo;s Card-Making with Seniors at The Gardens of Traville</h3>
                  <ScheduleLines dates={schedules.valentines} />
                  <p className="font-body text-xs font-semibold text-ink/70 mb-1">14431 Traville Gardens Circle, Rockville, MD 20850</p>
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    Make Valentine&rsquo;s cards with senior residents for their family and loved ones, share
                    stories, and spread a little love together.
                  </p>
                </div>
              </Link>
            </motion.article>
            )}

            {/* Monthly Card Delivery & Visits at Ronald McDonald House */}
            <motion.article
              variants={cardVariant}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
              style={{ rotate: tilts[4] }}
              className="polaroid cursor-pointer"
            >
              <Link href="/events/ronald-mcdonald-card-delivery" className="block focus-visible:outline-none">
                <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden" style={rmhFlyerContainerStyle}>
                  <SmartImage
                    src="/images/events/rmh-cards/monthly-delivery-flyer-v2.jpg"
                    alt="Monthly Card Delivery & Visits at Ronald McDonald House"
                    placeholderText="Ronald McDonald House Card Delivery"
                    className="object-cover object-top"
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <RmhDateBadge date={rmhDates[0]} />
                </div>
                <div className="pt-4 pb-1 px-1">
                  <h3 className="font-heading text-lg text-ink mb-1">Monthly Card Delivery &amp; Visits · Ronald McDonald House</h3>
                  <p className="font-accent text-sm text-rust mb-1">Monthly · {RMH_TIME_COMPACT}</p>
                  {rmhDates.length > 0 && (
                    <p className="font-body text-xs font-semibold text-ink/70 mb-1">
                      Next: {rmhDates.map((d) => `${d.weekdayShort}, ${d.monthShort} ${d.day}`).join(' & ')} · Falls Church, VA
                    </p>
                  )}
                  <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                    Help deliver handmade cards and spend time with children and families. Youth
                    volunteers welcome; adult drivers especially needed!
                  </p>
                </div>
              </Link>
            </motion.article>

            {upcomingEvents.map((ev, i) => (
              <motion.article
                key={ev.id}
                variants={cardVariant}
                whileHover={{ y: -8, rotate: 0, transition: { duration: 0.25 } }}
                style={{ rotate: tilts[(i + 1) % tilts.length] }}
                className="polaroid cursor-pointer"
              >
                <Link href={ev.href ?? `/events/${ev.slug}`} className="block focus-visible:outline-none">
                  <div className="relative w-full aspect-[4/3] bg-parch overflow-hidden">
                    <SmartImage
                      src={ev.coverImage}
                      alt={ev.title}
                      placeholderText={ev.title}
                      className="object-contain bg-white"
                      fill
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="pt-4 pb-1 px-1">
                    <h3 className="font-heading text-lg text-ink mb-1">{ev.title}</h3>
                    {ev.date && <p className="font-accent text-sm text-rust mb-1">{ev.date}</p>}
                    {ev.location && <p className="font-body text-xs text-ink/50 mb-2">{ev.location}</p>}
                    <p className="font-body text-xs text-ink/60 leading-relaxed line-clamp-2">
                      {ev.description}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Featured: Friday Art & Kindness Sessions ─────────── */}
      <section className="pb-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link href="/events/friday-sessions" className="block group focus-visible:outline-none">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeIn}
              className="relative overflow-hidden rounded-sm bg-ink text-cream shadow-card-hover"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative min-h-[240px] lg:min-h-full">
                  <SmartImage
                    src="/images/events/friday-cards/group-photo.png"
                    alt="Friday Art & Kindness Sessions"
                    placeholderText="Friday Art & Kindness Sessions"
                    className="object-cover"
                    fill
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent lg:bg-gradient-to-r" />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="label-accent block mb-3 text-ochre">Every Friday · Join us</span>
                  <h2 className="font-display text-4xl lg:text-5xl tracking-wide mb-4 leading-none">
                    WEEKLY FRIDAY
                    <br />
                    ART &amp; KINDNESS SESSIONS
                  </h2>
                  <p className="font-body text-cream/75 leading-relaxed mb-6 max-w-md">
                    Every Friday, youth and neighbors gather to hand-illustrate encouragement cards for
                    children, families, seniors, and community members. No experience is needed, just
                    bring yourself and a little heart. Come create art that shares kindness and brightens
                    someone&apos;s day.
                  </p>
                  <span className="inline-flex items-center gap-2 font-body text-sm font-semibold tracking-widest uppercase text-ochre group-hover:gap-3 transition-all">
                    Join a Friday Session →
                  </span>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
