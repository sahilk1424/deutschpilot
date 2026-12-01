import { VOCAB_DECKS } from "@/data/vocabulary";
import { VocabDeckRunner } from "@/components/vocab/VocabDeckRunner";

export default async function VocabExamLevelPage({
  params,
}: {
  params: Promise<{ provider: string; level: string }>;
}) {
  const { provider, level } = await params;
  const deck =
    VOCAB_DECKS.find((d) => d.track === provider && d.level === level) ??
    VOCAB_DECKS.find((d) => d.track === provider) ??
    VOCAB_DECKS[1];

  return <VocabDeckRunner deck={deck} />;
}
