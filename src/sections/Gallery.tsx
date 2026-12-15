import SectionHeading from '../components/SectionHeading';
import GalleryGrid from '../components/GalleryGrid';
import { useI18n } from '../i18n';
import { GALLERY } from '../config/content';

export default function Gallery() {
  const { t } = useI18n();
  return (
    <section id="gallery" className="section bg-white">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.gallery.eyebrow')} title={t('sections.gallery.title')} />
        <GalleryGrid images={GALLERY} />
      </div>
    </section>
  );
}
