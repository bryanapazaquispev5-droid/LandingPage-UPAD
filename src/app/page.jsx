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
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '../lib/site';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'es',
      description: SITE_DESCRIPTION,
    },
    {
      '@type': 'Organization',
      name: 'Quantic Inc.',
      url: SITE_URL,
      email: 'hola@upad.app',
      sameAs: [
        'https://www.instagram.com/upad.tec/',
        'https://www.facebook.com/profile.php?id=61596945846244',
        'https://www.tiktok.com/@upad_tec',
        'https://www.youtube.com/@UPAD-TEC',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      headline: SITE_TITLE,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Android 7.0+',
      inLanguage: 'es',
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: {
        '@type': 'Organization',
        name: 'Quantic Inc.',
      },
      offers: [
        {
          '@type': 'Offer',
          name: 'Plan Free',
          price: '0',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          name: 'Plan Premium',
          price: '9.99',
          priceCurrency: 'USD',
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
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
