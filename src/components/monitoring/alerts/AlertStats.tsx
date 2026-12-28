
import {
  Bell,
  BellRing,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

import type { MonitoringActivity } from "@/data/monitoring/monitoringTypes";

interface AlertStatsProps {
  activities: MonitoringActivity[];
}

export default function AlertStats({ activities }: AlertStatsProps) {

  const totalAlerts = activities.length;

  const newAlerts = activities.filter(
    (item) => item.status === "New"
  ).length;

  const highSeverityAlerts = activities.filter(
    (item) => item.severity === "High" && item.status !== "Resolved"
  ).length;

  const reviewedAlerts = activities.filter(
    (item) => item.status === "Reviewed"
  ).length;

  const alertStats = [
    {
      id: 1,
      title: "Total Alerts",
      value: totalAlerts,
      description: "Total changes detected",
      icon: Bell,
    },
    {
      id: 2,
      title: "New Alerts",
      value: newAlerts,
      description: "Changes awaiting review",
      icon: BellRing,
    },
    {
      id: 3,
      title: "High Severity",
      value: highSeverityAlerts,
      description: "Important changes requiring attention",
      icon: AlertTriangle,
    },
    {
      id: 4,
      title: "Reviewed Alerts",
      value: reviewedAlerts,
      description: "Changes already reviewed",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {alertStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.id}
            className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5 transition hover:border-emerald-500/40 hover:bg-[#082012] hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-500/10 p-3">
                <Icon size={20} className="text-emerald-400" />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-slate-400">{stat.title}</p>

              <h3 className="mt-2 text-3xl font-bold text-white">
                {stat.value.toString().padStart(2, "0")}
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
