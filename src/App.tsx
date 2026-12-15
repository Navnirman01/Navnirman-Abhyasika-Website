import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import TopBar from './components/TopBar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import MobileBar from './components/MobileBar';
import Home from './pages/Home';
import { useI18n } from './i18n';

const Events = lazy(() => import('./pages/Events'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  const navigate = useNavigate();
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);
  useEffect(() => {
    // A page load or refresh always starts at the top (hero), even if the URL still has #section.
    if (first.current) {
      first.current = false;
      if (hash) navigate({ pathname, search: window.location.search }, { replace: true });
      window.scrollTo(0, 0);
      return;
    }
    if (hash) {
      const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { t } = useI18n();
  return (
    <>
      <a href="#main" className="sr-only z-[70] rounded bg-accent px-4 py-2 font-bold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t('skip')}</a>
      <ScrollManager />
      <TopBar />
      <Navbar />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<div id="main"><Home /></div>} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      <FloatingActions />
      <MobileBar />
    </>
  );
}
