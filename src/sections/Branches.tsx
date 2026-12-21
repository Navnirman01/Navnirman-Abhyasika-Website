import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';
import { useI18n } from '../i18n';
import { SITE, type Branch } from '../config/siteConfig';
import { directionsHref, telHref, waLink } from '../lib/links';

function BranchActions({ branch, compact = false }: { branch: Branch; compact?: boolean }) {
  const { t } = useI18n();
  return (
    <div className={`grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap ${compact ? '' : 'shrink-0 lg:flex-nowrap'}`}>
      <a href={telHref} className="btn-blue w-full whitespace-nowrap sm:w-auto">
        <Phone size={16} aria-hidden="true" />{t('call')}
      </a>
      <a
        href={waLink(`Namaskar! I would like to know about ${branch.name} of Navnirman Abhyasika (seats, fees and timings).`)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-green w-full whitespace-nowrap sm:w-auto"
      >
        <WhatsAppIcon width={16} height={16} />{t('whatsapp')}
      </a>
      <a
        href={directionsHref(branch.mapLinkUrl)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-accent col-span-2 w-full whitespace-nowrap sm:w-auto"
      >
        <Navigation size={16} aria-hidden="true" />{t('visitBranch')}
      </a>
    </div>
  );
}

export default function Branches() {
  const { t, l } = useI18n();
  const [shakha2, shakha1, shakha3] = SITE.branches;
  const secondary = [shakha1, shakha3].filter(Boolean);

  return (
    <section id="branches" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t('sections.branches.eyebrow')}
          title={t('sections.branches.title')}
          text={t('sections.branches.text')}
        />

        {/* Featured full-width horizontal card: Shakha 2 */}
        <Reveal>
          <article className="gradient-border flex flex-col gap-6 p-6 shadow-soft sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-12">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-serif text-2xl font-bold text-navy sm:text-3xl">{shakha2.name}</h3>
                <span className="rounded-full bg-accent/20 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide text-[#9a5c08]">
                  {l({ en: 'Primary Branch', mr: 'प्रमुख शाखा' })}
                </span>
                <span className="rounded-full bg-brand/10 px-3 py-0.5 text-xs font-bold text-brand">
                  {SITE.nameEn} · Malegaon
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy/80 sm:text-[15px]">
                <p className="flex items-start gap-2">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{shakha2.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={17} className="shrink-0 text-accent" aria-hidden="true" />
                  <span>{t('branch.timings')}: {shakha2.timings}</span>
                </p>
              </div>
            </div>

            <BranchActions branch={shakha2} />
          </article>
        </Reveal>

        {/* Clean 2-column row: Shakha 1 & Shakha 3 (no embedded maps) */}
        {secondary.length > 0 && (
          <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-6 md:grid-cols-2">
            {secondary.map((branch, idx) => (
              <Reveal key={branch.id} delay={(idx + 1) * 0.08} className="h-full">
                <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-navy/10 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-7">
                  <span
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1.5 ${
                      idx === 0
                        ? 'bg-gradient-to-r from-brand to-deep'
                        : 'bg-gradient-to-r from-leaf to-brand'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-navy">{branch.name}</h3>
                        <p className="text-xs font-semibold text-brand">{SITE.nameEn} · Malegaon</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy/80 ring-1 ring-navy/10">
                        <Clock size={13} className="text-accent" aria-hidden="true" />
                        {branch.timings}
                      </span>
                    </div>

                    <p className="flex items-start gap-2.5 pt-1 font-mr text-sm leading-relaxed text-navy/85 sm:text-[15px]">
                      <MapPin size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      <span>{branch.address}</span>
                    </p>
                  </div>

                  <div className="mt-6 border-t border-navy/10 pt-5">
                    <BranchActions branch={branch} compact />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
