import Seo from '../components/Seo';
import ContactSection from '../sections/ContactSection';

export default function Contact() {
  return (
    <main id="main" className="bg-mist">
      <Seo title="Contact | Navnirman Abhyasika, Malegaon" description="Call, WhatsApp or send an enquiry to Navnirman Abhyasika, Malegaon, Nashik." path="/contact" />
      <ContactSection />
    </main>
  );
}
