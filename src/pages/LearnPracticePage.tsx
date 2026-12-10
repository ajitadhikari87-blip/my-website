import React, { useState } from 'react';
import { 
  GraduationCap, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Video, 
  MessageCircle, 
  BookOpen, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Play, 
  ChevronRight,
  Award,
  Users
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { DISCUSSION_CARDS } from '../data/discussionCards';
import { GLOSSARY_TERMS } from '../data/glossaryData';
import { EDUCATIONAL_ARTICLES } from '../data/articles';
import { getPersonaById } from '../data/personas';
import { ArticleCard } from '../components/ArticleCard';
import { ImpactSurveyWidget } from '../components/ImpactSurveyWidget';
import { trackEvent } from '../services/analytics';
import { PageId, PersonaId } from '../types';

interface LearnPracticePageProps {
  onNavigate: (page: PageId) => void;
  selectedPersona: PersonaId;
}

export const LearnPracticePage: React.FC<LearnPracticePageProps> = ({ onNavigate, selectedPersona }) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [answeredState, setAnsweredState] = useState<{ [qId: number]: number }>({});
  const [quizFinished, setQuizFinished] = useState(false);

  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null);

  const activePersona = getPersonaById(selectedPersona);
  const pageArticles = EDUCATIONAL_ARTICLES.filter((a) => a.pageId === 'learn-practice');

  const currentQ = QUIZ_QUESTIONS[currentQuestionIdx];
  const hasAnsweredCurrent = selectedOptionIdx !== null;

  const handleSelectOption = (idx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedOptionIdx(idx);
    setAnsweredState((prev) => ({
      ...prev,
      [currentQ.id]: idx,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
      setSelectedOptionIdx(null);
    } else {
      setQuizFinished(true);
      trackEvent('quiz_completed', {
        score,
        total: QUIZ_QUESTIONS.length,
        age_group: selectedPersona,
      });
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setAnsweredState({});
    setQuizFinished(false);
  };

  const score = Object.entries(answeredState).reduce((acc, [qId, optIdx]) => {
    const q = QUIZ_QUESTIONS.find((item) => item.id === Number(qId));
    if (q && q.options[optIdx]?.isCorrect) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const videoScenarios = [
    {
      id: 'video-toll',
      title: 'Deconstructing the Road Toll SMS',
      duration: '1:45 min',
      audience: 'Adults & Commuters (18–59)',
      summary: 'Watch how scammers spoof official sender names and create fake urgency on your lock screen.',
    },
    {
      id: 'video-gaming',
      title: 'Gaming Skin Giveaways & Hijacked Accounts',
      duration: '2:10 min',
      audience: 'Teens & Youth (12–17)',
      summary: 'Why free Discord or Steam skin links steal your inventory and how to recover a hacked account.',
    },
    {
      id: 'video-phone-call',
      title: 'The "Telstra/NBN Technician" Landline Scam',
      duration: '2:30 min',
      audience: 'Seniors (60+)',
      summary: 'Learn what to say and why hanging up right away is the safest move when a caller asks for AnyDesk.',
    },
  ];

  return (
    <div className="space-y-14 pb-16">
      
      {/* Light Hero Header */}
      <section className="bg-gradient-to-b from-indigo-50/70 via-sky-50/50 to-slate-50 border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-indigo-800 text-xs font-bold">
            <GraduationCap className="w-4 h-4" />
            <span>Interactive Skills Training</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Learn & Practice: Build Your Scam Radar
          </h1>
          <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Test your skills with our private 5-question quiz, explore family conversation cards, and read plain-English cyber safety definitions.
          </p>

          {activePersona && (
            <div className="inline-flex items-center gap-2 bg-white border border-sky-200 text-sky-900 px-4 py-2 rounded-xl text-xs font-semibold shadow-2xs">
              <Users className="w-4 h-4 text-sky-700" />
              <span>
                Tailored learning view for <strong>{activePersona.ageGroupLabel} ({activePersona.ageRange})</strong>
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Balanced Reading Guide Section */}
      {pageArticles.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
              <BookOpen className="w-4 h-4" />
              <span>Family Learning Article</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              How Households Talk Calmly About Online Mistakes
            </h2>
          </div>

          <div className="space-y-6">
            {pageArticles.map((article) => (
              <ArticleCard key={article.id} article={article} defaultExpanded={true} />
            ))}
          </div>
        </section>
      )}

      {/* 5-Question Interactive Fictional-Scenario Quiz */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          
          {/* Light Quiz Header Bar */}
          <div className="bg-sky-50/90 border-b border-sky-200 text-slate-900 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-teal-800 font-bold">
                <span>Scenario Quiz</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Question {currentQuestionIdx + 1} of {QUIZ_QUESTIONS.length}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold mt-1 text-slate-900">
                Fictional Scam Detection Challenge
              </h2>
            </div>
            
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 bg-white px-3 py-1.5 rounded-xl border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>100% Local · Zero Data Stored</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-100 h-2">
            <div
              className="bg-teal-600 h-2 transition-all duration-300"
              style={{ width: `${((currentQuestionIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>

          {/* Quiz Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {!quizFinished ? (
              <>
                <div className="space-y-2">
                  <div className="text-xs font-bold text-teal-700">
                    Scenario: {currentQ.scenario}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {currentQ.context}
                  </h3>
                </div>

                {/* Options List */}
                <div className="space-y-3">
                  {currentQ.options.map((option, idx) => {
                    const isSelected = selectedOptionIdx === idx;
                    const showFeedback = hasAnsweredCurrent;
                    
                    let cardStyle = 'border-slate-200 hover:border-teal-400 bg-white';
                    if (showFeedback) {
                      if (option.isCorrect) {
                        cardStyle = 'border-emerald-500 bg-emerald-50/70';
                      } else if (isSelected) {
                        cardStyle = 'border-rose-400 bg-rose-50/70';
                      } else {
                        cardStyle = 'border-slate-200 opacity-65 bg-slate-50';
                      }
                    }

                    return (
                      <div key={idx} className="space-y-2">
                        <button
                          type="button"
                          onClick={() => handleSelectOption(idx)}
                          disabled={hasAnsweredCurrent}
                          className={`w-full text-left p-4 rounded-xl border-2 transition-colors flex items-start gap-3 ${cardStyle}`}
                        >
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${
                            showFeedback && option.isCorrect
                              ? 'bg-emerald-600 text-white'
                              : showFeedback && isSelected
                              ? 'bg-rose-600 text-white'
                              : 'bg-sky-100 text-sky-900'
                          }`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-sm font-semibold text-slate-800 leading-normal flex-1">
                            {option.text}
                          </span>
                          {showFeedback && option.isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          )}
                          {showFeedback && isSelected && !option.isCorrect && (
                            <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                          )}
                        </button>

                        {showFeedback && (isSelected || option.isCorrect) && (
                          <div className={`p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                            option.isCorrect
                              ? 'bg-emerald-50 text-emerald-950 border border-emerald-200'
                              : 'bg-rose-50 text-rose-950 border border-rose-200'
                          }`}>
                            <strong>{option.isCorrect ? 'Why this is safe: ' : 'Why this is risky: '}</strong>
                            {option.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {hasAnsweredCurrent && (
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-slate-700 font-medium">
                      <strong>Key Takeaway:</strong> {currentQ.educationalTakeaway}
                    </div>
                    <button
                      onClick={handleNextQuestion}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <span>{currentQuestionIdx === QUIZ_QUESTIONS.length - 1 ? 'See Results' : 'Next Question'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-6 space-y-6">
                <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-800 mx-auto flex items-center justify-center">
                  <Award className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-slate-900">Quiz Completed!</h3>
                  <p className="text-sm sm:text-base text-slate-700">
                    You scored <strong className="text-teal-700 text-lg tabular-nums">{score} out of 5</strong> on Australian scam scenarios.
                  </p>
                </div>

                <div className="p-4 bg-sky-50/70 rounded-2xl border border-sky-200 max-w-lg mx-auto text-xs sm:text-sm text-slate-700 space-y-1.5">
                  <p className="font-bold text-slate-900">
                    {score >= 4
                      ? 'Great job! You have a sharp eye for common phishing and impersonation tricks.'
                      : 'Nice try! Scammers rely on urgency. Review the Spot a Scam page to sharpen your skills.'}
                  </p>
                  <p className="text-slate-600 text-xs">
                    No answers or personal details are ever stored.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Quiz Again</span>
                  </button>
                  <button
                    onClick={() => onNavigate('secure-accounts')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm transition-colors"
                  >
                    <span>Go to Security Checklist</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Family Discussion Cards */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-10 space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-bold mb-1">
                <MessageCircle className="w-4 h-4" />
                <span>Conversation Starters</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Family Cyber Discussion Cards
              </h2>
              <p className="text-sm text-slate-700 mt-1">
                Use these questions at home to build open, supportive family safety habits.
              </p>
            </div>
            <div className="text-xs font-bold text-amber-900 bg-white border border-amber-200 px-3 py-1.5 rounded-lg self-start sm:self-auto tabular-nums">
              Card {activeCardIdx + 1} of {DISCUSSION_CARDS.length}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-amber-200 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="font-bold text-amber-900">
                Topic: {DISCUSSION_CARDS[activeCardIdx].topic}
              </span>
              <span className="font-medium">
                Best for: {DISCUSSION_CARDS[activeCardIdx].targetAudience}
              </span>
            </div>

            <h3 className="text-base sm:text-xl font-bold text-slate-900 leading-snug">
              &quot;{DISCUSSION_CARDS[activeCardIdx].question}&quot;
            </h3>

            <div className="p-3.5 bg-slate-50 rounded-xl text-xs sm:text-sm text-slate-700 space-y-1 border border-slate-200">
              <strong className="text-slate-900 block">Why this matters:</strong>
              <p>{DISCUSSION_CARDS[activeCardIdx].whyItMatters}</p>
            </div>

            <div>
              <strong className="text-xs text-slate-700 block mb-2">
                Helpful Family Agreements:
              </strong>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {DISCUSSION_CARDS[activeCardIdx].suggestedAnswers.map((ans, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-amber-50/60 p-2.5 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                    <span>{ans}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setActiveCardIdx((prev) => (prev > 0 ? prev - 1 : DISCUSSION_CARDS.length - 1))}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-bold transition-colors"
            >
              Previous Card
            </button>
            <div className="flex gap-1.5">
              {DISCUSSION_CARDS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCardIdx(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeCardIdx === idx ? 'bg-amber-700 w-6' : 'bg-amber-300'
                  }`}
                  aria-label={`Jump to discussion card ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActiveCardIdx((prev) => (prev < DISCUSSION_CARDS.length - 1 ? prev + 1 : 0))}
              className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              Next Card
            </button>
          </div>

        </div>
      </section>

      {/* Light Video & Visual Scenario Hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
            <Video className="w-4 h-4" />
            <span>Educational Scenario Walkthroughs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Short Visual Scenario Lessons
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Quick visual guides showing how common Australian scam tactics unfold.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videoScenarios.map((vid) => (
            <div
              key={vid.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col justify-between"
            >
              {/* Soft Light Video Preview Placeholder */}
              <div
                className="relative aspect-video bg-gradient-to-br from-sky-100 via-teal-50 to-cyan-100 border-b border-slate-200 flex items-center justify-center group cursor-pointer"
                onClick={() => {
                  setActiveVideoModal(vid.title);
                  trackEvent('video_walkthrough_opened', { title: vid.title, video_id: vid.id });
                }}
              >
                <div className="w-14 h-14 rounded-full bg-teal-700 group-hover:bg-teal-800 group-hover:scale-105 text-white flex items-center justify-center shadow-md transition-all">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
                <span className="absolute bottom-2 right-2 text-[11px] font-mono tabular-nums bg-white/90 text-slate-800 border border-slate-200 px-2 py-0.5 rounded font-semibold">
                  {vid.duration}
                </span>
                <span className="absolute top-2 left-2 text-[11px] font-bold bg-white/90 text-teal-900 border border-teal-200 px-2 py-0.5 rounded">
                  Interactive Explainer
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-teal-700 block mb-1">
                    For: {vid.audience}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{vid.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {vid.summary}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveVideoModal(vid.title);
                    trackEvent('video_walkthrough_opened', { title: vid.title, video_id: vid.id });
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open Scenario Walkthrough</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Light Video Simulation Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Video className="w-5 h-5 text-teal-700" />
                {activeVideoModal}
              </h3>
              <button
                onClick={() => setActiveVideoModal(null)}
                className="text-slate-500 hover:text-slate-900 font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>
            
            <div className="bg-sky-50 text-slate-800 p-5 rounded-xl border border-sky-200 space-y-3 text-xs sm:text-sm leading-relaxed">
              <div className="flex items-center gap-2 text-teal-800 font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Key Learning Breakdown</span>
              </div>
              <p>
                1. <strong>The Hook:</strong> Scammers create relatable emotional situations (an overdue toll, free tournament skin, or virus warning).
              </p>
              <p>
                2. <strong>The Trap:</strong> They send a link to a fake website that looks identical to official portals (Steam, myGov, Linkt, or your bank).
              </p>
              <p>
                3. <strong>The Protection:</strong> Always check the web address. Genuine Australian agencies use <code className="bg-white px-1 rounded border border-sky-200 font-mono">.gov.au</code> or verified domains. When in doubt, visit the site yourself rather than clicking a link.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveVideoModal(null)}
                className="px-5 py-2.5 rounded-xl bg-teal-700 text-white font-bold text-xs sm:text-sm hover:bg-teal-800 transition-colors"
              >
                Close Walkthrough
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cyber Terminology Plain-English Glossary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-bold">
            <BookOpen className="w-4 h-4" />
            <span>No-Jargon Dictionary</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Cyber Safety Terms in Plain English
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Clear explanations of common online safety words without confusing technical jargon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GLOSSARY_TERMS.map((term, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-teal-900">{term.term}</h3>
                <p className="text-xs sm:text-sm text-slate-700 mt-1.5 leading-relaxed">
                  {term.simpleDefinition}
                </p>
              </div>

              <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                <div className="bg-slate-50 p-2.5 rounded-xl text-slate-700 border border-slate-100">
                  <strong className="text-slate-900 block mb-0.5">Real-life example:</strong>
                  {term.exampleInRealLife}
                </div>
                <div className="text-teal-900 bg-teal-50/70 border border-teal-200 p-2.5 rounded-xl font-medium">
                  <strong className="block text-teal-950 mb-0.5">Safety rule:</strong>
                  {term.safetyTip}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Post-Practice Impact Feedback */}
      <ImpactSurveyWidget pageId="learn-practice" pageLabel="Learn & Practice" />

    </div>
  );
};
