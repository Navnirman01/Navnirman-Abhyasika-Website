import { Mail, MapPin, Phone } from 'lucide-react';
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from './Icons';
import { SITE } from '../config/siteConfig';
import { mailHref, telHref, waLink } from '../lib/links';

export default function TopBar() {
  const social = [
    { href: SITE.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: SITE.social.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: SITE.social.youtube, label: 'YouTube', Icon: YoutubeIcon },
  ].filter((s) => s.href);
  const a = 'inline-flex min-h-[38px] items-center gap-1.5 hover:text-accent';
  return (
    <div className="bg-gradient-to-r from-navy via-deep to-navy text-xs text-white sm:text-[13px]">
      <div className="container-x flex items-center justify-between gap-3">
        <span className="hidden items-center gap-2 lg:inline-flex"><MapPin size={14} className="text-accent" aria-hidden="true" />{SITE.city}</span>
        <a href={telHref} className={a}><Phone size={14} className="text-accent" aria-hidden="true" /><span className="font-semibold">{SITE.phoneDisplay}</span></a>
        <a href={mailHref} className={`${a} hidden sm:inline-flex`}><Mail size={14} className="text-accent" aria-hidden="true" />{SITE.email}</a>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 hover:text-accent sm:h-auto sm:w-auto"><WhatsAppIcon width={16} height={16} /></a>
          {social.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 hover:text-accent sm:h-auto sm:w-auto"><Icon width={16} height={16} /></a>
          ))}
        </div>
      </div>
    </div>
  );
}
