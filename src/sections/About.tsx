import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Tilt from '../components/Tilt';
import Reveal from '../components/Reveal';
import IconByName from '../components/IconByName';
import Counters from '../components/Counters';
import { useI18n } from '../i18n';
import { ABOUT } from '../config/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

function FlipBook() {
  const reduced = useReducedMotion();
  return (
    <div className="perspective mx-auto h-44 w-36 sm:h-56 sm:w-44" aria-hidden="true">
      <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-r-xl border border-navy/10 bg-white p-3 shadow-soft">
          <img src="/hero-logo.png" alt="Navnirman Abhyasika logo" className="h-24 w-24 rounded-full object-contain drop-shadow-sm sm:h-32 sm:w-32" />
          <p className="mt-2 text-center font-mr text-[11px] font-bold leading-tight text-navy sm:text-xs">नवनिर्माण अभ्यासिका</p>
        </div>
        <motion.div
          className="absolute inset-0 origin-left rounded-r-xl bg-gradient-to-br from-navy to-brand p-5 text-white shadow-soft"
          style={{ backfaceVisibility: 'hidden' }}
          animate={reduced ? undefined : { rotateY: [0, -160, -160, 0] }}
          transition={{ duration: 7, repeat: Infinity, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
        >
          <img src="/logo.svg" width={48} height={48} alt="" />
          <p className="mt-4 font-serif text-lg font-bold">Study • Learn • Grow</p>
        </motion.div>
        <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-r-xl bg-accent/60" />
      </div>
    </div>
  );
}

export default function About() {
  const { t, l } = useI18n();
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.about.eyebrow')} title={t('sections.about.title')} />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <FlipBook />
            <p className="mt-8 text-lg leading-relaxed text-navy/80">{l(ABOUT.story)}</p>
            <p className="mt-4 border-l-4 border-accent pl-4 text-base font-medium text-navy">{l(ABOUT.mission)}</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-1">
            <Counters />
            {ABOUT.reasons.map((r, i) => (
              <Reveal key={r.title.en} delay={i * 0.1}>
                <Tilt>
                  <div className="card flex gap-4 border border-white/60 bg-white/70 p-5 backdrop-blur">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-accent"><IconByName name={r.icon} /></span>
                    <div><h3 className="text-lg font-bold">{l(r.title)}</h3><p className="text-sm text-navy/70">{l(r.text)}</p></div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
