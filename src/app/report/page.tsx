import type { Metadata } from "next";
import { ProgressReportView } from "@/components/report/ProgressReportView";

export const metadata: Metadata = {
  title: "Progress Report — AlgoVerse",
  description:
    "Track how many algorithms and placement scenarios you have completed, mark topics done, and inspect your study readiness.",
};

export default function ReportPage() {
  return <ProgressReportView />;
}
