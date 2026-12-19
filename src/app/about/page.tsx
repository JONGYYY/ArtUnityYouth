'use client';

import { motion } from 'framer-motion';
import Layout from '../../components/layout/Layout';
import Button from '../../components/common/Button';
import { useInView } from 'react-intersection-observer';
import SmartImage from '../../components/common/SmartImage';
import { useEffect, useRef, useState } from 'react';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const officerMembers = [
  {
    name: 'Jonathan Shan',
    role: 'Founder and President',
    image: '/images/team/jonathan-shan-3.jpg',
    bio: 'Jonathan is the Founder and President of ArtUnity Youth and a student at Poolesville High School. He founded ArtUnity Youth with the belief that art can bring people together, spark joy, and make communities feel more connected. As President, he guides the organization\u2019s vision, leads a growing team of student volunteers, and builds partnerships with schools, senior centers, and local organizations to bring creative experiences to more people. He is especially passionate about making art accessible to everyone, regardless of age, background, or artistic experience. Through hands-on projects and community events, Jonathan hopes to give young people opportunities to lead, share their creativity, and make a positive difference in the lives of others.',
  },
  {
    name: 'Saranzul (Sara) Boskov',
    role: 'Vice President',
    image: '/images/team/sara.jpg',
    bio: 'Saranzul (Sara) Boskov is Vice President of ArtUnity Youth and a student at Richard Montgomery High School. As the Programs & Operations Lead, she designs and teaches workshops, plans materials and lesson flow, and manages event logistics from registration and staffing to day\u2011of coordination. She also supports volunteer onboarding and multilingual outreach to ensure every program is welcoming, accessible, and youth\u2011centered. Sara loves helping students build confidence through art and creativity.',
  },
  {
    name: 'Daveon Williams',
    role: 'Vice President',
    image: '/images/team/Daveon.png',
    bio: 'Daveon Williams is Vice President of ArtUnity Youth and a student at Richard Montgomery High School. As the Community & Engagement Lead, he helps grow participation and builds a welcoming event environment through outreach, mentorship, and hands\u2011on creative activities. He\u2019s passionate about creating safe spaces where youth feel supported, challenged, and inspired to lead. Daveon is also a dedicated boxer who values discipline and resilience.',
  },
];

const eventLeadMembers = [
  {
    name: 'Samia Guled',
    role: 'Event Lead',
    image: '/images/team/samia.png',
    bio: 'Samia Guled is a student at Magruder High School. She enjoys meeting new people, making friends, and helping others. Samia loves drawing, creating art, and making DIY projects. In her free time, she enjoys listening to music, playing games with family and friends, and watching web series. She is excited to bring her creativity, positive energy, and collaborative spirit to the team.',
  },
  {
    name: 'Savannah Charles',
    role: 'Event Lead',
    image: '/images/team/savannah.png',
    bio: 'Savannah Charles is a student at Walter Johnson High School. She is passionate about learning, staying active, and encouraging others to reach their full potential. Outside of school, she enjoys playing tennis and volleyball. Savannah has held several leadership roles and takes pride in approaching each responsibility with care and dedication. She looks forward to continuing to learn, grow, and use her leadership skills to make a positive impact in her community.',
  },
  {
    name: 'Adya Karthik Bharadwaaj',
    role: 'Youth Event Lead',
    image: '/images/team/adya.png',
    bio: 'Hi! I\u2019m Adya Karthik Bharadwaaj, a student at Wootton High School who enjoys sketching, dancing, reading, and connecting with others. Teaching my younger sister how to draw, dance, and solve puzzles helped me discover how much I enjoy supporting children as they learn and grow. ArtUnity Youth has given me a wonderful opportunity to combine my love of art with my passion for mentoring young people. As a Youth Event Lead, I help guide young artists, build their confidence, and create a welcoming environment where everyone feels comfortable exploring their creativity. I\u2019m excited to continue developing as a leader while showing how art can spread kindness, encouragement, and meaningful connections.',
  },
  {
    name: 'Matthew Le',
    role: 'Event Lead',
    image: '/images/team/matthew.jpg',
    bio: 'Matthew Le is a student at Bethesda-Chevy Chase High School. He enjoys creating artwork, exploring different art styles, and sharing his creativity with the community. He has also pursued his interest in art and design at the Maryland Institute College of Art (MICA). In his free time, he enjoys watching cartoons, especially SpongeBob SquarePants, his favorite animated character. He is excited to bring his imagination, creativity, and enthusiasm to the team.',
  },
  {
    name: 'Ela Weinstein',
    role: 'Event Lead',
    image: '/images/team/ela-weinstein.jpg',
    bio: 'Ela Weinstein is a student at Tilden Middle School who loves visual arts and music. In her free time, she enjoys playing the violin, singing, and listening to music. She looks forward to ArtUnity Youth volunteer events, where she can create artwork for the community while spending time with old friends and making new ones. The two-hour sessions always seem to fly by, and seeing what everyone has accomplished together makes the time feel even more worthwhile. She especially enjoys sharing her passion for art while bringing joy to others in the community.',
  },
  {
    name: 'Richard Le',
    role: 'Event Lead',
    image: '/images/team/richard.png',
    bio: 'Richard Le is a student at Bethesda-Chevy Chase High School. He enjoys playing sports, especially basketball with his brother. Richard loves helping others and sharing his passion for art by teaching and encouraging people to explore their creativity. He finds it especially rewarding to see the cards and artwork created by the team delivered to people in need throughout the community. He is excited to bring his kindness, enthusiasm, and love for helping others to the team.',
  },
  {
    name: 'Saadat Kydyrmysherva',
    role: 'Event Lead',
    image: '/images/team/saadat-kydyrmysherva.jpg',
    bio: 'Saadat Kydyrmysherva is a student at Wootton High School who enjoys both art and science. Chemistry is her favorite subject, and she is curious about how things work at the molecular level. She hopes to pursue scientific research in the future while continuing to explore her creative interests.\n\nAs the lead of ArtUnity Youth, Saadat looks forward to sharing the stories behind our artwork, capturing special moments at community events, and using social media to introduce more people to our mission. She believes that art can bring people from different backgrounds together and is excited to help more young people discover the joy of creating, volunteering, and giving back to their community.',
  },
];

