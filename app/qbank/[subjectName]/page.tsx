import { notFound } from 'next/navigation';
import { allSubjectsChapters } from '@/lib/chaptersdata';
import chapterCounts from '@/lib/chapterCounts.json';
import SubjectChaptersClient, { ChapterWithCount } from './SubjectChaptersClient';

const SUBJECT_LABELS: Record<string, string> = {
  anatomy: 'Human Anatomy',
  physiology: 'Physiology',
  pathology: 'Pathology',
  pharmacology: 'Pharmacology',
  biochemistry: 'Biochemistry',
  microbiology: 'Microbiology',
  forensic: 'Forensic Medicine',
  ent: 'ENT (Otolaryngology)',
  ophthalmology: 'Ophthalmology',
  psm: 'Community Medicine (PSM)',
  medicine: 'General Medicine',
  surgery: 'General Surgery',
  pediatrics: 'Pediatrics',
  obgyn: 'Obstetrics & Gynecology',
  orthopaedics: 'Orthopaedics',
  radiology: 'Radiology',
  anaesthesia: 'Anaesthesia',
  psychiatry: 'Psychiatry',
  dermatology: 'Dermatology',
  pyqs: 'High-Yield PYQs (All India)',
};

export default async function SubjectChaptersPage({
  params,
}: {
  params: Promise<{ subjectName: string }>;
}) {
  const { subjectName } = await params;
  const slug = subjectName.toLowerCase();
  const baseChapters = allSubjectsChapters[slug];

  if (slug === 'pyqs' || !baseChapters) {
    notFound();
  }

  const countsMap = (chapterCounts as Record<string, Record<string, number>>)[slug] || {};

  const chaptersWithCounts: ChapterWithCount[] = baseChapters.map((ch) => ({
    id: ch.id,
    title: ch.title,
    totalQuestions: countsMap[String(ch.id)] || 0,
  }));

  return (
    <SubjectChaptersClient
      slug={slug}
      subjectTitle={SUBJECT_LABELS[slug] || slug.toUpperCase()}
      chapters={chaptersWithCounts}
    />
  );
}
