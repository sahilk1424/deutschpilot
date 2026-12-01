import { LevelOverviewView } from "@/components/exams/ExamViews";

export default async function OsdLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  return <LevelOverviewView provider="osd" level={level} />;
}
