import { VOCAB_DECKS } from "@/data/vocabulary";
import { VocabDeckRunner } from "@/components/vocab/VocabDeckRunner";

export default async function VocabDeckPage({
  params,
}: {
  params: Promise<{ deckId: string }>;
}) {
  const { deckId } = await params;
  const deck = VOCAB_DECKS.find((d) => d.id === deckId) ?? VOCAB_DECKS[0];
  return <VocabDeckRunner deck={deck} />;
}
