
"use client";

import { Search, Filter, RotateCcw } from "lucide-react";

import type {
  ChangeCategory,
  ChangeSeverity,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

type AlertSortOption =
  | "newest"
  | "oldest"
  | "highest-severity"
  | "lowest-severity"
  | "highest-confidence"
  | "lowest-confidence";

interface AlertFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  severity: "All" | ChangeSeverity;
  onSeverityChange: (value: "All" | ChangeSeverity) => void;
  status: "All" | ChangeStatus;
  onStatusChange: (value: "All" | ChangeStatus) => void;
  category: "All" | ChangeCategory;
  onCategoryChange: (value: "All" | ChangeCategory) => void;
  onReset: () => void;
  sortBy: AlertSortOption;
onSortChange: (value: AlertSortOption) => void;
}

const categories: ChangeCategory[] = [
  "Content Change",
  "New Page",
  "Removed Page",
  "Pricing Change",
  "Job Change",
  "Technology Change",
  "Contact Change",
  "Technical Issue",
  "Performance",
];

export default function AlertFilters({
  search,
  onSearchChange,
  severity,
  onSeverityChange,
  status,
  onStatusChange,
  category,
  onCategoryChange,
  onReset,
  sortBy,
onSortChange,
}: AlertFiltersProps) {
  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-4">

      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter
            size={18}
            className="text-emerald-400"
            aria-hidden="true"
          />
          <h3 className="font-semibold text-white">
            Filter Alerts
          </h3>
        </div>

        <button
          type="button"
          onClick={onReset}
          aria-label="Reset all alert filters"
          className="flex items-center gap-2 rounded-lg border border-emerald-500/20 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
        >
          <RotateCcw size={14} aria-hidden="true" />
          Reset Filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-5">

        {/* Search */}
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search alerts..."
            aria-label="Search alerts by website or title"
            className="w-full rounded-xl border border-emerald-500/20 bg-[#020603] py-2.5 pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500/50"
          />
        </div>

        {/* Severity */}
        <select
          value={severity}
          aria-label="Filter alerts by severity"
          onChange={(e) =>
            onSeverityChange(e.target.value as "All" | ChangeSeverity)
          }
          className="rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-emerald-500/50"
        >
          <option value="All">All Severities</option>
          <option value="High">High Severity</option>
          <option value="Medium">Medium Severity</option>
          <option value="Low">Low Severity</option>
        </select>

        {/* Status */}
        <select
          value={status}
          aria-label="Filter alerts by status"
          onChange={(e) =>
            onStatusChange(e.target.value as "All" | ChangeStatus)
          }
          className="rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-emerald-500/50"
        >
          <option value="All">All Statuses</option>
          <option value="New">New</option>
          <option value="Reviewed">Reviewed</option>
          <option value="Resolved">Resolved</option>
        </select>

        {/* Category */}
        <select
          value={category}
          aria-label="Filter alerts by category"
          onChange={(e) =>
            onCategoryChange(e.target.value as "All" | ChangeCategory)
          }
          className="rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-emerald-500/50"
        >
          <option value="All">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
          {/* Sort */}
<select
  value={sortBy}
  aria-label="Sort alerts"
  onChange={(e) =>
    onSortChange(e.target.value as AlertSortOption)
  }
  className="rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-emerald-500/50"
>
  <option value="newest">Newest First</option>
  <option value="oldest">Oldest First</option>
  <option value="highest-severity">Highest Severity</option>
  <option value="lowest-severity">Lowest Severity</option>
  <option value="highest-confidence">Highest Confidence</option>
  <option value="lowest-confidence">Lowest Confidence</option>
</select>
      </div>
    </div>
  );
}
