import { useCountdown } from '../hooks/useCountdown';
import { useI18n } from '../i18n';
import { eventStart, type EventItem } from '../config/events';
import { formatDate } from './EventCard';
import { WhatsAppIcon } from './Icons';
import { waLink } from '../lib/links';

export default function NextEventBanner({ e }: { e: EventItem }) {
  const { t, lang } = useI18n();
  const c = useCountdown(eventStart(e));
  const units: [number, string][] = [[c.days, 'days'], [c.hours, 'hours'], [c.mins, 'mins'], [c.secs, 'secs']];
  return (
    <div className="mesh gradient-border relative mb-12 overflow-hidden rounded-3xl p-6 text-white shadow-soft sm:p-10">
      <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{t('events.next')}</p>
          <h3 className="mt-2 font-mr text-2xl font-extrabold sm:text-3xl">{lang === 'mr' ? e.titleMr : e.titleEn}</h3>
          <p className="mt-2 text-white/75">{formatDate(e, lang)} · {e.time} · {e.venue}</p>
          <a href={waLink(`Namaskar! I want to register for "${e.titleEn}" on ${e.date} (${e.time}).`)} target="_blank" rel="noopener noreferrer" className="btn-accent mt-5"><WhatsAppIcon width={16} height={16} />{t('events.register')}</a>
        </div>
        <div className="grid grid-cols-4 gap-2" role="timer" aria-live="off">
          {units.map(([v, k]) => (
            <div key={k} className="glass min-w-[56px] px-2 py-3 text-center">
              <div className="font-serif text-2xl font-bold tabular-nums sm:text-3xl">{String(v).padStart(2, '0')}</div>
              <div className="text-[10px] uppercase tracking-wider text-white/60">{t(`events.${k}`)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
