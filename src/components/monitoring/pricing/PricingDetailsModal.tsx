
"use client";

import {
  X,
  ExternalLink,
  Clock3,
  Tag,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";

import type {
  PricingActivity,
  PricingChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface PricingDetailsModalProps {
  activity: PricingActivity | null;
  onClose: () => void;
  onUpdateStatus: (
    id: number,
    status: PricingChangeStatus
  ) => void;
}

const formatPrice = (
  price: number | undefined,
  currency: string
) => {
  if (price === undefined) return "—";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
};

export default function PricingDetailsModal({
  activity,
  onClose,
  onUpdateStatus,
}: PricingDetailsModalProps) {
  if (!activity) return null;

  const isPriceChange =
    activity.changeType === "Price Increase" ||
    activity.changeType === "Price Decrease";

  const comparisonLabel =
    isPriceChange
      ? "Price Comparison"
      : activity.changeType === "Pricing Copy Updated"
        ? "Pricing Copy Comparison"
        : "Offer Comparison";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pricing-modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-500/20 bg-[#05170d] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-emerald-500/10 p-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
              Pricing Change Details
            </p>

            <h2
              id="pricing-modal-title"
              className="mt-2 text-xl font-semibold text-white"
            >
              {activity.productName}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {activity.website}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pricing details"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 p-5">
          {/* Change summary */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500">
                Change Category
              </p>
              <span className="mt-2 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-sm text-emerald-400">
                {activity.changeType}
              </span>
            </div>

            <div>
              <p className="text-xs text-slate-500">
                Current Status
              </p>
              <span className="mt-2 inline-flex rounded-full bg-slate-500/10 px-3 py-1.5 text-sm text-slate-300">
                {activity.status}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/10 bg-[#020603]/60 p-4">
            <p className="text-sm font-medium text-white">
              Description
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              {activity.description}
            </p>
          </div>

          {/* Before and after comparison */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
              {isPriceChange ? (
                <IndianRupee
                  size={17}
                  className="text-emerald-400"
                />
              ) : (
                <Tag
                  size={17}
                  className="text-emerald-400"
                />
              )}
              {comparisonLabel}
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-red-500/20 bg-red-500/[0.04] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-red-400">
                  Before
                </p>

                <p className="mt-3 break-words text-sm leading-6 text-slate-300">
                  {activity.previousPrice !== undefined
                    ? formatPrice(
                        activity.previousPrice,
                        activity.currency
                      )
                    : activity.previousOffer ??
                      activity.previousCopy ??
                      "No previous information"}
                </p>

                {activity.billingPeriod && (
                  <p className="mt-1 text-xs text-slate-500">
                    Per {activity.billingPeriod}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                  After
                </p>

                <p className="mt-3 break-words text-sm leading-6 text-slate-300">
                  {activity.currentPrice !== undefined
                    ? formatPrice(
                        activity.currentPrice,
                        activity.currency
                      )
                    : activity.currentOffer ??
                      activity.currentCopy ??
                      "No current information"}
                </p>

                {activity.billingPeriod && (
                  <p className="mt-1 text-xs text-slate-500">
                    Per {activity.billingPeriod}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Detection information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/10 p-4">
              <div className="flex items-center gap-2 text-slate-400">
                <Clock3 size={16} />
                <span className="text-xs">Detected</span>
              </div>
              <p className="mt-2 text-sm font-medium text-white">
                {activity.date}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/10 p-4">
              <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck size={16} />
                <span className="text-xs">
                  Detection Confidence
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-white">
                {activity.confidence}%
              </p>
            </div>
          </div>

          {/* Source URL */}
          <div className="rounded-xl border border-emerald-500/10 p-4">
            <p className="text-xs text-slate-500">
              Source Page
            </p>

            <a
              href={activity.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex max-w-full items-center gap-2 break-all text-sm text-emerald-400 hover:text-emerald-300"
            >
              {activity.sourceUrl}
              <ExternalLink
                size={14}
                className="shrink-0"
              />
            </a>
          </div>
        </div>

        {/* Footer actions */}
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

          {activity.status !== "Resolved" && (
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
