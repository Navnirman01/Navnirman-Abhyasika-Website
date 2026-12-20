import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Quote, Star } from 'lucide-react';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';
import { OpenBook } from '../components/Illustrations';
import { useI18n } from '../i18n';
import { TESTIMONIALS, UI2 } from '../config/content';
import { SITE } from '../config/siteConfig';
import { directionsHref, telHref, waLink } from '../lib/links';

const AVATAR_GRADIENTS = [
  'from-brand to-deep',
  'from-leaf to-[#0e7a52]',
  'from-accent to-[#d9831c]',
];

/** Modern Testimonials Grid (swipeable on mobile) + full-width Enrollment CTA Banner. */
export default function BottomRow() {
  const { l } = useI18n();
  return (
    <section className="section bg-gradient-to-b from-mist/70 to-white pb-16 sm:pb-20">
      <div className="container-x space-y-10 sm:space-y-14">
        {/* Testimonials */}
        <div>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-accent sm:text-xs sm:tracking-[0.25em]">
              {l(UI2.studentsSub)}
            </p>
            <h2 className="font-mr text-2xl font-extrabold leading-tight text-navy sm:text-4xl">
              {l(UI2.studentsSay)}
            </h2>
            <span className="mx-auto mt-3 block h-1 w-12 rounded-full bg-accent" />
          </Reveal>

          <ul className="-mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-9 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {TESTIMONIALS.map((it, idx) => (
              <li key={it.name} className="w-[86%] shrink-0 snap-center sm:w-auto">
                <Reveal delay={idx * 0.08} className="h-full">
                  <figure className="relative flex h-full flex-col justify-between rounded-3xl border border-navy/5 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">
                    <Quote
                      size={32}
                      className="pointer-events-none absolute right-5 top-5 text-accent/20"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex gap-0.5 text-accent" aria-label="5 stars">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} size={15} fill="currentColor" aria-hidden="true" />
                        ))}
                      </div>
                      <blockquote className="mt-4 text-sm leading-relaxed text-navy/80 sm:text-[15px]">
                        “{l(it.text)}”
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-mr text-base font-extrabold text-white shadow-sm ${AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length]}`}
                      >
                        {it.name.trim()[0]}
                      </span>
                      <div className="min-w-0">
                        <b className="block truncate text-sm font-bold text-navy">{it.name}</b>
                        <span className="block truncate text-xs text-navy/60">{l(it.role)}</span>
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* Modern Full-Width Ready to Enroll Banner */}
        <Reveal>
          <div className="mesh relative overflow-hidden rounded-[2rem] p-6 text-white shadow-xl sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-leaf/20 blur-3xl" aria-hidden="true" />
            <OpenBook className="pointer-events-none absolute -bottom-6 -right-4 hidden w-56 opacity-25 lg:block" />

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl text-center lg:text-left">
                <h2 className="font-mr text-2xl font-extrabold sm:text-4xl">{l(UI2.enrollTitle)}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85 sm:text-base">{l(UI2.enrollText)}</p>
                <a
                  href={telHref}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                >
                  <Phone size={15} aria-hidden="true" />
                  {SITE.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-end">
                <Link to="/contact" className="btn-accent w-full px-6 py-3.5 sm:w-auto">
                  {l(UI2.enrollBtn)}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green w-full px-6 py-3.5 sm:w-auto"
                >
                  <WhatsAppIcon width={17} height={17} />
                  {l(UI2.chatWa)}
                </a>
                <a
                  href={directionsHref(SITE.branches[0].mapLinkUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost w-full px-6 py-3.5 sm:w-auto"
                >
                  <MapPin size={17} aria-hidden="true" />
                  {l(UI2.viewMaps)}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
