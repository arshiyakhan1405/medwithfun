'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserButton, useUser, RedirectToSignIn } from '@clerk/nextjs';
import { BookOpen, ArrowRight, Sun, Moon, Layers, CheckCircle2 } from 'lucide-react';
import {
  getSavedTheme,
  saveTheme,
  getUserProgress,
  ThemeMode,
  UserProgressMap,
} from '@/lib/qbankProgress';

export interface ChapterWithCount {
  id: number;
  title: string;
  totalQuestions: number;
}

export default function SubjectChaptersClient({
  slug,
  subjectTitle,
  chapters,
}: {
  slug: string;
  subjectTitle: string;
  chapters: ChapterWithCount[];
}) {
  const router = useRouter();
  const { isLoaded, isSignedIn, user } = useUser();
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [progress, setProgress] = useState<UserProgressMap>({});

  useEffect(() => {
    setTheme(getSavedTheme());
  }, []);

  useEffect(() => {
    setProgress(getUserProgress(user?.id));
  }, [user?.id]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-green-400 font-semibold animate-pulse">Loading Chapters...</p>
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

  const handleBackToSubjects = () => {
    if (typeof window !== 'undefined' && window.history.length > 2) {
      router.back();
    } else {
      router.push('/qbank');
    }
  };

  const isDark = theme === 'dark';

  const totalSubjectQs = chapters.reduce((sum, ch) => sum + ch.totalQuestions, 0);
  const totalSubjectAttempted = chapters.reduce((sum, ch) => {
    const done = (progress[`${slug}:${ch.id}`] || []).length;
    return sum + Math.min(done, ch.totalQuestions || done);
  }, 0);

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-200 ${
        isDark ? 'bg-black text-white' : 'bg-[#F2F6F4] text-slate-900'
      }`}
    >
      {/* FIXED TOP NAVBAR */}
      <nav
        className={`fixed top-0 w-full z-50 border-b px-4 sm:px-6 md:px-8 py-3.5 flex items-center justify-between transition-colors ${
          isDark
            ? 'bg-black/95 border-white/10'
            : 'bg-white/95 border-slate-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)]'
        }`}
      >
        <Link
          href="/"
          className={`text-lg sm:text-xl font-black tracking-wider uppercase flex items-center gap-1.5 ${
            isDark ? 'text-green-400' : 'text-emerald-700'
          }`}
        >
          Med With Fun 🩺
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={handleBackToSubjects}
            className={`text-xs sm:text-sm font-semibold transition cursor-pointer ${
              isDark
                ? 'text-gray-300 hover:text-green-400'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            All Subjects
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark or Light Mode"
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
              isDark
                ? 'bg-neutral-900 border-neutral-700 text-gray-200 hover:border-green-500'
                : 'bg-slate-100 border-slate-300/80 text-slate-800 hover:bg-emerald-50 hover:border-emerald-400'
            }`}
          >
            {isDark ? (
              <>
                <Sun size={14} className="text-yellow-400" />
                <span className="hidden sm:inline">Light Mode</span>
              </>
            ) : (
              <>
                <Moon size={14} className="text-emerald-700" />
                <span className="hidden sm:inline">Dark Mode</span>
              </>
            )}
          </button>

          <UserButton />
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="pt-22 sm:pt-24 px-4 sm:px-6 md:p-10 max-w-7xl mx-auto pb-14">
        {/* HERO BANNER */}
        <div
          className={`mb-8 sm:mb-10 rounded-3xl p-6 sm:p-8 md:p-10 border transition-all flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 ${
            isDark
              ? 'bg-gradient-to-r from-green-950/40 via-emerald-950/30 to-black border-green-500/30 shadow-2xl'
              : 'bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 border-emerald-700/40 text-white shadow-[0_12px_32px_-8px_rgba(6,95,70,0.35)]'
          }`}
        >
          <div>
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-semibold mb-3">
              <button
                onClick={handleBackToSubjects}
                className={`cursor-pointer ${
                  isDark
                    ? 'text-gray-400 hover:text-green-400 transition'
                    : 'text-emerald-200 hover:text-white transition'
                }`}
              >
                Q-Bank Dashboard
              </button>
              <span className={isDark ? 'text-gray-600' : 'text-emerald-400'}>/</span>
              <span className={isDark ? 'text-green-400' : 'text-emerald-200'}>
                {subjectTitle}
              </span>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3 border ${
                isDark
                  ? 'bg-green-500/20 text-green-400 border-green-500/30'
                  : 'bg-white/15 text-emerald-100 border-white/20'
              }`}
            >
              Master Series • {chapters.length} High-Yield {slug === 'pyqs' ? 'Papers' : 'Chapters'}
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
              {subjectTitle}{' '}
              <span className={isDark ? 'text-green-400' : 'text-emerald-300'}>
                Q-Bank
              </span>
            </h1>

            <p
              className={`max-w-2xl text-sm md:text-base ${
                isDark ? 'text-gray-400' : 'text-emerald-100/85'
              }`}
            >
              Select any {slug === 'pyqs' ? 'paper' : 'chapter'} below to practice clinical
              high-yield questions with detailed explanations.
            </p>
          </div>

          {/* Right Summary Card */}
          <div
            className={`rounded-2xl p-4 sm:p-5 border shrink-0 flex items-center gap-4 ${
              isDark
                ? 'bg-neutral-900/90 border-neutral-800'
                : 'bg-white/10 border-white/20'
            }`}
          >
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                isDark
                  ? 'bg-green-500/15 text-green-400'
                  : 'bg-white/15 text-emerald-200'
              }`}
            >
              <Layers size={22} />
            </div>
            <div>
              <p
                className={`text-xs font-medium ${
                  isDark ? 'text-gray-400' : 'text-emerald-200'
                }`}
              >
                Attempted Progress
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-white">
                {totalSubjectAttempted} / {totalSubjectQs} Qs
              </p>
            </div>
          </div>
        </div>

        {/* AVAILABLE CHAPTERS HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <h2
            className={`text-lg sm:text-xl font-bold flex items-center gap-2 ${
              isDark ? 'text-white' : 'text-slate-800'
            }`}
          >
            <BookOpen
              className={isDark ? 'text-green-400' : 'text-emerald-600'}
              size={22}
            />{' '}
            {slug === 'pyqs' ? 'Available PYQ Papers' : 'Available Chapters'}
          </h2>
          <span
            className={`text-xs px-3 py-1.5 rounded-full border self-start sm:self-auto ${
              isDark
                ? 'bg-neutral-900 border-neutral-800 text-gray-400'
                : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            Click card to start practicing
          </span>
        </div>

        {/* CHAPTERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {chapters.map((chapter) => {
            const attemptedIds = progress[`${slug}:${chapter.id}`] || [];
            const attempted = attemptedIds.length;
            const total = chapter.totalQuestions;
            const pct =
              total > 0 ? Math.min(100, Math.round((attempted / total) * 100)) : 0;
            const isCompleted = total > 0 && attempted >= total;

            return (
              <Link
                key={chapter.id}
                href={`/qbank/${slug}/${chapter.id}`}
                className={`group rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between ${
                  isDark
                    ? 'bg-neutral-900 border-neutral-800 hover:border-green-500/60 hover:bg-neutral-900/90'
                    : 'bg-white border-slate-200/90 shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_-6px_rgba(16,185,129,0.18)] hover:border-emerald-400 hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                        isDark
                          ? 'bg-green-500/10 text-green-400 border-green-500/20'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {slug === 'pyqs' ? `Paper ${chapter.id}` : `Chapter ${chapter.id}`}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                        isCompleted
                          ? isDark
                            ? 'bg-green-500/20 text-green-300'
                            : 'bg-emerald-100 text-emerald-800'
                          : attempted > 0
                          ? isDark
                            ? 'bg-neutral-800 text-green-400'
                            : 'bg-emerald-50 text-emerald-700'
                          : isDark
                          ? 'bg-neutral-800 text-gray-400'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isCompleted && <CheckCircle2 size={12} />}
                      {attempted}/{total} Attempted
                    </span>
                  </div>

                  <h3
                    className={`text-base font-bold leading-snug mb-4 ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {chapter.title}
                  </h3>
                </div>

                <div>
                  {/* Progress Bar */}
                  <div
                    className={`w-full h-1.5 rounded-full overflow-hidden mb-3 ${
                      isDark ? 'bg-neutral-800' : 'bg-slate-100'
                    }`}
                  >
                    <div
                      className={`h-full transition-all duration-300 ${
                        isDark ? 'bg-green-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`flex items-center gap-1.5 font-medium ${
                        attempted > 0
                          ? isDark
                            ? 'text-green-400'
                            : 'text-emerald-600'
                          : isDark
                          ? 'text-gray-400'
                          : 'text-slate-500'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          attempted > 0
                            ? 'bg-green-500'
                            : isDark
                            ? 'bg-gray-500'
                            : 'bg-slate-400'
                        }`}
                      />
                      {attempted > 0 ? `${pct}% Completed` : 'Ready to Practice'}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 font-bold group-hover:translate-x-0.5 transition-transform ${
                        isDark ? 'text-green-400' : 'text-emerald-600'
                      }`}
                    >
                      Start <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}