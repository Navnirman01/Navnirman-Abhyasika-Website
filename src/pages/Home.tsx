import Seo from '../components/Seo';
import Hero from '../components/Hero';
import FeatureStrip from '../components/FeatureStrip';
import WhyRow from '../sections/WhyRow';
import About from '../sections/About';
import Founder from '../sections/Founder';
import Facilities from '../sections/Facilities';
import Halls from '../sections/Halls';
import Plans from '../sections/Plans';
import Branches from '../sections/Branches';
import Gallery from '../sections/Gallery';
import BottomRow from '../sections/BottomRow';
import FAQ from '../sections/FAQ';
import ContactSection from '../sections/ContactSection';

export default function Home() {
  return (
    <>
      <Seo title="नवनिर्माण अभ्यासिका | Navnirman Abhyasika – Study Library in Malegaon, Nashik" description="Silent study library in Malegaon, Nashik for MPSC, UPSC, Police Bharti, Banking, Railway, NEET, JEE and college students. 210 desks, separate girls hall, 3 branches." />
      <div className="bg-gradient-to-b from-white via-[#f1f5fc] to-[#f5f7fc]">
        <Hero />
        <FeatureStrip />
      </div>
      <WhyRow />
      <About />
      <Facilities />
      <Halls />
      <Plans />
      <Branches />
      <Gallery />
      <FAQ />
      <ContactSection />
      <Founder />
      <BottomRow />
    </>
  );
}
