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
      <Seo
        title="Navnirman Abhyasika | Best Library & Top Abhyasika in Malegaon (24/7)"
        description="Navnirman Abhyasika is a top silent study library & abhyasika in Malegaon, Nashik. 24/7 open, 210 fixed desks, Dr. Ortho chairs, separate girls hall, MPSC/UPSC section, RO water, power backup & 3 branches in Soygaon. Fees from ₹600/month."
      />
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
