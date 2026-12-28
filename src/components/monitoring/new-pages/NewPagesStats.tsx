
"use client";

import {
  FilePlus2,
  Clock3,
  Eye,
  CheckCircle2,
} from "lucide-react";

import type { NewPageActivity } from "@/data/monitoring/monitoringTypes";

interface NewPagesStatsProps {
  activities: NewPageActivity[];
}

export default function NewPagesStats({
  activities,
}: NewPagesStatsProps) {
  const totalPages = activities.length;

  const newPages = activities.filter(
    (activity) => activity.status === "New"
  ).length;

  const reviewedPages = activities.filter(
    (activity) => activity.status === "Reviewed"
  ).length;

  const resolvedPages = activities.filter(
    (activity) => activity.status === "Resolved"
  ).length;

  const stats = [
    {
      label: "Total New Pages",
      value: totalPages,
      icon: FilePlus2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Newly Detected",
      value: newPages,
      icon: Clock3,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Reviewed",
      value: reviewedPages,
      icon: Eye,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "Resolved",
      value: resolvedPages,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5 transition hover:border-emerald-500/40"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                {stat.label}
              </p>

              <div className={`rounded-xl p-2.5 ${stat.bg}`}>
                <Icon size={19} className={stat.color} />
              </div>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-white">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
}