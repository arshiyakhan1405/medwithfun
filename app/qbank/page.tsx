'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { UserButton, useUser, RedirectToSignIn } from '@clerk/nextjs';
import { BookOpen, Sparkles, ArrowRight, ArrowLeft,  Sun, Moon } from 'lucide-react';
import { 
  getSavedTheme,
  saveTheme,
  getUserProgress,
  ThemeMode,
  UserProgressMap,
} from '@/lib/qbankProgress';

const mbbsSubjects = [
  { id: 'anatomy', name: 'Human Anatomy', totalQ: 1531, isFree: true, icon: 'ðŸ¦´' },
  { id: 'physiology', name: 'Physiology', totalQ: 956, isFree: true, icon: 'ðŸ«€' },
  { id: 'pathology', name: 'Pathology', totalQ: 1453, isFree: false, icon: 'ðŸ”¬' },
  { id: 'pharmacology', name: 'Pharmacology', totalQ: 1187, isFree: false, icon: 'ðŸ’Š' },
  { id: 'biochemistry', name: 'Biochemistry', totalQ: 657, isFree: false, icon: 'ðŸ§¬' },
  { id: 'microbiology', name: 'Microbiology', totalQ: 909, isFree: false, icon: 'ðŸ¦ ' },
  { id: 'forensic', name: 'Forensic Medicine', totalQ: 513, isFree: false, icon: 'âš–ï¸' },
  { id: 'ent', name: 'ENT (Otolaryngology)', totalQ: 536, isFree: false, icon: 'ðŸ‘‚' },
  { id: 'ophthalmology', name: 'Ophthalmology', totalQ: 592, isFree: false, icon: 'ðŸ‘ï¸' },
  { id: 'psm', name: 'Community Medicine (PSM)', totalQ: 1169, isFree: false, icon: 'ðŸŒ' },
  { id: 'medicine', name: 'General Medicine', totalQ: 2207, isFree: false, icon: 'ðŸ©º' },
  { id: 'surgery', name: 'General Surgery', totalQ: 1809, isFree: false, icon: 'ðŸ”ª' },
  { id: 'pediatrics', name: 'Pediatrics', totalQ: 750, isFree: false, icon: 'ðŸ‘¶' },
  { id: 'obgyn', name: 'Obstetrics & Gynecology', totalQ: 1420, isFree: false, icon: 'ðŸ¤°' },
  { id: 'orthopaedics', name: 'Orthopaedics', totalQ: 640, isFree: false, icon: 'ðŸ¦´' },
  { id: 'radiology', name: 'Radiology', totalQ: 480, isFree: false, icon: 'ðŸ“¡' },
  { id: 'anaesthesia', name: 'Anaesthesia', totalQ: 390, isFree: false, icon: 'ðŸ’‰' },
  { id: 'psychiatry', name: 'Psychiatry', totalQ: 420, isFree: false, icon: 'ðŸ§ ' },
  { id: 'dermatology', name: 'Dermatology', totalQ: 380, isFree: false, icon: 'ðŸŒ¿' },
  // { id: 'pyqs', name: 'High-Yield PYQs (All India)', totalQ: 5122, isFree: false, icon: 'â­' },
];

