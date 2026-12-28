
"use client";

import {
  Eye,
  ExternalLink,
  CheckCircle2,
  CheckCheck,
  Search,
} from "lucide-react";

import type {
  JobActivity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface JobsTableProps {
  activities: JobActivity[];
  onViewDetails: (activity: JobActivity) => void;
  onUpdateStatus: (id: number, status: ChangeStatus) => void;
}

const changeTypeStyles: Record<string, string> = {
  "New Job": "bg-emerald-500/10 text-emerald-400",
  "Job Updated": "bg-blue-500/10 text-blue-400",
  "Job Removed": "bg-amber-500/10 text-amber-400",
};

const statusStyles: Record<ChangeStatus, string> = {
  New: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Reviewed: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function JobsTable({
  activities,
  onViewDetails,
  onUpdateStatus,
}: JobsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-emerald-500/20 bg-[#05170d]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1350px] text-left">
          <thead className="border-b border-emerald-500/20 bg-[#071b10]">
            <tr>
              {[
                "Job Details",
                "Website",
                "Department",
                "Location",
                "Employment",
                "Change Type",
                "Detected",
                "Confidence",
                "Status",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-emerald-500/10">
            {activities.length > 0 ? (
              activities.map((activity) => (
                <tr
                  key={activity.id}
                  className="transition hover:bg-emerald-500/[0.03]"
                >
                  {/* Job Details */}
                  <td className="max-w-[250px] px-5 py-4">
                    <p className="truncate text-sm font-medium text-white">
                      {activity.jobTitle}
                    </p>
                    <p className="mt-1 truncate text-xs text-gray-500">
                      {activity.description}
                    </p>
                  </td>

                  {/* Website */}
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {activity.website}
                  </td>

                  {/* Department */}
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {activity.department}
                  </td>

                  {/* Location */}
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {activity.location}
                  </td>

                  {/* Employment Type */}
                  <td className="px-5 py-4 text-sm text-gray-300">
                    {activity.employmentType}
                  </td>

                  {/* Change Type */}
                  <td className=" py-4">
                    <span
                      className={`rounded-md  py-1 text-xs font-medium ${
                        changeTypeStyles[activity.changeType]
                      }`}
                    >
                      {activity.changeType}
                    </span>
                  </td>

                  {/* Detected */}
                  <td className="px-5 py-4 text-sm text-gray-400">
                    {activity.date}
                  </td>

                  {/* Confidence */}
                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-emerald-400">
                      {activity.confidence}%
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                        statusStyles[activity.status]
                      }`}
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
                        aria-label={`View details for ${activity.jobTitle}`}
                        className="rounded-lg border border-emerald-500/20 p-2 text-gray-400 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                      >
                        <Eye size={16} aria-hidden="true" />
                      </button>

                      {/* Mark as Reviewed */}
                      {activity.status === "New" && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateStatus(activity.id, "Reviewed")
                          }
                          title="Mark as Reviewed"
                          aria-label={`Mark ${activity.jobTitle} as reviewed`}
                          className="rounded-lg border border-amber-500/20 p-2 text-gray-400 transition hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-400"
                        >
                          <CheckCircle2 size={16} aria-hidden="true" />
                        </button>
                      )}

                      {/* Mark as Resolved */}
                      {activity.status === "Reviewed" && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateStatus(activity.id, "Resolved")
                          }
                          title="Mark as Resolved"
                          aria-label={`Mark ${activity.jobTitle} as resolved`}
                          className="rounded-lg border border-emerald-500/20 p-2 text-gray-400 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                        >
                          <CheckCheck size={16} aria-hidden="true" />
                        </button>
                      )}

                      {/* Open Source */}
                      <a
                        href={activity.jobUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open Source"
                        aria-label={`Open job listing for ${activity.jobTitle}`}
                        className="rounded-lg border border-emerald-500/20 p-2 text-gray-400 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="px-5 py-14 text-center">
                  <div className="flex flex-col items-center">
                    <Search
                      size={28}
                      className="mb-3 text-gray-600"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-gray-300">
                      No job changes found
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}