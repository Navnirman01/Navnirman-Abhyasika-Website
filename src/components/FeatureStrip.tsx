import IconByName from './IconByName';
import Reveal from './Reveal';
import { useI18n } from '../i18n';
import { STRIP } from '../config/content';

const TONES = [
  'from-brand to-deep',
  'from-accent to-[#d9831c]',
  'from-leaf to-[#0e7a52]',
  'from-deep to-navy',
  'from-brand to-[#2a52a6]',
  'from-accent to-[#c9791a]',
];

export default function FeatureStrip() {
  const { l } = useI18n();
  return (
    <div className="relative z-10 px-4 pb-6 pt-6 sm:px-6 sm:pt-12">
      <Reveal className="mx-auto max-w-[1360px]">
        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-0 lg:divide-x lg:divide-navy/10 lg:rounded-[2rem] lg:border lg:border-navy/10 lg:bg-white lg:py-6 lg:shadow-[0_6px_24px_rgba(20,40,75,0.07)]">
          {STRIP.map((s, i) => (
            <li
              key={s.sub.en}
              className="flex flex-col items-center gap-2 rounded-2xl border border-navy/5 bg-white px-2.5 py-3.5 text-center shadow-[0_4px_16px_rgba(20,40,75,0.06)] sm:gap-2.5 sm:py-5 lg:flex-row lg:justify-center lg:gap-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-3 lg:py-0 lg:text-left lg:shadow-none"
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md sm:h-12 sm:w-12 sm:rounded-2xl lg:h-14 lg:w-14 lg:rounded-full ${TONES[i % TONES.length]}`}>
                <IconByName name={s.icon} size={22} />
              </span>
              <span className="min-w-0 leading-tight">
                <b className="block font-mr text-sm font-extrabold text-navy sm:text-base lg:text-lg">{l(s.title)}</b>
                <span className="mt-0.5 block text-[11px] text-navy/65 sm:text-sm">{l(s.sub)}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
