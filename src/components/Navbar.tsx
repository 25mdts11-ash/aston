import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, site } from '../data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
          scrolled
            ? 'bg-bg/70 backdrop-blur-xl border-b border-bg-line'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container-edge flex items-center justify-between py-5">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="The Base Goa, home"
          >
            <span className="font-display text-xl tracking-tight">
              The Base
              <span className="text-accent">.</span>
            </span>
            <span className="hidden md:inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              Goa · Est. {site.established}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((l, idx) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`
                }
              >
                <span className="text-accent mr-2">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ease-smooth hover:border-accent hover:text-accent"
            >
              Book a Slot
              <span className="block w-1.5 h-1.5 rounded-full bg-accent" />
            </Link>

            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="md:hidden flex flex-col gap-1.5 p-2"
            >
              <span className="block w-6 h-px bg-ink" />
              <span className="block w-6 h-px bg-ink" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-bg md:hidden"
          >
            <div className="container-edge flex items-center justify-between py-5">
              <span className="font-display text-xl">
                The Base<span className="text-accent">.</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted hover:text-ink"
              >
                Close
              </button>
            </div>
            <nav className="container-edge mt-12 flex flex-col gap-6">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.1 + i * 0.06,
                  }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className="flex items-baseline gap-4 font-display text-5xl tracking-tightest"
                  >
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="container-edge mt-16 grid gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>{site.address}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
