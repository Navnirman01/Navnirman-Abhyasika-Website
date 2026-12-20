import { Link } from 'react-router-dom';
import Logo from './Logo';
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YoutubeIcon } from './Icons';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';
import { waLink } from '../lib/links';

export default function Footer() {
  const { t } = useI18n();
  const social = [
    { href: waLink(), label: 'WhatsApp', Icon: WhatsAppIcon },
    { href: SITE.social.youtube, label: 'YouTube', Icon: YoutubeIcon },
    { href: SITE.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: SITE.social.facebook, label: 'Facebook', Icon: FacebookIcon },
  ].filter((s) => s.href);
  return (
    <footer className="rounded-t-[2rem] bg-navy pb-24 pt-10 text-white/85 md:pb-6">
      <div className="container-x flex flex-col items-center justify-between gap-6 lg:flex-row">
        <Logo />
        <ul className="flex flex-wrap items-center justify-center text-sm">
          {[['home', '/'], ['about', '/#about'], ['facilities', '/#facilities'], ['halls', '/#halls'], ['fees', '/#fees'], ['gallery', '/#gallery'], ['contact', '/contact'], ['founder', '/#founder']].map(([k, to], n) => (
            <li key={k} className={n ? 'border-l border-white/25' : ''}><Link to={to} className="inline-flex min-h-[44px] items-center px-3 hover:text-white">{t(`nav.${k}`)}</Link></li>
          ))}
        </ul>
        <div className="flex gap-4">
          {social.map(({ href, label, Icon }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"><Icon width={24} height={24} /></a>
          ))}
        </div>
      </div>
      <div className="container-x mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-4 text-xs text-white/65 sm:flex-row">
        <span className="sm:flex-1" />
        <span>© {new Date().getFullYear()} {SITE.nameEn}. {t('footer.rights')}</span>
        <span className="text-center sm:flex-1 sm:text-right">
          Developed by{' '}
          <a
            href="https://www.sparrowitanddigitalsolutions.in"
            target="_blank"
            rel="noopener noreferrer"
            className="break-words font-semibold text-accent hover:underline"
          >
            www.sparrowitanddigitalsolutions.in
          </a>
        </span>
      </div>
    </footer>
  );
}
