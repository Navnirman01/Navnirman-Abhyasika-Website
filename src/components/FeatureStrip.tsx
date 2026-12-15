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
    <div className="relative z-10 px-4 pb-6 pt-8 sm:px-6 sm:pt-12">
      <Reveal className="mx-auto max-w-[1360px]">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-0 lg:divide-x lg:divide-navy/10 lg:rounded-[2rem] lg:border lg:border-navy/10 lg:bg-white lg:py-6 lg:shadow-[0_6px_24px_rgba(20,40,75,0.07)]">
          {STRIP.map((s, i) => (
            <li
              key={s.sub.en}
              className="flex flex-col items-center gap-2.5 rounded-2xl bg-white px-2 py-4 text-center shadow-[0_4px_16px_rgba(20,40,75,0.07)] ring-1 ring-navy/5 sm:py-5 lg:flex-row lg:justify-center lg:gap-3 lg:rounded-none lg:bg-transparent lg:px-3 lg:py-0 lg:text-left lg:shadow-none lg:ring-0"
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md lg:h-14 lg:w-14 lg:rounded-full ${TONES[i % TONES.length]}`}>
                <IconByName name={s.icon} size={24} />
              </span>
              <span className="min-w-0 leading-tight">
                <b className="block font-mr text-[15px] font-extrabold text-navy sm:text-base lg:text-lg">{l(s.title)}</b>
                <span className="mt-0.5 block text-xs text-navy/65 sm:text-sm">{l(s.sub)}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
