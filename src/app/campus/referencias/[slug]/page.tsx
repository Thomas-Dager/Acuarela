import { notFound } from "next/navigation";
import {
  PRACTICE_REFERENCES,
  REFERENCES_BY_SLUG,
} from "@/data/practice-references";
import { ReferencePracticeView } from "@/components/campus/ReferencePracticeView";

export function generateStaticParams() {
  return PRACTICE_REFERENCES.map((ref) => ({ slug: ref.slug }));
}

export default async function ReferenciaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const reference = REFERENCES_BY_SLUG.get(slug);
  if (!reference) {
    notFound();
  }
  return <ReferencePracticeView reference={reference} />;
}
