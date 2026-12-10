import React from 'react';
import { 
  Shield, 
  Search, 
  Lock, 
  AlertOctagon, 
  Sparkles, 
  ArrowRight, 
  AlertTriangle, 
  Gamepad2, 
  Briefcase, 
  HeartHandshake, 
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { PageId, PersonaId } from '../types';
import { PERSONAS } from '../data/personas';
import { EDUCATIONAL_ARTICLES } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { LeadCaptureSection } from '../components/LeadCaptureSection';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenAiGuide: () => void;
  selectedPersona: PersonaId;
  setSelectedPersona: (p: PersonaId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenAiGuide,
  selectedPersona,
  setSelectedPersona,
}) => {
  const homeArticles = EDUCATIONAL_ARTICLES.filter((a) => a.pageId === 'home');

  const currentThemes = [
    {
      title: 'Toll Road SMS Alerts',
      urgency: 'Very High Risk',
      summary: 'Fake messages claiming overdue e-toll fees with a 12-hour penalty countdown link.',
      channel: 'SMS',
      target: 'Drivers & Commuters',
    },
    {
      title: 'Marketplace PayID "Upgrade" Scams',
      urgency: 'High Risk',
      summary: 'Buyers on Facebook Marketplace tricking sellers into paying fake fees to "upgrade PayID".',
      channel: 'Marketplace',
      target: 'Online Sellers & Parents',
    },
    {
      title: '"Hi Mum" Family Emergency Text',
      urgency: 'High Risk',
      summary: 'Impersonators pretending to be children with broken phones urgently asking for rent or bill money.',
      channel: 'WhatsApp / SMS',
      target: 'Parents & Grandparents',
    },
    {
      title: 'Gaming Skin & Giveaway Links',
      urgency: 'Medium Risk',
      summary: 'Free Robux, V-Bucks, or Steam knife skin generators designed to steal gaming passwords and 2FA.',
      channel: 'Discord & Games',
      target: 'Youth & Students',
    },
  ];

  const getPersonaIcon = (id: PersonaId) => {
    if (id === 'alex') return <Gamepad2 className="w-6 h-6" />;
    if (id === 'priya') return <Briefcase className="w-6 h-6" />;
    return <HeartHandshake className="w-6 h-6" />;
  };

  const getPersonaTheme = (id: PersonaId, isSelected: boolean) => {
    if (id === 'alex') {
      return {
        iconBox: 'bg-indigo-100 text-indigo-700',
        card: isSelected
          ? 'bg-indigo-50/70 border-indigo-500 ring-2 ring-indigo-200'
          : 'bg-white border-slate-200 hover:border-indigo-300',
        primaryBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
      };
    }
    if (id === 'priya') {
      return {
        iconBox: 'bg-teal-100 text-teal-700',
        card: isSelected
          ? 'bg-teal-50/70 border-teal-500 ring-2 ring-teal-200'
          : 'bg-white border-slate-200 hover:border-teal-300',
        primaryBtn: 'bg-teal-700 hover:bg-teal-800 text-white',
      };
    }
    return {
      iconBox: 'bg-sky-100 text-sky-700',
      card: isSelected
        ? 'bg-sky-50/70 border-sky-500 ring-2 ring-sky-200'
        : 'bg-white border-slate-200 hover:border-sky-300',
      primaryBtn: 'bg-sky-700 hover:bg-sky-800 text-white',
    };
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Light, Airy Hero Section */}
      <section className="bg-gradient-to-b from-sky-50 via-teal-50/40 to-slate-50 border-b border-slate-200/80 pt-12 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-800">
            <Shield className="w-4 h-4 text-teal-700" />
            <span>Australian Community Cyber Awareness Initiative</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-900 mx-auto max-w-4xl">
            How To Avoid Getting Scammed Online
          </h1>

          <div className="max-w-3xl mx-auto">
            <p className="text-xl sm:text-2xl font-bold text-teal-800 bg-white/80 border border-teal-200 rounded-2xl py-3 px-6 inline-block shadow-2xs">
              “Know how to avoid scams; develop safe online practices.”
            </p>
          </div>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-700 leading-relaxed">
            A calm, friendly community publication with practical reading guides, real-world examples, and simple protective habits for Australians of every age.
          </p>

          {/* 3 Core Primary Action CTAs */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto text-left">
            <button
              onClick={() => onNavigate('spot-a-scam')}
              className="bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-teal-400 p-6 rounded-2xl transition-all shadow-xs hover:shadow-md text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center mb-3">
                <Search className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 group-hover:text-teal-800 flex items-center justify-between">
                Spot a Scam
                <ArrowRight className="w-4 h-4 text-teal-700 group-hover:translate-x-1 transition-transform" />
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Read how social engineering works and inspect fictional road toll, myGov, and gaming scams.
              </p>
            </button>

            <button
              onClick={() => onNavigate('secure-accounts')}
              className="bg-white hover:bg-sky-50/50 border border-slate-200 hover:border-sky-400 p-6 rounded-2xl transition-all shadow-xs hover:shadow-md text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center mb-3">
                <Lock className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 group-hover:text-sky-800 flex items-center justify-between">
                Secure Your Accounts
                <ArrowRight className="w-4 h-4 text-sky-700 group-hover:translate-x-1 transition-transform" />
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Understand MFA &amp; passphrases in plain English and print our family safety checklist.
              </p>
            </button>

            <button
              onClick={() => onNavigate('get-help')}
              className="bg-rose-50 hover:bg-rose-100/80 border border-rose-200 hover:border-rose-400 p-6 rounded-2xl transition-all shadow-xs hover:shadow-md text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-rose-600 text-white flex items-center justify-center mb-3">
                <AlertOctagon className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h2 className="text-lg font-bold text-rose-950 flex items-center justify-between">
                Get Help &amp; Report
                <ArrowRight className="w-4 h-4 text-rose-700 group-hover:translate-x-1 transition-transform" />
              </h2>
              <p className="text-sm text-rose-900/80 mt-1.5 leading-relaxed">
                Sent money or shared bank details? Urgent 24/7 bank and IDCARE recovery steps.
              </p>
            </button>
          </div>

          <div className="pt-4">
            <button
              onClick={onOpenAiGuide}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
            >
              <Sparkles className="w-4 h-4 text-teal-200" />
              <span>Not sure where to start? Ask our AI Pathway Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-slate-600 mt-2">
              100% private · Never asks for passwords, personal messages, or financial details
            </p>
          </div>
        </div>
      </section>

      {/* Age-Group Tab Guide */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
          <p className="text-xs font-bold text-teal-700">
            Find Your Best Tabs by Age Group
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Which Tabs Should You Visit First?
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Pick your age group below to tailor the website and jump straight to the most helpful tabs for your daily routine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PERSONAS.map((persona) => {
            const isSelected = selectedPersona === persona.id;
            const theme = getPersonaTheme(persona.id, isSelected);

            return (
              <div
                key={persona.id}
                className={`p-6 rounded-2xl border-2 transition-all flex flex-col justify-between space-y-5 shadow-2xs ${theme.card}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${theme.iconBox}`}>
                      {getPersonaIcon(persona.id)}
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {persona.ageGroupLabel} ({persona.ageRange})
                      </h3>
                      <p className="text-xs font-medium text-slate-600">
                        Example: {persona.name}, {persona.age} · {persona.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {persona.description}
                  </p>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                    <div className="text-xs font-bold text-slate-900">
                      Best Tabs for {persona.ageGroupLabel}:
                    </div>
                    <div className="space-y-2">
                      {persona.recommendedTabs.map((tab, idx) => (
                        <button
                          key={tab.pageId}
                          onClick={() => {
                            setSelectedPersona(persona.id);
                            onNavigate(tab.pageId);
                          }}
                          className="w-full text-left p-2.5 rounded-lg bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 transition-colors flex items-center justify-between gap-2 group"
                        >
                          <div>
                            <div className="text-xs font-bold text-slate-900 group-hover:text-teal-800">
                              {idx + 1}. {tab.label}
                            </div>
                            <div className="text-[11px] text-slate-600">
                              {tab.reason}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-teal-700 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedPersona(persona.id);
                    onNavigate(persona.recommendedTabs[0].pageId);
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 ${theme.primaryBtn}`}
                >
                  <span>Start {persona.ageGroupLabel} Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Community Reading Articles (Balances Tools with Plain-English Editorial Content) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
            <BookOpen className="w-4 h-4" />
            <span>Community Reading Room</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Essential Guides: Understanding Everyday Scams
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Take a few quiet minutes to read how scammers operate and the simple human habits that protect Australian households.
          </p>
        </div>

        <div className="space-y-6">
          {homeArticles.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              defaultExpanded={index === 0}
            />
          ))}
        </div>
      </section>

      {/* Current Scam Warning Themes in Australia */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50/70 rounded-3xl p-6 sm:p-10 border border-sky-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-rose-700 font-bold text-xs mb-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Current Scamwatch Trends</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Active Scam Warning Themes in Australia
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-xl">
                Scammers constantly adapt their scripts. Here are the four most frequent tactics circulating across Australian mobiles and inboxes right now.
              </p>
            </div>
            <button
              onClick={() => onNavigate('spot-a-scam')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm self-start md:self-auto transition-colors whitespace-nowrap"
            >
              <span>See Fictional Examples</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentThemes.map((theme, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-3 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-600 mb-2">
                    <span className="font-semibold">{theme.channel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-rose-700">{theme.urgency}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900">{theme.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {theme.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 text-xs text-teal-800 font-semibold">
                  Target: {theme.target}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "Pause. Check. Protect." Framework Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-teal-50/60 border border-teal-200 rounded-3xl p-6 sm:p-10">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-8">
            <p className="text-xs font-bold text-teal-800">
              The 3 Golden Rules
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Pause. Check. Protect.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              When an unexpected text, email, or phone call demands fast action, use this simple 3-step habit:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-extrabold text-lg">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-900">PAUSE</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Take your hands off the keyboard or phone screen. Scammers rely on artificial urgency (e.g., &quot;Account suspended in 2 hours&quot;) to stop you from thinking clearly.
              </p>
              <div className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 p-2.5 rounded-lg">
                Rule: Genuine emergencies still give you time to verify.
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-900 flex items-center justify-center font-extrabold text-lg">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-900">CHECK</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Independently verify. Do not click links in the message. Type the verified web address yourself or call the phone number on your physical bank card or bill.
              </p>
              <div className="text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 p-2.5 rounded-lg">
                Rule: Never use contact info supplied inside a suspicious message.
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-900 flex items-center justify-center font-extrabold text-lg">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-900">PROTECT</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Delete the message and block the sender. Turn on Multi-Factor Authentication (MFA) across your important accounts so stolen passwords cannot be used.
              </p>
              <div className="text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 p-2.5 rounded-lg">
                Rule: Block, report, and secure your logins.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Collection Section */}
      <LeadCaptureSection pageSource="home" />

      {/* Light Interactive AI Guide Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border-2 border-teal-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-teal-700 text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Interactive Helper</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Have a Specific Question? Ask Cybersafe Navigator
            </h3>
            <p className="text-sm text-slate-600 max-w-xl">
              Tell us what happened (e.g., &quot;weird text about a toll&quot; or &quot;selling on Marketplace&quot;) and our guide will point you to the right learning tab.
            </p>
          </div>
          <button
            onClick={onOpenAiGuide}
            className="px-6 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center gap-2 transition-colors flex-shrink-0 whitespace-nowrap shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Pathway Guide</span>
          </button>
        </div>
      </section>

      {/* Official Government Support Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <p className="text-xs font-bold text-slate-600">
          Trusted Australian Cybersecurity Partners &amp; Resources
        </p>
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-xs font-bold text-slate-700">
          <a
            href="https://www.scamwatch.gov.au"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 p-2 rounded-lg hover:text-teal-700 hover:bg-white transition-colors"
          >
            <span>Scamwatch (ACCC)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.cyber.gov.au"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 p-2 rounded-lg hover:text-teal-700 hover:bg-white transition-colors"
          >
            <span>Australian Cyber Security Centre</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://www.idcare.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 p-2 rounded-lg hover:text-teal-700 hover:bg-white transition-colors"
          >
            <span>IDCARE (Identity Support)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://my.gov.au"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 p-2 rounded-lg hover:text-teal-700 hover:bg-white transition-colors"
          >
            <span>myGov Security</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

    </div>
  );
};
