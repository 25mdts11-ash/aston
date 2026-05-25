import { Link } from 'react-router-dom';
import { images } from '../data/site';
import Reveal, { SplitWords } from '../components/Reveal';
import PageTransition from '../components/PageTransition';

const posts = [
  {
    n: '01',
    tag: 'Academy',
    date: '27 February, 2022',
    title: 'The Base Goa Football Academy',
    excerpt:
      'The social, physical and mental health benefits of football training for children — and why we built TBGFA the way we did.',
    img: images.arena,
    featured: true,
  },
  {
    n: '02',
    tag: 'Story',
    date: 'Founders',
    title: 'Two brothers, one beautiful idea',
    excerpt:
      'Influenced by their father\u2019s belief in better facilities for Goa\u2019s youth, Shawn and Sherwyn brought The Base to life.',
    img: images.brothers,
  },
  {
    n: '03',
    tag: 'Visit',
    date: 'Open daily',
    title: 'Plan a trip to The Base',
    excerpt:
      'From early-morning run-outs to friendly evening five-a-sides, our doors and our turf are always ready.',
    img: images.reception,
  },
  {
    n: '04',
    tag: 'Facility',
    date: 'FIFA Certified',
    title: 'What goes into a FIFA-certified turf',
    excerpt:
      'A look at the surface, the substructure, and the small details that make our pitch a joy to play on.',
    img: images.arena,
  },
];

export default function News() {
  const [first, ...rest] = posts;

  return (
    <PageTransition>
      {/* HERO */}
      <section className="pt-40 md:pt-56 pb-24 md:pb-32">
        <div className="container-edge">
          <Reveal>
            <span className="eyebrow">Journal — Field notes</span>
          </Reveal>
          <h1 className="display text-[14vw] md:text-[10vw] mt-8 text-balance">
            <span className="block overflow-hidden">
              <SplitWords text="Notes from" delay={0.1} />
            </span>
            <span className="block overflow-hidden">
              <SplitWords text="the arena." delay={0.4} className="italic" />
            </span>
          </h1>
        </div>
      </section>

      {/* FEATURED */}
      <section className="pb-24 md:pb-32">
        <div className="container-edge">
          <Reveal>
            <Link
              to="#"
              className="group block grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
            >
              <div className="md:col-span-7 relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-sm bg-bg-card">
                <img
                  src={first.img}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                  Featured
                </div>
              </div>
              <div className="md:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  {first.tag} — {first.date}
                </span>
                <h2 className="mt-4 display text-4xl md:text-6xl text-balance group-hover:text-accent transition-colors duration-300">
                  {first.title}
                </h2>
                <p className="mt-6 text-ink-muted leading-relaxed">
                  {first.excerpt}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ink group-hover:text-accent transition-colors">
                  Read article →
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* GRID */}
      <section className="pb-32 md:pb-48 border-t border-bg-line">
        <div className="container-edge">
          <Reveal>
            <div className="flex items-baseline justify-between py-12">
              <span className="eyebrow">More articles</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                {rest.length} posts
              </span>
            </div>
          </Reveal>

          <ul className="border-t border-bg-line">
            {rest.map((p, i) => (
              <li key={p.n} className="border-b border-bg-line">
                <Reveal delay={i * 0.05}>
                  <Link
                    to="#"
                    className="group grid grid-cols-12 gap-4 items-center py-8 md:py-12"
                  >
                    <span className="col-span-2 md:col-span-1 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                      {p.n}
                    </span>
                    <h3 className="col-span-10 md:col-span-6 font-display text-2xl md:text-4xl tracking-tightest transition-all duration-500 ease-smooth group-hover:translate-x-2 group-hover:text-accent">
                      {p.title}
                    </h3>
                    <span className="hidden md:block col-span-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
                      {p.tag} — {p.date}
                    </span>
                    <span className="hidden md:block col-span-2 text-right font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted group-hover:text-ink transition-colors">
                      Read →
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