const ambassadorMembers = [
  {
    name: 'Mingdi Chen',
    role: 'Outreach & Youth Ambassador',
    image: '/images/team/didi.jpg',
    bio: 'Mingdi Chen is a student at Cabin John Middle School. As an Outreach & Youth Ambassador, he helps connect ArtUnity with younger students by spreading the word about workshops, supporting youth\u2011focused outreach, and helping create creative promotional materials. Mingdi is also an award\u2011winning young artist and loves inspiring other students to grow through art.',
  },
  {
    name: 'Nadia Guled',
    role: 'Outreach & Youth Ambassador',
    image: '/images/team/nadia.png',
    bio: 'Nadia Guled is a student at Shady Grove Middle School. She enjoys helping others and creating art independently, with friends, and with her siblings. Nadia is excited to collaborate with the team, use her creativity to support the community, and continue learning and growing in her role as an Outreach & Youth Ambassador.',
  },
  {
    name: 'Jenna Yang',
    role: 'Youth Ambassador',
    image: '/images/team/jenna.png',
    bio: 'Jenna Yang is a student at Robert Frost Middle School who enjoys drawing, painting, sports, games, and trying new things. Art is one of her favorite ways to express herself and share her ideas. As an Art Unity Youth Ambassador, Jenna hopes to use creativity to connect with others and bring people in her community together.',
  },
  {
    name: 'Melissa Shen',
    role: 'Outreach & Youth Ambassador',
    image: '/images/team/melissa.png',
    bio: 'Melissa Shen is a student at Cabin John Middle School with a love for art, crafts, and hands-on creativity. She enjoys meeting new people and finding ways to contribute to her community. As an Outreach & Youth Ambassador for Art Unity, Melissa hopes to help more young people get involved and create welcoming opportunities for others to connect through art.',
  },
  {
    name: 'Abnezer Fekadu',
    role: 'Outreach & Youth Ambassador',
    image: '/images/team/abnezer.png',
    bio: 'Abnezer Fekadu is a student at Parkland Middle School. He enjoys playing soccer, reading fiction, and visiting Ethiopia, where his parents are from. Those trips are always some of his favorite vacations. As an Outreach & Youth Ambassador for Art Unity, Abnezer enjoys meeting other volunteers during weekly card-making sessions, making new friends, and learning and laughing together. He hopes to bring more young people together to create art for the community.',
  },
  {
    name: 'Chris Lara',
    role: 'Youth Ambassador',
    image: '/images/team/chris.jpg',
    bio: 'Chris Lara is a student at Earl B. Wood Middle School. He loves drawing cartoon characters, especially coming up with funny characters and bringing his own stories to life through illustrations. He also enjoys playing video games, especially Minecraft, and history is his favorite subject. As a Youth Ambassador at ArtUnity Youth, Chris is excited to share his imagination, make new friends, and help bring joy to his community through art.',
  },
  {
    name: 'Caitlyn Epstein',
    role: 'Youth Ambassador',
    image: '/images/team/caitlyn-epstein.jpg',
    bio: 'Caitlyn is a student at Silver Creek Middle School. She enjoys playing soccer and basketball, swimming, and spending time with friends. She loves being creative and using art to bring happiness to others. As an ArtUnity Youth Ambassador, she enjoys helping her community through art projects, meeting new people, and encouraging other kids to get involved.',
  },
  {
    name: 'Sonee Hailu Robi',
    role: 'Youth Ambassador',
    image: '/images/team/sonee-hailu-robi.jpg',
    bio: 'Sonee is a student at Silver Creek Middle School. She enjoys figure skating, playing tennis, and spending time with friends. She especially loves making and sending handmade cards to people in the community and seeing how much they appreciate the artwork. Through ArtUnity, she enjoys reconnecting with old friends, making new ones, and inviting others to participate in community art events. She hopes to continue spreading joy through art and encouraging more people to get involved.',
  },
  {
    name: 'Dharshith Dasari',
    role: 'Youth Ambassador',
    image: '/images/team/dharshith-dasari.jpg',
    bio: 'Dharshith is a student at Robert Frost Middle School. Besides art, he enjoys reading and conducting science research, especially in biology, his favorite subject. He hopes to become a biological research scientist when he grows up. Dharshith also enjoys public speaking and dreams of one day presenting his own research findings to an audience. As an ArtUnity Youth Ambassador, he looks forward to sharing his creativity and encouraging other young people to get involved in community art activities.',
  },
  {
    name: 'Nischita Bhaaradwaaj',
    role: 'Youth Ambassador',
    image: '/images/team/nischita-bhaaradwaaj.jpg',
    bio: "Nischita is a student at Robert Frost Middle School. She loves Indian dance and enjoys putting puzzles together, with 1,000-piece puzzles becoming her newest hobby. Art is her favorite subject, and she enjoys drawing something every day, which helps her relax and get a good night's sleep. As an ArtUnity Youth Ambassador, Nischita loves spreading the word about ArtUnity Youth and inviting her friends to join her in making handmade cards. She hopes to inspire more young people to share their creativity and bring joy to others through art.",
  },
  {
    name: 'Emily Guo',
    role: 'Youth Ambassador',
    image: '/images/team/emily-guo.jpg',
    bio: 'Emily Guo is a student at Tilden Middle School who loves art and enjoys expressing her creativity through drawing. Besides art, her favorite subject is math. She is also learning to play the violin. As an ArtUnity Youth Ambassador, Emily looks forward to sharing her love for art and encouraging other young people to get creative and participate in community art activities.',
  },
  {
    name: 'Melika Nejad',
    role: 'Youth Ambassador',
    image: '/images/team/melika-nejad.jpg',
    bio: 'Melika Nejad is a student at Parkland Middle School who has loved drawing for as long as she can remember. She especially enjoys creating animated characters and imagining stories about their lives, bringing each character to life through her artwork. Now, as an ArtUnity Youth Ambassador, Melika is bringing her favorite characters onto greeting cards to spread smiles and cheer throughout the community.',
  },
  {
    name: 'Wendy Tran',
    role: 'Youth Ambassador',
    image: '/images/team/wendy-tran.jpg',
    bio: 'Wendy Tran is a student at Julius West Middle School who carries her colored pencil box almost everywhere she goes. If you ever need a colorful note or a handmade card, just ask Wendy! Besides art, she loves outdoor activities and volunteering for community projects that help protect nature. As an ArtUnity Youth Ambassador, Wendy hopes to let her artwork speak for her, sharing her creativity and care for the community through artwork she makes.',
  },
  {
    name: 'Ben Weinstein',
    role: 'Youth Ambassador',
    image: '/images/team/ben-weinstein.jpg',
    bio: 'Ben Weinstein is a student at Tilden Middle School. He loves spending time with his friends playing video games, and his favorite subject is math. A year ago, he began learning to play the trumpet and ice hockey. Through ArtUnity Youth\u2019s free art training classes, he developed his drawing skills and learned how to use colors creatively. Now, as a Youth Ambassador, he is excited to put what he has learned into practice by participating in volunteer events and giving back to his community through art.',
  },
];

