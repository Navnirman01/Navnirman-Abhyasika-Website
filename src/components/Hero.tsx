import { motion } from 'framer-motion';
import { MapPin, UserPlus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HallIllustration from './HallIllustration';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';
import { HERO_TEXT, UI2 } from '../config/content';
import { directionsHref } from '../lib/links';

export default function Hero() {
  const { l } = useI18n();
  return (
    <section id="home" className="relative isolate overflow-hidden pb-6 pt-4 sm:pb-10 sm:pt-8 lg:pb-0 lg:pt-0">
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-brand/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-64 w-64 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-full w-full opacity-[0.35] [background-image:radial-gradient(#3767C8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,black,transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1360px]">
      <div className="px-4 sm:px-6 lg:flex lg:min-h-[560px] lg:items-center lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative max-w-xl py-4 sm:py-6 lg:max-w-[50%]">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 text-xs font-bold text-[#a8650d] sm:mb-5 sm:px-4 sm:py-1.5 sm:text-sm"><span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />{l(HERO_TEXT.badge)}</p>
          <h1 className="font-mr text-[2.2rem] font-extrabold leading-[1.15] sm:text-6xl xl:text-[4rem]">
            <span className="text-navy">नवनिर्माण </span>
            <span className="bg-gradient-to-r from-brand to-leaf bg-clip-text text-transparent">अभ्यासिका</span>
          </h1>
          <svg viewBox="0 0 220 14" className="mt-1 h-2.5 w-32 text-accent sm:h-3 sm:w-52" aria-hidden="true"><path d="M2 9 C40 2, 80 2, 110 7 S180 12, 218 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
          <ul className="mt-4 flex flex-wrap gap-2 font-mr text-xs font-bold sm:mt-5 sm:gap-2.5 sm:text-lg">
            {l(HERO_TEXT.line).split('•').map((w, i) => (
              <li key={i} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 sm:gap-2 sm:px-4 sm:py-1.5 ${['bg-brand/10 text-brand', 'bg-accent/15 text-[#a8650d]', 'bg-leaf/10 text-leaf'][i % 3]}`}>
                <span className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${['bg-brand', 'bg-accent', 'bg-leaf'][i % 3]}`} aria-hidden="true" />{w.trim()}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-navy/75 sm:mt-5 sm:text-lg">{l(HERO_TEXT.desc)}</p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link to="/contact" className="btn w-full rounded-full bg-gradient-to-r from-navy via-deep to-brand px-6 py-3.5 text-[15px] text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:px-7 sm:py-4 sm:text-base"><UserPlus size={18} aria-hidden="true" />{l(UI2.newAdmission)} <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-navy"><ArrowRight size={14} aria-hidden="true" /></span></Link>
            <a href={directionsHref(SITE.branches[0].mapLinkUrl)} target="_blank" rel="noopener noreferrer" className="btn w-full rounded-full border-2 border-brand bg-white px-6 py-3.5 text-[15px] text-brand transition hover:bg-brand hover:text-white sm:w-auto sm:px-7 sm:py-4 sm:text-base"><MapPin size={18} aria-hidden="true" />{l(HERO_TEXT.location)}</a>
          </div>
        </motion.div>
      </div>

      {/* photo panel: curved left edge + orange arc, flush right on desktop */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="mx-4 mt-6 h-[240px] rounded-3xl bg-accent p-1.5 sm:mx-6 sm:mt-8 sm:h-[320px] lg:absolute lg:inset-y-8 lg:right-0 lg:mx-0 lg:mt-0 lg:h-auto lg:w-[46%] lg:rounded-l-[9rem] lg:rounded-r-none min-[1400px]:rounded-r-[2.5rem] lg:p-0 lg:pl-2.5"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.4rem] bg-[#f3ede1] lg:rounded-l-[8.7rem] lg:rounded-r-none min-[1400px]:rounded-r-[2.3rem]">
          {SITE.heroImage ? (
            <img src={SITE.heroImage} alt={`${SITE.nameEn} study hall`} className="h-full w-full object-cover object-[30%_88%] lg:object-[35%_60%]" {...{ fetchpriority: 'high' }} />
          ) : (
            <HallIllustration className="h-full w-full" />
          )}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-navy/55 to-transparent" aria-hidden="true" />
          <p className="pointer-events-none absolute right-5 top-4 -rotate-3 whitespace-pre-line text-right font-serif text-lg font-semibold italic leading-snug text-white drop-shadow-md sm:right-6 sm:top-5 sm:text-3xl">{HERO_TEXT.quote}</p>
        </div>
      </motion.div>
      </div>
    </section>
  );
}
