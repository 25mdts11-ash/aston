import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { SplitWords } from '../components/Reveal';
import PageTransition from '../components/PageTransition';
import { images } from '../data/site';

const services = [
  {
    n: '01',
    title: 'Academy Training',
    sub: 'For young players',
    body: 'Structured football training programmes for young players, run by experienced local coaches who care about more than just the game. Technique, fitness, confidence — and a lifelong love for football.',
    img: images.brothers,
  },
  {
    n: '02',
    title: 'Premium Pitch',
    sub: 'FIFA-certified turf',
    body: 'A premium playing surface engineered for true ball-roll, kind landings, and the kind of grip that lets you focus on the game, not the ground.',
    img: images.arena,
  },
  {
    n: '03',
    title: 'Reception & Lounge',
    sub: 'A welcoming pause',
    body: 'A relaxed reception block with chill vibes, a fridge full of cold beverages, video games and comfortable seating. A perfect spot between matches.',
    img: images.reception,
  },
  {
    n: '04',
    title: 'Free Wi-Fi',
    sub: 'Stay connected',
    body: 'Complimentary wireless internet across the facility — share match photos, stream the highlights, or just stay connected while you wait.',
    img: images.reception,
  },
  {
    n: '05',
    title: 'Accessible Facility',
    sub: 'Open to everyone',
    body: 'Step-free entry into the arena and reception. Dedicated parking close to the entrance for wheelchair users and those with limited mobility.',
    img: images.arena,
  },
  {
    n: '06',
    title: 'Tournaments & Hire',
    sub: 'For clubs & companies',
    body: 'Weekend tournaments, corporate friendlies, birthday matches, club training camps — we help you plan, schedule and host.',
    img: images.arena,
  },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="pt-40 md:pt-56 pb-24 md:pb-32">
        <div className="container-edge">
          <Reveal>
            <span className="eyebrow">Services — Capabilities</span>
          </Reveal>
          <h1 className="display text-[14vw] md:text-[10vw] mt-8 text-balance">
            <span className="block overflow-hidden">
              <SplitWords text="What we offer," delay={0.1} />
            </span>
            <span className="block overflow-hidden">
              <SplitWords text="how we play." delay={0.4} className="italic" />
            </span>
          </h1>
          <Reveal delay={0.6}>
            <p className="mt-12 max-w-xl text-ink-muted leading-relaxed">
              A premium facility kept simple, so the only thing between you
              and a great game is a pair of boots.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVICES INTERACTIVE LIST */}
      <section className="pb-32 md:pb-48">
        <div className="container-edge">
          <ul className="border-t border-bg-line">
            {services.map((s, i) => (
              <li
                key={s.n}
                className="border-b border-bg-line"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                <button
                  className="group w-full grid grid-cols-12 items-center gap-4 py-8 md:py-10 text-left transition-colors duration-300"
                  onClick={() => setActive(active === i ? null : i)}
                >
                  <span className="col-span-2 md:col-span-1 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                    {s.n}
                  </span>
                  <span
                    className={`col-span-7 md:col-span-6 font-display text-3xl md:text-6xl tracking-tightest transition-all duration-500 ease-smooth ${
                      active === i ? 'translate-x-3 text-accent' : ''
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="hidden md:block col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                    {s.sub}
                  </span>
                  <span className="col-span-3 md:col-span-2 text-right font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                    {active === i ? 'Close —' : 'Open +'}
                  </span>
                </button>

                <AnimatePresence>
                  {active === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="grid md:grid-cols-12 gap-8 pb-10">
                        <div className="md:col-span-5 md:col-start-2">
                          <div className="relative aspect-[5/4] overflow-hidden rounded-sm">
                            <img
                              src={s.img}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                        <div className="md:col-span-5 md:col-start-8 self-end">
                          <p className="text-ink-muted leading-relaxed text-lg">
                            {s.body}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
