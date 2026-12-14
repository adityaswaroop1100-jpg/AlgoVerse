import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getScenarioBySlugOrId } from "@/data/scenarios";
import { ScenarioPlayer } from "@/components/scenarios/ScenarioPlayer";

async function ScenarioInner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scenario = getScenarioBySlugOrId(id);
  if (!scenario) notFound();
  return <ScenarioPlayer scenario={scenario} />;
}

export default function ScenarioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[920px] px-4 py-12 text-sm text-[var(--text-secondary)]">
          Loading scenario...
        </div>
      }
    >
      <ScenarioInner params={params} />
    </Suspense>
  );
}
