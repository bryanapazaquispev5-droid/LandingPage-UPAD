import React, { useState, useEffect } from 'react';

// ── Shared / global ──────────────────────────────────────────────────
import PlayfulBackground  from './components/PlayfulBackground';
import Header             from './components/Header';

// ── Landing sections (in page order) ─────────────────────────────────
import Hero                    from './components/Hero';
import StorytellingSection     from './components/StorytellingSection';
import HowItWorks              from './components/HowItWorks';
import DifferentiatorsSection  from './components/DifferentiatorsSection';
import Features                from './components/Features';
import ModelsSection           from './components/ModelsSection';
import TutorialsSection        from './components/TutorialsSection';
import PricingSection          from './components/PricingSection';
import ScientificBacking       from './components/ScientificBacking';
import PresaleForm             from './components/PresaleForm';
import TeamSection             from './components/TeamSection';
import CollaboratorsSection    from './components/CollaboratorsSection';
import Footer                  from './components/Footer';

// ── Portal Section ───────────────────────────────────────────────────
import UserPortal              from './components/UserPortal';

function App() {
  const [view, setView] = useState(() => {
    if (window.location.pathname.startsWith('/portal')) return 'portal';
    return localStorage.getItem('upad_current_view') || 'landing';
  });

  // Sync state to URL and localStorage
  useEffect(() => {
    localStorage.setItem('upad_current_view', view);
    
    const targetPath = view === 'portal' ? '/portal' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo(0, 0);
  }, [view]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname.startsWith('/portal')) {
        setView('portal');
      } else {
        setView('landing');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <>
      {/* Floating decorative balls — fixed behind every section */}
      <PlayfulBackground />

      {/* Sticky navigation */}
      <Header view={view} onViewChange={setView} />

      {view === 'portal' ? (
        <UserPortal onViewChange={setView} />
      ) : (
        <main>
          {/* 1. Hero with image carousel */}
          <Hero />

          {/* 2. Storytelling / Origin story */}
          <StorytellingSection />

          {/* 3. How the ecosystem works */}
          <HowItWorks />

          {/* 4. Key differentiators vs competition */}
          <DifferentiatorsSection />

          {/* 5. Physical features of the case */}
          <Features />

          {/* 6. Product model gallery */}
          <ModelsSection />

          {/* 7. Video tutorials */}
          <TutorialsSection />

          {/* 8. Pricing plans */}
          <PricingSection />

          {/* 9. Scientific backing */}
          <ScientificBacking />

          {/* 10. Pre-sale + Survey multi-step form */}
          <PresaleForm />

          {/* 11. Team QUANTIC */}
          <TeamSection />

          {/* 12. Collaborators: Tecsup & FabLab */}
          <CollaboratorsSection />
        </main>
      )}

      <Footer onViewChange={setView} />
    </>
  );
}

export default App;
