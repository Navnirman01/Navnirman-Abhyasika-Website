import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import MapEmbed from './MapEmbed';
import { useI18n } from '../i18n';
import { SITE, type Branch } from '../config/siteConfig';
import { directionsHref, telHref, waLink } from '../lib/links';

export default function BranchCard({ branch, showMap = true }: { branch: Branch; showMap?: boolean }) {
  const { t } = useI18n();
  return (
    <article className="gradient-border flex h-full flex-col p-6 shadow-soft">
      <h3 className="font-serif text-2xl font-bold">{branch.name}</h3>
      <p className="text-sm font-semibold text-brand">{SITE.nameEn} · Malegaon</p>
      <p className="mt-4 flex items-start gap-2 text-sm text-navy/80"><MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />{branch.address}</p>
      <p className="mt-2 flex items-center gap-2 text-sm text-navy/80"><Clock size={16} className="text-accent" aria-hidden="true" /><span>{t('branch.timings')}: {branch.timings}</span></p>
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
        <a href={telHref} className="btn-blue w-full sm:w-auto"><Phone size={16} aria-hidden="true" />{t('call')}</a>
        <a href={waLink(`Namaskar! I would like to know about ${branch.name} of Navnirman Abhyasika (seats, fees and timings).`)} target="_blank" rel="noopener noreferrer" className="btn-green w-full sm:w-auto"><WhatsAppIcon width={16} height={16} />{t('whatsapp')}</a>
        <a href={directionsHref(branch.mapLinkUrl)} target="_blank" rel="noopener noreferrer" className="btn-accent col-span-2 w-full sm:w-auto"><Navigation size={16} aria-hidden="true" />{t('visitBranch')}</a>
      </div>
      {showMap && <MapEmbed branch={branch} className="mt-5 h-56" />}
    </article>
  );
}
