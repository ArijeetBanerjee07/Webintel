"use client";

import {
  X,
  ExternalLink,
  Clock3,
  Tag,
  Globe,
  Layers,
  ShieldCheck,
  Code2,
} from "lucide-react";

import type {
  TechChangeActivity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface TechChangeDetailsModalProps {
  activity: TechChangeActivity | null;
  onClose: () => void;
  onUpdateStatus: (id: number, status: ChangeStatus) => void;
}

export default function TechChangeDetailsModal({
  activity,
  onClose,
  onUpdateStatus,
}: TechChangeDetailsModalProps) {
  if (!activity) return null;

  const getChangeTypeStyle = () => {
    switch (activity.changeType) {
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

  const getStatusStyle = () => {
    switch (activity.status) {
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-500/20 bg-[#05170d] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-emerald-500/20 p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Technology Change Details
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              {activity.website}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-emerald-500/10 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Technology and badges */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                <Code2 className="h-5 w-5" />
              </span>

              <h3 className="text-xl font-semibold text-white">
                {activity.technology}
              </h3>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${getChangeTypeStyle()}`}
              >
                {activity.changeType}
              </span>

              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle()}`}
              >
                {activity.status}
              </span>
            </div>
          </div>

          {/* Technology Information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <Tag className="h-4 w-4" />
                <span className="text-xs">Category</span>
              </div>

              <p className="text-sm font-medium text-white">
                {activity.category}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <Globe className="h-4 w-4" />
                <span className="text-xs">Website</span>
              </div>

              <p className="text-sm font-medium text-white">
                {activity.website}
              </p>
            </div>
          </div>

          {/* Version Comparison */}
          <div>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
              <Layers className="h-4 w-4 text-emerald-400" />
              Technology Version Information
            </h4>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                <p className="text-xs text-gray-400">Previous Version</p>

                <p className="mt-2 text-sm font-medium text-white">
                  {activity.previousVersion || "Not available"}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <p className="text-xs text-gray-400">Current Version</p>

                <p className="mt-2 text-sm font-medium text-white">
                  {activity.currentVersion || "Not available"}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="mb-2 text-sm font-semibold text-white">
              Change Description
            </h4>

            <p className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4 text-sm leading-relaxed text-gray-300">
              {activity.description}
            </p>
          </div>

          {/* Detection Information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <Clock3 className="h-4 w-4" />
                <span className="text-xs">Detected Date</span>
              </div>

              <p className="text-sm font-medium text-white">
                {activity.date}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs">Detection Confidence</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-700">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${activity.confidence}%` }}
                  />
                </div>

                <span className="text-sm font-semibold text-emerald-400">
                  {activity.confidence}%
                </span>
              </div>
            </div>
          </div>

          {/* Source URL */}
          <div>
            <h4 className="mb-2 text-sm font-semibold text-white">
              Source URL
            </h4>

            <a
              href={activity.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/10 bg-[#020603] p-4 text-sm text-emerald-400 transition hover:border-emerald-500/30"
            >
              <span className="break-all">{activity.sourceUrl}</span>

              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-emerald-500/20 p-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-emerald-500/20 px-4 py-2 text-sm text-gray-300 transition hover:bg-emerald-500/10"
          >
            Close
          </button>

          {activity.status === "New" && (
            <button
              type="button"
              onClick={() => onUpdateStatus(activity.id, "Reviewed")}
              className="rounded-lg bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-400 transition hover:bg-amber-500/20"
            >
              Mark as Reviewed
            </button>
          )}

          {activity.status === "Reviewed" && (
            <button
              type="button"
              onClick={() => onUpdateStatus(activity.id, "Resolved")}
              className="rounded-lg bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20"
            >
              Mark as Resolved
            </button>
          )}
        </div>
      </div>
    </div>
  );
}