export default function QBankDashboard() {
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
        <p className="text-green-400 font-semibold animate-pulse">Loading Q-Bank...</p>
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

  const isDark = theme === 'dark';

  const getSubjectAttempted = (subjectId: string) => {
    let attempted = 0;
    Object.entries(progress).forEach(([key, ids]) => {
      if (key.startsWith(`${subjectId.toLowerCase()}:`)) {
        attempted += ids.length;
      }
    });
    return attempted;
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-200 ${
        isDark ? 'bg-black text-white' : 'bg-[#F2F6F4] text-slate-900'
      }`}
    >
      {/* PROFESSIONAL FIXED HEADER */}
      <nav
        className={`fixed top-0 w-full z-50 backdrop-blur-md border-b px-4 sm:px-6 md:px-8 py-3.5 flex items-center justify-between transition-colors ${
          isDark
            ? 'bg-black/85 border-white/10'
            : 'bg-white/95 border-slate-200/80 shadow-[0_2px_10px_rgba(0,0,0,0.03)]'
        }`}
      >
        <Link
          href="/"
          className={`text-lg sm:text-xl font-black tracking-wider uppercase flex items-center gap-1.5 ${
            isDark ? 'text-green-400' : 'text-emerald-700'
          }`}
        >
          Med With Fun ðŸ©º
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className={`text-xs sm:text-sm font-semibold transition ${
              isDark
                ? 'text-gray-300 hover:text-green-400'
                : 'text-slate-600 hover:text-emerald-700'
            }`}
          >
            Home
          </Link>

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

      {/* MAIN CONTENT WRAPPER */}
      <div className="pt-22 sm:pt-24 px-4 sm:px-6 md:p-10 max-w-7xl mx-auto pb-14">
        {/* Hero Banner */}
        <div
          className={`mb-8 sm:mb-12 rounded-3xl p-6 sm:p-8 md:p-10 border transition-all ${
            isDark
              ? 'bg-gradient-to-r from-green-950/40 via-emerald-950/30 to-black border-green-500/30 shadow-2xl'
              : 'bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 border-emerald-700/40 text-white shadow-[0_12px_32px_-8px_rgba(6,95,70,0.35)]'
          }`}
        >
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3 border ${
              isDark
                ? 'bg-green-500/20 text-green-400 border-green-500/30'
                : 'bg-white/15 text-emerald-100 border-white/20 backdrop-blur-sm'
            }`}
          >
            <Sparkles size={14} /> Ultimate Medical Question Bank
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
            MBBS Master Q-Bank{' '}
            <span className={isDark ? 'text-green-400' : 'text-emerald-300'}>
              2026 Edition
            </span>
          </h1>
          <p
            className={`max-w-2xl text-sm md:text-base ${
              isDark ? 'text-gray-400' : 'text-emerald-100/85'
            }`}
          >
            High-yield clinical vignettes, accurate explanations, and structured
            topic-wise practice curated strictly for medical mastery.
          </p>
        </div>

        {/* Subjects Grid (Mobile: 1 col, Tablet: 2 cols, Laptop: 3 cols) */}
        <div>
          <h2
            className={`text-lg sm:text-xl font-bold mb-6 flex items-center gap-2 ${
              isDark ? 'text-white' : 'text-slate-800'
            }`}
          >
            <BookOpen
              className={isDark ? 'text-green-400' : 'text-emerald-600'}
              size={22}
            />{' '}
            Select MBBS Subject
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {mbbsSubjects.map((subject) => {
              const attempted = getSubjectAttempted(subject.id);
              const pct =
                subject.totalQ > 0
                  ? Math.min(100, Math.round((attempted / subject.totalQ) * 100))
                  : 0;

              return (
                <div
                  key={subject.id}
                  className={`group rounded-2xl p-5 sm:p-6 border transition-all duration-200 flex flex-col justify-between ${
                    isDark
                      ? 'bg-neutral-900 border-neutral-800 hover:border-green-500/50'
                      : 'bg-white border-slate-200/90 shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_-6px_rgba(16,185,129,0.18)] hover:border-emerald-400 hover:-translate-y-0.5'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl border transition-transform group-hover:scale-105 ${
                          isDark
                            ? 'bg-neutral-800 border-neutral-700'
                            : 'bg-gradient-to-br from-emerald-50 to-teal-100/70 border-emerald-200/80'
                        }`}
                      >
                        {subject.icon}
                      </div>
                      <span
                        className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-semibold ${
                          isDark
                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                            : subject.isFree
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {subject.isFree ? 'Free Demo' : 'Unlocked'}
                      </span>
                    </div>

                    <h3
                      className={`text-lg font-bold mb-1 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {subject.name}
                    </h3>

                    <div className="flex items-center justify-between text-xs mb-2.5">
                      <span className={isDark ? 'text-gray-400' : 'text-slate-500 font-medium'}>
                        {subject.totalQ} High-Yield MCQs
                      </span>
                      <span
                        className={`font-semibold ${
                          isDark ? 'text-green-400' : 'text-emerald-600'
                        }`}
                      >
                        {attempted} Attempted ({pct}%)
                      </span>
                    </div>

                    {/* Attempted Progress Bar */}
                    <div
                      className={`w-full h-1.5 rounded-full overflow-hidden mb-5 ${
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
                  </div>

                  <Link
                    href={`/qbank/${subject.id}`}
                    className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-green-500/10 hover:bg-green-500 text-green-400 hover:text-black border-green-500/30'
                        : 'bg-emerald-50/90 hover:bg-emerald-600 text-emerald-700 hover:text-white border-emerald-200 hover:border-emerald-600'
                    }`}
                  >
                    Start Practice <ArrowRight size={16} />
                  </Link>
                  <Link
            href="/"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold mb-4 transition ${
              isDark
                ? 'text-green-400 hover:text-green-300'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
