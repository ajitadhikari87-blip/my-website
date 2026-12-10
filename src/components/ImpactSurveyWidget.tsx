import React, { useState } from 'react';
import { BarChart3, CheckCircle2, ThumbsUp } from 'lucide-react';
import { PageId } from '../types';
import { saveImpactResponse } from '../services/analytics';

interface ImpactSurveyWidgetProps {
  pageId: PageId;
  pageLabel: string;
}

export const ImpactSurveyWidget: React.FC<ImpactSurveyWidgetProps> = ({ pageId, pageLabel }) => {
  const [confidence, setConfidence] = useState<
    'Much more confident' | 'Somewhat more confident' | 'Still need help' | ''
  >('');
  const [plannedAction, setPlannedAction] = useState('Turn on MFA on my main email');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confidence) return;
    saveImpactResponse({
      pageId,
      confidenceLevel: confidence,
      plannedAction,
      helpfulRating: rating,
    });
    setSubmitted(true);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Page impact feedback">
      <div className="bg-sky-50/70 border border-sky-200 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-sky-900 font-bold text-xs">
          <BarChart3 className="w-4 h-4 text-teal-700" />
          <span>Help Us Measure Impact · Anonymous 10-Second Check</span>
        </div>

        {submitted ? (
          <div className="bg-white rounded-2xl border border-emerald-200 p-5 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-bold text-slate-900">Thank you for sharing your progress!</p>
              <p className="text-slate-600 text-xs sm:text-sm">
                Your anonymous feedback on <strong>{pageLabel}</strong> helps our community campaign measure how effectively our guides improve online confidence.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              After reading {pageLabel}, how confident do you feel about avoiding scams?
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                ['Much more confident', 'Somewhat more confident', 'Still need help'] as const
              ).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setConfidence(option)}
                  className={`py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-bold text-left transition-colors ${
                    confidence === option
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white text-slate-800 border-slate-300 hover:border-teal-400'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div>
                <label htmlFor={`action-${pageId}`} className="block text-xs font-bold text-slate-700 mb-1">
                  What safe step do you plan to take next?
                </label>
                <select
                  id={`action-${pageId}`}
                  value={plannedAction}
                  onChange={(e) => setPlannedAction(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  <option>Turn on MFA on my main email</option>
                  <option>Share these tips with family or kids</option>
                  <option>Pause &amp; check before clicking links</option>
                  <option>Print the Family Cyber Safety Checklist</option>
                  <option>Contact my bank or Scamwatch/ReportCyber</option>
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold text-slate-700 mb-1">
                  How helpful was this page? ({rating}/5)
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className={`w-9 h-9 rounded-lg font-bold text-xs transition-colors border tabular-nums ${
                        rating >= num
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!confidence}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <ThumbsUp className="w-4 h-4" />
              <span>Record My Impact Check</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
