
"use client";

import {
  Eye,
  ExternalLink,
  Check,
  CheckCircle2,
  Clock3,
  Search,
} from "lucide-react";

import type {
  NewPageActivity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface NewPagesTableProps {
  activities: NewPageActivity[];
  onViewDetails: (activity: NewPageActivity) => void;
  onUpdateStatus: (id: number, status: ChangeStatus) => void;
}

const categoryStyles = {
  Product: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Service: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Blog: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "Landing Page": "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Careers: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Other: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

const statusStyles = {
  New: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Reviewed: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function NewPagesTable({
  activities,
  onViewDetails,
  onUpdateStatus,
}: NewPagesTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-500/20 bg-[#05170d]">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/10 p-5">
        <div>
          <h2 className="font-semibold text-white">
            Newly Discovered Pages
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Explore newly published pages across monitored websites.
          </p>
        </div>

        <span className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
          {activities.length} Results
        </span>
      </div>

      {/* Empty State */}
      {activities.length === 0 ? (
        <div className="px-5 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
            <Search size={22} className="text-emerald-400" />
          </div>

          <h3 className="mt-4 font-semibold text-white">
            No new pages found
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Try adjusting your filters or search terms.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">

            {/* Table Header */}
            <thead className="bg-[#020603] text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4">Page Details</th>
                <th className="px-5 py-4">Website</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Discovered</th>
                <th className="px-5 py-4">Confidence</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-emerald-500/10">
              {activities.map((activity) => (
                <tr
                  key={activity.id}
                  className="transition hover:bg-emerald-500/[0.03]"
                >
                  {/* Page Details */}
                  <td className="px-5 py-4">
                    <p className="font-medium text-white">
                      {activity.pageTitle}
                    </p>

                    <a
                      href={activity.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block max-w-[260px] truncate text-xs text-slate-500 transition hover:text-emerald-400"
                    >
                      {activity.pageUrl}
                    </a>
                  </td>

                  {/* Website */}
                  <td className="px-5 py-4 text-sm text-slate-300">
                    {activity.website}
                  </td>

                  {/* Category */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-xs ${categoryStyles[activity.category]}`}
                    >
                      {activity.category}
                    </span>
                  </td>

                  {/* Discovered */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Clock3 size={14} />
                      {activity.date}
                    </div>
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
                      className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[activity.status]}`}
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
                        title="View details"
                        aria-label={`View details for ${activity.pageTitle}`}
                        className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
                      >
                        <Eye size={16} aria-hidden="true" />
                      </button>

                      {/* Open Source */}
                      <a
                        href={activity.pageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open source page"
                        aria-label={`Open source page for ${activity.pageTitle}`}
                        className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>

                      {/* Mark as Reviewed */}
                      {activity.status === "New" && (
                        <button
                          type="button"
                          title="Mark as reviewed"
                          aria-label={`Mark ${activity.pageTitle} as reviewed`}
                          onClick={() =>
                            onUpdateStatus(activity.id, "Reviewed")
                          }
                          className="rounded-lg border border-amber-500/20 p-2 text-slate-400 transition hover:bg-amber-500/10 hover:text-amber-400"
                        >
                          <Check size={16} aria-hidden="true" />
                        </button>
                      )}

                      {/* Mark as Resolved */}
                      {activity.status === "Reviewed" && (
                        <button
                          type="button"
                          title="Mark as resolved"
                          aria-label={`Mark ${activity.pageTitle} as resolved`}
                          onClick={() =>
                            onUpdateStatus(activity.id, "Resolved")
                          }
                          className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
                        >
                          <CheckCircle2 size={16} aria-hidden="true" />
                        </button>
                      )}

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}