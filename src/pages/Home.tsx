import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { images, site } from '../data/site';
import Marquee from '../components/Marquee';
import Reveal, { SplitWords } from '../components/Reveal';
import PageTransition from '../components/PageTransition';

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const heroImgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <PageTransition>
      {/* ============ HERO ============ */}
      <section
        ref={heroRef}
        className="relative h-screen w-full overflow-hidden flex flex-col"
      >
        <motion.div
          style={{ y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0 -z-10"
        >
          <img
            src={images.arena}
            alt=""
            className="h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/40 to-bg" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/60 to-transparent" />
        </motion.div>

        {/* Top eyebrow */}
        <motion.div
          style={{ opacity: heroFade }}
          className="container-edge pt-32 md:pt-36 flex items-start justify-between"
        >
          <div className="flex items-center gap-4">
            <span className="block w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              Now booking · {site.location}
            </span>
          </div>
          <div className="hidden md:block font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted text-right">
            <div>15° 14' N</div>
            <div>73° 57' E</div>
          </div>
        </motion.div>

        {/* Main headline */}
        <div className="container-edge mt-auto pb-32 md:pb-40">
          <h1 className="display text-[14vw] md:text-[10.5vw]">
            <span className="block overflow-hidden">
              <SplitWords text="The beautiful" delay={0.1} />
            </span>
            <span className="block overflow-hidden">
              <SplitWords
                text="game, refined."
                delay={0.45}
                className="italic"
              />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
          >
            <p className="md:col-span-5 text-ink-muted text-balance max-w-md">
              A FIFA-certified futsal arena in Seraulim, South Goa.
              Built for friends, families, and footballers who care about
              how the game is played.
            </p>

            <div className="md:col-span-4 md:col-start-9 flex md:justify-end gap-3 flex-wrap">
              <Link to="/contact" className="btn-fill">
                Book your slot
                <span>→</span>
              </Link>
              <Link to="/services" className="btn-pill">
                What we do
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: heroFade }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted flex flex-col items-center gap-3"
        >
          Scroll
          <span className="block w-px h-10 bg-gradient-to-b from-ink-muted to-transparent" />
        </motion.div>
      </section>

      {/* ============ MARQUEE ============ */}
      <Marquee
        items={[
          'FIFA Certified',
          'Futsal',
          'Football',
          'Academy',
          'South Goa',
          `Est. ${site.established}`,
        ]}
      />

      {/* ============ INDEX (chapters list) ============ */}
      <section className="py-32 md:py-48">
        <div className="container-edge">
          <Reveal>
            <div className="flex items-baseline justify-between mb-16 md:mb-24">
              <span className="eyebrow">Index — Chapters</span>
              <span className="hidden md:block font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                01 / 04
              </span>
            </div>
          </Reveal>

          <div className="divide-y divide-bg-line border-y border-bg-line">
            {[
              { n: '01', title: 'The Arena', sub: 'FIFA-certified turf', to: '/services', img: images.arena },
              { n: '02', title: 'The Reception', sub: 'A welcoming pause', to: '/services', img: images.reception },
              { n: '03', title: 'The Academy', sub: 'For the next generation', to: '/services', img: images.brothers },
              { n: '04', title: 'The Story', sub: 'Brothers from Seraulim', to: '/about', img: images.founders },
            ].map((row) => (
              <ChapterRow key={row.n} {...row} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ MANIFESTO ============ */}
      <section className="py-32 md:py-48 relative overflow-hidden">
        <div className="container-edge relative">
          <Reveal>
            <span className="eyebrow">Manifesto — On the game</span>
          </Reveal>
          <div className="mt-12 display text-[8vw] md:text-[6vw] leading-[1.05] text-balance">
            <Reveal delay={0.05}>
              <p>
                <span className="text-ink-dim">We built a</span> home
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                <span className="italic text-accent">for the game</span> —
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p>
                <span className="text-ink-dim">because Goa</span> deserves one.
              </p>
            </Reveal>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-12">
            <Reveal delay={0.1} className="md:col-span-4 md:col-start-7">
              <p className="text-ink-muted leading-relaxed">
                Open from dawn to midnight, every day of the year. Our turf
                is FIFA-certified — true bounce, kind landings — and our
                doors are open to everyone who shows up to play.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="md:col-span-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ink hover:text-accent transition-colors"
              >
                Read the story
                <span>→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ SHOWCASE ============ */}
      <section className="py-32 md:py-48 bg-bg-card">
        <div className="container-edge">
          <Reveal>
            <div className="flex items-baseline justify-between mb-16 md:mb-24">
              <span className="eyebrow">Selected works</span>
              <span className="hidden md:block font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                Three chapters
              </span>
            </div>
          </Reveal>

          <div className="space-y-32 md:space-y-48">
            <ShowcaseCard
              n="01"
              title="The Arena"
              kicker="FIFA-certified turf · 5v5 / 7v7"
              desc="Our pride and joy — a premium pitch designed for true ball-roll, kind landings, and the unmistakable feeling of a great game."
              image={images.arena}
              align="left"
            />
            <ShowcaseCard
              n="02"
              title="The Founders"
              kicker="Shawn & Sherwyn Costa"
              desc="Two brothers from Seraulim, raised in a family of football lovers, building something their father always believed in."
              image={images.brothers}
              align="right"
            />
            <ShowcaseCard
              n="03"
              title="The Reception"
              kicker="Open daily · 06:00 — 24:00"
              desc="Cold drinks, free Wi-Fi, video games, and chill vibes. A clubhouse that welcomes you long before you ever step on the pitch."
              image={images.reception}
              align="left"
            />
          </div>
        </div>
      </section>

      {/* ============ CAPABILITIES (hover list) ============ */}
      <section className="py-32 md:py-48">
        <div className="container-edge">
          <Reveal>
            <div className="grid md:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
              <div className="md:col-span-7">
                <span className="eyebrow">Capabilities</span>
                <h2 className="display text-5xl md:text-7xl mt-6 text-balance">
                  Everything you need.
                  <br />
                  <span className="italic text-ink-muted">Nothing you don't.</span>
                </h2>
              </div>
              <p className="md:col-span-4 md:col-start-9 text-ink-muted leading-relaxed">
                A premium facility, kept simple — so the only thing
                between you and the game is a ball.
              </p>
            </div>
          </Reveal>

          <ul className="border-t border-bg-line">
            {[
              { t: 'FIFA-Certified Turf', d: 'True bounce, premium grip' },
              { t: 'Academy Programmes', d: 'For young players · ages 6+' },
              { t: 'Tournaments & Hire', d: 'Weekend leagues, private events' },
              { t: 'Reception Lounge', d: 'Cafe vibes, free Wi-Fi, games' },
              { t: 'Accessible Facility', d: 'Step-free entry · parking' },
            ].map((c, i) => (
              <CapabilityRow key={i} index={i} title={c.t} desc={c.d} />
            ))}
          </ul>
        </div>
      </section>

      {/* ============ JOURNAL teaser ============ */}
      <section className="py-32 md:py-48 bg-bg-card">
        <div className="container-edge">
          <Reveal>
            <div className="flex items-baseline justify-between mb-16">
              <span className="eyebrow">Journal — Latest</span>
              <Link
                to="/news"
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted hover:text-ink transition-colors"
              >
                All posts →
              </Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            {[
              {
                tag: 'Academy',
                date: '27 Feb 2022',
                title: 'The Base Goa Football Academy',
                img: images.arena,
              },
              {
                tag: 'Story',
                date: 'Founders',
                title: 'Two brothers, one beautiful idea',
                img: images.brothers,
              },
              {
                tag: 'Visit',
                date: 'Open daily',
                title: 'Plan a trip to the arena',
                img: images.reception,
              },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <Link to="/news" className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bg">
                    <img
                      src={p.img}
                      alt=""
                      className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-smooth group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
                    <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                      {p.tag} — {p.date}
                    </div>
                  </div>
                  <h3 className="mt-6 font-display text-2xl md:text-3xl tracking-tight text-balance group-hover:text-accent transition-colors duration-300">
                    {p.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

/* -------------------- bits -------------------- */

function ChapterRow({
  n,
  title,
  sub,
  to,
  img,
}: {
  n: string;
  title: string;
  sub: string;
  to: string;
  img: string;
}) {
  return (
    <Link
      to={to}
      className="group relative grid grid-cols-12 items-center gap-6 py-8 md:py-12 transition-colors duration-300 hover:bg-bg-card/40"
    >
      <span className="col-span-2 md:col-span-1 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        {n}
      </span>
      <h3 className="col-span-7 md:col-span-6 font-display text-3xl md:text-6xl tracking-tightest transition-transform duration-500 ease-smooth group-hover:translate-x-2">
        {title}
      </h3>
      <span className="hidden md:block col-span-3 text-ink-muted text-sm">
        {sub}
      </span>
      <span className="col-span-3 md:col-span-2 text-right font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted group-hover:text-ink transition-colors duration-300">
        View →
      </span>

      {/* Hover preview image */}
      <div className="pointer-events-none absolute right-32 top-1/2 -translate-y-1/2 w-40 h-52 overflow-hidden rounded-sm opacity-0 scale-90 transition-all duration-500 ease-smooth group-hover:opacity-100 group-hover:scale-100 hidden lg:block">
        <img src={img} alt="" className="w-full h-full object-cover" />
      </div>
    </Link>
  );
}

function ShowcaseCard({
  n,
  title,
  kicker,
  desc,
  image,
  align,
}: {
  n: string;
  title: string;
  kicker: string;
  desc: string;
  image: string;
  align: 'left' | 'right';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center ${
        align === 'right' ? 'md:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div
        className={`md:col-span-7 ${align === 'right' ? 'md:col-start-6' : ''}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bg">
          <motion.img
            style={{ y }}
            src={image}
            alt=""
            className="absolute inset-0 h-[120%] w-full object-cover"
          />
        </div>
      </div>
      <div
        className={`md:col-span-4 ${
          align === 'right' ? 'md:col-start-2 md:row-start-1' : 'md:col-start-9'
        }`}
      >
        <Reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            {n} — {kicker}
          </span>
          <h3 className="mt-4 display text-5xl md:text-6xl text-balance">
            {title}
          </h3>
          <p className="mt-6 text-ink-muted leading-relaxed">{desc}</p>
        </Reveal>
      </div>
    </div>
  );
}

function CapabilityRow({
  index,
  title,
  desc,
}: {
  index: number;
  title: string;
  desc: string;
}) {
  return (
    <li className="border-b border-bg-line">
      <div className="group flex items-center justify-between py-6 md:py-8 transition-colors duration-300">
        <div className="flex items-baseline gap-6 md:gap-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-dim w-8">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-3xl md:text-5xl tracking-tight transition-colors duration-300 group-hover:text-accent">
            {title}
          </span>
        </div>
        <span className="hidden md:block font-mono text-xs text-ink-muted">
          {desc}
        </span>
      </div>
    </li>
  );
}
