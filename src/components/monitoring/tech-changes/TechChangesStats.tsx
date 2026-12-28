import {
  Layers,
  PlusCircle,
  MinusCircle,
  RefreshCw,
} from "lucide-react";

import type { TechChangeActivity } from "@/data/monitoring/monitoringTypes";

interface TechChangesStatsProps {
  activities: TechChangeActivity[];
}

export default function TechChangesStats({
  activities,
}: TechChangesStatsProps) {
  const totalChanges = activities.length;

  const addedCount = activities.filter(
    (activity) => activity.changeType === "Technology Added"
  ).length;

  const removedCount = activities.filter(
    (activity) => activity.changeType === "Technology Removed"
  ).length;

  const updatedCount = activities.filter(
    (activity) => activity.changeType === "Technology Updated"
  ).length;

  const stats = [
    {
      title: "Total Technology Changes",
      value: totalChanges,
      icon: Layers,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Technologies Added",
      value: addedCount,
      icon: PlusCircle,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      title: "Technologies Removed",
      value: removedCount,
      icon: MinusCircle,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
    {
      title: "Technologies Updated",
      value: updatedCount,
      icon: RefreshCw,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-emerald-500/20 bg-[#05170d] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">{stat.title}</p>

              <div className={`rounded-lg p-2 ${stat.bg}`}>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-white">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
}