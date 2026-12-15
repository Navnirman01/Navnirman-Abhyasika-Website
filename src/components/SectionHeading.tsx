import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, text, dark = false, center = false }: { eyebrow?: string; title: string; text?: string; dark?: boolean; center?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>}
      <h2 className={`font-mr text-3xl font-extrabold leading-tight sm:text-4xl ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
      <span className={`mt-3 block h-1 w-12 rounded-full bg-accent ${center ? 'mx-auto' : ''}`} />
      {text && <p className={`mt-4 text-base ${dark ? 'text-white/70' : 'text-navy/70'}`}>{text}</p>}
    </Reveal>
  );
}
