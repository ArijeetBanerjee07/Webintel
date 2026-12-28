
import {
  BriefcaseBusiness,
  UserPlus,
  RefreshCw,
  UserMinus,
} from "lucide-react";

import type { JobActivity } from "@/data/monitoring/monitoringTypes";

interface JobsStatsProps {
  activities: JobActivity[];
}

export default function JobStats({ activities }: JobsStatsProps) {
  const totalChanges = activities.length;

  const newJobs = activities.filter(
    (activity) => activity.changeType === "New Job"
  ).length;

  const updatedJobs = activities.filter(
    (activity) => activity.changeType === "Job Updated"
  ).length;

  const removedJobs = activities.filter(
    (activity) => activity.changeType === "Job Removed"
  ).length;

  const stats = [
    {
      label: "Total Job Changes",
      value: totalChanges,
      icon: BriefcaseBusiness,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "New Jobs",
      value: newJobs,
      icon: UserPlus,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Updated Jobs",
      value: updatedJobs,
      icon: RefreshCw,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Removed Jobs",
      value: removedJobs,
      icon: UserMinus,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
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

              <div className={`rounded-lg p-3 ${stat.bg}`}>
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