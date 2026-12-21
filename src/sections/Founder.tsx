import { Award, GraduationCap, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { WhatsAppIcon } from '../components/Icons';
import { useI18n } from '../i18n';

const FOUNDER = {
  role: { en: 'Founder', mr: 'संस्थापक' },
  name: { en: 'Mr. Rahul Nana Pawar', mr: 'श्री. राहुल नाना पवार' },
  qualification: 'MSc - Physics, BEd, TET, TAIT',
  tags: ['MSc - Physics', 'BEd', 'TET', 'TAIT'],
  phoneDisplay: '+91 93738 56204',
  phoneTel: 'tel:+919373856204',
  whatsapp: 'https://wa.me/919373856204?text=' + encodeURIComponent('Namaskar Sir! I would like to connect regarding Navnirman Abhyasika.'),
  callLabel: { en: 'Call Founder', mr: 'संस्थापकांना कॉल करा' },
  waLabel: { en: 'WhatsApp', mr: 'WhatsApp' },
};

export default function Founder() {
  const { t, l } = useI18n();
  return (
    <section id="founder" className="section relative overflow-hidden bg-gradient-to-b from-white via-mist/70 to-white">
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow={t('sections.founder.eyebrow')}
          title={t('sections.founder.title')}
          center
        />

        <Reveal className="mx-auto max-w-4xl">
          <article className="relative overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-5 shadow-[0_18px_50px_-15px_rgba(20,40,75,0.16)] sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent via-brand to-leaf" aria-hidden="true" />

            <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-[290px_1fr] lg:grid-cols-[320px_1fr]">
              {/* Studio-framed Founder Portrait */}
              <div className="mx-auto w-full max-w-[260px] sm:max-w-[290px] md:max-w-none">
                <div className="relative rounded-3xl bg-gradient-to-br from-navy via-brand to-accent p-[3px] shadow-lg">
                  <div className="overflow-hidden rounded-[1.35rem] bg-[#3f7279]">
                    <img
                      src="/founder.jpg"
                      alt={`${FOUNDER.name.en} – ${FOUNDER.role.en}, Navnirman Abhyasika`}
                      width={960}
                      height={1200}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="pt-1 text-center md:pt-0 md:text-left">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                  <Award size={14} aria-hidden="true" />
                  {l(FOUNDER.role)} · नवनिर्माण अभ्यासिका
                </p>

                <h3 className="mt-3 font-mr text-2xl font-extrabold leading-tight text-navy sm:text-4xl">
                  {l(FOUNDER.name)}
                </h3>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                  <GraduationCap size={19} className="mr-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {FOUNDER.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-navy/10 bg-mist px-3.5 py-1 text-xs font-bold text-navy/85 sm:text-[13px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-col items-center gap-1 md:items-start">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    {l({ en: 'Founder – For Emergency / Direct Contact Only', mr: 'संस्थापक – फक्त तातडीच्या कामासाठी' })}
                  </p>
                  <div className="flex items-center gap-2 text-base font-extrabold text-navy sm:text-lg">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/5 text-brand">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <a href={FOUNDER.phoneTel} className="hover:text-brand">
                      {FOUNDER.phoneDisplay}
                    </a>
                  </div>
                  <p className="text-xs text-navy/60">
                    {l({
                      en: 'For admissions, seats & fees, please call office: +91 91851 56204',
                      mr: 'प्रवेश, सीट व फीसाठी कृपया ऑफिस नंबरवर कॉल करा: +91 91851 56204',
                    })}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:justify-center md:justify-start">
                  <a href={FOUNDER.phoneTel} className="btn-blue w-full sm:w-auto">
                    <Phone size={16} aria-hidden="true" />
                    {l(FOUNDER.callLabel)}
                  </a>
                  <a
                    href={FOUNDER.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green w-full sm:w-auto"
                  >
                    <WhatsAppIcon width={16} height={16} />
                    {l(FOUNDER.waLabel)}
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
