
import {
  FileMinus2,
  Clock3,
  Eye,
  CheckCircle2,
} from "lucide-react";

import type { RemovedPageActivity } from "@/data/monitoring/monitoringTypes";

interface RemovedPagesStatsProps {
  activities: RemovedPageActivity[];
}

export default function RemovedPagesStats({
  activities,
}: RemovedPagesStatsProps) {
  const totalRemoved = activities.length;

  const newRemovals = activities.filter(
    (activity) => activity.status === "New"
  ).length;

  const reviewed = activities.filter(
    (activity) => activity.status === "Reviewed"
  ).length;

  const resolved = activities.filter(
    (activity) => activity.status === "Resolved"
  ).length;

  const stats = [
    {
      label: "Total Removed Pages",
      value: totalRemoved,
      icon: FileMinus2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "New Removals",
      value: newRemovals,
      icon: Clock3,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "Reviewed",
      value: reviewed,
      icon: Eye,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Resolved",
      value: resolved,
      icon: CheckCircle2,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-emerald-500/20 bg-[#05170d] p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">
                  {stat.label}
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-white">
                  {stat.value}
                </h3>
              </div>

              <div
                className={`rounded-lg p-3 ${stat.bg}`}
              >
                <Icon
                  size={21}
                  className={stat.color}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
