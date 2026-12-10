import React, { useEffect, useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Users, 
  Calendar, 
  Send, 
  CheckCircle2, 
  AlertTriangle,
  BarChart3,
  Download
} from 'lucide-react';
import { LeadCaptureSection } from '../components/LeadCaptureSection';
import {
  getLeads,
  getImpactResponses,
  getPageViewCounts,
  PAGE_ROUTES,
  trackEvent,
} from '../services/analytics';
import { PageId } from '../types';

interface AboutPrivacyPageProps {
  onNavigate: (page: PageId) => void;
}

function escapeCsvField(value: string | number): string {
  const raw = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const AboutPrivacyPage: React.FC<AboutPrivacyPageProps> = ({ onNavigate }) => {
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackType, setFeedbackType] = useState('General Feedback');
  const [, setMetricsVersion] = useState(0);

  useEffect(() => {
    const onUpdate = () => setMetricsVersion((v) => v + 1);
    window.addEventListener('cybersafe:metrics-updated', onUpdate);
    return () => window.removeEventListener('cybersafe:metrics-updated', onUpdate);
  }, []);

  const leads = getLeads();
  const impactResponses = getImpactResponses();
  const pageViewCounts = getPageViewCounts();

  const totalPageViews = Object.values(pageViewCounts).reduce((sum, count) => sum + count, 0);
  const confidentCount = impactResponses.filter(
    (r) => r.confidenceLevel === 'Much more confident' || r.confidenceLevel === 'Somewhat more confident'
  ).length;
  const averageRating =
    impactResponses.length > 0
      ? (
          impactResponses.reduce((sum, r) => sum + r.helpfulRating, 0) / impactResponses.length
        ).toFixed(1)
      : '—';

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    trackEvent('community_feedback_submitted', { topic: feedbackType });
    setFeedbackSent(true);
    setFeedbackText('');
  };

  const handleExportReportCsv = () => {
    const rows: string[] = [];
    rows.push(
      ['Record Type', 'Timestamp', 'Page', 'Name / Metric', 'Email / Rating', 'Age Group / Confidence', 'Interest / Planned Action'].map(escapeCsvField).join(',')
    );

    leads.forEach((lead) => {
      rows.push(
        [
          'Lead',
          lead.createdAt,
          PAGE_ROUTES[lead.pageSource]?.label ?? lead.pageSource,
          lead.name,
          lead.email,
          lead.ageGroup,
          lead.interest,
        ]
          .map(escapeCsvField)
          .join(',')
      );
    });

    impactResponses.forEach((resp) => {
      rows.push(
        [
          'Impact Check',
          resp.createdAt,
          PAGE_ROUTES[resp.pageId]?.label ?? resp.pageId,
          'Confidence Survey',
          `${resp.helpfulRating}/5`,
          resp.confidenceLevel,
          resp.plannedAction,
        ]
          .map(escapeCsvField)
          .join(',')
      );
    });

    Object.entries(pageViewCounts).forEach(([pageKey, count]) => {
      const label = PAGE_ROUTES[pageKey as PageId]?.label ?? pageKey;
      rows.push(
        ['Page Views', new Date().toISOString(), label, `${count} views`, '', '', '']
          .map(escapeCsvField)
          .join(',')
      );
    });

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Cybersafe-Community-Impact-And-Leads.csv';
    link.click();
    URL.revokeObjectURL(url);
    trackEvent('impact_csv_exported', {
      leads_count: leads.length,
      impact_count: impactResponses.length,
    });
  };

  return (
    <div className="space-y-14 pb-16">
      
      {/* Light Hero Header */}
      <section className="bg-gradient-to-b from-teal-50/80 via-sky-50/40 to-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Community Purpose & Privacy Standard</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            About Cybersafe Community & Our Privacy Charter
          </h1>
          <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Our mission is simple: empower everyday Australians with practical, non-judgemental cyber safety skills that protect families and small businesses.
          </p>
        </div>
      </section>

      {/* Campaign Purpose & Target Audiences */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="space-y-4">
            <p className="text-xs font-bold text-teal-700">
              Our Vision
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Why Cybersafe Community Exists
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every day, Australians receive deceptive messages designed to steal savings and identities. Traditional advice can feel overly technical or make people feel blamed for making a mistake.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Cybersafe Community provides a <strong>calm, friendly, and practical alternative</strong>. We explain the warning signs behind scams, share printable checklists, and encourage safe, shame-free reporting.
            </p>
            <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl">
              <p className="text-sm font-bold text-teal-900 italic">
                “Know how to avoid scams; develop safe online practices.”
              </p>
            </div>
          </div>

          <div className="bg-sky-50/70 border border-sky-200 p-6 sm:p-8 rounded-3xl space-y-4">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-700" />
              Tailored Age-Group Pathways
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="p-3.5 bg-white rounded-xl border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Teens & Youth (12–17 yrs · Alex, 15)</strong>
                Short visual breakdowns of gaming skin scams, Discord account hijacking, and tips on talking to trusted adults.
              </li>
              <li className="p-3.5 bg-white rounded-xl border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Adults & Parents (18–59 yrs · Priya, 38)</strong>
                Quick family checklists, multi-factor authentication instructions, and marketplace PayID safety.
              </li>
              <li className="p-3.5 bg-white rounded-xl border border-slate-200">
                <strong className="text-slate-900 block mb-0.5">Seniors (60+ yrs · Margaret, 68)</strong>
                Large readable text, plain English, printable instructions, and reassurance against unexpected tech-support calls.
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Explicit Privacy Commitment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-emerald-300 p-6 sm:p-10 shadow-2xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Our Absolute Privacy Commitment
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Security education should never put your personal information at risk.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            
            <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-200 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              <h3 className="font-bold text-sm text-slate-900">Zero Password or Financial Data Collection</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                We will never ask you to enter real passwords, bank account numbers, credit cards, or identity documents.
              </p>
            </div>

            <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-200 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              <h3 className="font-bold text-sm text-slate-900">No Real-Time Message Verification Storage</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                We do not store private SMS or email messages. All interactive tools and quiz answers stay in your local browser only.
              </p>
            </div>

            <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-200 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
              <h3 className="font-bold text-sm text-slate-900">No User Accounts or Leaderboards</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                You never need to register, log in, or share an email address to use our checklist, quiz, or guides.
              </p>
            </div>

          </div>

          {/* Academic Prototype Disclaimer */}
          <div className="p-4 sm:p-5 bg-amber-50 rounded-2xl border border-amber-200 space-y-2 text-xs sm:text-sm text-amber-950">
            <div className="flex items-center gap-2 font-bold text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-700 flex-shrink-0" />
              <span>Educational Awareness Prototype Notice</span>
            </div>
            <p className="leading-relaxed">
              This website is a student-created prototype developed for an academic assessment at Flinders University. The business, products and services presented are fictional and are not available for purchase or commercial engagement. This website is intended for educational purpose only.
            </p>
          </div>
        </div>
      </section>

      {/* Community Impact & Campaign Measurement Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50/70 rounded-3xl border border-sky-200 p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
                <BarChart3 className="w-4 h-4" />
                <span>Campaign Impact &amp; Lead Measurement</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                How We Measure Community Impact Ethically
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                Alongside privacy-safe Google Tag Manager (<code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">GTM-TRX2S6FZ</code>) and UXtweak usability tracking for page journeys, starter-pack requests, and quiz completions, this prototype summarises engagement recorded in your current browser session below.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportReportCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Export Leads &amp; Impact (.csv)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">Page Visits Recorded</span>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">{totalPageViews}</div>
              <p className="text-xs text-slate-600">Across all 6 campaign sections</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">Starter Pack &amp; Workshop Leads</span>
              <div className="text-2xl font-extrabold text-teal-700 tabular-nums">{leads.length}</div>
              <p className="text-xs text-slate-600">Community kit &amp; talk opt-ins</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">Confidence Gain Responses</span>
              <div className="text-2xl font-extrabold text-emerald-700 tabular-nums">
                {confidentCount} / {impactResponses.length}
              </div>
              <p className="text-xs text-slate-600">Visitors feeling more confident</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
              <span className="text-xs font-bold text-slate-500">Average Helpfulness Score</span>
              <div className="text-2xl font-extrabold text-sky-700 tabular-nums">
                {averageRating} / 5
              </div>
              <p className="text-xs text-slate-600">From anonymous page checks</p>
            </div>
          </div>

          {leads.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Recent Community Resource Requests (Local Prototype Preview)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {leads.slice(0, 4).map((lead) => (
                  <div
                    key={lead.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 font-bold text-slate-900">
                      <span>{lead.name}</span>
                      <span className="text-teal-700">{lead.ageGroup}</span>
                    </div>
                    <p className="text-slate-700">
                      Requested: <strong>{lead.interest}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Starter Pack / Workshop Lead Capture */}
      <LeadCaptureSection pageSource="about-privacy" />

      {/* Content Review Date */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50/70 rounded-3xl p-6 sm:p-8 border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Content Review & Governance Date
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Last reviewed: <strong className="text-slate-900">November 2026</strong> · Informed by Australian Cyber Security Centre (ACSC) and ACCC Scamwatch guidance.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('home')}
            className="px-4 py-2.5 bg-teal-700 text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-teal-800 transition-colors whitespace-nowrap"
          >
            Return Home
          </button>
        </div>
      </section>

      {/* Community Feedback Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900">Community Feedback & Suggestions</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Help us make our guides clearer for Australian families, students, and older adults. Please do not include private personal details.
            </p>
          </div>

          {feedbackSent ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 space-y-2">
              <div className="flex items-center gap-2 font-bold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Thank you for your feedback!</span>
              </div>
              <p>Your suggestions help keep Cybersafe Community clear and helpful for everyday Australians.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmitFeedback} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Feedback Topic:</label>
                <select
                  value={feedbackType}
                  onChange={(e) => setFeedbackType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option>General Feedback</option>
                  <option>Suggest a New Fictional Scenario</option>
                  <option>Accessibility & Readability Suggestion</option>
                  <option>School or Community Group Resource Request</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Thoughts:</label>
                <textarea
                  rows={3}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share ideas or feedback on how we can make cyber safety simpler..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <button
                type="submit"
                disabled={!feedbackText.trim()}
                className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors"
              >
                <span>Submit Feedback</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
