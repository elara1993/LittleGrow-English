import { notFound } from "next/navigation";
import { getVocabulary } from "@/lib/api";
import { WordLearningClient } from "./WordLearningClient";

const CHILD_ID = parseInt(process.env.NEXT_PUBLIC_DEFAULT_CHILD_ID || "1", 10);

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function WordPage({ params }: PageProps) {
  const { id } = await params;
  const word = await getVocabulary(parseInt(id, 10));

  if (!word) notFound();

  return <WordLearningClient word={word} childId={CHILD_ID} />;
}
