import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { useI18n } from '../i18n';
import { eventStatus, type EventItem } from '../config/events';
import { downloadIcs } from '../lib/ics';
import { waLink } from '../lib/links';

const BADGE = { upcoming: 'bg-brand text-white', open: 'bg-leaf text-white', completed: 'bg-navy/70 text-white' } as const;

export function formatDate(e: EventItem, lang: string): string {
  return new Date(`${e.date}T${e.time}:00+05:30`).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

export default function EventCard({ e }: { e: EventItem }) {
  const { t, lang } = useI18n();
  const status = eventStatus(e);
  const title = lang === 'mr' ? e.titleMr : e.titleEn;
  const date = formatDate(e, lang);
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative">
        <img src={e.image} alt={`${title} poster`} width={800} height={450} loading="lazy" className="aspect-video w-full object-cover" />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${BADGE[status]}`}>{t(`events.${status}`)}</span>
        {e.sample && <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-navy">{t('events.sample')}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-mr text-lg font-bold">{title}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-navy/70"><Clock size={14} aria-hidden="true" />{date} · {e.time}</p>
        <p className="mt-1 flex items-start gap-2 text-sm text-navy/70"><MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />{e.venue}</p>
        <p className="mt-3 flex-1 text-sm text-navy/70">{lang === 'mr' ? e.descriptionMr : e.descriptionEn}</p>
        {status !== 'completed' && (
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={waLink(`Namaskar! I want to register for "${e.titleEn}" on ${e.date} (${e.time}).`)} target="_blank" rel="noopener noreferrer" className="btn-green flex-1"><WhatsAppIcon width={16} height={16} />{t('events.register')}</a>
            <button onClick={() => downloadIcs(e)} className="btn-outline" aria-label={`${t('events.calendar')}: ${title}`}><CalendarPlus size={16} aria-hidden="true" />.ics</button>
          </div>
        )}
      </div>
    </article>
  );
}
