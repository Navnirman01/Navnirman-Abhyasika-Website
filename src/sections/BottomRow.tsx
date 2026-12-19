import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Mail, MapPin, Phone, Star } from 'lucide-react';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';
import { MapArt, OpenBook } from '../components/Illustrations';
import { useI18n } from '../i18n';
import { TESTIMONIALS, UI2 } from '../config/content';
import { SITE } from '../config/siteConfig';
import { directionsHref, mailHref, telHref, waLink } from '../lib/links';

/** Students say | Contact us (+map) | Ready to enroll — the bottom row from the design. */
export default function BottomRow() {
  const { l } = useI18n();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(id);
  }, [paused, n]);
  const it = TESTIMONIALS[i];
  const row = 'flex min-h-[44px] items-center gap-3 text-[15px] font-medium text-navy hover:text-brand';
  return (
    <section className="bg-white pb-16 pt-14 sm:pb-20">
      <div className="container-x grid gap-10 lg:grid-cols-[1.25fr_1.4fr_0.8fr] lg:gap-8">
        <Reveal>
          <h2 className="font-mr text-3xl font-extrabold">{l(UI2.studentsSay)}</h2>
          <span className="mt-2 block h-1 w-10 rounded-full bg-accent" />
          <p className="mt-2 text-sm text-navy/60">{l(UI2.studentsSub)}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
            <button onClick={() => setI((i + n - 1) % n)} aria-label="Previous" className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-soft sm:flex"><ChevronLeft size={18} /></button>
            <figure className="flex min-h-[140px] flex-1 items-center gap-3.5 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-navy/5 sm:min-h-[150px] sm:gap-4" aria-live="polite">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-mr text-xl font-extrabold text-white sm:h-16 sm:w-16 sm:text-2xl">{it.name.trim()[0]}</span>
              <div className="min-w-0">
                <blockquote className="text-sm leading-relaxed text-navy/80">“{l(it.text)}”</blockquote>
                <figcaption className="mt-2 text-xs"><b className="block text-sm text-navy">{it.name}</b><span className="text-navy/60">{l(it.role)}</span></figcaption>
                <div className="mt-1 flex gap-0.5 text-accent" aria-label="5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={14} fill="currentColor" aria-hidden="true" />)}</div>
              </div>
            </figure>
            <button onClick={() => setI((i + 1) % n)} aria-label="Next" className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-soft sm:flex"><ChevronRight size={18} /></button>
            <div className="flex items-center justify-center gap-3 sm:hidden">
              <button onClick={() => setI((i + n - 1) % n)} aria-label="Previous" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-navy/10"><ChevronLeft size={18} /></button>
              <span className="text-xs font-semibold text-navy/60">{i + 1} / {n}</span>
              <button onClick={() => setI((i + 1) % n)} aria-label="Next" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-navy/10"><ChevronRight size={18} /></button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="grid gap-5 sm:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-mr text-3xl font-extrabold">{l(UI2.contactUs)}</h2>
            <span className="mt-2 block h-1 w-10 rounded-full bg-accent" />
            <p className="mt-2 text-xs text-navy/60">{l(UI2.contactSub)}</p>
            <ul className="mt-3">
              <li><a href={telHref} className={row}><Phone size={18} aria-hidden="true" />{SITE.phoneDisplay}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className={row}><span className="text-leaf"><WhatsAppIcon width={18} height={18} /></span>{l(UI2.chatWa)}</a></li>
              <li><a href={mailHref} className={`${row} break-all`}><Mail size={18} aria-hidden="true" />{SITE.email}</a></li>
            </ul>
            <Link to="/contact" className="btn mt-3 rounded-full bg-navy text-white hover:bg-deep">{l(UI2.sendMsg)} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="relative min-h-[170px] overflow-hidden rounded-2xl ring-1 ring-navy/10">
            <MapArt className="absolute inset-0 h-full w-full" />
            <div className="absolute left-[40%] top-[28%] flex items-start gap-1 text-xs font-semibold text-red-600"><MapPin size={28} fill="currentColor" className="text-red-500" aria-hidden="true" /><span className="mt-0.5 leading-tight">Navnirman<br />Abhyasika</span></div>
            <a href={directionsHref(SITE.branches[0].mapLinkUrl)} target="_blank" rel="noopener noreferrer" className="absolute bottom-3 right-3 inline-flex min-h-[36px] items-center gap-1 rounded-full bg-white px-3 text-xs font-bold text-navy shadow-soft">{l(UI2.viewMaps)} <ArrowRight size={12} aria-hidden="true" /></a>
          </div>
        </Reveal>

        <Reveal delay={0.16} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-[#1a335d] to-deep p-6 text-white shadow-soft">
          <OpenBook className="pointer-events-none absolute -bottom-3 -right-3 w-44" />
          <h2 className="relative font-mr text-2xl font-extrabold">{l(UI2.enrollTitle)}</h2>
          <p className="relative mt-3 max-w-[14rem] text-sm text-white/85">{l(UI2.enrollText)}</p>
          <span className="relative mt-2 block h-1 w-8 rounded-full bg-accent" />
          <Link to="/contact" className="btn-accent relative mt-5 rounded-full px-6">{l(UI2.enrollBtn)} <ArrowRight size={16} aria-hidden="true" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
