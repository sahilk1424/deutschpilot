import { VOCAB_DECKS } from "@/data/vocabulary";
import { VocabDeckRunner } from "@/components/vocab/VocabDeckRunner";

export default async function VocabExamSlugPage({
  params,
}: {
  params: Promise<{ provider: string; level: string; slug: string }>;
}) {
  const { provider, level, slug } = await params;
  const normalized = provider.toLowerCase();
  const trackDecks = VOCAB_DECKS.filter((d) => d.track === normalized);
  const deck =
    trackDecks.find((d) => d.slug === slug) ??
    trackDecks.find((d) => d.level === level.toLowerCase()) ??
    trackDecks[0] ??
    VOCAB_DECKS[0];

  return (
    <VocabDeckRunner
      deck={deck}
      siblingDecks={trackDecks}
      siblingHrefMode="exam"
      backHref={`/vocabulary/exams/${normalized}`}
      backLabel={`All ${normalized.toUpperCase()} Vocabulary`}
    />
  );
}
