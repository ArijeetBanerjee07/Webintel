
"use client";

import { Search, RotateCcw,Filter } from "lucide-react";

import type {
  JobChangeType,
  JobDepartment,
  EmploymentType,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

interface JobsFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;

  selectedWebsite: string;
  onWebsiteChange: (value: string) => void;
  websites: string[];

  selectedChangeType: JobChangeType | "All";
  onChangeTypeChange: (value: JobChangeType | "All") => void;

  selectedDepartment: JobDepartment | "All";
  onDepartmentChange: (value: JobDepartment | "All") => void;

  selectedEmploymentType: EmploymentType | "All";
  onEmploymentTypeChange: (value: EmploymentType | "All") => void;

  selectedStatus: ChangeStatus | "All";
  onStatusChange: (value: ChangeStatus | "All") => void;

  onReset: () => void;
}

export default function JobFilters({
  searchTerm,
  onSearchChange,
  selectedWebsite,
  onWebsiteChange,
  websites,
  selectedChangeType,
  onChangeTypeChange,
  selectedDepartment,
  onDepartmentChange,
  selectedEmploymentType,
  onEmploymentTypeChange,
  selectedStatus,
  onStatusChange,
  onReset,
}: JobsFiltersProps) {
  const selectClass =
    "rounded-lg border border-emerald-500/20 bg-[#020603] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-emerald-500/50";

  return (
    <div className="rounded-xl border border-emerald-500/20 bg-[#05170d] p-4">
      <div className="flex flex-col gap-3">
         <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-emerald-400" />
          <h2 className="font-semibold text-white">
            Filter Jobs Changes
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
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            aria-hidden="true"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search job title, website, location..."
            className="w-full rounded-lg border border-emerald-500/20 bg-[#020603] py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-emerald-500/50"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {/* Website */}
          <select
            value={selectedWebsite}
            onChange={(event) => onWebsiteChange(event.target.value)}
            className={selectClass}
          >
            <option value="All">All Websites</option>
            {websites.map((website) => (
              <option key={website} value={website}>
                {website}
              </option>
            ))}
          </select>

          {/* Change Type */}
          <select
            value={selectedChangeType}
            onChange={(event) =>
              onChangeTypeChange(event.target.value as JobChangeType | "All")
            }
            className={selectClass}
          >
            <option value="All">All Change Types</option>
            <option value="New Job">New Job</option>
            <option value="Job Updated">Job Updated</option>
            <option value="Job Removed">Job Removed</option>
          </select>

          {/* Department */}
          <select
            value={selectedDepartment}
            onChange={(event) =>
              onDepartmentChange(event.target.value as JobDepartment | "All")
            }
            className={selectClass}
          >
            <option value="All">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Design">Design</option>
            <option value="Operations">Operations</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Other">Other</option>
          </select>

          {/* Employment Type */}
          <select
            value={selectedEmploymentType}
            onChange={(event) =>
              onEmploymentTypeChange(
                event.target.value as EmploymentType | "All"
              )
            }
            className={selectClass}
          >
            <option value="All">All Employment Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
            <option value="Freelance">Freelance</option>
          </select>

          {/* Status */}
          <select
            value={selectedStatus}
            onChange={(event) =>
              onStatusChange(event.target.value as ChangeStatus | "All")
            }
            className={selectClass}
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Resolved">Resolved</option>
          </select>

         
        </div>
      </div>
    </div>
  );
}
