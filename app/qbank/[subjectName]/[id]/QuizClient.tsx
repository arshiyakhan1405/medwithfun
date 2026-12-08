'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UserButton, useUser, RedirectToSignIn } from '@clerk/nextjs';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Sun,
  Moon,
  RotateCcw,
} from 'lucide-react';
import {
  getSavedTheme,
  saveTheme,
  getUserProgress,
  markQuestionAttempted,
  resetChapterProgress,
  ThemeMode,
} from '@/lib/qbankProgress';

export interface Question {
  id: number;
  question?: string;
  questionText?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  image?: string;
}

export default function QuizClient({
  slug,
  chapterId,
  chapterTitle,
  totalChapters,
  initialQuestions,
}: {
  slug: string;
  chapterId: number;
  chapterTitle: string;
  totalChapters: number;
  initialQuestions: Question[];
}) {
  const router = useRouter();
  const { isLoaded, isSignedIn, user } = useUser();
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [attemptedIds, setAttemptedIds] = useState<number[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setTheme(getSavedTheme());
  }, []);

  useEffect(() => {
    const progress = getUserProgress(user?.id);
    setAttemptedIds(progress[`${slug}:${chapterId}`] || []);
  }, [user?.id, slug, chapterId]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-green-400 font-semibold">Loading Chapter...</p>
      </div>
    );
  }

  if (!isSignedIn) {
    return <RedirectToSignIn />;
  }

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    saveTheme(next);
  };

  const handleBackToChapters = () => {
    if (typeof window !== 'undefined' && window.history.length > 2) {
      router.back();
    } else {
      router.push(`/qbank/${slug}`);
    }
  };

  const isDark = theme === 'dark';

  const handleOptionSelect = (qId: number, optionIndex: number) => {
    setSelectedOptions((prev) => ({ ...prev, [qId]: optionIndex }));
    setShowExplanation((prev) => ({ ...prev, [qId]: true }));

    const updated = markQuestionAttempted(user?.id, slug, chapterId, qId);
    setAttemptedIds(updated[`${slug}:${chapterId}`] || []);
  };

  const toggleExplanation = (qId: number) => {
    setShowExplanation((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleResetProgress = () => {
    const updated = resetChapterProgress(user?.id, slug, chapterId);
    setAttemptedIds(updated[`${slug}:${chapterId}`] || []);
    setSelectedOptions({});
    setShowExplanation({});
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <main
      className={`min-h-screen font-sans pb-20 selection:bg-green-500 selection:text-black ${
        isDark ? 'bg-black text-white' : 'bg-[#F2F6F4] text-slate-900'
      }`}
    >
      {/* FAST SOLID TOP NAVBAR */}
      <nav
        className={`fixed top-0 w-full z-50 border-b px-4 sm:px-6 md:px-8 py-3 flex items-center justify-between ${
          isDark
            ? 'bg-black/95 border-white/10'
            : 'bg-white/95 border-slate-200/80 shadow-xs'
        }`}
      >
        <button
          onClick={handleBackToChapters}
          className={`text-xs sm:text-sm font-semibold flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
            isDark
              ? 'text-gray-300 hover:text-green-400'
              : 'text-slate-700 hover:text-emerald-700'
          }`}
        >
          <ArrowLeft size={16} />
          <span>Back to Chapters</span>
        </button>

        <div className="flex items-center gap-2.5 sm:gap-4">
          <div
            className={`text-xs px-2.5 sm:px-3 py-1 rounded-full border font-bold ${
              isDark
                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
            {attemptedIds.length}/{initialQuestions.length} Attempted
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark or Light Mode"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
              isDark
                ? 'bg-neutral-900 border-neutral-700 text-gray-200 hover:border-green-500'
                : 'bg-slate-100 border-slate-300/80 text-slate-800 hover:bg-emerald-50 hover:border-emerald-400'
            }`}
          >
            {isDark ? (
              <>
                <Sun size={14} className="text-yellow-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon size={14} className="text-emerald-700" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <UserButton />
        </div>
      </nav>

      {/* CHAPTER HERO HEADER */}
      <div
        className={`pt-24 pb-8 px-4 sm:px-6 md:px-12 border-b ${
          isDark
            ? 'bg-gradient-to-b from-green-950/30 to-black border-neutral-800'
            : 'bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 border-emerald-700/40 text-white'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${
                isDark
                  ? 'bg-green-500/10 text-green-400 border-green-500/20'
                  : 'bg-white/15 text-emerald-100 border-white/20'
              }`}
            >
              <Sparkles size={14} /> {slug === 'pyqs' ? 'Paper' : 'Chapter'} {chapterId} of{' '}
              {totalChapters || '?'}
            </div>

            {attemptedIds.length > 0 && (
              <button
                onClick={handleResetProgress}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border cursor-pointer ${
                  isDark
                    ? 'bg-neutral-900 border-neutral-700 text-gray-300 hover:text-red-400 hover:border-red-500/40'
                    : 'bg-white/15 border-white/25 text-white hover:bg-white/25'
                }`}
              >
                <RotateCcw size={12} /> Reset Chapter Progress
              </button>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl md:text-4xl font-black text-white leading-snug">
            {slug === 'pyqs' ? 'Paper' : 'Chapter'} {chapterId}: {chapterTitle}
          </h1>
          <p
            className={`text-xs sm:text-sm mt-2 ${
              isDark ? 'text-neutral-400' : 'text-emerald-100/85'
            }`}
          >
            Practice real high-yield clinical questions with detailed explanations.
          </p>
        </div>
      </div>

      {/* QUESTIONS LIST */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 pt-8 sm:pt-10 space-y-6 sm:space-y-8">
        {initialQuestions.length === 0 ? (
          <div
            className={`text-center py-20 text-sm sm:text-base ${
              isDark ? 'text-neutral-400' : 'text-slate-600'
            }`}
          >
            No questions available for this chapter yet.
          </div>
        ) : (
          initialQuestions.map((q, index) => {
            const selectedOpt = selectedOptions[q.id];
            const isAnswered = selectedOpt !== undefined;
            const displayExplanation = showExplanation[q.id];
            const wasAttemptedBefore = attemptedIds.includes(q.id);

            return (
              <div
                key={q.id}
                className={`rounded-2xl p-5 sm:p-6 md:p-8 border ${
                  isDark
                    ? 'bg-neutral-900/85 border-neutral-800 shadow-lg'
                    : 'bg-white border-slate-200/90 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDark ? 'text-green-400' : 'text-emerald-600'
                    }`}
                  >
                    Question {index + 1} of {initialQuestions.length}
                  </span>

                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      wasAttemptedBefore
                        ? isDark
                          ? 'bg-green-500/15 text-green-400'
                          : 'bg-emerald-50 text-emerald-700'
                        : isDark
                        ? 'text-neutral-500'
                        : 'text-slate-400'
                    }`}
                  >
                    {wasAttemptedBefore ? '✓ Attempted' : 'MCQ Clinical Vignette'}
                  </span>
                </div>

                <h3
                  className={`text-base sm:text-lg md:text-xl font-semibold mb-6 leading-relaxed whitespace-pre-line ${
                    isDark ? 'text-neutral-100' : 'text-slate-900'
                  }`}
                >
                  {q.question || q.questionText}
                </h3>

                {q.image && (
                  <div
                    className={`mb-6 flex justify-center rounded-xl border bg-white p-3 shadow-xs ${
                      isDark ? 'border-neutral-700' : 'border-slate-200'
                    }`}
                  >
                    <img
                      src={q.image}
                      alt={`Question ${index + 1} diagram`}
                      loading="lazy"
                      className="max-h-72 sm:max-h-80 w-auto rounded-lg object-contain"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  {q.options.map((option, optIdx) => {
                    let optionStyle = isDark
                      ? 'bg-neutral-950/70 border-neutral-800 text-neutral-200 hover:border-green-500/60'
                      : 'bg-slate-50/80 border-slate-200 text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/40';

                    if (isAnswered) {
                      if (optIdx === q.correctAnswer) {
                        optionStyle = isDark
                          ? 'bg-green-500/15 border-green-500 text-green-300 font-semibold'
                          : 'bg-emerald-50 border-emerald-600 text-emerald-900 font-semibold';
                      } else if (optIdx === selectedOpt) {
                        optionStyle = isDark
                          ? 'bg-red-500/15 border-red-500 text-red-300'
                          : 'bg-red-50 border-red-500 text-red-900';
                      } else {
                        optionStyle = isDark
                          ? 'bg-neutral-950/40 border-neutral-800/70 text-neutral-500'
                          : 'bg-slate-50/40 border-slate-200/60 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={isAnswered}
                        onClick={() => handleOptionSelect(q.id, optIdx)}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-xl border flex items-center justify-between gap-3 text-sm md:text-base ${optionStyle} ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 border ${
                              isAnswered && optIdx === q.correctAnswer
                                ? 'bg-green-500 text-black border-green-500'
                                : isAnswered && optIdx === selectedOpt
                                ? 'bg-red-500 text-white border-red-500'
                                : isDark
                                ? 'bg-neutral-900 border-neutral-700 text-neutral-300'
                                : 'bg-white border-slate-300 text-slate-700'
                            }`}
                          >
                            {optionLabels[optIdx] || optIdx + 1}
                          </span>
                          <span className="pt-0.5 leading-snug">{option}</span>
                        </div>

                        {isAnswered && optIdx === q.correctAnswer && (
                          <CheckCircle2
                            size={18}
                            className={
                              isDark
                                ? 'text-green-400 shrink-0'
                                : 'text-emerald-600 shrink-0'
                            }
                          />
                        )}
                        {isAnswered &&
                          optIdx === selectedOpt &&
                          optIdx !== q.correctAnswer && (
                            <XCircle size={18} className="text-red-500 shrink-0" />
                          )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`mt-6 pt-4 border-t ${
                      isDark ? 'border-neutral-800' : 'border-slate-200'
                    }`}
                  >
                    <button
                      onClick={() => toggleExplanation(q.id)}
                      className={`text-xs font-semibold hover:underline flex items-center gap-1.5 cursor-pointer ${
                        isDark ? 'text-green-400' : 'text-emerald-700'
                      }`}
                    >
                      <HelpCircle size={14} />{' '}
                      {displayExplanation
                        ? 'Hide Detailed Explanation'
                        : 'View Detailed Explanation'}
                    </button>

                    {displayExplanation && (
                      <div
                        className={`mt-3 p-4 rounded-xl border text-sm leading-relaxed whitespace-pre-line ${
                          isDark
                            ? 'bg-neutral-950 border-neutral-800 text-neutral-300'
                            : 'bg-emerald-50/70 border-emerald-200 text-slate-800'
                        }`}
                      >
                        <strong
                          className={`block mb-1 ${
                            isDark ? 'text-green-400' : 'text-emerald-800'
                          }`}
                        >
                          Clinical Rationale:
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </main>
  );
}