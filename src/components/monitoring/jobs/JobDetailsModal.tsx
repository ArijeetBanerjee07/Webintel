
"use client";

import {
  X,
  ExternalLink,
  Clock3,
  ShieldCheck,
  Globe,
  BriefcaseBusiness,
  MapPin,
  Building2,
  CalendarDays,
} from "lucide-react";

import type {
  JobActivity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface JobDetailsModalProps {
  activity: JobActivity | null;
  onClose: () => void;
  onUpdateStatus: (id: number, status: ChangeStatus) => void;
}

const changeTypeStyles: Record<string, string> = {
  "New Job": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "Job Updated": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Job Removed": "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

const statusStyles: Record<ChangeStatus, string> = {
  New: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Reviewed: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

export default function JobDetailsModal({
  activity,
  onClose,
  onUpdateStatus,
}: JobDetailsModalProps) {
  if (!activity) return null;

  const handleStatusUpdate = (status: ChangeStatus) => {
    onUpdateStatus(activity.id, status);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-500/20 bg-[#05170d] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-emerald-500/20 p-6">
          <div>
            <h2
              id="job-modal-title"
              className="text-lg font-semibold text-white"
            >
              Job Details
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              {activity.website}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-emerald-500/10 hover:text-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Job Information */}
          <div>
            <h3 className="text-base font-semibold text-white">
              {activity.jobTitle}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  changeTypeStyles[activity.changeType]
                }`}
              >
                {activity.changeType}
              </span>

              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  statusStyles[activity.status]
                }`}
              >
                {activity.status}
              </span>
            </div>
          </div>

          {/* Job Attributes */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Building2 size={16} aria-hidden="true" />
                <span className="text-xs">Department</span>
              </div>

              <p className="mt-2 text-sm font-medium text-white">
                {activity.department}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} aria-hidden="true" />
                <span className="text-xs">Location</span>
              </div>

              <p className="mt-2 text-sm font-medium text-white">
                {activity.location}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <BriefcaseBusiness size={16} aria-hidden="true" />
                <span className="text-xs">Employment Type</span>
              </div>

              <p className="mt-2 text-sm font-medium text-white">
                {activity.employmentType}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Globe size={16} aria-hidden="true" />
                <span className="text-xs">Website</span>
              </div>

              <p className="mt-2 text-sm font-medium text-white">
                {activity.website}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Job Description / Change Summary
            </p>

            <p className="text-sm leading-relaxed text-gray-300">
              {activity.description}
            </p>
          </div>

          {/* Source URL */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Job Listing URL
            </p>

            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/10 bg-[#020603] p-3">
              <Globe
                size={16}
                className="shrink-0 text-emerald-400"
                aria-hidden="true"
              />

              <p className="min-w-0 flex-1 break-all text-sm text-gray-300">
                {activity.jobUrl}
              </p>

              <a
                href={activity.jobUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open job listing"
                title="Open job listing"
                className="shrink-0 text-gray-400 transition hover:text-emerald-400"
              >
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Detection Information */}
          <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <CalendarDays size={16} aria-hidden="true" />
              <span className="text-xs">Detection Date</span>
            </div>

            <p className="mt-2 text-sm font-medium text-white">
              {activity.date}
            </p>
          </div>

          {/* Confidence */}
          <div className="rounded-xl border border-emerald-500/10 bg-[#020603] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-400">
                <ShieldCheck size={17} aria-hidden="true" />
                <span className="text-sm">Detection Confidence</span>
              </div>

              <span className="text-sm font-semibold text-emerald-400">
                {activity.confidence}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-800">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{ width: `${activity.confidence}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-emerald-500/20 p-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-emerald-500/20 px-4 py-2 text-sm text-gray-300 transition hover:bg-emerald-500/10 hover:text-white"
          >
            Close
          </button>

          {activity.status === "New" && (
            <button
              type="button"
              onClick={() => handleStatusUpdate("Reviewed")}
              className="rounded-lg bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-400 transition hover:bg-amber-500/20"
            >
              Mark as Reviewed
            </button>
          )}

          {activity.status === "Reviewed" && (
            <button
              type="button"
              onClick={() => handleStatusUpdate("Resolved")}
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