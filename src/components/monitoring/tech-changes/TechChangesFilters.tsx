import {
  Search,
  RotateCcw,
  Filter
} from "lucide-react";

import type {
  TechCategory,
  TechChangeType,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface TechChangesFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;

  selectedWebsite: string;
  onWebsiteChange: (value: string) => void;
  websites: string[];

  selectedCategory: TechCategory | "All";
  onCategoryChange: (value: TechCategory | "All") => void;

  selectedChangeType: TechChangeType | "All";
  onChangeTypeChange: (value: TechChangeType | "All") => void;

  selectedStatus: ChangeStatus | "All";
  onStatusChange: (value: ChangeStatus | "All") => void;

  onReset: () => void;
}

export default function TechChangesFilters({
  searchTerm,
  onSearchChange,
  selectedWebsite,
  onWebsiteChange,
  websites,
  selectedCategory,
  onCategoryChange,
  selectedChangeType,
  onChangeTypeChange,
  selectedStatus,
  onStatusChange,
  onReset,
}: TechChangesFiltersProps) {
  return (
    <div className="rounded-xl border border-emerald-500/20 bg-[#05170d] p-4 space-y-4">
        <div className="flex flex-col gap-3 ">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-emerald-400" />
          <h2 className="font-semibold text-white">
            Filter Technology Changes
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
      
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            placeholder="Search technology, website, or description..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-lg border border-emerald-500/20 bg-[#020603] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500"
          />
        </div>
            </div>
        {/* Website */}
         {/* Filters */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <select
          value={selectedWebsite}
          onChange={(e) => onWebsiteChange(e.target.value)}
          className="rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500"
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
            onCategoryChange(e.target.value as TechCategory | "All")
          }
          className="rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500"
        >
          <option value="All">All Categories</option>
          <option value="Frontend Framework">Frontend Framework</option>
          <option value="Backend Framework">Backend Framework</option>
          <option value="Programming Language">Programming Language</option>
          <option value="Database">Database</option>
          <option value="CMS">CMS</option>
          <option value="Analytics">Analytics</option>
          <option value="Marketing & Tracking">Marketing & Tracking</option>
          <option value="Hosting & Infrastructure">Hosting & Infrastructure</option>
          <option value="Security">Security</option>
          <option value="Other">Other</option>
        </select>
      

      
        {/* Change Type */}
        <select
          value={selectedChangeType}
          onChange={(e) =>
            onChangeTypeChange(e.target.value as TechChangeType | "All")
          }
          className="rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500"
        >
          <option value="All">All Change Types</option>
          <option value="Technology Added">Technology Added</option>
          <option value="Technology Removed">Technology Removed</option>
          <option value="Technology Updated">Technology Updated</option>
        </select>

        {/* Status */}
        <select
          value={selectedStatus}
          onChange={(e) =>
            onStatusChange(e.target.value as ChangeStatus | "All")
          }
          className="rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500"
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