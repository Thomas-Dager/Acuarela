import { notFound } from "next/navigation";
import { CAMPUS_LESSONS } from "@/data/campus-lessons";
import { LessonDetailView } from "@/components/campus/LessonDetailView";

export function generateStaticParams() {
  return CAMPUS_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LeccionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = CAMPUS_LESSONS.find((l) => l.slug === slug);
  if (!lesson) {
    notFound();
  }
  return <LessonDetailView lesson={lesson} />;
}
