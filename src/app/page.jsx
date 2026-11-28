import PlayfulBackground from '../components/PlayfulBackground';
import Header from '../components/Header';
import Hero from '../components/Hero';
import StorytellingSection from '../components/StorytellingSection';
import HowItWorks from '../components/HowItWorks';
import DifferentiatorsSection from '../components/DifferentiatorsSection';
import Features from '../components/Features';
import ModelsSection from '../components/ModelsSection';
import PricingSection from '../components/PricingSection';
import ScientificBacking from '../components/ScientificBacking';
import TeamSection from '../components/TeamSection';
import CollaboratorsSection from '../components/CollaboratorsSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <PlayfulBackground />
      <Header />
      <main>
        <Hero />
        <StorytellingSection />
        <HowItWorks />
        <DifferentiatorsSection />
        <Features />
        <ModelsSection />
        <PricingSection />
        <ScientificBacking />
        <TeamSection />
        <CollaboratorsSection />
      </main>
      <Footer />
    </>
  );
}
