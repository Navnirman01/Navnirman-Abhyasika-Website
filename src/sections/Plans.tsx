import { Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';
import { useI18n } from '../i18n';
import { PLANS, PLAN_FEATURES } from '../config/content';
import { waLink } from '../lib/links';

export default function Plans() {
  const { t, l } = useI18n();
  return (
    <section id="fees" className="section bg-white">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.fees.eyebrow')} title={t('sections.fees.title')} text={t('sections.fees.note')} />
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <article className={`relative flex h-full flex-col rounded-2xl p-6 ${p.popular ? 'gradient-border shadow-glow' : 'card border border-navy/10'}`}>
                {p.popular && <span className="absolute -top-3 right-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-navy">{t('plans.popular')}</span>}
                <h3 className="text-xl font-bold">{l(p.title)}</h3>
                <p className="text-sm text-navy/60">{l(p.period)}</p>
                <p className="my-5 font-serif text-3xl font-bold text-brand">{p.price === null ? t('plans.callForFees') : `₹${p.price.toLocaleString('en-IN')}`}</p>
                <ul className="mb-6 flex-1 space-y-2 text-sm">
                  {PLAN_FEATURES.map((f) => (
                    <li key={f.en} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" />{l(f)}</li>
                  ))}
                </ul>
                <a href={waLink(`Namaskar! I want the latest fees for the ${p.title.en} plan at Navnirman Abhyasika.`)} target="_blank" rel="noopener noreferrer" className="btn-green w-full">
                  <WhatsAppIcon width={16} height={16} />{p.price === null ? t('plans.contactFees') : t('plans.enquire')}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