const advisorMembers = [
  {
    name: 'Jierui Fang',
    role: 'Advisor',
    image: '/images/team/Jierui.jpg',
    bio: 'Ms. Fang is a multidisciplinary designer who focuses on living systems across human and environmental scales. She is an MIT graduate in art and design with minors in computer science and biomedical engineering, and a Stanford Product Design graduate. As an Advisor to ArtUnity Youth, she brings an impact-focused lens to our work, supporting program design, outcomes measurement, and community partnerships so our initiatives stay grounded, effective, and sustainable.',
  },
  {
    name: 'Laura Leigh Palmer',
    role: 'Advisor',
    image: '/images/team/palmer.png',
    bio: 'Ms. Palmer is a graphic and web designer and an adjunct professor at Montgomery College. As ArtUnity Youth\u2019s Curatorial Advisor and arts educator, she helps shape our visual identity and guides exhibitions and showcases that elevate youth storytelling and amplify young artists\u2019 voices. She also provides art direction and exhibition guidance for our year-round mural painting project, helping students strengthen concept, composition, and presentation from start to finish.',
  },
  {
    name: 'Xiaojin Bao',
    role: 'Art Advisor, Art Teacher',
    image: '/images/team/bao.png',
    bio: 'Ms. Bao is a UCLA graduate and an experienced concept artist, graphic designer, and animator in the entertainment industry, including interactive games and film. With over 20 years of teaching experience and an extensive fine arts background, she supports ArtUnity Youth as an arts educator and advisor, helping students strengthen their skills, creative confidence, and visual storytelling.',
  },
];

