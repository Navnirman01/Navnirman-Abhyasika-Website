import { motion } from 'framer-motion';
import { MapPin, UserPlus, ArrowRight, ShieldCheck, GraduationCap, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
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
            <a href={directionsHref(SITE.branches[0].mapLinkUrl)} target="_blank" rel="noopener noreferrer" className="btn rounded-full border-2 border-brand bg-white px-7 py-4 text-base text-brand transition hover:bg-brand hover:text-white"><MapPin size={18} aria-hidden="true" />{l(HERO_TEXT.location)}</a>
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

      {/* logo badge panel matching attached hero design */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="relative mx-auto mt-8 flex items-center justify-center px-4 lg:absolute lg:inset-y-4 lg:right-0 lg:mt-0 lg:w-[46%] lg:px-8"
      >
        <div className="relative flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[420px] lg:max-w-[470px]">
          <div className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-accent/55" aria-hidden="true" />
          <span className="pointer-events-none absolute left-[10%] top-[16%] h-4 w-4 rounded-full bg-[#c91c3a] shadow-sm" aria-hidden="true" />
          <span className="pointer-events-none absolute right-[2%] top-[30%] h-2.5 w-2.5 rounded-full bg-[#2f8ee5]" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-[12%] right-[12%] h-5 w-5 rounded-full bg-accent shadow-sm" aria-hidden="true" />
          <img
            src={SITE.heroImage}
            alt={`${SITE.nameMr} – ${SITE.nameEn} logo`}
            className="relative z-10 h-[84%] w-[84%] rounded-full object-contain drop-shadow-[0_18px_40px_rgba(20,40,75,0.16)]"
            {...{ fetchpriority: 'high' }}
          />
        </div>
      </motion.div>
      </div>
    </section>
  );
}
