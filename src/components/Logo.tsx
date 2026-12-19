import { Link } from 'react-router-dom';
import { SITE } from '../config/siteConfig';

export default function Logo({ light = true, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label={`${SITE.nameEn} – home`}>
      <img src="/logo.svg" width={compact ? 36 : 44} height={compact ? 36 : 44} alt="" className="h-9 w-9 shrink-0 transition-all sm:h-11 sm:w-11" />
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-mr text-base font-extrabold sm:text-xl ${light ? 'text-white' : 'text-navy'}`}>{SITE.nameMr}</span>
        <span className={`block truncate text-[10px] font-medium sm:text-[12px] ${light ? 'text-white/70' : 'text-navy/60'}`}>{SITE.tagline}</span>
      </span>
    </Link>
  );
}
