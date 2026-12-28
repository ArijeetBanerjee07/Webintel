"use client";

import {
  Eye,
  ExternalLink,
  CheckCircle2,
  CheckCheck,
  Search,
} from "lucide-react";

import type {
  TechChangeActivity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface TechChangesTableProps {
  activities: TechChangeActivity[];
  onViewDetails: (activity: TechChangeActivity) => void;
  onUpdateStatus: (id: number, status: ChangeStatus) => void;
}

export default function TechChangesTable({
  activities,
  onViewDetails,
  onUpdateStatus,
}: TechChangesTableProps) {
  const getChangeTypeStyle = (changeType: string) => {
    switch (changeType) {
      case "Technology Added":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      case "Technology Removed":
        return "bg-red-500/10 text-red-400 border-red-500/20";

      case "Technology Updated":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";

      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "New":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";

      case "Reviewed":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";

      case "Resolved":
        return "bg-green-500/10 text-green-400 border-green-500/20";

      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-emerald-500/20 bg-[#05170d]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1300px] text-left">
          <thead className="border-b border-emerald-500/20 bg-[#071b10]">
            <tr className="text-xs uppercase tracking-wider text-gray-400">
              <th className="px-5 py-4">Technology</th>
              <th className="px-5 py-4">Website</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Change Type</th>
              <th className="px-5 py-4">Version Change</th>
              <th className="px-5 py-4">Detected</th>
              <th className="px-5 py-4">Confidence</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-emerald-500/10">
            {activities.length > 0 ? (
              activities.map((activity) => (
                <tr
                  key={activity.id}
                  className="transition hover:bg-emerald-500/5"
                >
                  {/* Technology */}
                  <td className="px-5 py-4">
                    <p className="font-medium text-white">
                      {activity.technology}
                    </p>
                    <p className="mt-1 max-w-[220px] truncate text-xs text-gray-500">
                      {activity.description}
                    </p>
                  </td>

                  {/* Website */}
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {activity.website}
                  </td>

                  {/* Category */}
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {activity.category}
                  </td>

                  {/* Change Type */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${getChangeTypeStyle(
                        activity.changeType
                      )}`}
                    >
                      {activity.changeType}
                    </span>
                  </td>

                  {/* Version Change */}
                  <td className="px-5 py-4 text-sm">
                    {activity.previousVersion || activity.currentVersion ? (
                      <div className="space-y-1">
                        {activity.previousVersion && (
                          <p className="text-gray-500">
                            From: {activity.previousVersion}
                          </p>
                        )}

                        {activity.currentVersion && (
                          <p className="text-emerald-400">
                            To: {activity.currentVersion}
                          </p>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </td>

                  {/* Detected */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-400">
                    {activity.date}
                  </td>

                  {/* Confidence */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-700">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${activity.confidence}%` }}
                        />
                      </div>

                      <span className="text-xs text-gray-300">
                        {activity.confidence}%
                      </span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                        activity.status
                      )}`}
                    >
                      {activity.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {/* View Details */}
                      <button
                        type="button"
                        onClick={() => onViewDetails(activity)}
                        title="View Details"
                        className="rounded-lg border border-emerald-500/20 p-2 text-emerald-400 transition hover:bg-emerald-500/10"
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                      {/* Review */}
                      {activity.status === "New" && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateStatus(activity.id, "Reviewed")
                          }
                          title="Mark as Reviewed"
                          className="rounded-lg border border-amber-500/20 p-2 text-amber-400 transition hover:bg-amber-500/10"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </button>
                      )}

                      {/* Resolve */}
                      {activity.status === "Reviewed" && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateStatus(activity.id, "Resolved")
                          }
                          title="Mark as Resolved"
                          className="rounded-lg border border-emerald-500/20 p-2 text-emerald-400 transition hover:bg-emerald-500/10"
                        >
                          <CheckCheck className="h-4 w-4" />
                        </button>
                      )}

                      {/* Open Source */}
                      <a
                        href={activity.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Source"
                        className="rounded-lg border border-emerald-500/20 p-2 text-emerald-400 transition hover:bg-emerald-500/10"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="px-5 py-16 text-center">
                  <Search className="mx-auto mb-3 h-8 w-8 text-gray-500" />

                  <p className="text-sm font-medium text-gray-300">
                    No technology changes found
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Try adjusting your search or filters.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}