import { TeilRunnerView } from "@/components/exams/ExamViews";
import type { SkillSlug } from "@/data/exams";

export default async function TelcTeilPage({
  params,
}: {
  params: Promise<{ level: string; skill: string; teil: string }>;
}) {
  const { level, skill, teil } = await params;
  return (
    <TeilRunnerView
      provider="telc"
      level={level}
      skill={skill as SkillSlug}
      teilSlug={teil}
      basePath={`/telc/${level}`}
    />
  );
}
