import { Check, Lock, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';
import { useI18n } from '../i18n';
import { PLAN_FEATURES } from '../config/content';
import { waLink } from '../lib/links';

const FEE_CARDS = [
  {
    id: 'regular-girls',
    badge: { en: 'General & Girls', mr: 'सामान्य व गर्ल्स' },
    title: { en: 'Regular & Girls Hall', mr: 'रेग्युलर व गर्ल्स हॉल' },
    sub: { en: 'General Section & Separate Girls Hall', mr: 'जनरल विभाग व मुलींचा स्वतंत्र हॉल' },
    popular: false,
    accent: 'from-brand to-deep',
    tiers: [
      { label: { en: 'Normal Desk', mr: 'नॉर्मल डेस्क' }, price: 600, locker: false },
      { label: { en: 'Premium Desk', mr: 'प्रीमियम डेस्क' }, price: 700, locker: true },
    ],
    waMsg: 'Namaskar! I want to enquire about the Regular / Girls Hall fees (₹600 Normal / ₹700 Premium with locker) at Navnirman Abhyasika Shakha 2.',
  },
  {
    id: 'mpsc-upsc',
    badge: { en: 'MPSC / UPSC', mr: 'MPSC / UPSC' },
    title: { en: 'MPSC / UPSC Section', mr: 'MPSC / UPSC विभाग' },
    sub: { en: 'Dedicated Competitive Exam Hall', mr: 'स्पर्धा परीक्षांसाठी स्वतंत्र हॉल' },
    popular: true,
    accent: 'from-accent to-[#c9791a]',
    tiers: [
      { label: { en: 'Normal Desk', mr: 'नॉर्मल डेस्क' }, price: 650, locker: false },
      { label: { en: 'Premium Desk', mr: 'प्रीमियम डेस्क' }, price: 750, locker: true },
    ],
    waMsg: 'Namaskar! I want to enquire about the MPSC/UPSC Section fees (₹650 Normal / ₹750 Premium with locker) at Navnirman Abhyasika Shakha 2.',
  },
];

export default function Plans() {
  const { t, l } = useI18n();
  return (
    <section id="fees" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow={t('sections.fees.eyebrow')}
          title={t('sections.fees.title')}
          text={l({
            en: 'Transparent monthly desk fees. Quarterly plans are also available.',
            mr: 'पारदर्शक मासिक डेस्क फी. त्रैमासिक (३ महिने) प्लॅन देखील उपलब्ध.',
          })}
          center
        />

        <div className="mx-auto grid max-w-4xl gap-5 sm:gap-6 md:grid-cols-2">
          {FEE_CARDS.map((card, i) => (
            <Reveal key={card.id} delay={i * 0.08} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-3xl bg-white p-5 sm:p-7 ${
                  card.popular ? 'gradient-border shadow-glow' : 'border border-navy/10 shadow-soft'
                }`}
              >
                {card.popular && (
                  <span className="absolute -top-3.5 right-5 inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-1 text-xs font-extrabold text-navy shadow-sm">
                    <Sparkles size={12} aria-hidden="true" />
                    {t('plans.popular')}
                  </span>
                )}

                <span
                  className={`inline-flex w-fit rounded-full bg-gradient-to-r px-3 py-1 text-xs font-bold text-white ${card.accent}`}
                >
                  {l(card.badge)}
                </span>

                <h3 className="mt-3 font-mr text-xl font-extrabold text-navy sm:text-2xl">
                  {l(card.title)}
                </h3>
                <p className="mt-0.5 text-sm text-navy/65">{l(card.sub)}</p>

                {/* Exact Fee Tiers */}
                <div className="mt-5 space-y-2.5">
                  {card.tiers.map((tier) => (
                    <div
                      key={tier.label.en}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 ${
                        tier.locker
                          ? 'border-accent/40 bg-accent/10'
                          : 'border-navy/10 bg-mist/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-navy">{l(tier.label)}</p>
                        {tier.locker && (
                          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#a8650d]">
                            <Lock size={11} aria-hidden="true" />
                            {l({ en: 'With Separate Locker', mr: 'स्वतंत्र लॉकरसह' })}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 text-right">
                        <span className="font-mr text-2xl font-extrabold text-navy sm:text-3xl">
                          ₹{tier.price}
                        </span>
                        <span className="block text-[11px] font-medium text-navy/60">
                          {l({ en: 'per month', mr: 'प्रति महिना' })}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="my-5 flex-1 space-y-2 border-t border-navy/10 pt-5 text-sm">
                  {PLAN_FEATURES.map((f) => (
                    <li key={f.en} className="flex items-start gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" />
                      <span>{l(f)}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink(card.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green w-full"
                >
                  <WhatsAppIcon width={16} height={16} />
                  {t('plans.enquire')}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-xs font-medium text-navy/60 sm:text-sm">
          {l({
            en: 'Quarterly (3 months) admission also available — ask on WhatsApp or visit Shakha 2.',
            mr: 'त्रैमासिक (३ महिने) प्रवेश देखील उपलब्ध — WhatsApp वर विचारा किंवा शाखा २ ला भेट द्या.',
          })}
        </p>
      </div>
    </section>
  );
}
