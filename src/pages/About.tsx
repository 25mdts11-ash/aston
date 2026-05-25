import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { images } from '../data/site';
import Reveal, { SplitWords } from '../components/Reveal';
import PageTransition from '../components/PageTransition';

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <PageTransition>
      {/* HERO */}
      <section className="pt-40 md:pt-56 pb-24 md:pb-32">
        <div className="container-edge">
          <Reveal>
            <span className="eyebrow">Story — Chapter 04</span>
          </Reveal>
          <h1 className="display text-[14vw] md:text-[10vw] mt-8 text-balance">
            <span className="block overflow-hidden">
              <SplitWords text="Two brothers." delay={0.1} />
            </span>
            <span className="block overflow-hidden">
              <SplitWords
                text="One beautiful idea."
                delay={0.4}
                className="italic"
              />
            </span>
          </h1>
        </div>
      </section>

      {/* PORTRAIT + INTRO */}
      <section className="pb-32 md:pb-48">
        <div className="container-edge grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <div ref={imgRef} className="md:col-span-5 md:col-start-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bg-card">
              <motion.img
                style={{ y: imgY }}
                src={images.founders}
                alt="Shawn and Sherwyn Costa"
                className="absolute inset-0 h-[120%] w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              <span>Shawn &amp; Sherwyn Costa</span>
              <span>Founders</span>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="font-display text-3xl md:text-4xl leading-snug text-balance">
                Shawn and Sherwyn Costa, two young sports enthusiasts from
                Seraulim, South Goa, were born into a family of football lovers
                — and have always dreamt of contributing to youth sport in
                their state.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-12 text-ink-muted leading-relaxed text-lg">
                Their father, an ex-footballer for Salgaocar Sports Club,
                believed in the upliftment of football in Goa through better
                quality training facilities for the youth. Inspired by him,
                the brothers set out to realise that vision, building one of
                the first state-of-the-art futsal arenas in South Goa.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="mt-16 pl-6 border-l-2 border-accent">
                <p className="font-display italic text-2xl md:text-3xl leading-snug text-balance">
                  To provide a state-of-the-art futsal facility that promotes
                  a positive, upcoming youth sports culture — accommodating
                  every level of play, every ability, every dream.
                </p>
                <footer className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                  — Our vision
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PULL QUOTE BIG */}
      <section className="py-32 md:py-48 border-t border-bg-line">
        <div className="container-edge">
          <Reveal>
            <span className="eyebrow">Roots</span>
          </Reveal>
          <div className="mt-12 display text-[8vw] md:text-[5.5vw] leading-[1.05] text-balance">
            <Reveal delay={0.05}>
              <p>
                <span className="text-ink-dim">Built in</span> Seraulim,
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                <span className="italic">made for</span>{' '}
                <span className="text-accent">all of Goa.</span>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BIOS */}
      <section className="py-32 md:py-48 bg-bg-card">
        <div className="container-edge">
          <Reveal>
            <div className="flex items-baseline justify-between mb-16 md:mb-24">
              <span className="eyebrow">The Founders</span>
              <span className="hidden md:block font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                Two of two
              </span>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <Reveal>
              <article>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  01 — Co-owner
                </span>
                <h3 className="mt-4 display text-5xl md:text-6xl">Shawn Costa</h3>
                <p className="mt-8 text-ink-muted leading-relaxed">
                  A sports enthusiast with a Master's in Sports Management from
                  Bournemouth University, U.K. Shawn's international experience
                  includes assisting as an executive at the ICC Cricket World
                  Cup 2019 in London. He continues to contribute to football
                  development in Goa through his role in Operations at FC Goa.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  02 — Co-owner
                </span>
                <h3 className="mt-4 display text-5xl md:text-6xl">Sherwyn Costa</h3>
                <p className="mt-8 text-ink-muted leading-relaxed">
                  A management graduate from the University of Waikato, New
                  Zealand, with experience volunteering at the U-17 FIFA World
                  Cup 2016. Sherwyn is Sports Secretary at Seraulim Sports
                  Club, and plays for United SC of Seraulim and Betalbatim
                  Sports Club.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
