import React, { useState } from 'react';
import { Mail, CheckCircle2, Download, Send, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';
import { saveLead } from '../services/analytics';

interface LeadCaptureSectionProps {
  pageSource: PageId;
}

export const LeadCaptureSection: React.FC<LeadCaptureSectionProps> = ({ pageSource }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [ageGroup, setAgeGroup] = useState('Adults & Parents (18–59)');
  const [interest, setInterest] = useState('Free Family Cyber Starter Pack');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your first name and a valid email address.');
      return;
    }

    saveLead({
      name: name.trim(),
      email: email.trim(),
      ageGroup,
      interest,
      pageSource,
    });
    setSubmitted(true);
  };

  const handleDownloadStarterPack = () => {
    const content = [
      'CYBERSAFE COMMUNITY — FREE FAMILY CYBER SAFETY STARTER PACK',
      'Slogan: "Know how to avoid scams; develop safe online practices."',
      '',
      '1. THE 3 GOLDEN RULES: PAUSE · CHECK · PROTECT',
      '   - PAUSE: Never rush when a text, email, or call threatens a deadline.',
      '   - CHECK: Verify using an official app or the phone number on your card/bill.',
      '   - PROTECT: Turn on Multi-Factor Authentication (MFA) & block suspicious senders.',
      '',
      '2. HOUSEHOLD SAFE WORD',
      '   Agree on a family safe-word to verify any unexpected urgent money request.',
      '',
      '3. AUSTRALIAN EMERGENCY CONTACTS',
      '   - Your Bank 24/7 Fraud Line (back of your physical bank card)',
      '   - IDCARE Identity Support: 1800 595 160 (idcare.org)',
      '   - ReportCyber (Police/ASD): 1300 292 371 (cyber.gov.au/report)',
      '   - Scamwatch (ACCC): scamwatch.gov.au/report-a-scam',
      '   - Lifeline 24/7 Support: 13 11 14',
      '',
      'Academic Prototype Notice: Educational resource created for Flinders University assessment.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Cybersafe-Community-Family-Starter-Pack.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="lead-capture-heading">
      <div className="bg-gradient-to-br from-sky-50 via-white to-teal-50/70 rounded-3xl border border-teal-200 p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
              <Mail className="w-4 h-4" />
              <span>Free Community Kit &amp; Workshop Requests</span>
            </div>
            <h2 id="lead-capture-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Get the Free Family Cyber Starter Pack or Request a Group Session
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Want a printable cheat-sheet for your fridge, monthly Australian scam alerts, or a community talk for your local school, library, or seniors group? Leave your contact preferences below.
            </p>
            <div className="flex items-start gap-2 text-xs text-slate-600 bg-white border border-slate-200 rounded-xl p-3.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Privacy promise:</strong> Only your first name and email are requested for this academic prototype. We never ask for passwords, banking details, or sensitive IDs.
              </span>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6">
            {submitted ? (
              <div className="bg-white rounded-2xl border border-emerald-300 p-6 space-y-4 shadow-2xs">
                <div className="flex items-center gap-2.5 text-emerald-800 font-extrabold text-lg">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                  <span>Thank you, {name}! Your request is recorded.</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Your interest in <strong>{interest}</strong> ({ageGroup}) has been saved in this educational prototype and recorded for campaign impact measurement.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleDownloadStarterPack}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Starter Pack Now (.txt)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-2xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-name" className="block text-xs font-bold text-slate-700 mb-1">
                      First Name or Group Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya or Oaklands Bowls Club"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-email" className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="lead-age" className="block text-xs font-bold text-slate-700 mb-1">
                      Audience / Age Group
                    </label>
                    <select
                      id="lead-age"
                      value={ageGroup}
                      onChange={(e) => setAgeGroup(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                    >
                      <option>Teens &amp; Youth (12–17)</option>
                      <option>Adults &amp; Parents (18–59)</option>
                      <option>Seniors (60+)</option>
                      <option>School / Community Group</option>
                      <option>Small Business Owner</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lead-interest" className="block text-xs font-bold text-slate-700 mb-1">
                      What would you like?
                    </label>
                    <select
                      id="lead-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                    >
                      <option>Free Family Cyber Starter Pack</option>
                      <option>Monthly Australian Scam Alert Digest</option>
                      <option>Community / School Workshop Request</option>
                      <option>Small Business Safety Guide</option>
                    </select>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-semibold text-rose-700">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-2xs"
                >
                  <span>Send Request &amp; Unlock Starter Pack</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
