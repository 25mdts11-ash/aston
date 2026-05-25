import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import Reveal, { SplitWords } from '../components/Reveal';
import PageTransition from '../components/PageTransition';
import { site } from '../data/site';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <PageTransition>
      {/* HERO */}
      <section className="pt-40 md:pt-56 pb-24 md:pb-32">
        <div className="container-edge">
          <Reveal>
            <span className="eyebrow">Contact — Say hello</span>
          </Reveal>
          <h1 className="display text-[14vw] md:text-[10vw] mt-8 text-balance">
            <span className="block overflow-hidden">
              <SplitWords text="Let's get" delay={0.1} />
            </span>
            <span className="block overflow-hidden">
              <SplitWords text="you on the pitch." delay={0.4} className="italic" />
            </span>
          </h1>
        </div>
      </section>

      {/* INFO + FORM */}
      <section className="pb-32 md:pb-48">
        <div className="container-edge grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <aside className="md:col-span-4 md:col-start-1">
            <div className="sticky top-32 grid gap-10">
              <Reveal>
                <div>
                  <span className="eyebrow">A — Visit</span>
                  <p className="mt-5 font-display text-2xl leading-snug text-balance">
                    Seraulim, Duncolim, Margao,
                    <br />
                    Salcete, GOA 403708
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div>
                  <span className="eyebrow">B — Phone</span>
                  <p className="mt-5">
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="font-display text-2xl hover:text-accent transition-colors"
                    >
                      {site.phone}
                    </a>
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <span className="eyebrow">C — Email</span>
                  <p className="mt-5">
                    <a
                      href={`mailto:${site.email}`}
                      className="font-display text-2xl hover:text-accent transition-colors break-all"
                    >
                      {site.email}
                    </a>
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div>
                  <span className="eyebrow">D — Hours</span>
                  <p className="mt-5 font-display text-2xl">
                    Open every day
                    <br />
                    <span className="text-ink-muted">06:00 — 24:00</span>
                  </p>
                </div>
              </Reveal>
            </div>
          </aside>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="font-display text-3xl md:text-4xl leading-snug text-balance">
                Slot booking, academy enquiry, tournament hire — anything.
                We usually reply within a few hours.
              </p>
            </Reveal>

            <form onSubmit={onSubmit} className="mt-16 grid gap-12">
              <Field label="01 — Your name" name="name" required />
              <Field label="02 — Email" name="email" type="email" required />
              <Field label="03 — Phone" name="phone" type="tel" />
              <Field
                label="04 — What's this about?"
                name="topic"
                placeholder="Slot booking, academy, tournament..."
              />
              <Textarea
                label="05 — Tell us a little more"
                name="message"
                placeholder="Date, time, group size, anything we should know..."
                required
              />

              <div className="flex items-center justify-between flex-wrap gap-6 pt-4">
                <button type="submit" className="btn-fill">
                  Send message
                  <span>→</span>
                </button>
                <a
                  href={site.social.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted hover:text-ink transition-colors"
                >
                  Or WhatsApp us ↗
                </a>
              </div>

              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-sm border border-accent/40 bg-accent/10 p-5 font-mono text-[11px] uppercase tracking-[0.22em] text-accent"
                >
                  → Thank you. We'll be in touch soon.
                </motion.div>
              )}
            </form>

            {/* Map */}
            <div className="mt-24 relative aspect-[16/9] overflow-hidden rounded-sm border border-bg-line">
              <iframe
                title="The Base Goa map"
                src="https://www.google.com/maps?q=Seraulim,Margao,Goa&output=embed"
                className="absolute inset-0 h-full w-full grayscale contrast-125 brightness-75"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

/* ------ inputs ------ */
function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="group block border-b border-bg-line focus-within:border-accent transition-colors duration-300">
      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-3 w-full bg-transparent pb-4 font-display text-2xl md:text-3xl outline-none placeholder:text-ink-dim"
      />
    </label>
  );
}

function Textarea({
  label,
  name,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block border-b border-bg-line focus-within:border-accent transition-colors duration-300">
      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
        {label}
      </span>
      <textarea
        name={name}
        required={required}
        placeholder={placeholder}
        rows={4}
        className="mt-3 w-full bg-transparent pb-4 font-display text-2xl md:text-3xl outline-none resize-none placeholder:text-ink-dim"
      />
    </label>
  );
}
