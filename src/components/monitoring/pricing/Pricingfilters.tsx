
import {
  Search,
  Filter,
  RotateCcw,
} from "lucide-react";

import type {
  PricingChangeType,
  PricingChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface PricingFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;

  website: string;
  onWebsiteChange: (value: string) => void;
  websites: string[];

  changeType: "All" | PricingChangeType;
  onChangeTypeChange: (
    value: "All" | PricingChangeType
  ) => void;

  status: "All" | PricingChangeStatus;
  onStatusChange: (
    value: "All" | PricingChangeStatus
  ) => void;

  onReset: () => void;
}

const changeTypes: PricingChangeType[] = [
  "Price Increase",
  "Price Decrease",
  "New Offer",
  "Offer Removed",
  "Pricing Copy Updated",
];

export default function Pricingfilters({
  search,
  onSearchChange,
  website,
  onWebsiteChange,
  websites,
  changeType,
  onChangeTypeChange,
  status,
  onStatusChange,
  onReset,
}: PricingFiltersProps) {
  const selectStyle =
    "w-full rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-3 text-sm text-slate-200 outline-none transition focus:border-emerald-500";

  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-emerald-400" />
          <h2 className="font-semibold text-white">
            Filter Pricing Changes
          </h2>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 rounded-lg border border-emerald-500/20 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
        >
          <RotateCcw size={14} />
          Reset Filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search product or website..."
            aria-label="Search pricing changes"
            className="w-full rounded-xl border border-emerald-500/20 bg-[#020603] py-3 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500"
          />
        </div>

        {/* Website */}
        <select
          value={website}
          onChange={(e) => onWebsiteChange(e.target.value)}
          className={selectStyle}
          aria-label="Filter by website"
        >
          <option value="All">All Websites</option>
          {websites.map((site) => (
            <option key={site} value={site}>
              {site}
            </option>
          ))}
        </select>

        {/* Change Type */}
        <select
          value={changeType}
          onChange={(e) =>
            onChangeTypeChange(
              e.target.value as "All" | PricingChangeType
            )
          }
          className={selectStyle}
          aria-label="Filter by pricing change type"
        >
          <option value="All">All Change Types</option>
          {changeTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        {/* Status */}
        <select
          value={status}
          onChange={(e) =>
            onStatusChange(
              e.target.value as "All" | PricingChangeStatus
            )
          }
          className={selectStyle}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          <option value="New">New</option>
          <option value="Reviewed">Reviewed</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>
    </div>
  );
}
