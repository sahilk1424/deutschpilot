import { VOCAB_DECKS } from "@/data/vocabulary";
import { VocabDeckRunner } from "@/components/vocab/VocabDeckRunner";

export default async function VocabLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const levelDecks = VOCAB_DECKS.filter((d) => d.level === level);
  const activeDeck = levelDecks[0] ?? VOCAB_DECKS[0];
  return (
    <VocabDeckRunner
      deck={activeDeck}
      siblingDecks={levelDecks}
      siblingHrefMode="deck"
      backHref="/vocabulary"
      backLabel="All CEFR Vocabulary"
    />
  );
}
