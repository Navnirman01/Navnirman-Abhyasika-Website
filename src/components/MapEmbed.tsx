import { MapPin } from 'lucide-react';
import { useI18n } from '../i18n';
import type { Branch } from '../config/siteConfig';
import { directionsHref, isTodo } from '../lib/links';

export default function MapEmbed({ branch, className = '' }: { branch: Branch; className?: string }) {
  const { t } = useI18n();
  if (isTodo(branch.mapEmbedUrl)) {
    return (
      <div className={`flex flex-col items-center justify-center gap-3 rounded-2xl bg-navy/5 p-6 text-center ${className}`}>
        <MapPin className="text-brand" aria-hidden="true" />
        <p className="font-semibold">{t('branch.mapSoon')}</p>
        <a href={directionsHref(branch.mapLinkUrl)} target="_blank" rel="noopener noreferrer" className="btn-blue">{t('getDirections')}</a>
      </div>
    );
  }
  return (
    <iframe
      title={`Map – ${branch.name}`}
      src={branch.mapEmbedUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`w-full rounded-2xl border-0 ${className}`}
      allowFullScreen
    />
  );
}
