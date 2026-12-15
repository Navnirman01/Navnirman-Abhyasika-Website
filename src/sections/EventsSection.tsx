import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import EventCard from '../components/EventCard';
import NextEventBanner from '../components/NextEventBanner';
import GalleryGrid from '../components/GalleryGrid';
import { useI18n } from '../i18n';
import { EVENTS, PAST_EVENT_PHOTOS, eventStart, isPast } from '../config/events';

export function HostCta() {
  const { t } = useI18n();
  return (
    <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl bg-navy p-8 text-center text-white sm:flex-row sm:text-left">
      <div className="flex-1">
        <h3 className="font-serif text-2xl font-bold">{t('sections.events.host')}</h3>
        <p className="mt-1 text-white/70">{t('sections.events.hostText')}</p>
      </div>
      <Link to={{ pathname: '/', search: '?interest=Event%20enquiry', hash: '#contact' }} className="btn-accent">{t('sections.events.hostBtn')}</Link>
    </div>
  );
}

export default function EventsSection({ full = false }: { full?: boolean }) {
  const { t } = useI18n();
  const upcoming = EVENTS.filter((e) => !isPast(e)).sort((a, b) => eventStart(a).getTime() - eventStart(b).getTime());
  const next = upcoming[0];
  return (
    <section id="events" className="section bg-mist">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.events.eyebrow')} title={t('sections.events.title')} />
        {next && <Reveal><NextEventBanner e={next} /></Reveal>}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((e, i) => <Reveal key={e.id} delay={i * 0.08}><EventCard e={e} /></Reveal>)}
        </div>
        {!full && (
          <div className="mt-8 text-center"><Link to="/events" className="btn-blue">{t('events.viewAll')}</Link></div>
        )}
        <h3 className="mb-6 mt-16 font-serif text-2xl font-bold">{t('events.past')}</h3>
        <GalleryGrid images={PAST_EVENT_PHOTOS} masonry={false} />
        <HostCta />
      </div>
    </section>
  );
}
