import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useI18n } from '../i18n';
import { FAQS } from '../config/content';

export default function FAQ() {
  const { t, l } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section">
      <div className="container-x max-w-3xl">
        <SectionHeading eyebrow={t('sections.faq.eyebrow')} title={t('sections.faq.title')} />
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q.en} className="card overflow-hidden">
              <h3>
                <button className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-3 text-left font-semibold" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  {l(f.q)}
                  <ChevronDown size={18} className={`shrink-0 transition ${open === i ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              </h3>
              {open === i && <div id={`faq-${i}`} className="px-5 pb-5 text-sm text-navy/70">{l(f.a)}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
