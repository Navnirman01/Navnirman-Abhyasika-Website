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
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:grid lg:min-h-[540px] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-8 lg:py-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative max-w-xl py-4 sm:py-6">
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
      {/* real study hall photo — vertically centered next to hero text */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mx-auto mt-6 w-full max-w-xl lg:mt-0 lg:max-w-[560px]"
      >
        <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-15px_rgba(20,40,75,0.22)] ring-1 ring-navy/5">
          {SITE.heroImage ? (
            <img
              src={SITE.heroImage}
              alt={`${SITE.nameEn} Shakha 2 – Main Study Hall`}
              width={2000}
              height={1600}
              className="aspect-[5/4] h-auto w-full object-contain"
              {...{ fetchpriority: 'high' }}
            />
          ) : (
            <HallIllustration className="aspect-[5/4] h-full w-full" />
          )}
        </div>
      </motion.div>
      </div>
    </section>
  );
}
