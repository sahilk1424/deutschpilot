import { SkillSectionView } from "@/components/exams/ExamViews";
import type { SkillSlug } from "@/data/exams";

export default async function TestdafPaperSkillPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill } = await params;
  return (
    <SkillSectionView
      provider="testdaf"
      level="paper"
      skill={skill as SkillSlug}
      basePath="/testdaf/paper"
    />
  );
}
