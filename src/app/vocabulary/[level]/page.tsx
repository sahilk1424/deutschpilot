import { VOCAB_DECKS } from "@/data/vocabulary";
import { VocabDeckRunner } from "@/components/vocab/VocabDeckRunner";

export default async function VocabLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const deck =
    VOCAB_DECKS.find((d) => d.level === level) ?? VOCAB_DECKS[0];
  return <VocabDeckRunner deck={deck} />;
}
