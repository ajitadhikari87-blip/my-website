import React, { useState } from 'react';
import { 
  AlertOctagon, 
  PhoneCall, 
  HeartHandshake, 
  ExternalLink, 
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { EDUCATIONAL_ARTICLES } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { ImpactSurveyWidget } from '../components/ImpactSurveyWidget';
import { trackEvent } from '../services/analytics';
import { PageId } from '../types';

interface GetHelpPageProps {
  onNavigate: (page: PageId) => void;
}

export const GetHelpPage: React.FC<GetHelpPageProps> = () => {
  const [activeStepTab, setActiveStepTab] = useState<number>(1);
  const pageArticles = EDUCATIONAL_ARTICLES.filter((a) => a.pageId === 'get-help');

  const recoverySteps = [
    {
      step: 1,
      title: 'Contact Your Bank / Financial Institution Immediately',
      urgency: 'Within Minutes',
      summary: 'If money was transferred, cards shared, or internet banking accessed, your bank’s 24/7 fraud department can freeze transactions and help secure your funds.',
      actions: [
        'Call the official 24/7 fraud hotline on the back of your physical bank card or inside your official banking app.',
        'Ask them to place an immediate stop or recall on recent transfers.',
        'Request temporary locks on your debit/credit cards and reset your online banking passwords.',
      ],
      hotline: 'Check back of your bank card',
    },
    {
      step: 2,
      title: 'Contact IDCARE for Free Identity Protection Support',
      urgency: 'Same Day',
      summary: 'IDCARE is Australia and New Zealand’s free, independent national identity and cyber support service. Case managers provide tailored identity recovery plans.',
      actions: [
        'Phone 1800 595 160 (Monday to Friday, 8am - 5pm AEST) or complete their online form.',
        'A dedicated counselor helps you safeguard your driver licence, Medicare, and credit file.',
        'They guide you on placing a temporary credit ban with Equifax, Experian, and Illion so scammers cannot take loans in your name.',
      ],
      hotline: '1800 595 160 (Free call)',
      link: 'https://www.idcare.org',
    },
    {
      step: 3,
      title: 'Report Cybercrime to ReportCyber (Police / ASD)',
      urgency: 'Within 24 Hours',
      summary: 'ReportCyber is run by the Australian Cyber Security Centre and Australian Police. It is the official law enforcement intake for cybercrime and identity theft.',
      actions: [
        'File an official report online at cyber.gov.au/report.',
        'You will receive an official Police Reference Number, which banks and insurance providers often require.',
        'Applicable for: unauthorized bank account access, ransomware, online shopping fraud, or extortion.',
      ],
      hotline: '1300 CYBER1 (1300 292 371)',
      link: 'https://www.cyber.gov.au/report',
    },
    {
      step: 4,
      title: 'Report Scam Trends to Scamwatch (ACCC)',
      urgency: 'When Ready',
      summary: 'Scamwatch gathers national intelligence to disrupt scammers, issue public warnings, and assist telecommunications companies in blocking scam numbers.',
      actions: [
        'Submit the scam details at scamwatch.gov.au/report-a-scam.',
        'Helps protect other Australians from falling victim to the exact same tactic.',
        'Note: Scamwatch does not investigate individual cases or recover lost funds.',
      ],
      hotline: 'scamwatch.gov.au',
      link: 'https://www.scamwatch.gov.au/report-a-scam',
    },
    {
      step: 5,
      title: 'Secure Accounts & Revoke Remote Access',
      urgency: 'Immediate',
      summary: 'If a scammer had remote access or your email password, ensure they cannot reconnect.',
      actions: [
        'Uninstall remote tools (AnyDesk, TeamViewer) and disconnect the device from Wi-Fi.',
        'From a clean separate device, change your primary email password and sign out of all active sessions.',
        'Turn on Multi-Factor Authentication (MFA) with an authenticator app.',
      ],
      hotline: 'See Secure Accounts Tab',
    },
  ];

  return (
    <div className="space-y-14 pb-16">
      
      {/* Light, Calm Urgent Warning Hero Header */}
      <section className="bg-gradient-to-b from-rose-50 via-amber-50/40 to-slate-50 border-b border-rose-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          
          <div className="inline-flex items-center gap-2 text-rose-800 text-xs sm:text-sm font-bold">
            <AlertOctagon className="w-4 h-4 text-rose-600" />
            <span>Priority Emergency Protocol</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
            What To Do If You Have Been Scammed in Australia
          </h1>

          <div className="bg-white border-2 border-rose-300 rounded-3xl p-6 sm:p-8 text-left space-y-4 max-w-3xl mx-auto shadow-sm">
            <div className="flex items-center gap-3 text-rose-800 font-extrabold text-lg">
              <PhoneCall className="w-6 h-6 text-rose-600 flex-shrink-0" />
              <span>Urgent First Step: Call Your Bank Now</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              If you have transferred funds, entered your credit card, or gave a caller remote computer access to your bank, <strong>every minute counts</strong>.
            </p>
            <div className="bg-rose-50/70 p-4 rounded-xl text-xs sm:text-sm space-y-2 text-slate-800 border border-rose-200">
              <p className="font-bold text-rose-950">Immediate Instructions:</p>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-800">
                <li>Turn your bank card over and dial the <strong>24/7 fraud number on the back</strong>.</li>
                <li>Tell the operator: <em>&quot;I believe I have been the target of a scam. Please hold any pending transfers and freeze my cards.&quot;</em></li>
                <li>Ask for an incident reference number and note the time of your call.</li>
              </ol>
            </div>
          </div>

          {/* Supportive Compassionate Messaging */}
          <div className="max-w-2xl mx-auto pt-1">
            <div className="inline-flex items-center gap-2.5 text-teal-950 text-xs sm:text-sm font-medium bg-teal-50 border border-teal-200 px-4 py-3 rounded-2xl text-left">
              <HeartHandshake className="w-5 h-5 text-teal-700 flex-shrink-0" />
              <span>
                <strong>You are not alone:</strong> Modern scams are run by professional criminal groups. Seeking help quickly is smart, safe, and never something to feel ashamed of.
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Scamwatch vs ReportCyber */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-2xs space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold text-teal-700">
              Clear Australian Guidance
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Scamwatch vs ReportCyber: Which One Do I Use?
            </h2>
            <p className="text-sm text-slate-600">
              Here is the simple difference between Australia&apos;s two main reporting portals:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="p-6 rounded-2xl bg-sky-50/60 border border-sky-200 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="text-xs font-bold text-sky-900">
                  ACCC Consumer Service · Trend Intelligence
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Scamwatch (ACCC)
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Scamwatch collects reports to track national scam trends, publish public warnings, and help block malicious SMS and phone networks.
                </p>
                <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200 text-xs sm:text-sm text-amber-950 space-y-1">
                  <strong>Important to know:</strong>
                  <p>Scamwatch does <em>not</em> investigate individual crimes, recover lost money, or issue police reference numbers.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-sky-200">
                <a
                  href="https://www.scamwatch.gov.au/report-a-scam"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('external_report_clicked', { portal: 'Scamwatch' })}
                  className="w-full py-2.5 px-4 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Report Scam Details to Scamwatch</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-teal-50/70 border border-teal-300 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="text-xs font-bold text-teal-900">
                  Official Police Intake · Police Reference Number
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  ReportCyber (ASD / Police)
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Run by the Australian Signals Directorate with State and Federal Police. Use this if you lost money, had accounts hacked, or experienced identity theft.
                </p>
                <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 text-xs sm:text-sm text-emerald-950 space-y-1">
                  <strong>Official Reference Number:</strong>
                  <p>Gives you an official Police Reference Number often needed by banks and insurers.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-teal-200">
                <a
                  href="https://www.cyber.gov.au/report"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('external_report_clicked', { portal: 'ReportCyber' })}
                  className="w-full py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>File Official Report at ReportCyber</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Calm Reporting Explainer Article */}
      {pageArticles.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
              <BookOpen className="w-4 h-4" />
              <span>Plain-English Reporting Guide</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Understanding How Australian Support Agencies Work Together
            </h2>
          </div>

          <div className="space-y-6">
            {pageArticles.map((article) => (
              <ArticleCard key={article.id} article={article} defaultExpanded={true} />
            ))}
          </div>
        </section>
      )}

      {/* 5-Step Recovery Action Plan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Step-by-Step Recovery Action Plan
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Follow these steps in order to limit harm and regain control of your accounts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {recoverySteps.map((s) => (
            <button
              key={s.step}
              onClick={() => setActiveStepTab(s.step)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-colors flex items-center gap-2 ${
                activeStepTab === s.step
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-sky-50 border border-slate-200'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                activeStepTab === s.step ? 'bg-white text-teal-800' : 'bg-slate-100 text-slate-800'
              }`}>
                {s.step}
              </span>
              <span>Step {s.step}</span>
            </button>
          ))}
        </div>

        {(() => {
          const current = recoverySteps.find((s) => s.step === activeStepTab) || recoverySteps[0];
          return (
            <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-teal-300 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <span className="text-xs font-bold text-teal-700 block">
                    Step {current.step} Action · Timeline: {current.urgency}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                    {current.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {current.summary}
              </p>

              <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-200 space-y-2.5">
                <h4 className="text-xs font-bold text-slate-900">
                  What to do right now:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {current.actions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 flex-shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="text-xs sm:text-sm text-slate-700">
                  <strong>Contact:</strong> <span className="font-mono font-bold text-slate-900">{current.hotline}</span>
                </div>
                {current.link && (
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('external_report_clicked', { portal: current.title })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm transition-colors"
                  >
                    <span>Visit Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          );
        })()}
      </section>

      {/* Light Official Directory of Australian Emergency Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50/80 rounded-3xl p-6 sm:p-10 border border-sky-200 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Official Australian Support Hotlines Directory
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Save these trusted numbers to your phone or print them for quick household reference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            
            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-2xs">
              <span className="text-xs font-bold text-teal-700 block">
                Free Identity Counseling
              </span>
              <h3 className="font-bold text-lg text-slate-900">IDCARE</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                National identity and cyber security community support service.
              </p>
              <div className="pt-3 border-t border-slate-100">
                <div className="text-teal-800 font-mono tabular-nums font-extrabold text-lg">1800 595 160</div>
                <div className="text-[11px] text-slate-500">Mon-Fri 8am-5pm AEST</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-2xs">
              <span className="text-xs font-bold text-teal-700 block">
                Australian Police Cybercrime
              </span>
              <h3 className="font-bold text-lg text-slate-900">ReportCyber</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Official intake for cyber attacks, identity theft, and online extortion.
              </p>
              <div className="pt-3 border-t border-slate-100">
                <div className="text-teal-800 font-mono tabular-nums font-extrabold text-lg">1300 292 371</div>
                <div className="text-[11px] text-slate-500">24/7 Support (1300 CYBER1)</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-2xs">
              <span className="text-xs font-bold text-teal-700 block">
                Emotional Reassurance
              </span>
              <h3 className="font-bold text-lg text-slate-900">Lifeline Australia</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                24/7 crisis support and confidential counseling if you feel distressed.
              </p>
              <div className="pt-3 border-t border-slate-100">
                <div className="text-teal-800 font-mono tabular-nums font-extrabold text-lg">13 11 14</div>
                <div className="text-[11px] text-slate-500">Available 24/7 · 365 Days</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-2xs">
              <span className="text-xs font-bold text-teal-700 block">
                Online Safety for Youth
              </span>
              <h3 className="font-bold text-lg text-slate-900">eSafety Commissioner</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Support for online bullying, image abuse, and youth cyber safety.
              </p>
              <div className="pt-3 border-t border-slate-100">
                <div className="text-teal-800 font-mono font-extrabold text-base">esafety.gov.au</div>
                <div className="text-[11px] text-slate-500">Online reporting & guidance</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Post-Help Impact Feedback */}
      <ImpactSurveyWidget pageId="get-help" pageLabel="Get Help & Report" />

    </div>
  );
};
