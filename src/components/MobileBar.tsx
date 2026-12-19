import { MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';
import { directionsHref, telHref, waLink } from '../lib/links';

export default function MobileBar() {
  const { t } = useI18n();
  const cls = 'flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-white transition active:bg-white/10';
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/15 bg-navy/95 shadow-[0_-4px_20px_rgba(20,40,75,0.28)] backdrop-blur-xl md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={telHref} className={cls}><Phone size={20} className="text-accent" aria-hidden="true" /><span>{t('mobileBar.call')}</span></a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${cls} border-x border-white/10 text-[#4ade9d]`}><WhatsAppIcon width={20} height={20} /><span>{t('mobileBar.wa')}</span></a>
      <a href={directionsHref(SITE.branches[0].mapLinkUrl)} target="_blank" rel="noopener noreferrer" className={cls}><MapPin size={20} className="text-sky-300" aria-hidden="true" /><span>{t('mobileBar.dir')}</span></a>
    </nav>
  );
}
