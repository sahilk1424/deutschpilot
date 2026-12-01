import { SkillSectionView } from "@/components/exams/ExamViews";
import type { SkillSlug } from "@/data/exams";

export default async function OsdSkillPage({
  params,
}: {
  params: Promise<{ level: string; skill: string }>;
}) {
  const { level, skill } = await params;
  return (
    <SkillSectionView
      provider="osd"
      level={level}
      skill={skill as SkillSlug}
      basePath={`/osd/${level}`}
    />
  );
}
