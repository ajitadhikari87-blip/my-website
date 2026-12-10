import React, { useState } from 'react';
import { Shield, Menu, X, AlertOctagon, Compass, ArrowRight, Check, ChevronRight } from 'lucide-react';
import { PageId, PersonaId } from '../types';
import { getPersonaById } from '../data/personas';
import { PAGE_ROUTES, buildHashUrl } from '../services/analytics';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  selectedPersona: PersonaId;
  setSelectedPersona: (p: PersonaId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  selectedPersona,
  setSelectedPersona,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activePersona = getPersonaById(selectedPersona);
  const recommendedPageIds = activePersona?.recommendedPages || [];
  const currentRoute = PAGE_ROUTES[currentPage];

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'spot-a-scam', label: 'Spot a Scam' },
    { id: 'secure-accounts', label: 'Secure Accounts' },
    { id: 'learn-practice', label: 'Learn & Practice' },
    { id: 'about-privacy', label: 'About & Privacy' },
  ];

  const handleLinkClick = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 gap-4 lg:gap-8">
            
            {/* Zone 1: Clean Single-Line Brand Wordmark */}
            <a
              href={buildHashUrl('home', selectedPersona)}
              onClick={(e) => handleLinkClick(e, 'home')}
              className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-lg p-1 whitespace-nowrap shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-2xs flex-shrink-0">
                <Shield className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
                Cybersafe Community
              </span>
            </a>

            {/* Zone 2: Clean Single-Line Navigation Tabs with Real Hash URLs & Age-Group Highlighting */}
            <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                const isRecommended = recommendedPageIds.includes(link.id);

                return (
                  <a
                    key={link.id}
                    href={buildHashUrl(link.id, selectedPersona)}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'text-teal-800 bg-teal-50 border border-teal-200 font-bold'
                        : isRecommended
                        ? 'text-sky-900 bg-sky-50/90 border border-sky-200 hover:bg-sky-100'
                        : 'text-slate-700 hover:text-teal-800 hover:bg-slate-100 border border-transparent'
                    }`}
                    title={
                      isRecommended && activePersona
                        ? `Recommended tab for ${activePersona.ageGroupLabel} (${activePersona.ageRange})`
                        : undefined
                    }
                  >
                    <span>{link.label}</span>
                    {isRecommended && !isActive && (
                      <span className="text-[10px] font-bold text-sky-700 bg-white border border-sky-200 px-1.5 py-0.5 rounded">
                        For you
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Prominent Primary Action (Get Help & Report) + Mobile Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={buildHashUrl('get-help', selectedPersona)}
                onClick={(e) => handleLinkClick(e, 'get-help')}
                aria-current={currentPage === 'get-help' ? 'page' : undefined}
                className={`px-3.5 sm:px-4 py-2 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 shadow-2xs ${
                  currentPage === 'get-help'
                    ? 'bg-rose-700 text-white ring-2 ring-rose-300'
                    : 'bg-rose-600 hover:bg-rose-700 text-white'
                }`}
              >
                <AlertOctagon className="w-4 h-4" />
                <span>Get Help &amp; Report</span>
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 shadow-lg space-y-2">
            <div className="text-xs font-bold text-slate-500 px-2 pb-1">
              Choose a Page {activePersona ? `· Highlighted for ${activePersona.ageGroupLabel}` : ''}
            </div>
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              const isRecommended = recommendedPageIds.includes(link.id);

              return (
                <a
                  key={link.id}
                  href={buildHashUrl(link.id, selectedPersona)}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between border ${
                    isActive
                      ? 'bg-teal-50 text-teal-900 border-teal-300 font-bold'
                      : isRecommended
                      ? 'bg-sky-50 text-sky-900 border-sky-200'
                      : 'bg-white text-slate-800 border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isActive && <Check className="w-4 h-4 text-teal-700" />}
                    {link.label}
                  </span>
                  {isRecommended && (
                    <span className="text-xs font-bold text-sky-800 bg-white border border-sky-200 px-2 py-0.5 rounded-md">
                      Best for {activePersona?.ageRange}
                    </span>
                  )}
                </a>
              );
            })}

            <a
              href={buildHashUrl('get-help', selectedPersona)}
              onClick={(e) => handleLinkClick(e, 'get-help')}
              className="w-full text-left px-4 py-3 rounded-xl font-bold text-base flex items-center justify-between bg-rose-600 text-white"
            >
              <span className="flex items-center gap-2">
                <AlertOctagon className="w-5 h-5" />
                Get Help &amp; Report
              </span>
              <span className="text-xs font-semibold text-rose-100">Urgent Steps</span>
            </a>
          </div>
        )}
      </header>

      {/* Age-Group Recommended Tab Strip + Clear Current Page URL Indicator */}
      <div className="age-guide-bar bg-teal-50/80 border-b border-teal-200/80 px-4 py-2.5">
        <div className="max-w-7xl mx-auto space-y-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 text-xs">
            {activePersona ? (
              <>
                <div className="flex items-center gap-2 text-teal-950 font-semibold">
                  <Compass className="w-4 h-4 text-teal-700 flex-shrink-0" />
                  <span>
                    Recommended tabs for <strong>{activePersona.ageGroupLabel} ({activePersona.ageRange})</strong>:
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activePersona.recommendedTabs.map((tab, idx) => {
                    const isCurrent = currentPage === tab.pageId;
                    return (
                      <a
                        key={tab.pageId}
                        href={buildHashUrl(tab.pageId, selectedPersona)}
                        onClick={(e) => handleLinkClick(e, tab.pageId)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                          isCurrent
                            ? 'bg-teal-700 text-white shadow-2xs'
                            : 'bg-white hover:bg-teal-100 text-teal-900 border border-teal-200'
                        }`}
                      >
                        <span className="font-bold">{idx + 1}. {tab.label}</span>
                        <span className={isCurrent ? 'text-teal-100' : 'text-slate-500'}>
                          ({tab.reason})
                        </span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    );
                  })}
                  <button
                    onClick={() => setSelectedPersona('all')}
                    className="text-slate-600 hover:text-slate-900 underline font-medium px-2 py-1"
                  >
                    Show all ages
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-wrap items-center justify-between w-full gap-2">
                <div className="flex items-center gap-2 text-slate-700">
                  <Compass className="w-4 h-4 text-teal-700 flex-shrink-0" />
                  <span>
                    <strong>Not sure which tab to visit?</strong> Select an age group to highlight the best tabs for you:
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => setSelectedPersona('alex')}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-50 border border-teal-200 text-slate-800 font-semibold transition-colors whitespace-nowrap"
                  >
                    Teens (12–17)
                  </button>
                  <button
                    onClick={() => setSelectedPersona('priya')}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-50 border border-teal-200 text-slate-800 font-semibold transition-colors whitespace-nowrap"
                  >
                    Adults &amp; Parents (18–59)
                  </button>
                  <button
                    onClick={() => setSelectedPersona('margaret')}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-sky-50 border border-teal-200 text-slate-800 font-semibold transition-colors whitespace-nowrap"
                  >
                    Seniors (60+)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Breadcrumb & Page URL Location Indicator */}
          <nav
            aria-label="Current page location"
            className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-teal-200/70 text-[11px] text-slate-600"
          >
            <div className="flex items-center gap-1.5 font-medium">
              <a
                href={buildHashUrl('home', selectedPersona)}
                onClick={(e) => handleLinkClick(e, 'home')}
                className="hover:text-teal-800 hover:underline"
              >
                Cybersafe Community
              </a>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="font-bold text-teal-900">{currentRoute.label}</span>
              {activePersona && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-800 font-semibold">
                    Age Guide: {activePersona.ageGroupLabel} ({activePersona.ageRange})
                  </span>
                </>
              )}
            </div>
            <div className="font-mono text-slate-600">
              Page URL: <span className="text-teal-800 font-semibold">{buildHashUrl(currentPage, selectedPersona)}</span>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};