type Member = { name: string; role: string; image: string; bio: string };

function MemberCard({ member, expanded, onToggle }: { member: Member; expanded: boolean; onToggle: () => void }) {
  const bioRef = useRef<HTMLParagraphElement>(null);
  const [overflows, setOverflows] = useState(false);

  // Only offer "Read more" when the clamped bio is actually cut off at the current card width.
  useEffect(() => {
    const el = bioRef.current;
    if (!el) return;
    const check = () => {
      if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    /*
     * CSS-only hover lift — no motion.div wrapping the image.
     * This avoids framer-motion re-renders that cause next/image fill to flash.
     */
    <div className="group h-full flex flex-col bg-cream border border-ink/8 rounded-sm overflow-hidden shadow-card
                    transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-card-hover">
      {/* Image container: explicit relative + aspect-ratio so fill never collapses */}
      <div className="relative w-full aspect-square overflow-hidden bg-parch">
        <SmartImage
          src={member.image}
          alt={member.name}
          placeholderText={member.name}
          className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 240px"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-lg text-ink leading-snug mb-0.5">{member.name}</h3>
        <div className="label-accent text-sm leading-snug mb-2">{member.role}</div>
        <p
          ref={bioRef}
          id={`bio-${member.name.replace(/\W+/g, '-')}`}
          className={`font-body text-[13px] text-ink/60 leading-relaxed whitespace-pre-line ${expanded ? '' : 'line-clamp-5'}`}
        >
          {member.bio}
        </p>
        {(overflows || expanded) && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            aria-controls={`bio-${member.name.replace(/\W+/g, '-')}`}
            className="mt-auto pt-2 self-start font-body text-xs font-semibold uppercase tracking-widest text-rust hover:text-ink transition-colors"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>
    </div>
  );
}

// Cards stretch to equal heights per row; while a bio is expanded the grid switches to
// items-start so neighbours keep their own height instead of stretching to match it.
const DEFAULT_COLS = 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';

// Centered rows: 1 / 2 / 3 / 4 across, so a short last row sits in the middle (gap-5 = 1.25rem).
const CENTERED_ITEM =
  'w-full sm:w-[calc((100%_-_1.25rem)/2)] md:w-[calc((100%_-_2.5rem)/3)] lg:w-[calc((100%_-_3.75rem)/4)]';

function TeamGrid({
  members,
  className = '',
  cols = DEFAULT_COLS,
  centered = false,
}: {
  members: Member[];
  className?: string;
  cols?: string;
  centered?: boolean;
}) {
  const [expandedName, setExpandedName] = useState<string | null>(null);

  return (
    <motion.div
      variants={stagger}
      className={`${centered ? 'flex flex-wrap justify-center' : `grid grid-cols-1 ${cols}`} gap-5 ${
        expandedName ? 'items-start' : 'items-stretch'
      } ${className}`}
    >
      {members.map((member) => (
        <motion.div
          key={member.name}
          variants={fadeUp}
          className={`${centered ? CENTERED_ITEM : ''} ${expandedName ? '' : 'h-full'}`}
        >
          <MemberCard
            member={member}
            expanded={expandedName === member.name}
            onToggle={() => setExpandedName((n) => (n === member.name ? null : member.name))}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function About() {
  const [missionRef, missionInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [teamRef,    teamInView]    = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <Layout>
      {/* ── Mission ───────────────────────────────────────────── */}
      <motion.section
        ref={missionRef}
        variants={stagger}
        initial="hidden"
        animate={missionInView ? 'visible' : 'hidden'}
        className="pt-28 pb-4 bg-cream texture-dots"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">

            <motion.div
              variants={{
                hidden:  { opacity: 0, x: -28, rotate: -2 },
                visible: { opacity: 1, x: 0,   rotate: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="relative w-full max-w-[16rem]"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-ink/10 shadow-card">
                <SmartImage
                  src="/images/about/mission.jpg"
                  alt="Youth working on an art project together"
                  placeholderText="Mission"
                  className="object-cover"
                  fill
                  sizes="256px"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 w-14 h-14 border-b-2 border-r-2 border-rust/40" />
            </motion.div>

            <div>
              <motion.span variants={fadeUp} className="label-accent block mb-1 !text-2xl sm:!text-3xl">Our Mission</motion.span>
              <motion.h2 variants={fadeUp} className="font-heading text-3xl sm:text-4xl text-ink mb-3 leading-tight">
                Art as a Bridge,<br /><em>Not a Wall</em>
              </motion.h2>
              <div className="max-w-prose space-y-2 font-body text-sm leading-snug text-ink/70">
                <motion.p variants={fadeUp}>
                  Founded in 2023, ArtUnity Youth believes that differences in race, class, and culture can build walls between people, and that art builds bridges instead. Young people from every background create side by side, and through shared projects they listen, connect, and discover how much they have in common.
                </motion.p>
                <motion.p variants={fadeUp}>
                  Our mission is to nurture young minds through art, fostering creativity, celebrating diversity, and promoting inclusivity through free, art-based events for children, families, and seniors.
                </motion.p>
                <motion.p variants={fadeUp}>
                  As a nonprofit 501(c)(3) youth charity, we rely on community support. Your donations, volunteer time, and partnerships keep our programs free and help us build more bridges across our community.
                </motion.p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── Team ──────────────────────────────────────────────── */}
      <section ref={teamRef} className="bg-parch pt-4 pb-10 texture-dots md:pt-6 md:pb-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate={teamInView ? 'visible' : 'hidden'}
            className="mb-8 text-center"
          >
            <motion.span variants={fadeUp} className="label-accent block mb-3">The People</motion.span>
            <motion.h2 variants={fadeUp} className="font-heading text-4xl sm:text-5xl text-ink">
              Meet Our Team
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate={teamInView ? 'visible' : 'hidden'}
          >
            <motion.h3 variants={fadeUp} className="font-display text-2xl tracking-widest text-ink/40 uppercase mb-8">
              Officers
            </motion.h3>
            <TeamGrid members={officerMembers} className="mb-16" />

            <motion.h3 variants={fadeUp} className="font-display text-2xl tracking-widest text-ink/40 uppercase mb-8">
              Event Leads
            </motion.h3>
            <TeamGrid members={eventLeadMembers} centered className="mb-16" />

            <motion.h3 variants={fadeUp} className="font-display text-2xl tracking-widest text-ink/40 uppercase mb-8">
              Youth Ambassadors
            </motion.h3>
            <TeamGrid members={ambassadorMembers} className="mb-16" />

            <motion.h3 variants={fadeUp} className="font-display text-2xl tracking-widest text-ink/40 uppercase mb-8">
              Advisors
            </motion.h3>
            <TeamGrid members={advisorMembers} />
          </motion.div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="bg-ink py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="label-accent text-rust block mb-4">Join the Movement</span>
          <h2 className="font-heading text-4xl sm:text-5xl text-cream mb-6 leading-tight">
            Help us create a more<br />
            <em className="text-rust">inclusive community.</em>
          </h2>
          <p className="font-body text-base text-cream/60 mb-10 max-w-xl mx-auto leading-relaxed">
            Volunteer your time, donate to our programs, or reach out to partner with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" href="/get-involved">Get Involved →</Button>
            <Button size="lg" variant="outline" href="/contact"
              className="border-cream/30 text-cream hover:border-rust hover:text-rust">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
