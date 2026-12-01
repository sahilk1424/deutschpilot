import { LevelOverviewView } from "@/components/exams/ExamViews";

export default async function GoetheLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  return <LevelOverviewView provider="goethe" level={level} />;
}
