import { LevelOverviewView } from "@/components/exams/ExamViews";

export default async function TelcLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  return <LevelOverviewView provider="telc" level={level} />;
}
