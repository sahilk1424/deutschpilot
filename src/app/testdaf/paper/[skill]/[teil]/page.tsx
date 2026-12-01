import { TeilRunnerView } from "@/components/exams/ExamViews";
import type { SkillSlug } from "@/data/exams";

export default async function TestdafPaperTeilPage({
  params,
}: {
  params: Promise<{ skill: string; teil: string }>;
}) {
  const { skill, teil } = await params;
  return (
    <TeilRunnerView
      provider="testdaf"
      level="paper"
      skill={skill as SkillSlug}
      teilSlug={teil}
      basePath="/testdaf/paper"
    />
  );
}
