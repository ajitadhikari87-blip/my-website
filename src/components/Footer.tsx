import React from 'react';
import { Shield, ExternalLink, Lock, Phone, Info } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-sky-50/70 text-slate-700 pt-12 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          
          {/* Col 1: Initiative info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold">
                <Shield className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                Cybersafe Community
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              An Australian community awareness initiative empowering young people, working parents, older adults, and small businesses to navigate the digital world with confidence.
            </p>
            <div className="p-3 bg-white rounded-xl border border-teal-200">
              <p className="text-xs font-semibold text-teal-800 italic">
                “Know how to avoid scams; develop safe online practices.”
              </p>
            </div>
          </div>

          {/* Col 2: Fast Navigation */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('spot-a-scam')}
                  className="text-slate-700 hover:text-teal-700 hover:underline transition-colors text-left"
                >
                  Spot a Scam (Fictional Examples)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('secure-accounts')}
                  className="text-slate-700 hover:text-teal-700 hover:underline transition-colors text-left"
                >
                  Secure Your Accounts (MFA & Checklist)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('learn-practice')}
                  className="text-slate-700 hover:text-teal-700 hover:underline transition-colors text-left"
                >
                  Learn & Practice (5-Question Quiz)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('get-help')}
                  className="text-rose-700 hover:text-rose-800 font-bold hover:underline transition-colors text-left"
                >
                  Get Help & Report (Emergency Steps)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about-privacy')}
                  className="text-slate-700 hover:text-teal-700 hover:underline transition-colors text-left"
                >
                  About & Privacy Commitment
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Official Australian Hotlines */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-rose-600" />
              Trusted Australian Hotlines
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block">IDCARE (Identity Support)</span>
                <span className="text-teal-700 font-mono tabular-nums font-bold text-sm">1800 595 160</span>
                <span className="text-slate-500 block text-[11px]">Free national identity & cyber counseling</span>
              </li>
              <li className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block">ReportCyber (ASD / Police)</span>
                <span className="text-teal-700 font-mono tabular-nums font-bold text-sm">1300 CYBER1 (1300 292 371)</span>
                <span className="text-slate-500 block text-[11px]">Official police report for cybercrime</span>
              </li>
              <li className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block">Lifeline (24/7 Crisis Support)</span>
                <span className="text-teal-700 font-mono tabular-nums font-bold text-sm">13 11 14</span>
                <span className="text-slate-500 block text-[11px]">Free confidential emotional reassurance</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Privacy & Safety Guarantee */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-700" />
              Privacy & Trust Guarantee
            </h3>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs space-y-2 text-emerald-950">
              <p className="font-semibold">
                This platform is strictly educational and community-focused.
              </p>
              <ul className="list-disc list-inside space-y-1 text-slate-700 text-[11px]">
                <li>Zero personal data or passwords collected</li>
                <li>No real-time message verification storage</li>
                <li>No financial advice or detection guarantees</li>
                <li>All scenario examples are 100% fictional</li>
              </ul>
            </div>
            <p className="text-[11px] text-slate-600">
              Last content review date: <strong className="text-slate-900">November 2026</strong>. Aligned with ASD & Scamwatch guidance.
            </p>
          </div>
        </div>

        {/* Academic Prototype Disclaimer */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold block mb-1 text-amber-900">Academic Prototype Disclaimer</strong>
            <p>
              This website is a student-created prototype developed for an academic assessment at Flinders University. The business, products and services presented are fictional and are not available for purchase or commercial engagement. This website is intended for educational purpose only.
            </p>
          </div>
        </div>

        {/* Bottom copyright & official links */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600 text-center md:text-left">
          <p>
            © 2026 Cybersafe Community · Educational Awareness Prototype
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <a
              href="https://www.scamwatch.gov.au"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-teal-700 font-medium"
            >
              Scamwatch.gov.au <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.cyber.gov.au"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-teal-700 font-medium"
            >
              Cyber.gov.au <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.esafety.gov.au"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-teal-700 font-medium"
            >
              eSafety.gov.au <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
