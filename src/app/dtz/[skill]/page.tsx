import { SkillSectionView } from "@/components/exams/ExamViews";
import type { SkillSlug } from "@/data/exams";

export default async function DtzSkillPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill } = await params;
  return (
    <SkillSectionView
      provider="dtz"
      level="a2-b1"
      skill={skill as SkillSlug}
      basePath="/dtz"
    />
  );
}
