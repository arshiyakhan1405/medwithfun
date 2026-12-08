import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { allSubjectsChapters } from '@/lib/chaptersdata';
import QuizClient, { Question } from './QuizClient';

export default async function ChapterQuizPage({
  params,
}: {
  params: Promise<{ subjectName: string; id: string }>;
}) {
  const { subjectName, id } = await params;
  const slug = subjectName.toLowerCase();
  const chapterId = parseInt(id.replace('chapter-', ''), 10);

  const chapters = allSubjectsChapters[slug];
  if (!chapters || Number.isNaN(chapterId)) {
    notFound();
  }

  const currentChapter = chapters.find((ch) => ch.id === chapterId);
  if (!currentChapter) {
    notFound();
  }

  let questions: Question[] = [];
  try {
    const filePath = path.join(
      process.cwd(),
      'lib',
      'data',
      slug,
      `chapter-${chapterId}.json`
    );
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (Array.isArray(parsed)) {
        questions = parsed;
      }
    }
  } catch {
    questions = [];
  }

  return (
    <QuizClient
      slug={slug}
      chapterId={chapterId}
      chapterTitle={currentChapter.title}
      totalChapters={chapters.length}
      initialQuestions={questions}
    />
  );
}