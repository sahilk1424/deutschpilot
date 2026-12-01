import { VOCAB_DECKS } from "@/data/vocabulary";
import { VocabDeckRunner } from "@/components/vocab/VocabDeckRunner";

export default async function VocabExamSlugPage({
  params,
}: {
  params: Promise<{ provider: string; level: string; slug: string }>;
}) {
  const { provider, level, slug } = await params;
  const deck =
    VOCAB_DECKS.find(
      (d) => d.slug === slug || (d.track === provider && d.level === level)
    ) ?? VOCAB_DECKS[1];

  return <VocabDeckRunner deck={deck} />;
}
