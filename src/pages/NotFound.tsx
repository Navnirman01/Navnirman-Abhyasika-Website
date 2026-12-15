import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <main id="main" className="mesh flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center text-white">
      <p className="font-serif text-7xl font-bold text-accent">404</p>
      <h1 className="text-2xl font-bold">{t('notFound.title')}</h1>
      <Link to="/" className="btn-accent">{t('notFound.back')}</Link>
    </main>
  );
}
