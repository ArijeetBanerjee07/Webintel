
"use client";

import {
  Eye,
  CheckCircle2,
  ExternalLink,
  CheckCheck,Search
} from "lucide-react";

import type {
  MonitoringActivity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface AlertsTableProps {
  activities: MonitoringActivity[];
  onViewDetails: (activity: MonitoringActivity) => void;
  onUpdateStatus: (id: number, status: ChangeStatus) => void;
}

export default function AlertsTable({
  activities,
  onViewDetails,
  onUpdateStatus,
}: AlertsTableProps) {
  const severityStyles = {
    High: "bg-red-500/10 text-red-400 border-red-500/20",
    Medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  const statusStyles = {
    New: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Reviewed: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-500/20 bg-[#05170d]">
      <div className="border-b border-emerald-500/10 p-5">
        <h3 className="text-lg font-semibold text-white">
          Detected Changes
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          Review changes detected across your monitored websites.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-[#020603] text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-4">Alert</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Severity</th>
              <th className="px-5 py-4">Detected</th>
              <th className="px-5 py-4">Confidence</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-emerald-500/10">
            {activities.length === 0 ? (
               <tr>
    <td colSpan={7} className="px-6 py-16 text-center">
      <div className="flex flex-col items-center justify-center">
        <div className="mb-4 rounded-full bg-emerald-500/10 p-4">
          <Search
            size={28}
            className="text-emerald-400"
            aria-hidden="true"
          />
        </div>

        <h3 className="text-base font-semibold text-white">
          No matching alerts found
        </h3>

        <p className="mt-2 max-w-md text-sm text-slate-400">
          No alerts match your current search or filter selections.
          Try changing your filters or search terms.
        </p>
      </div>
    </td>
  </tr>
            ) : (
              activities.map((activity) => (
                <tr
                  key={activity.id}
                  className="transition hover:bg-emerald-500/[0.03]"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-white">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {activity.website}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-300">
                    {activity.type}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium ${severityStyles[activity.severity]}`}
                    >
                      {activity.severity}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-400">
                    {activity.date}
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-emerald-400">
                      {activity.confidence}%
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[activity.status]}`}
                    >
                      {activity.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">

                      {/* View Details */}
                      <button
                        onClick={() => onViewDetails(activity)}
                        title="View details"
                        aria-label={`View details for ${activity.title}`}
                        className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
                      >
                        <Eye size={16} aria-hidden="true" />
                      </button>

                      {/* Mark as Reviewed */}
                      {activity.status === "New" && (
                        <button
                          onClick={() =>
                            onUpdateStatus(activity.id, "Reviewed")
                          }
                          title="Mark as reviewed"
                          aria-label={`Mark ${activity.title} as reviewed`}
                          className="rounded-lg border border-amber-500/20 p-2 text-slate-400 transition hover:bg-amber-500/10 hover:text-amber-400"
                        >
                          <CheckCircle2 size={16} aria-hidden="true" />
                        </button>
                      )}

                      {/* Mark as Resolved */}
                      {activity.status === "Reviewed" && (
                        <button
                          onClick={() =>
                            onUpdateStatus(activity.id, "Resolved")
                          }
                          title="Mark as resolved"
                          aria-label={`Mark ${activity.title} as resolved`}
                          className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
                        >
                          <CheckCheck size={16} aria-hidden="true" />
                        </button>
                      )}

                      {/* Open Source */}
                      <a
                        href={activity.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open source page"
                        aria-label={`Open source page for ${activity.title} in a new tab`}
                        className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>

                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
