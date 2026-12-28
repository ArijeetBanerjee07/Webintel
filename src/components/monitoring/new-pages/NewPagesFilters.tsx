
"use client";

import { Search, RotateCcw,Filter } from "lucide-react";

import type {
  NewPageCategory,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface NewPagesFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;

  selectedWebsite: string;
  onWebsiteChange: (value: string) => void;
  websites: string[];

  selectedCategory: NewPageCategory | "All";
  onCategoryChange: (value: NewPageCategory | "All") => void;

  selectedStatus: ChangeStatus | "All";
  onStatusChange: (value: ChangeStatus | "All") => void;

  onReset: () => void;
}

export default function NewPagesFilters({
  searchTerm,
  onSearchChange,
  selectedWebsite,
  onWebsiteChange,
  websites,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  onReset,
}: NewPagesFiltersProps) {
  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div  className="flex items-center gap-2">
          
            <Filter size={18} className="text-emerald-400" />
            <h3 className="font-semibold text-white">
            Filter New Pages
          </h3>
          
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 rounded-lg border border-emerald-500/20 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-emerald-500/10 hover:text-emerald-400"
        >
          <RotateCcw size={14} />
          Reset Filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search pages, websites..."
            className="w-full rounded-xl border border-emerald-500/20 bg-[#020603] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500/50"
          />
        </div>

        {/* Website */}
        <select
          value={selectedWebsite}
          onChange={(e) => onWebsiteChange(e.target.value)}
          className="rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-emerald-500/50"
        >
          <option value="All">All Websites</option>

          {websites.map((website) => (
            <option key={website} value={website}>
              {website}
            </option>
          ))}
        </select>

        {/* Category */}
        <select
          value={selectedCategory}
          onChange={(e) =>
            onCategoryChange(
              e.target.value as NewPageCategory | "All"
            )
          }
          className="rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-emerald-500/50"
        >
          <option value="All">All Categories</option>
          <option value="Product">Product</option>
          <option value="Service">Service</option>
          <option value="Blog">Blog</option>
          <option value="Landing Page">Landing Page</option>
          <option value="Careers">Careers</option>
          <option value="Other">Other</option>
        </select>

        {/* Status */}
        <select
          value={selectedStatus}
          onChange={(e) =>
            onStatusChange(
              e.target.value as ChangeStatus | "All"
            )
          }
          className="rounded-xl border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-emerald-500/50"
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
