import { TeilRunnerView } from "@/components/exams/ExamViews";
import type { SkillSlug } from "@/data/exams";

export default async function GoetheTeilPage({
  params,
}: {
  params: Promise<{ level: string; skill: string; teil: string }>;
}) {
  const { level, skill, teil } = await params;
  return (
    <TeilRunnerView
      provider="goethe"
      level={level}
      skill={skill as SkillSlug}
      teilSlug={teil}
      basePath={`/goethe/${level}`}
    />
  );
}
