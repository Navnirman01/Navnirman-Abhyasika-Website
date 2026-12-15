import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useI18n } from '../i18n';
import { TESTIMONIALS } from '../config/content';

export default function Testimonials() {
  const { t, l } = useI18n();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, [paused]);
  const item = TESTIMONIALS[i];
  return (
    <section className="section bg-white">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.testimonials.eyebrow')} title={t('sections.testimonials.title')} />
        <div className="mx-auto max-w-2xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
          <figure className="gradient-border p-8 text-center shadow-soft" aria-live="polite">
            <Quote className="mx-auto mb-4 text-accent" aria-hidden="true" />
            <blockquote className="text-lg leading-relaxed text-navy/85">{l(item.text)}</blockquote>
            <figcaption className="mt-4 text-sm text-navy/60"><strong className="text-navy">{item.name}</strong> · {l(item.role)}</figcaption>
          </figure>
          <div className="mt-6 flex justify-center gap-1">
            {TESTIMONIALS.map((_, n) => (
              <button key={n} onClick={() => setI(n)} aria-label={`Testimonial ${n + 1}`} className="flex h-11 w-8 items-center justify-center">
                <span className={`h-2.5 rounded-full transition-all ${n === i ? 'w-8 bg-accent' : 'w-2.5 bg-navy/20'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
