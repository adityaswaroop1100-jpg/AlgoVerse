import { Suspense } from "react";
import { AlgorithmsDirectory } from "@/components/algorithms/AlgorithmsDirectory";

export default function AlgorithmsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1200px] px-4 py-12 text-sm text-[var(--text-secondary)]">
          Loading algorithms...
        </div>
      }
    >
      <AlgorithmsDirectory />
    </Suspense>
  );
}
