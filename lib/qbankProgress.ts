"use client";

export type ThemeMode = "dark" | "light";

const THEME_KEY = "medwithfun_qbank_theme";

export function getSavedTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const saved = localStorage.getItem(THEME_KEY);
  return saved === "light" ? "light" : "dark";
}

export function saveTheme(theme: ThemeMode) {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_KEY, theme);
}

// Har user ke attempted questions: { "anatomy:1": [1, 2, 5], "surgery:6": [1, 3] }
export type UserProgressMap = Record<string, number[]>;

function getStorageKey(userId?: string | null) {
  return `medwithfun_progress_${userId || "guest"}`;
}

export function getUserProgress(userId?: string | null): UserProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(getStorageKey(userId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function markQuestionAttempted(
  userId: string | null | undefined,
  subject: string,
  chapterId: number,
  questionId: number
): UserProgressMap {
  const current = getUserProgress(userId);
  const key = `${subject.toLowerCase()}:${chapterId}`;
  const existing = new Set(current[key] || []);
  existing.add(questionId);
  const updated = { ...current, [key]: Array.from(existing) };
  if (typeof window !== "undefined") {
    localStorage.setItem(getStorageKey(userId), JSON.stringify(updated));
  }
  return updated;
}

export function resetChapterProgress(
  userId: string | null | undefined,
  subject: string,
  chapterId: number
): UserProgressMap {
  const current = getUserProgress(userId);
  const key = `${subject.toLowerCase()}:${chapterId}`;
  const updated = { ...current };
  delete updated[key];
  if (typeof window !== "undefined") {
    localStorage.setItem(getStorageKey(userId), JSON.stringify(updated));
  }
  return updated;
}