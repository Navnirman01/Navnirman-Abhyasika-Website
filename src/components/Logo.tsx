import { Link } from 'react-router-dom';
import { SITE } from '../config/siteConfig';

export default function Logo({ light = true, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${SITE.nameEn} – home`}>
      <img src="/logo.svg" width={compact ? 38 : 48} height={compact ? 38 : 48} alt="" className="transition-all" />
      <span className="leading-tight">
        <span className={`block font-mr text-xl font-extrabold ${light ? 'text-white' : 'text-navy'}`}>{SITE.nameMr}</span>
        <span className={`block text-[12px] font-medium ${light ? 'text-white/70' : 'text-navy/60'}`}>{SITE.tagline}</span>
      </span>
    </Link>
  );
}
