import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, text, dark = false, center = false }: { eyebrow?: string; title: string; text?: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={`mb-6 max-w-2xl sm:mb-10 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-accent sm:mb-2 sm:text-xs sm:tracking-[0.25em]">{eyebrow}</p>}
      <h2 className={`font-mr text-2xl font-extrabold leading-tight sm:text-4xl ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      <span className={`mt-2.5 block h-1 w-10 rounded-full bg-accent sm:mt-3 sm:w-12 ${center ? 'mx-auto' : ''}`} />
      {text && <p className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base ${dark ? 'text-white/70' : 'text-navy/70'}`}>{text}</p>}
    </Reveal>
  );
}
