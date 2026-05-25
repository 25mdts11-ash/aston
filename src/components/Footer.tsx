import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { site, navLinks } from '../data/site';
import Reveal from './Reveal';

export default function Footer() {
  return (
    <footer className="relative pt-32 pb-12 bg-bg overflow-hidden">
      <div className="container-edge">
        {/* Big CTA */}
        <Reveal>
          <Link
            to="/contact"
            className="group block relative py-14 border-y border-bg-line"
          >
            <span className="eyebrow block mb-6">
              <span className="text-accent">★</span>&nbsp; Let's play
            </span>
            <div className="display text-[18vw] md:text-[14vw] leading-[0.9]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '110%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block italic"
                >
                  Get&nbsp;in
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '110%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.08,
                  }}
                  className="inline-block"
                >
                  touch&nbsp;
                  <span className="text-accent">→</span>
                </motion.span>
              </span>
            </div>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-8 mt-20">
          <div className="md:col-span-5">
            <span className="eyebrow">A — Index</span>
            <ul className="mt-6 grid gap-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-display text-2xl tracking-tight text-ink hover:text-accent transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="eyebrow">B — Visit</span>
            <p className="mt-6 text-ink-muted leading-relaxed">
              Seraulim, Duncolim,
              <br />
              Margao, Salcete,
              <br />
              GOA 403708
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              {site.hours}
            </p>
          </div>

          <div className="md:col-span-2">
            <span className="eyebrow">C — Contact</span>
            <ul className="mt-6 grid gap-3 text-sm">
              <li>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="text-ink hover:text-accent transition-colors"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-ink hover:text-accent transition-colors"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <span className="eyebrow">D — Social</span>
            <ul className="mt-6 grid gap-3 text-sm">
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink hover:text-accent transition-colors inline-flex items-center gap-2"
                >
                  Instagram <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink hover:text-accent transition-colors inline-flex items-center gap-2"
                >
                  Facebook <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href={site.social.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink hover:text-accent transition-colors inline-flex items-center gap-2"
                >
                  WhatsApp <span>↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-6 border-t border-bg-line flex flex-col md:flex-row md:items-center md:justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-dim">
          <span>© {new Date().getFullYear()} The Base Goa. All rights reserved.</span>
          <span>{site.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
