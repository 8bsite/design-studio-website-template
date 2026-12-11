import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Hero from '@/components/sections/Hero';
import Statement from '@/components/sections/Statement';
import Work from '@/components/sections/Work';
import Again from '@/components/sections/Again';
import Capabilities from '@/components/sections/Capabilities';
import Method from '@/components/sections/Method';
import Studio from '@/components/sections/Studio';
import Journal from '@/components/sections/Journal';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Hero />
        <Statement />
        <Work />
        <Again />
        <Capabilities />
        <Method />
        <Studio />
        <Journal />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
