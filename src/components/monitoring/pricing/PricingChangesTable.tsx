
import {
  ExternalLink,
  Eye,
  CheckCircle2,
  Check,
  Clock3,
  TrendingUp,
  TrendingDown,
  Tag,
  FileText,
} from "lucide-react";

import type {
  PricingActivity,
  PricingChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface PricingChangesTableProps {
  activities: PricingActivity[];
  onViewDetails: (activity: PricingActivity) => void;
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

const getPriceDifference = (activity: PricingActivity) => {
  const { previousPrice, currentPrice } = activity;

  if (
    previousPrice === undefined ||
    currentPrice === undefined
  ) {
    return null;
  }

  const difference = currentPrice - previousPrice;
  const percentage =
    previousPrice === 0
      ? 0
      : (difference / previousPrice) * 100;

  return { difference, percentage };
};

const getChangeStyle = (changeType: string) => {
  switch (changeType) {
    case "Price Increase":
      return "bg-red-500/10 text-red-400 border-red-500/20";

    case "Price Decrease":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";

    case "New Offer":
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";

    case "Offer Removed":
      return "bg-orange-500/10 text-orange-400 border-orange-500/20";

    case "Pricing Copy Updated":
      return "bg-purple-500/10 text-purple-400 border-purple-500/20";

    default:
      return "bg-slate-500/10 text-slate-400 border-slate-500/20";
  }
};

const getStatusStyle = (status: PricingChangeStatus) => {
  switch (status) {
    case "New":
      return "bg-blue-500/10 text-blue-400";

    case "Reviewed":
      return "bg-amber-500/10 text-amber-400";

    case "Resolved":
      return "bg-emerald-500/10 text-emerald-400";

    default:
      return "bg-slate-500/10 text-slate-400";
  }
};

export default function PricingChangesTable({
  activities,
  onViewDetails,
  onUpdateStatus,
}: PricingChangesTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-500/20 bg-[#05170d]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/10 p-5">
        <div>
          <h2 className="font-semibold text-white">
            Pricing Activity
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Review detected pricing and promotional changes.
          </p>
        </div>

        <span className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
          {activities.length} Results
        </span>
      </div>

      {activities.length === 0 ? (
        <div className="px-5 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
            <Tag size={22} className="text-emerald-400" />
          </div>

          <h3 className="mt-4 font-semibold text-white">
            No pricing changes found
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Try adjusting your filters or search terms.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-[#020603] text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4">Product / Service</th>
                <th className="px-5 py-4">Website</th>
                <th className="px-5 py-4">Change Type</th>
                <th className="px-5 py-4">Previous</th>
                <th className="px-5 py-4">Current</th>
                <th className="px-5 py-4">Difference</th>
                <th className="px-5 py-4">Detected</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-emerald-500/10">
              {activities.map((activity) => {
                const priceDifference =
                  getPriceDifference(activity);

                return (
                  <tr
                    key={activity.id}
                    className="transition hover:bg-emerald-500/[0.03]"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-white">
                        {activity.productName}
                      </p>
                      <p className="mt-1 max-w-[190px] truncate text-xs text-slate-500">
                        {activity.description}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-300">
                      {activity.website}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-xs ${getChangeStyle(activity.changeType)}`}
                      >
                        {activity.changeType}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-400">
                      {activity.previousPrice !== undefined
                        ? formatPrice(
                            activity.previousPrice,
                            activity.currency
                          )
                        : activity.previousOffer ??
                          activity.previousCopy ??
                          "—"}
                    </td>

                    <td className="px-5 py-4 text-sm text-white">
                      {activity.currentPrice !== undefined
                        ? formatPrice(
                            activity.currentPrice,
                            activity.currency
                          )
                        : activity.currentOffer ??
                          activity.currentCopy ??
                          "—"}
                    </td>

                    <td className="px-5 py-4">
                      {priceDifference ? (
                        <div
                          className={`flex items-center gap-1 text-sm font-medium ${
                            priceDifference.difference > 0
                              ? "text-red-400"
                              : priceDifference.difference < 0
                                ? "text-emerald-400"
                                : "text-slate-400"
                          }`}
                        >
                          {priceDifference.difference > 0 ? (
                            <TrendingUp size={14} />
                          ) : priceDifference.difference < 0 ? (
                            <TrendingDown size={14} />
                          ) : null}

                          
                          <span className="text-sm opacity-75">
                            ({priceDifference.percentage > 0 ? "+" : ""}
                            {priceDifference.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Not applicable
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Clock3 size={14} />
                        {activity.date}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs ${getStatusStyle(activity.status)}`}
                      >
                        {activity.status}
                      </span>
                    </td>

<td className="px-5 py-4">
  <div className="flex items-center justify-end gap-2">

    {/* View Details */}
    <button
      type="button"
      onClick={() => onViewDetails(activity)}
      title="View details"
      aria-label={`View details for ${activity.productName}`}
      className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
    >
      <Eye size={16} aria-hidden="true" />
    </button>

    {/* Open Source */}
    <a
      href={activity.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Open source page"
      aria-label={`Open source page for ${activity.productName}`}
      className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
    >
      <ExternalLink size={16} aria-hidden="true" />
    </a>

    {/* Mark as Reviewed */}
    {activity.status === "New" && (
      <button
        type="button"
        onClick={() =>
          onUpdateStatus(activity.id, "Reviewed")
        }
        title="Mark as reviewed"
        aria-label={`Mark ${activity.productName} as reviewed`}
        className="rounded-lg border border-amber-500/20 p-2 text-slate-400 transition hover:bg-amber-500/10 hover:text-amber-400"
      >
        <Check size={16} aria-hidden="true" />
      </button>
    )}

    {/* Mark as Resolved */}
    {activity.status === "Reviewed" && (
      <button
        type="button"
        onClick={() =>
          onUpdateStatus(activity.id, "Resolved")
        }
        title="Mark as resolved"
        aria-label={`Mark ${activity.productName} as resolved`}
        className="rounded-lg border border-emerald-500/20 p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
      >
        <CheckCircle2 size={16} aria-hidden="true" />
      </button>
    )}

  </div>
</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
