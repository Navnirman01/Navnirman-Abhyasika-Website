import { Mail, MapPin, Phone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { WhatsAppIcon } from '../components/Icons';
import MapEmbed from '../components/MapEmbed';
import { useI18n } from '../i18n';
import { SITE } from '../config/siteConfig';
import { mailHref, telHref, waLink } from '../lib/links';

export default function ContactSection() {
  const { t } = useI18n();
  const card = 'card flex min-h-[64px] items-center gap-4 p-4 transition hover:-translate-y-0.5';
  return (
    <section id="contact" className="section bg-mist">
      <div className="container-x">
        <SectionHeading eyebrow={t('sections.contact.eyebrow')} title={t('sections.contact.title')} text={t('sections.contact.text')} />
        <div className="grid gap-8 lg:grid-cols-2">
          <ContactForm />
          <div className="space-y-4">
            <a href={telHref} className={card}><span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white"><Phone size={20} aria-hidden="true" /></span><span><b className="block">{t('call')}</b>{SITE.phoneDisplay}</span></a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={card}><span className="flex h-11 w-11 items-center justify-center rounded-full bg-leaf text-white"><WhatsAppIcon width={22} height={22} /></span><span><b className="block">WhatsApp</b>{SITE.phoneDisplay}</span></a>
            <a href={mailHref} className={card}><span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-navy"><Mail size={20} aria-hidden="true" /></span><span className="break-all"><b className="block">Email</b>{SITE.email}</span></a>
            {SITE.branches.map((b) => (
              <div key={b.id} className={card}><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-white"><MapPin size={20} aria-hidden="true" /></span><span><b className="block">{b.name}</b><span className="text-sm text-navy/70">{b.address}</span></span></div>
            ))}
            <MapEmbed branch={SITE.branches[0]} className="h-64" />
          </div>
        </div>
      </div>
    </section>
  );
}
