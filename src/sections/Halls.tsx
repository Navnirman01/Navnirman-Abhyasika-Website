import { Check, GraduationCap, BookOpen, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { useI18n } from '../i18n';
import { HALLS } from '../config/content';

type L = { en: string; mr: string };

const META: Record<string, { Icon: typeof BookOpen; dark: string; points: L[] }> = {
  regular: {
    Icon: BookOpen,
    dark: '#203C68',
    points: [
      { en: 'Fix Desk', mr: 'फिक्स डेस्क' },
      { en: 'Charging point', mr: 'चार्जिंग पॉईंट' },
      { en: 'Separate locker', mr: 'स्वतंत्र लॉकर' },
      { en: 'Separate study light', mr: 'स्वतंत्र स्टडी लाईट' },
    ],
  },
  standard: {
    Icon: GraduationCap,
    dark: '#c9791a',
    points: [
      { en: 'Fix Desk', mr: 'फिक्स डेस्क' },
      { en: 'Charging point', mr: 'चार्जिंग पॉईंट' },
      { en: 'Separate locker', mr: 'स्वतंत्र लॉकर' },
      { en: 'Separate study light', mr: 'स्वतंत्र स्टडी लाईट' },
      { en: 'Electricity power backup', mr: 'विद्युत पॉवर बॅकअप' },
    ],
  },
  girls: {
    Icon: ShieldCheck,
    dark: '#0e7a52',
    points: [
      { en: 'Fix Desk', mr: 'फिक्स डेस्क' },
      { en: 'Charging point', mr: 'चार्जिंग पॉईंट' },
      { en: 'Separate locker', mr: 'स्वतंत्र लॉकर' },
      { en: 'Separate study light', mr: 'स्वतंत्र स्टडी लाईट' },
    ],
  },
};

export default function Halls() {
  const { t, l } = useI18n();
  return (
    <section id="halls" className="section relative overflow-hidden bg-gradient-to-b from-mist to-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading eyebrow={t('sections.halls.eyebrow')} title={t('sections.halls.title')} />
        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {HALLS.map((h, i) => {
            const m = META[h.id];
            const Icon = m.Icon;
            return (
              <Reveal key={h.id} delay={i * 0.1}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-navy/5 sm:rounded-3xl">
                  <div className="relative overflow-hidden px-5 pb-6 pt-5 text-white sm:px-6 sm:pb-7 sm:pt-6" style={{ background: `linear-gradient(135deg, ${h.accent}, ${m.dark})` }}>
                    <div aria-hidden className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
                    <div aria-hidden className="absolute -bottom-10 right-10 h-24 w-24 rounded-full bg-white/10" />
                    <div className="relative flex items-start justify-between">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wide ring-1 ring-white/30 backdrop-blur">{h.badge}</span>
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur sm:h-12 sm:w-12"><Icon size={22} /></span>
                    </div>
                    <h3 className="relative mt-4 font-mr text-xl font-bold sm:mt-5 sm:text-2xl">{l(h.title)}</h3>
                    <p className="relative mt-0.5 text-sm font-semibold text-white/85">{l(h.sub)}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-sm leading-relaxed text-navy/70">{l(h.text)}</p>
                    <ul className="mt-5 space-y-3 border-t border-navy/10 pt-5">
                      {m.points.map((p) => (
                        <li key={p.en} className="flex items-center gap-2.5 text-sm font-medium text-navy">
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-white" style={{ background: h.accent }}><Check size={12} strokeWidth={3} /></span>
                          {l(p)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
