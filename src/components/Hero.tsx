import { motion } from 'framer-motion';
import { MapPin, UserPlus, ArrowRight, ShieldCheck, GraduationCap, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import HallIllustration from './HallIllustration';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';
import { HERO_TEXT, UI2 } from '../config/content';
import { directionsHref } from '../lib/links';

export default function Hero() {
  const { l } = useI18n();
  return (
    <section id="home" className="relative isolate overflow-hidden pb-10 pt-10 lg:pb-0 lg:pt-0">
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-brand/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-64 w-64 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-full w-full opacity-[0.35] [background-image:radial-gradient(#3767C8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(90deg,black,transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1360px]">
      <div className="px-4 sm:px-6 lg:flex lg:min-h-[560px] lg:items-center lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative max-w-xl py-6 lg:max-w-[50%]">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-bold text-[#a8650d]"><span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />{l(HERO_TEXT.badge)}</p>
          <h1 className="font-mr text-[2.6rem] font-extrabold leading-[1.15] sm:text-6xl xl:text-[4rem]">
            <span className="text-navy">नवनिर्माण </span>
            <span className="bg-gradient-to-r from-brand to-leaf bg-clip-text text-transparent">अभ्यासिका</span>
          </h1>
          <svg viewBox="0 0 220 14" className="mt-1 h-3 w-40 text-accent sm:w-52" aria-hidden="true"><path d="M2 9 C40 2, 80 2, 110 7 S180 12, 218 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
          <ul className="mt-5 flex flex-wrap gap-2.5 font-mr text-base font-bold sm:text-lg">
            {l(HERO_TEXT.line).split('•').map((w, i) => (
              <li key={i} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 ${['bg-brand/10 text-brand', 'bg-accent/15 text-[#a8650d]', 'bg-leaf/10 text-leaf'][i % 3]}`}>
                <span className={`h-2 w-2 rounded-full ${['bg-brand', 'bg-accent', 'bg-leaf'][i % 3]}`} aria-hidden="true" />{w.trim()}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-navy/75">{l(HERO_TEXT.desc)}</p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link to="/contact" className="btn rounded-full bg-gradient-to-r from-navy via-deep to-brand px-7 py-4 text-base text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl"><UserPlus size={18} aria-hidden="true" />{l(UI2.newAdmission)} <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-navy"><ArrowRight size={14} aria-hidden="true" /></span></Link>
            <a href={directionsHref(SITE.branches[1].mapLinkUrl)} target="_blank" rel="noopener noreferrer" className="btn rounded-full border-2 border-brand bg-white px-7 py-4 text-base text-brand transition hover:bg-brand hover:text-white"><MapPin size={18} aria-hidden="true" />{l(HERO_TEXT.location)}</a>
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-navy/10 pt-5">
            {[
              { I: ShieldCheck, k: { en: 'Separate girls hall', mr: 'मुलींसाठी स्वतंत्र हॉल' }, c: 'bg-leaf' },
              { I: GraduationCap, k: { en: 'MPSC standard hall', mr: 'MPSC स्टँडर्ड हॉल' }, c: 'bg-brand' },
              { I: BookOpen, k: { en: 'Reserved study desk', mr: 'राखीव अभ्यास डेस्क' }, c: 'bg-accent' },
            ].map((s) => (
              <div key={s.k.en} className="flex items-center gap-3">
                <dd className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${s.c}`}><s.I size={20} aria-hidden="true" /></dd>
                <dt className="text-sm font-semibold text-navy/70">{l(s.k)}</dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      {/* photo panel: curved left edge + orange arc, flush right on desktop */}
      <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
        className="mx-4 mt-10 h-[240px] rounded-3xl bg-accent p-1.5 sm:mx-6 sm:h-[320px] lg:absolute lg:inset-y-8 lg:right-0 lg:mx-0 lg:mt-0 lg:h-auto lg:w-[46%] lg:rounded-l-[9rem] lg:rounded-r-none min-[1400px]:rounded-r-[2.5rem] lg:p-0 lg:pl-2.5">
        <div className="relative h-full w-full overflow-hidden rounded-[1.4rem] bg-[#f3ede1] lg:rounded-l-[8.7rem] lg:rounded-r-none min-[1400px]:rounded-r-[2.3rem]">
          {SITE.heroImage ? (
            <img src={SITE.heroImage} alt={`${SITE.nameEn} study hall`} className="h-full w-full object-cover object-[30%_88%] lg:object-[35%_60%]" {...{ fetchpriority: "high" }} />
          ) : (
            <HallIllustration className="h-full w-full" />
          )}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-navy/55 to-transparent" aria-hidden="true" />
          <p className="pointer-events-none absolute right-6 top-5 -rotate-3 whitespace-pre-line text-right font-serif text-xl font-semibold italic leading-snug text-white drop-shadow-md sm:text-3xl">{HERO_TEXT.quote}</p>
        </div>
      </motion.div>
      </div>
    </section>
  );
}
