
"use client";

import {
  X,
  ExternalLink,
  Clock3,
  Tag,
  ShieldCheck,
  Globe,
} from "lucide-react";

import type {
  NewPageActivity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface NewPageDetailsModalProps {
  activity: NewPageActivity | null;
  onClose: () => void;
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
  New: "bg-blue-500/10 text-blue-400",
  Reviewed: "bg-amber-500/10 text-amber-400",
  Resolved: "bg-emerald-500/10 text-emerald-400",
};

export default function NewPageDetailsModal({
  activity,
  onClose,
  onUpdateStatus,
}: NewPageDetailsModalProps) {
  if (!activity) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-page-modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-500/20 bg-[#05170d] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-emerald-500/10 p-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
              New Page Details
            </p>

            <h2
              id="new-page-modal-title"
              className="mt-2 text-xl font-semibold text-white"
            >
              {activity.pageTitle}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {activity.website}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close new page details"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5">

          {/* Category and Status */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500">
                Page Category
              </p>

              <span
                className={`mt-2 inline-flex rounded-full border px-3 py-1.5 text-sm ${categoryStyles[activity.category]}`}
              >
                {activity.category}
              </span>
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Current Status
              </p>

              <span
                className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-sm ${statusStyles[activity.status]}`}
              >
                {activity.status}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-xl border border-emerald-500/10 bg-[#020603]/60 p-4">
            <p className="text-sm font-medium text-white">
              Page Description
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              {activity.description}
            </p>
          </div>

          {/* Page URL */}
          <div className="rounded-xl border border-emerald-500/10 p-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Globe size={15} />
              Discovered Page URL
            </div>

            <a
              href={activity.pageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex max-w-full items-center gap-2 break-all text-sm text-emerald-400 hover:text-emerald-300"
            >
              {activity.pageUrl}
              <ExternalLink size={14} className="shrink-0" />
            </a>
          </div>

          {/* Detection Information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/10 p-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Clock3 size={16} />
                <span className="text-xs">Discovered</span>
              </div>

              <p className="mt-2 text-sm font-medium text-white">
                {activity.date}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/10 p-4">
              <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck size={16} />
                <span className="text-xs">Detection Confidence</span>
              </div>

              <p className="mt-2 text-sm font-medium text-white">
                {activity.confidence}%
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-emerald-500/10 p-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-emerald-500/20 px-4 py-2.5 text-sm text-slate-300 transition hover:bg-emerald-500/10"
          >
            Close
          </button>

          {activity.status === "New" && (
            <button
              type="button"
              onClick={() =>
                onUpdateStatus(activity.id, "Reviewed")
              }
              className="rounded-xl bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-400 transition hover:bg-amber-500/20"
            >
              Mark as Reviewed
            </button>
          )}

          {activity.status === "Reviewed" && (
            <button
              type="button"
              onClick={() =>
                onUpdateStatus(activity.id, "Resolved")
              }
              className="rounded-xl bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20"
            >
              Mark as Resolved
            </button>
          )}
        </div>
      </div>
    </div>
  );
}