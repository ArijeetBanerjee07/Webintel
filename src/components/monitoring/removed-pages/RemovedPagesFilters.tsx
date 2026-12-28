
"use client";

import {
  Search,
  RotateCcw,
  Filter
} from "lucide-react";

import type {
  RemovedPageCategory,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface RemovedPagesFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;

  selectedWebsite: string;
  onWebsiteChange: (value: string) => void;
  websites: string[];

  selectedCategory: RemovedPageCategory | "All";
  onCategoryChange: (
    value: RemovedPageCategory | "All"
  ) => void;

  selectedStatus: ChangeStatus | "All";
  onStatusChange: (value: ChangeStatus | "All") => void;

  onReset: () => void;
}

export default function RemovedPagesFilters({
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
}: RemovedPagesFiltersProps) {
  return (
    <div className="rounded-xl border border-emerald-500/20 bg-[#05170d] p-4">
      
         <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div  className="flex items-center gap-2">
          
            <Filter size={18} className="text-emerald-400" />
            <h3 className="font-semibold text-white">
            Filter Removed Pages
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
        {/* Search */}
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            aria-hidden="true"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search removed pages..."
            className="w-full rounded-lg border border-emerald-500/20 bg-[#020603] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500/50"
          />
        </div>

        {/* Website Filter */}
        <select
          value={selectedWebsite}
          onChange={(event) =>
            onWebsiteChange(event.target.value)
          }
          className="rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500/50"
        >
          <option value="All">All Websites</option>

          {websites.map((website) => (
            <option key={website} value={website}>
              {website}
            </option>
          ))}
        </select>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(event) =>
            onCategoryChange(
              event.target.value as RemovedPageCategory | "All"
            )
          }
          className="rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500/50"
        >
          <option value="All">All Categories</option>
          <option value="Product">Product</option>
          <option value="Service">Service</option>
          <option value="Blog">Blog</option>
          <option value="Landing Page">Landing Page</option>
          <option value="Careers">Careers</option>
          <option value="Other">Other</option>
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(event) =>
            onStatusChange(
              event.target.value as ChangeStatus | "All"
            )
          }
          className="rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500/50"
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
