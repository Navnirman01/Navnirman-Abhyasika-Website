import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import BranchCard from '../components/BranchCard';
import MapEmbed from '../components/MapEmbed';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';

export default function Branches() {
  const { t } = useI18n();
  const branch = SITE.branches[0];
  return (
    <section id="branches" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={t('sections.branches.eyebrow')}
          title={t('sections.branches.title')}
          text={t('sections.branches.text')}
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal>
            <BranchCard branch={branch} showMap={false} />
          </Reveal>
          <Reveal delay={0.1}>
            <MapEmbed branch={branch} className="h-80 lg:h-full lg:min-h-[300px]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
