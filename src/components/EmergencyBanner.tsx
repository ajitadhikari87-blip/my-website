import React from 'react';
import { AlertTriangle, PhoneCall, ArrowRight } from 'lucide-react';
import { PageId } from '../types';

interface EmergencyBannerProps {
  onNavigate: (page: PageId) => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ onNavigate }) => {
  return (
    <aside
      aria-label="Urgent scam assistance"
      className="emergency-banner bg-rose-50 border-b border-rose-200 text-rose-950 px-4 py-2 text-xs sm:text-sm font-medium"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
          <span>
            <strong className="font-bold text-rose-800">Urgent:</strong> Sent money or shared bank details? Contact your bank&apos;s 24/7 fraud team right now.
          </span>
        </div>
        <button
          onClick={() => onNavigate('get-help')}
          className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-1.5 rounded-lg font-bold text-xs transition-colors whitespace-nowrap shrink-0 shadow-xs"
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Emergency Help Steps</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </aside>
  );
};
