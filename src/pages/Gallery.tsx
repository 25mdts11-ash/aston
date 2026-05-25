import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { images } from '../data/site';
import Reveal, { SplitWords } from '../components/Reveal';
import PageTransition from '../components/PageTransition';

const tiles = [
  { src: images.arena, label: 'The Arena', span: 'md:col-span-8 md:row-span-2' },
  { src: images.brothers, label: 'The Founders', span: 'md:col-span-4' },
  { src: images.reception, label: 'Reception', span: 'md:col-span-4' },
  { src: images.founders, label: 'On the pitch', span: 'md:col-span-4' },
  { src: images.arena, label: 'Inside view', span: 'md:col-span-4' },
  { src: images.reception, label: 'The lounge', span: 'md:col-span-4' },
  { src: images.brothers, label: 'Costa Brothers', span: 'md:col-span-8' },
  { src: images.arena, label: 'The pitch', span: 'md:col-span-4' },
];

export default function Gallery() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="pt-40 md:pt-56 pb-16 md:pb-24">
        <div className="container-edge">
          <Reveal>
            <span className="eyebrow">Gallery — Visual diary</span>
          </Reveal>
          <h1 className="display text-[14vw] md:text-[10vw] mt-8 text-balance">
            <span className="block overflow-hidden">
              <SplitWords text="A walk around" delay={0.1} />
            </span>
            <span className="block overflow-hidden">
              <SplitWords text="The Base." delay={0.4} className="italic" />
            </span>
          </h1>
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="pb-32 md:pb-48">
        <div className="container-edge">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[320px]">
            {tiles.map((t, i) => (
              <Tile key={i} {...t} index={i} />
            ))}
          </div>

          <Reveal>
            <p className="mt-24 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              More on{' '}
              <a
                href="https://www.instagram.com/thebasegoa/"
                target="_blank"
                rel="noreferrer"
                className="text-ink hover:text-accent transition-colors"
              >
                Instagram ↗
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

function Tile({
  src,
  label,
  span,
  index,
}: {
  src: string;
  label: string;
  span: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 4) * 0.06,
      }}
      className={`group relative overflow-hidden rounded-sm bg-bg-card ${span}`}
    >
      <motion.img
        style={{ y }}
        src={src}
        alt={label}
        className="absolute inset-0 h-[120%] w-full object-cover opacity-80 transition-all duration-700 ease-smooth group-hover:opacity-100 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted opacity-0 translate-y-2 transition-all duration-500 ease-smooth group-hover:opacity-100 group-hover:translate-y-0">
        — {label}
      </div>
    </motion.div>
  );
}
