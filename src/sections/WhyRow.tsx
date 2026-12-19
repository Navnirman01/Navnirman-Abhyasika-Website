import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from '../components/Reveal';
import { BooksMug } from '../components/Illustrations';
import { useI18n } from '../i18n';
import { GALLERY, UI2, WHY_POINTS } from '../config/content';

/** Why choose us | gallery preview — the two-column row from the design. */
export default function WhyRow() {
  const { l } = useI18n();
  return (
    <section className="section pt-10 sm:pt-20">
      <div className="container-x grid gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal className="relative">
          <div className="relative z-10 max-w-md">
            <h2 className="font-mr text-2xl font-extrabold sm:text-3xl">{l(UI2.why)}</h2>
            <span className="mt-2 block h-1 w-10 rounded-full bg-accent" />
            <p className="mt-3 text-sm leading-relaxed text-navy/70 sm:mt-4">{l(UI2.whyText)}</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {WHY_POINTS.map((p) => (
                <li key={p.en} className="flex items-start gap-2.5"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white"><Check size={12} aria-hidden="true" /></span>{l(p)}</li>
              ))}
            </ul>
            <Link to="/#about" className="btn mt-5 w-full rounded-full bg-navy px-6 text-white hover:bg-deep sm:mt-6 sm:w-auto">{l(UI2.knowMore)} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <BooksMug className="pointer-events-none absolute -bottom-4 right-0 hidden w-[52%] max-w-[280px] sm:block" />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="font-mr text-2xl font-extrabold sm:text-3xl">{l(UI2.gallery)}</h2><span className="mt-2 block h-1 w-10 rounded-full bg-accent" /><p className="mt-1.5 text-sm text-navy/60 sm:mt-2">{l(UI2.gallerySub)}</p></div>
            <Link to="/#gallery" className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-sm font-bold text-brand hover:text-navy">{l(UI2.viewAll)} <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
          <ul className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
            {GALLERY.slice(0, 3).map((g) => (
              <li key={g.src} className="w-[78%] shrink-0 snap-center sm:w-auto"><img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="aspect-[5/4] w-full rounded-2xl object-cover shadow-soft" /></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
