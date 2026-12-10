import React, { useState, useEffect } from 'react';
import { PageId, PersonaId } from './types';
import { EmergencyBanner } from './components/EmergencyBanner';
import { AccessibilityBar } from './components/AccessibilityBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AiNavigatorModal } from './components/AiNavigatorModal';
import { HomePage } from './pages/HomePage';
import { SpotScamPage } from './pages/SpotScamPage';
import { SecureAccountsPage } from './pages/SecureAccountsPage';
import { LearnPracticePage } from './pages/LearnPracticePage';
import { GetHelpPage } from './pages/GetHelpPage';
import { AboutPrivacyPage } from './pages/AboutPrivacyPage';
import {
  PAGE_ROUTES,
  buildHashUrl,
  getPageFromHash,
  getPersonaFromHash,
  recordPageView,
  trackEvent,
} from './services/analytics';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [selectedPersona, setSelectedPersona] = useState<PersonaId>(
    () => getPersonaFromHash() || 'all'
  );
  const [isAiGuideOpen, setIsAiGuideOpen] = useState<boolean>(false);

  // Sync root HTML font-size so Tailwind rem typography scales cleanly for A / A+ / A++
  useEffect(() => {
    const rootSize = fontSize === 'large' ? '18px' : fontSize === 'xlarge' ? '20px' : '16px';
    document.documentElement.style.fontSize = rootSize;
  }, [fontSize]);

  // Listen for browser Back/Forward navigation on URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      const nextPersona = getPersonaFromHash();
      setCurrentPage(nextPage);
      if (nextPersona) {
        setSelectedPersona(nextPersona);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Ensure URL hash reflects current page and age group, update SEO meta tags, and record page view
  useEffect(() => {
    const targetHash = buildHashUrl(currentPage, selectedPersona);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }

    const route = PAGE_ROUTES[currentPage];
    document.title = route.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', route.description);
    }

    recordPageView(currentPage, selectedPersona);
  }, [currentPage, selectedPersona]);

  const handleNavigate = (page: PageId) => {
    const targetHash = buildHashUrl(page, selectedPersona);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPersona = (persona: PersonaId) => {
    setSelectedPersona(persona);
    trackEvent('age_group_selected', { age_group: persona, current_page: currentPage });
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors ${highContrast ? 'high-contrast bg-white text-slate-950' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* 1. Light Emergency Banner */}
      <EmergencyBanner onNavigate={handleNavigate} />

      {/* 2. Light Age-Group Selector & Readability Controls */}
      <AccessibilityBar
        fontSize={fontSize}
        setFontSize={setFontSize}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        selectedPersona={selectedPersona}
        setSelectedPersona={handleSelectPersona}
        onOpenAiGuide={() => setIsAiGuideOpen(true)}
      />

      {/* 3. Sticky Responsive Header + Age-Group Recommended Tab Strip & Page URL Breadcrumb */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        selectedPersona={selectedPersona}
        setSelectedPersona={handleSelectPersona}
      />

      {/* 4. Active Main Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenAiGuide={() => setIsAiGuideOpen(true)}
            selectedPersona={selectedPersona}
            setSelectedPersona={handleSelectPersona}
          />
        )}
        {currentPage === 'spot-a-scam' && (
          <SpotScamPage
            onNavigate={handleNavigate}
            selectedPersona={selectedPersona}
          />
        )}
        {currentPage === 'secure-accounts' && (
          <SecureAccountsPage
            onNavigate={handleNavigate}
            selectedPersona={selectedPersona}
          />
        )}
        {currentPage === 'learn-practice' && (
          <LearnPracticePage
            onNavigate={handleNavigate}
            selectedPersona={selectedPersona}
          />
        )}
        {currentPage === 'get-help' && (
          <GetHelpPage
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'about-privacy' && (
          <AboutPrivacyPage
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* 5. Light Accessible Footer with Hotlines & Flinders University Disclaimer */}
      <Footer onNavigate={handleNavigate} />

      {/* 6. AI Pathway Navigator Modal */}
      <AiNavigatorModal
        isOpen={isAiGuideOpen}
        onClose={() => setIsAiGuideOpen(false)}
        onNavigate={handleNavigate}
      />

    </div>
  );
}
