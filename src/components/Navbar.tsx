import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Globe, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { useI18n } from '../i18n';
import { UI2 } from '../config/content';

const LINKS = [
  { key: 'home', to: '/', match: '' },
  { key: 'about', to: '/#about', match: '#about' },
  { key: 'facilities', to: '/#facilities', match: '#facilities' },
  { key: 'halls', to: '/#halls', match: '#halls' },
  { key: 'fees', to: '/#fees', match: '#fees' },
  { key: 'gallery', to: '/#gallery', match: '#gallery' },
  { key: 'contact', to: '/contact', match: '/contact' },
  { key: 'founder', to: '/#founder', match: '#founder' },
];

export default function Navbar() {
  const { t, l, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  useEffect(() => setOpen(false), [loc.pathname, loc.hash]);
  const active = (m: string) => (m.startsWith('/') ? loc.pathname === m : m === '' ? loc.pathname === '/' && !loc.hash : loc.pathname === '/' && loc.hash === m);

  return (
    <header className={`sticky top-0 z-50 border-b-[3px] border-transparent bg-white/95 backdrop-blur-xl transition-all duration-300 [border-image:linear-gradient(90deg,#E99A32,#3767C8,#159B68)_1] ${scrolled ? 'py-1.5 shadow-lg shadow-navy/10' : 'py-3 shadow-sm shadow-navy/5'}`}>
      <nav className="container-x flex items-center justify-between gap-4" aria-label="Main">
        <Logo light={false} compact={scrolled} />
        <ul className="hidden items-center gap-1 rounded-full bg-mist px-1.5 py-1 ring-1 ring-navy/5 xl:flex">
          {LINKS.map((k) => (
            <li key={k.key}>
              <Link to={k.to} aria-current={active(k.match) ? 'page' : undefined} className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${active(k.match) ? 'bg-gradient-to-r from-brand to-deep text-white shadow-md shadow-brand/30' : 'text-navy/80 hover:bg-white hover:text-brand hover:shadow-sm'}`}>
                {t(`nav.${k.key}`)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')} className="btn min-h-[40px] gap-1.5 whitespace-nowrap border border-brand/30 bg-brand/5 px-2.5 text-xs text-brand hover:bg-brand hover:text-white sm:min-h-[44px] sm:px-3.5 sm:text-sm" aria-label={lang === 'mr' ? 'Switch to English' : 'मराठी वर स्विच करा'}>
            <Globe size={15} className="hidden sm:block" aria-hidden="true" />{lang === 'mr' ? 'EN' : 'मराठी'}
          </button>
          <Link to="/contact" className="btn hidden whitespace-nowrap bg-gradient-to-r from-accent to-[#f2b04f] px-5 font-bold text-navy shadow-lg shadow-accent/40 transition hover:-translate-y-0.5 hover:shadow-xl sm:inline-flex">{l(UI2.enrollNow)} <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-white"><ArrowRight size={14} aria-hidden="true" /></span></Link>
          <button onClick={() => setOpen((o) => !o)} className="btn h-10 w-10 min-h-[40px] border border-navy/20 p-0 text-navy sm:h-11 sm:w-11 xl:hidden" aria-expanded={open} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="container-x mt-2.5 xl:hidden">
          <div className="card p-2.5 shadow-xl ring-1 ring-navy/5">
            <ul className="space-y-1">
              {LINKS.map((k) => (
                <li key={k.key}>
                  <Link to={k.to} className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold ${active(k.match) ? 'bg-navy text-white' : 'text-navy hover:bg-navy/5'}`}>{t(`nav.${k.key}`)}</Link>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-accent mt-2.5 w-full sm:hidden">{l(UI2.enrollNow)} <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      )}
    </header>
  );
}
