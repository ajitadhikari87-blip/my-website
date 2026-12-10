import React, { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { Article } from '../data/articles';

interface ArticleCardProps {
  article: Article;
  defaultExpanded?: boolean;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, defaultExpanded = true }) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-2 font-semibold">
          <BookOpen className="w-4 h-4 text-teal-700 flex-shrink-0" />
          <span className="text-teal-800">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>For: {article.targetAudience}</span>
        </div>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900 font-bold text-xs py-1 px-2.5 rounded-lg bg-teal-50 border border-teal-200 transition-colors"
        >
          <span>{expanded ? 'Collapse article' : 'Read full article'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          {article.title}
        </h3>
        <p className="text-sm sm:text-base font-medium text-slate-600 leading-relaxed">
          {article.subtitle}
        </p>
      </div>

      {expanded && (
        <div className="pt-2 space-y-5">
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-prose">
            {article.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900">
              Key Takeaways From This Guide
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
};
