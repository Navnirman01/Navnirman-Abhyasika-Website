import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import IconByName from '../components/IconByName';
import { WhatsAppIcon } from '../components/Icons';
import { useI18n } from '../i18n';
import { FACILITIES, FACILITY_DESC } from '../config/content';
import { waLink } from '../lib/links';

const TONES = [
  { tile: 'from-brand to-deep', bar: 'bg-brand', soft: 'group-hover:bg-brand/5' },
  { tile: 'from-accent to-[#d9831c]', bar: 'bg-accent', soft: 'group-hover:bg-accent/5' },
  { tile: 'from-leaf to-[#0e7a52]', bar: 'bg-leaf', soft: 'group-hover:bg-leaf/5' },
  { tile: 'from-deep to-navy', bar: 'bg-deep', soft: 'group-hover:bg-deep/5' },
];

const CTA = {
  title: { en: 'Come and see it yourself', mr: 'प्रत्यक्ष येऊन पहा' },
  text: { en: 'Visit a branch and pick your desk.', mr: 'शाखेला भेट द्या आणि तुमचा डेस्क निवडा.' },
  btn: { en: 'Ask on WhatsApp', mr: 'WhatsApp वर विचारा' },
};

export default function Facilities() {
  const { t, l } = useI18n();
  const items = FACILITIES.filter((f) => f.enabled);
  return (
    <section id="facilities" className="section relative overflow-hidden bg-gradient-to-b from-white to-mist">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-leaf/10 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading eyebrow={t('sections.facilities.eyebrow')} title={t('sections.facilities.title')} />
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((f, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <li key={f.icon + i}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className={`group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl bg-white p-4 shadow-soft ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${tone.soft}`}>
                    <span className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition duration-300 group-hover:scale-x-100 ${tone.bar}`} aria-hidden="true" />
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ${tone.tile}`}><IconByName name={f.icon} size={22} /></span>
                    <div className="min-w-0">
                      <h3 className="font-mr text-base font-extrabold leading-snug text-navy">{l(f.title)}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-navy/65">{l(FACILITY_DESC[f.icon] ?? { en: '', mr: '' })}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
          {(
            <li>
              <Reveal delay={0.12} className="h-full">
                <div className="mesh relative flex h-full flex-col justify-between gap-3 overflow-hidden rounded-2xl p-5 text-white shadow-soft">
                  <div>
                    <h3 className="font-mr text-lg font-extrabold">{l(CTA.title)}</h3>
                    <p className="mt-2 text-sm text-white/80">{l(CTA.text)}</p>
                  </div>
                  <a href={waLink('Namaskar! I would like to visit Navnirman Abhyasika. Please share details.')} target="_blank" rel="noopener noreferrer" className="btn-accent w-full rounded-full px-5 sm:w-fit"><WhatsAppIcon width={16} height={16} />{l(CTA.btn)}</a>
                </div>
              </Reveal>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
