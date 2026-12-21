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
    <div className="relative mx-auto mb-6 flex min-h-[210px] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-3xl py-4 sm:mb-8 sm:min-h-[260px]" aria-hidden="true">
      <motion.div
        className="perspective relative h-40 w-32 sm:h-52 sm:w-40"
        animate={reduced ? undefined : { x: [0, 56, 56, 0] }}
        transition={{ duration: 7, repeat: Infinity, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
      >
        <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-r-xl border border-navy/10 bg-white p-2.5 shadow-soft sm:p-3">
            <img src="/hero-logo.png" alt="Navnirman Abhyasika logo" className="h-20 w-20 rounded-full object-contain drop-shadow-sm sm:h-28 sm:w-28" />
            <p className="mt-1.5 text-center font-mr text-[10px] font-bold leading-tight text-navy sm:mt-2 sm:text-xs">नवनिर्माण अभ्यासिका</p>
          </div>
          <motion.div
            className="absolute inset-0 origin-left rounded-r-xl bg-gradient-to-br from-navy to-brand p-4 text-white shadow-soft sm:p-5"
            style={{ backfaceVisibility: 'hidden' }}
            animate={reduced ? undefined : { rotateY: [0, -160, -160, 0] }}
            transition={{ duration: 7, repeat: Infinity, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
          >
            <img src="/logo.svg" width={40} height={40} alt="" className="sm:h-12 sm:w-12" />
            <p className="mt-3 font-serif text-base font-bold sm:mt-4 sm:text-lg">Study • Learn • Grow</p>
          </motion.div>
          <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 rounded-r-xl bg-accent/60" />
        </div>
      </motion.div>
    </div>
  );
}

export default function About() {
  const { t, l } = useI18n();
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.about.eyebrow')} title={t('sections.about.title')} />
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal className="relative z-10">
            <FlipBook />
            <p className="relative z-10 text-base leading-relaxed text-navy/80 sm:text-lg">{l(ABOUT.story)}</p>
            <p className="relative z-10 mt-4 border-l-4 border-accent pl-4 text-sm font-medium text-navy sm:text-base">{l(ABOUT.mission)}</p>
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
