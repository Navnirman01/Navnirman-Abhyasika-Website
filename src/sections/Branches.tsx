import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import BranchCard from '../components/BranchCard';
import MapEmbed from '../components/MapEmbed';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';

export default function Branches() {
  const { t } = useI18n();
  const [tab, setTab] = useState(1);
  return (
    <section id="branches" className="section">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.branches.eyebrow')} title={t('sections.branches.title')} />
        <div className="grid gap-6 md:grid-cols-2">
          {SITE.branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}><BranchCard branch={b} showMap={false} /></Reveal>
          ))}
        </div>
        <div className="mt-10">
          <div role="tablist" aria-label={t('branch.tab')} className="mb-4 flex justify-center gap-2">
            {SITE.branches.map((b, i) => (
              <button key={b.id} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`btn ${tab === i ? 'bg-navy text-white' : 'border border-navy/20 text-navy'}`}>{b.name}</button>
            ))}
          </div>
          <MapEmbed branch={SITE.branches[tab]} className="h-80 sm:h-96" />
        </div>
      </div>
    </section>
  );
}
