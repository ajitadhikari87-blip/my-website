import React from 'react';
import { Eye, Type, Users, Sparkles } from 'lucide-react';
import { PersonaId } from '../types';

interface AccessibilityBarProps {
  fontSize: 'normal' | 'large' | 'xlarge';
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  selectedPersona: PersonaId;
  setSelectedPersona: (p: PersonaId) => void;
  onOpenAiGuide: () => void;
}

export const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
  fontSize,
  setFontSize,
  highContrast,
  setHighContrast,
  selectedPersona,
  setSelectedPersona,
  onOpenAiGuide,
}) => {
  const ageOptions: { id: PersonaId; label: string; hint: string }[] = [
    { id: 'all', label: 'All Ages', hint: 'View all content' },
    { id: 'alex', label: 'Teens (12–17)', hint: 'Gaming, Discord & youth tips (Alex, 15)' },
    { id: 'priya', label: 'Adults & Parents (18–59)', hint: 'Family checklists & MFA (Priya, 38)' },
    { id: 'margaret', label: 'Seniors (60+)', hint: 'Clear guides & phone scams (Margaret, 68)' },
  ];

  return (
    <div className="accessibility-bar bg-sky-50/90 text-slate-800 border-b border-sky-200 text-xs py-2 px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        
        {/* Left: Clear Age Group Selector */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-slate-700 flex items-center gap-1.5 font-bold whitespace-nowrap">
            <Users className="w-3.5 h-3.5 text-teal-700" />
            <span>Your Age Group:</span>
          </span>
          <div className="inline-flex flex-wrap rounded-xl bg-white p-1 border border-sky-200 shadow-2xs gap-1">
            {ageOptions.map((opt) => {
              const isSelected = selectedPersona === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedPersona(opt.id)}
                  title={opt.hint}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-teal-700 text-white shadow-2xs'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-teal-800'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Text size, contrast, & AI Guide */}
        <div className="flex items-center gap-2.5 ml-auto flex-wrap">
          <div className="flex items-center gap-1.5 text-slate-700">
            <Type className="w-3.5 h-3.5 text-teal-700" />
            <span className="hidden md:inline font-medium">Text Size:</span>
            <div className="inline-flex rounded-lg bg-white p-0.5 border border-sky-200">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors ${
                  fontSize === 'normal' ? 'bg-teal-100 text-teal-900' : 'text-slate-600 hover:text-slate-900'
                }`}
                aria-label="Standard font size"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-2 py-0.5 rounded-md text-xs font-bold transition-colors ${
                  fontSize === 'large' ? 'bg-teal-100 text-teal-900' : 'text-slate-600 hover:text-slate-900'
                }`}
                aria-label="Large font size"
              >
                A+
              </button>
              <button
                onClick={() => setFontSize('xlarge')}
                className={`px-2 py-0.5 rounded-md text-sm font-bold transition-colors ${
                  fontSize === 'xlarge' ? 'bg-teal-100 text-teal-900' : 'text-slate-600 hover:text-slate-900'
                }`}
                aria-label="Extra large font size for high readability"
              >
                A++
              </button>
            </div>
          </div>

          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
              highContrast
                ? 'bg-amber-300 text-slate-950 border-amber-500 font-bold'
                : 'bg-white border-sky-200 text-slate-700 hover:bg-sky-50'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{highContrast ? 'High Contrast ON' : 'High Contrast'}</span>
          </button>

          <button
            onClick={onOpenAiGuide}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-50 border border-teal-300 text-teal-800 hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0"
            title="Open AI Learning Pathway Navigator"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-700" />
            <span>Ask AI Guide</span>
          </button>
        </div>
      </div>
    </div>
  );
};
