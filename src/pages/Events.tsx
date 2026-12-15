import { useState } from 'react';
import Seo from '../components/Seo';
import SectionHeading from '../components/SectionHeading';
import EventCard from '../components/EventCard';
import NextEventBanner from '../components/NextEventBanner';
import { HostCta } from '../sections/EventsSection';
import { useI18n } from '../i18n';
import { EVENTS, eventStart, isPast } from '../config/events';

export default function Events() {
  const { t } = useI18n();
  const [f, setF] = useState<'all' | 'upcoming' | 'past'>('all');
  const sorted = [...EVENTS].sort((a, b) => eventStart(a).getTime() - eventStart(b).getTime());
  const upcoming = sorted.filter((e) => !isPast(e));
  const list = sorted.filter((e) => (f === 'all' ? true : f === 'past' ? isPast(e) : !isPast(e)));
  const tabs: ['all' | 'upcoming' | 'past', string][] = [['all', t('events.all')], ['upcoming', t('events.upcoming')], ['past', t('events.past')]];
  return (
    <main id="main" className="bg-mist pt-10">
      <Seo title="Navnirman Events | Navnirman Abhyasika" description="Seminars, motivational talks, free guidance sessions, mock tests and felicitation at Navnirman Abhyasika, Malegaon." path="/events" />
      <div className="container-x pb-24">
        <SectionHeading eyebrow={t('sections.events.eyebrow')} title={t('sections.events.title')} />
        {upcoming[0] && <NextEventBanner e={upcoming[0]} />}
        <div role="tablist" className="mb-8 flex justify-center gap-2">
          {tabs.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)} className={`btn ${f === k ? 'bg-navy text-white' : 'border border-navy/20'}`}>{label}</button>
          ))}
        </div>
        {list.length === 0 ? <p className="text-center text-navy/60">{t('events.none')}</p> : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((e) => <EventCard key={e.id} e={e} />)}</div>
        )}
        <HostCta />
      </div>
    </main>
  );
}
