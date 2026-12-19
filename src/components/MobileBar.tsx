import { MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';
import { directionsHref, telHref, waLink } from '../lib/links';

export default function MobileBar() {
  const { t } = useI18n();
  const cls = 'flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-white';
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/10 bg-navy/95 backdrop-blur-xl md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={telHref} className={cls}><Phone size={18} aria-hidden="true" />{t('mobileBar.call')}</a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${cls} text-[#4ade9d]`}><WhatsAppIcon width={18} height={18} />{t('mobileBar.wa')}</a>
      <a href={directionsHref(SITE.branches[0].mapLinkUrl)} target="_blank" rel="noopener noreferrer" className={cls}><MapPin size={18} aria-hidden="true" />{t('mobileBar.dir')}</a>
    </div>
  );
}
