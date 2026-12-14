import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAlgorithmBySlug } from "@/data/algorithms";
import { AlgorithmDetailView } from "@/components/algorithms/AlgorithmDetailView";

async function AlgorithmPageInner({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const algo = getAlgorithmBySlug(slug);
  if (!algo) {
    notFound();
  }
  return <AlgorithmDetailView algo={algo} />;
}

export default function AlgorithmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1200px] px-4 py-12 text-sm text-[var(--text-secondary)]">
          Loading algorithm...
        </div>
      }
    >
      <AlgorithmPageInner params={params} />
    </Suspense>
  );
}
