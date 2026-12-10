import React, { useState } from 'react';
import { 
  Lock, 
  Download, 
  Printer, 
  CheckSquare, 
  Square, 
  KeyRound, 
  Smartphone, 
  RefreshCw, 
  Database, 
  EyeOff, 
  CreditCard, 
  ExternalLink, 
  Filter,
  Users,
  BookOpen
} from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/checklistData';
import { getPersonaById } from '../data/personas';
import { EDUCATIONAL_ARTICLES } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { ImpactSurveyWidget } from '../components/ImpactSurveyWidget';
import { trackEvent } from '../services/analytics';
import { PageId, PersonaId } from '../types';

interface SecureAccountsPageProps {
  onNavigate: (page: PageId) => void;
  selectedPersona: PersonaId;
}

export const SecureAccountsPage: React.FC<SecureAccountsPageProps> = ({ selectedPersona }) => {
  const [checkedItems, setCheckedItems] = useState<{ [id: string]: boolean }>({});
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const activePersona = getPersonaById(selectedPersona);
  const pageArticles = EDUCATIONAL_ARTICLES.filter((a) => a.pageId === 'secure-accounts');

  const toggleCheck = (id: string, title: string) => {
    setCheckedItems((prev) => {
      const nextVal = !prev[id];
      trackEvent('checklist_item_toggled', { item_id: id, item_title: title, checked: nextVal });
      return { ...prev, [id]: nextVal };
    });
  };

  const filteredChecklist = CHECKLIST_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesPersona = selectedPersona === 'all' || item.personaRelevance.includes(selectedPersona);
    return matchesCategory && matchesPersona;
  });

  const totalItems = CHECKLIST_ITEMS.length;
  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalItems) * 100);

  const handlePrint = () => {
    trackEvent('checklist_printed', { completed_count: completedCount });
    window.print();
  };

  const handleDownload = () => {
    trackEvent('checklist_downloaded', { completed_count: completedCount });
    let content = `CYBERSAFE COMMUNITY - FAMILY CYBER SAFETY CHECKLIST\n`;
    content += `Campaign slogan: "Know how to avoid scams; develop safe online practices."\n`;
    content += `Date: ${new Date().toLocaleDateString('en-AU')}\n`;
    content += `Official advice aligned with Australian Signals Directorate (ASD) & Scamwatch.\n\n`;

    CHECKLIST_ITEMS.forEach((item, idx) => {
      const isDone = checkedItems[item.id] ? '[COMPLETED]' : '[ ]';
      content += `${idx + 1}. ${isDone} ${item.title} (${item.category} - ${item.importance})\n`;
      content += `   Est. time: ${item.timeEstimate}\n`;
      content += `   Details: ${item.description}\n\n`;
    });

    content += `Need urgent help? Call IDCARE on 1800 595 160 or ReportCyber on 1300 CYBER1.\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Family-Cyber-Safety-Checklist-AU.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-14 pb-16 print-container">
      
      {/* Printable Title Header */}
      <div className="hidden print:block text-black p-6 border-b-2 border-black space-y-2">
        <h1 className="text-2xl font-bold">Cybersafe Community — Family Cyber Safety Checklist</h1>
        <p className="text-sm">“Know how to avoid scams; develop safe online practices.”</p>
        <p className="text-xs">Date printed: {new Date().toLocaleDateString('en-AU')} • Educational resource</p>
      </div>

      {/* Light Hero Header */}
      <section className="no-print bg-gradient-to-b from-sky-50 via-cyan-50/60 to-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-sky-800 text-xs font-bold">
            <Lock className="w-4 h-4" />
            <span>Account Security &amp; Prevention</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            How to Turn on MFA &amp; Secure Your Accounts
          </h1>
          <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Most online account takeovers can be stopped with simple daily habits. Read our plain-English explanation below, then work through the family checklist.
          </p>

          {activePersona && (
            <div className="inline-flex items-center gap-2 bg-white border border-sky-200 text-sky-900 px-4 py-2 rounded-xl text-xs font-semibold shadow-2xs">
              <Users className="w-4 h-4 text-sky-700" />
              <span>
                Checklist highlighted for <strong>{activePersona.ageGroupLabel} ({activePersona.ageRange})</strong>
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Article Balancing Tools */}
      <section className="no-print max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
            <BookOpen className="w-4 h-4" />
            <span>Plain-English Reading Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Why Everyday Account Habits Matter
          </h2>
        </div>
        {pageArticles.map((article) => (
          <ArticleCard key={article.id} article={article} defaultExpanded={true} />
        ))}
      </section>

      {/* Plain-English Action Guides */}
      <section className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            6 Essential Security Habits in Plain English
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            No confusing jargon. Here is what each safety step does and how to set it up.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">1. Multi-Factor Authentication (MFA)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>What it is:</strong> A digital double lock. Even if a scammer steals your password, they cannot log in without the temporary code on your phone.
            </p>
            <div className="text-xs bg-sky-50/70 p-3 rounded-xl border border-sky-200 text-slate-700">
              <strong className="block text-slate-900 mb-0.5">How to turn it on:</strong>
              Go to Account Settings &gt; Security &gt; Turn on 2-Step Verification on your email, myGov, and bank app.
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">2. Four-Word Passphrases</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Why it works:</strong> Short passwords take seconds to crack. Four random words like <code className="bg-slate-100 px-1.5 py-0.5 rounded text-teal-800 font-mono font-bold">kangaroo-solar-teapot-ocean</code> are easy to remember and very strong.
            </p>
            <div className="text-xs bg-sky-50/70 p-3 rounded-xl border border-sky-200 text-slate-700">
              <strong className="block text-slate-900 mb-0.5">Australian standard:</strong>
              ASD recommends at least 14 characters using 4 random unrelated words.
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">3. Automatic Updates</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Why it matters:</strong> Phone and computer updates fix security gaps before criminals can use them.
            </p>
            <div className="text-xs bg-sky-50/70 p-3 rounded-xl border border-sky-200 text-slate-700">
              <strong className="block text-slate-900 mb-0.5">Quick action:</strong>
              Turn on &quot;Automatic Updates&quot; in your phone, tablet, and computer settings.
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">4. Safe Online Shopping</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Buyer protection:</strong> Pay using PayPal, Apple Pay, or credit cards rather than direct bank deposits so you have dispute protection.
            </p>
            <div className="text-xs bg-sky-50/70 p-3 rounded-xl border border-sky-200 text-slate-700">
              <strong className="block text-slate-900 mb-0.5">Website check:</strong>
              Look for verified .com.au addresses, real contact info, and independent reviews.
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">5. 3-2-1 Backup Strategy</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Protect memories:</strong> Keep 3 copies of important photos and files: 2 on different media (e.g. cloud + USB drive), and 1 kept separate.
            </p>
            <div className="text-xs bg-sky-50/70 p-3 rounded-xl border border-sky-200 text-slate-700">
              <strong className="block text-slate-900 mb-0.5">Peace of mind:</strong>
              If a device breaks or gets locked, your photos and documents remain safe.
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center">
              <EyeOff className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">6. Social Privacy Lock</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Stop data scraping:</strong> Scammers look at public birthdays, pet names, and schools to guess security questions. Set profiles to &quot;Friends Only&quot;.
            </p>
            <div className="text-xs bg-sky-50/70 p-3 rounded-xl border border-sky-200 text-slate-700">
              <strong className="block text-slate-900 mb-0.5">Youth tip (12–17):</strong>
              Review Discord, TikTok, and Instagram privacy settings together as a family.
            </div>
          </div>
        </div>
      </section>

      {/* Downloadable / Printable Family Cyber Safety Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-teal-300 p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-bold text-teal-700 mb-1">
                Printable Household Resource
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Family Cyber Safety Checklist
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Tick off these steps together. Your progress stays 100% private in your browser.
              </p>
            </div>

            <div className="no-print flex items-center gap-2 flex-wrap">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm transition-colors"
              >
                <Printer className="w-4 h-4 text-slate-700" />
                <span>Print Checklist</span>
              </button>
              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download (.txt)</span>
              </button>
            </div>
          </div>

          <div className="no-print bg-teal-50/60 p-4 rounded-2xl border border-teal-200 space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
              <span className="text-slate-800">Household Security Readiness:</span>
              <span className="text-teal-800 font-mono tabular-nums">{completedCount} of {totalItems} completed ({progressPercent}%)</span>
            </div>
            <div className="w-full bg-white border border-teal-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-teal-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {completedCount === totalItems && (
              <p className="text-xs font-bold text-emerald-800 text-center pt-1">
                Great effort! Your household has completed all core cyber safety checks.
              </p>
            )}
          </div>

          <div className="no-print flex items-center gap-2 flex-wrap text-xs">
            <span className="text-slate-600 font-bold flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter by topic:
            </span>
            {(['All', 'Accounts & Passwords', 'Device & Software', 'Family & Sharing', 'Money & Shopping'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredChecklist.map((item) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id, item.title)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                    isChecked
                      ? 'bg-teal-50/70 border-teal-400'
                      : 'bg-white border-slate-200 hover:border-teal-300'
                  }`}
                >
                  <button
                    type="button"
                    className="mt-0.5 text-teal-700 focus:outline-none flex-shrink-0"
                    aria-label={isChecked ? `Unmark ${item.title}` : `Mark ${item.title}`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-6 h-6 text-teal-700" />
                    ) : (
                      <Square className="w-6 h-6 text-slate-400" />
                    )}
                  </button>

                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className={`text-sm sm:text-base font-bold ${
                        isChecked ? 'text-teal-950 line-through decoration-teal-600' : 'text-slate-900'
                      }`}>
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="font-medium tabular-nums">{item.timeEstimate}</span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-bold ${
                          item.importance === 'Essential' ? 'text-rose-700' : 'text-sky-700'
                        }`}>
                          {item.importance}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customer Impact Check */}
      <div className="no-print">
        <ImpactSurveyWidget pageId="secure-accounts" pageLabel="Secure Your Accounts" />
      </div>

      {/* Official Links */}
      <section className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <p className="text-xs text-slate-600 font-semibold">
          Official Australian security standards and technical guides:
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs font-bold">
          <a
            href="https://www.cyber.gov.au/protect-yourself/securing-your-accounts/multi-factor-authentication"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-teal-700 hover:underline"
          >
            ASD Guide to Multi-Factor Authentication <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://my.gov.au/en/about/help/mygov-website/sign-in-to-mygov/passkeys"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-teal-700 hover:underline"
          >
            myGov Passkeys &amp; Security Codes <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

    </div>
  );
};
