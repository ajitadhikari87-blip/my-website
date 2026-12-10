import React, { useState } from 'react';
import { 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ExternalLink, 
  ArrowRight, 
  Eye, 
  Users,
  BookOpen
} from 'lucide-react';
import { SCAM_EXAMPLES } from '../data/scamExamples';
import { getPersonaById } from '../data/personas';
import { EDUCATIONAL_ARTICLES } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { ImpactSurveyWidget } from '../components/ImpactSurveyWidget';
import { trackEvent } from '../services/analytics';
import { PageId, PersonaId } from '../types';

interface SpotScamPageProps {
  onNavigate: (page: PageId) => void;
  selectedPersona: PersonaId;
}

export const SpotScamPage: React.FC<SpotScamPageProps> = ({ onNavigate, selectedPersona }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'SMS' | 'Email' | 'Gaming' | 'Social' | 'Shopping' | 'Phone'>('All');
  const [selectedExampleId, setSelectedExampleId] = useState<string>(SCAM_EXAMPLES[0].id);

  const activePersona = getPersonaById(selectedPersona);
  const pageArticles = EDUCATIONAL_ARTICLES.filter((a) => a.pageId === 'spot-a-scam');

  // Filtered examples
  const filteredExamples = SCAM_EXAMPLES.filter((ex) => {
    const matchesCategory = activeCategory === 'All' || ex.channel === activeCategory;
    const matchesPersona = selectedPersona === 'all' || ex.targetAudience.includes(selectedPersona);
    return matchesCategory && matchesPersona;
  });

  const activeExample =
    filteredExamples.find((ex) => ex.id === selectedExampleId) ||
    filteredExamples[0] ||
    SCAM_EXAMPLES[0];

  const handleSelectExample = (id: string, title: string) => {
    setSelectedExampleId(id);
    trackEvent('scam_example_viewed', { example_id: id, example_title: title });
  };

  // Interactive Decision Guide state
  const [decisionStep, setDecisionStep] = useState<number>(1);
  const [decisionAnswers, setDecisionAnswers] = useState<{ [step: number]: boolean }>({});

  const handleDecisionAnswer = (step: number, isYes: boolean) => {
    setDecisionAnswers((prev) => ({ ...prev, [step]: isYes }));
    const next = step + 1;
    setDecisionStep(next);
    if (next >= 3) {
      trackEvent('decision_guide_completed', {
        unexpected: step === 1 ? isYes : decisionAnswers[1],
        requests_action: step === 2 ? isYes : decisionAnswers[2],
      });
    }
  };

  const resetDecisionGuide = () => {
    setDecisionStep(1);
    setDecisionAnswers({});
  };

  const warningSigns = [
    {
      title: 'Artificial Urgency & Panic',
      desc: 'Phrases like "Urgent action required within 2 hours", "Account suspended", or "Late penalty applies today". Designed to shut down critical thinking.',
      badge: 'High Threat',
    },
    {
      title: 'Unexpected Contact',
      desc: 'You never reached out to them. An unsolicited email, text, or phone call arrives claiming you have an unpaid bill or winning prize.',
      badge: 'Red Flag',
    },
    {
      title: 'Demanding Personal or Banking Info',
      desc: 'Asking for passwords, Medicare cards, passport numbers, PINs, or asking you to "verify" bank details through an email link.',
      badge: 'Never Share',
    },
    {
      title: 'Too Good to Be True',
      desc: 'Unrealistically cheap luxury items, free gaming skins, "guaranteed 40% crypto returns", or $300/day for clicking product reviews.',
      badge: 'Deception',
    },
    {
      title: 'Unusual Payment Methods',
      desc: 'Demanding payment by iTunes/Google Play gift cards, cryptocurrency, overseas transfers, or claiming you must pay to "upgrade PayID".',
      badge: 'Immediate Stop',
    },
    {
      title: 'Impersonation of Trusted Brands',
      desc: 'Mimicking official Australian organisations like myGov, ATO, Linkt, AusPost, Telstra, CommBank, or close family members.',
      badge: 'Spoofed Brand',
    },
  ];

  return (
    <div className="space-y-14 pb-16">
      
      {/* Light Header Banner */}
      <section className="bg-gradient-to-b from-teal-50/90 via-sky-50/50 to-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
            <Search className="w-4 h-4" />
            <span>Practical Scam Radar</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            How to Spot a Scam in Australia
          </h1>
          <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Scams are designed to exploit natural human emotions like urgency, fear, or excitement. Read our practical guides below, then inspect fictional scam examples.
          </p>

          {activePersona && (
            <div className="inline-flex items-center gap-2 bg-white border border-sky-200 text-sky-900 px-4 py-2 rounded-xl text-xs font-semibold shadow-2xs">
              <Users className="w-4 h-4 text-sky-700" />
              <span>
                Showing examples tailored for <strong>{activePersona.ageGroupLabel} ({activePersona.ageRange})</strong>
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Balanced Reading Guides Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
            <BookOpen className="w-4 h-4" />
            <span>Plain-English Reading Guides</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            How to Recognise Scam Tricks Before Clicking
          </h2>
        </div>

        <div className="space-y-6">
          {pageArticles.map((article, idx) => (
            <ArticleCard
              key={article.id}
              article={article}
              defaultExpanded={
                selectedPersona === 'alex'
                  ? article.id === 'psychology-of-gaming-scams'
                  : idx === 0
              }
            />
          ))}
        </div>
      </section>

      {/* 6 Key Warning Signs Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            The 6 Common Warning Signs
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            If a message or caller shows even one of these traits, pause and verify independently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {warningSigns.map((sign, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-teal-700">Sign 0{idx + 1}</span>
                  <span className="font-bold text-rose-700">{sign.badge}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{sign.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {sign.desc}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-teal-800 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-teal-700 flex-shrink-0" />
                <span>Pause &amp; independent verification required</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Fictional Examples Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50/70 rounded-3xl p-6 sm:p-10 border border-sky-200 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold mb-1">
                <Eye className="w-4 h-4" />
                <span>Interactive Red Flag Inspector</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Fictional Scam Examples Gallery
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl mt-1">
                Select an example below to inspect its warning signs. All examples are <strong>100% fictional</strong> for educational use.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-sky-200">
              {(['All', 'SMS', 'Email', 'Gaming', 'Social', 'Shopping', 'Phone'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    activeCategory === cat
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-700 hover:bg-sky-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredExamples.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700">
                No fictional examples in the &quot;{activeCategory}&quot; category match the selected age group filter.
              </p>
              <button
                onClick={() => setActiveCategory('All')}
                className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800"
              >
                Show All Channels
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              <div className="lg:col-span-5 space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
                {filteredExamples.map((item) => {
                  const isCurrent = activeExample.id === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectExample(item.id, item.title)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                        isCurrent
                          ? 'bg-white border-teal-600 shadow-sm'
                          : 'bg-white/80 border-slate-200 hover:bg-white hover:border-teal-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs mb-1">
                        <span className="font-bold text-teal-800">{item.channel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-rose-700">Fictional Example</span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                        {item.scenario}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-teal-300 p-6 shadow-sm space-y-6">
                
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <span className="text-xs font-bold text-teal-700 block">
                      Channel: {activeExample.channel} · Fictional Educational Example
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
                      {activeExample.title}
                    </h3>
                  </div>
                </div>

                <div className="bg-slate-50 text-slate-900 p-4 sm:p-5 rounded-xl text-sm border border-slate-300 space-y-2">
                  <div className="text-slate-600 text-xs pb-2 border-b border-slate-200 flex flex-wrap justify-between gap-2">
                    <span><strong>From:</strong> {activeExample.sender}</span>
                    <span className="text-rose-700 font-bold">Simulated Scam Message</span>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed text-slate-800 font-mono text-xs sm:text-sm">
                    {activeExample.content}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-rose-800 mb-2.5 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    Key Warning Signs in This Example
                  </h4>
                  <ul className="space-y-2">
                    {activeExample.redFlags.map((flag, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-slate-800 bg-rose-50/70 border border-rose-200 p-3 rounded-xl flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-900 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-1.5">
                  <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    The Safe Action to Take
                  </h4>
                  <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
                    {activeExample.safeAction}
                  </p>
                </div>

                <div className="text-xs text-slate-600 pt-2 border-t border-slate-100 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                  <p>
                    <strong className="text-slate-800">Official Australian Advice:</strong> {activeExample.officialAdvice}
                  </p>
                </div>

              </div>

            </div>
          )}
        </div>
      </section>

      {/* "Pause. Check. Protect." Interactive Decision Guide Tool */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-2xs space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold text-teal-700">
              Interactive Decision Helper
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              &quot;Pause. Check. Protect.&quot; Decision Guide
            </h2>
            <p className="text-sm text-slate-600">
              Wondering how to handle an unexpected message you received? Follow these 2 quick checks.
            </p>
          </div>

          <div className="bg-sky-50/50 border border-sky-200 rounded-2xl p-6">
            {decisionStep === 1 && (
              <div className="space-y-4">
                <span className="text-xs font-bold text-teal-800">
                  Step 1 of 2 · Initiation Check
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Did this contact (text, email, DM, or phone call) reach you unexpectedly?
                </h3>
                <p className="text-sm text-slate-600">
                  You did not start the conversation, ask for a password reset, or request a callback right now.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => handleDecisionAnswer(1, true)}
                    className="flex-1 py-3 px-4 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm rounded-xl transition-colors"
                  >
                    Yes, it arrived out of the blue
                  </button>
                  <button
                    onClick={() => handleDecisionAnswer(1, false)}
                    className="flex-1 py-3 px-4 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
                  >
                    No, I specifically requested it
                  </button>
                </div>
              </div>
            )}

            {decisionStep === 2 && (
              <div className="space-y-4">
                <span className="text-xs font-bold text-teal-800">
                  Step 2 of 2 · Request Inspection
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Does the message or caller urge you to click a link, send money, or give remote access?
                </h3>
                <p className="text-sm text-slate-600">
                  Examples: paying an overdue fee, claiming a tax refund, sharing a 2FA code, or installing AnyDesk/TeamViewer.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => handleDecisionAnswer(2, true)}
                    className="flex-1 py-3 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl transition-colors"
                  >
                    Yes, it asks for payment, info, or access
                  </button>
                  <button
                    onClick={() => handleDecisionAnswer(2, false)}
                    className="flex-1 py-3 px-4 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
                  >
                    No, it is purely informational
                  </button>
                </div>
              </div>
            )}

            {decisionStep >= 3 && (
              <div className="space-y-5">
                {decisionAnswers[1] && decisionAnswers[2] ? (
                  <div className="bg-rose-50 border border-rose-300 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-rose-900 font-extrabold text-lg">
                      <AlertTriangle className="w-6 h-6 text-rose-600 flex-shrink-0" />
                      <span>High Risk of Scam — Do Not Engage</span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      Unexpected contact combined with payment pressure or a web link is the classic pattern of cyber scams.
                    </p>
                    <div className="bg-white p-4 rounded-xl border border-rose-200 space-y-2 text-xs sm:text-sm">
                      <h4 className="font-bold text-slate-900">Safe Next Steps:</h4>
                      <ul className="list-disc list-inside space-y-1 text-slate-700">
                        <li>Do not click any links or download attachments.</li>
                        <li>Do not reply to the text or email.</li>
                        <li>If it claims to be your bank or road toll, open their official app yourself or call the number on your card/bill.</li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="bg-teal-50 border border-teal-300 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-teal-900 font-extrabold text-lg">
                      <CheckCircle2 className="w-6 h-6 text-teal-700 flex-shrink-0" />
                      <span>Still Verify Independently</span>
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      Even if a message looks routine, never share passwords or two-factor codes. Always check via an official app or website if unsure.
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={resetDecisionGuide}
                    className="py-2.5 px-4 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-colors"
                  >
                    Restart Decision Guide
                  </button>
                  <button
                    onClick={() => onNavigate('get-help')}
                    className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors ml-auto flex items-center gap-1.5"
                  >
                    <span>View Australian Reporting Steps</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Customer Impact Check */}
      <ImpactSurveyWidget pageId="spot-a-scam" pageLabel="Spot a Scam" />

      {/* Official Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <p className="text-xs text-slate-600 font-semibold">
          For real-time official Australian scam alerts and data, visit:
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs font-bold">
          <a
            href="https://www.scamwatch.gov.au/types-of-scams"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-teal-700 hover:underline"
          >
            Scamwatch Types of Scams Directory <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://www.cyber.gov.au/protect-yourself/resources"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-teal-700 hover:underline"
          >
            ASD Cyber Security Guides <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

    </div>
  );
};
