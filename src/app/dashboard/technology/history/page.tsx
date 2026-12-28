
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  History,
  
  Plus,
  Minus,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

import TechnologyPageLayout from "@/components/technology/shared/TechnologyPageLayout";
import { technologyChanges } from "@/data/technology/technologyMockData";

const changeTypes = ["Added", "Removed", "Updated"] as const;

export default function TechnologyHistoryPage() {
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [selectedChange, setSelectedChange] = useState("All");

  const domains = Array.from(
    new Set(technologyChanges.map((change) => change.domain))
  );

  const filteredChanges = technologyChanges.filter((change) => {
    const domainMatches =
      selectedDomain === "All" ||
      change.domain === selectedDomain;

    const changeMatches =
      selectedChange === "All" ||
      change.changeType === selectedChange;

    return domainMatches && changeMatches;
  });

  const addedCount = technologyChanges.filter(
    (change) => change.changeType === "Added"
  ).length;

  const removedCount = technologyChanges.filter(
    (change) => change.changeType === "Removed"
  ).length;

  const updatedCount = technologyChanges.filter(
    (change) => change.changeType === "Updated"
  ).length;

  const getChangeIcon = (changeType: string) => {
    switch (changeType) {
      case "Added":
        return <Plus size={18} />;

      case "Removed":
        return <Minus size={18} />;

      case "Updated":
        return <RefreshCw size={18} />;

      default:
        return <History size={18} />;
    }
  };

  const getChangeStyle = (changeType: string) => {
    switch (changeType) {
      case "Added":
        return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";

      case "Removed":
        return "border-red-500/30 bg-red-500/10 text-red-400";

      case "Updated":
        return "border-amber-500/30 bg-amber-500/10 text-amber-400";

      default:
        return "border-slate-700 bg-slate-800 text-slate-300";
    }
  };

  return (
    <TechnologyPageLayout>
      <div className="space-y-8">

        {/* Page Heading */}
        <div>
          <div className="flex items-center gap-2 text-emerald-400 mb-3">
            <History size={20} />

            <span className="text-sm font-medium">
              Technology Intelligence
            </span>
          </div>

          <h1 className="text-3xl font-semibold text-white">
            Technology Change History
          </h1>

          <p className="text-slate-400 mt-2 max-w-2xl">
            Track technologies added, removed, or updated
            across monitored websites.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Technologies Added
              </p>

              <Plus size={20} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {addedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Technologies Removed
              </p>

              <Minus size={20} className="text-red-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {removedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Technologies Updated
              </p>

              <RefreshCw size={20} className="text-amber-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {updatedCount}
            </p>
          </div>

        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-6">
          <h2 className="text-lg font-semibold text-white mb-5">
            Filter Technology Changes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Website Filter */}
            <div>
              <label
                htmlFor="history-domain"
                className="block text-sm text-slate-300 mb-2"
              >
                Website Domain
              </label>

              <select
                id="history-domain"
                value={selectedDomain}
                onChange={(event) =>
                  setSelectedDomain(event.target.value)
                }
                className="w-full rounded-xl border border-emerald-900/60 bg-[#020603] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option value="All">All Websites</option>

                {domains.map((domain) => (
                  <option key={domain} value={domain}>
                    {domain}
                  </option>
                ))}
              </select>
            </div>

            {/* Change Type Filter */}
            <div>
              <label
                htmlFor="history-change"
                className="block text-sm text-slate-300 mb-2"
              >
                Change Type
              </label>

              <select
                id="history-change"
                value={selectedChange}
                onChange={(event) =>
                  setSelectedChange(event.target.value)
                }
                className="w-full rounded-xl border border-emerald-900/60 bg-[#020603] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option value="All">All Changes</option>

                {changeTypes.map((changeType) => (
                  <option key={changeType} value={changeType}>
                    {changeType}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Change History */}
        <div className="space-y-4">

          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Technology Changes
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Recent changes detected in website technology stacks.
              </p>
            </div>

            <span className="text-sm text-emerald-400 shrink-0">
              {filteredChanges.length} results
            </span>
          </div>

          {filteredChanges.length === 0 ? (
            <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-8 text-center">
              <p className="text-slate-400">
                No technology changes found for these filters.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredChanges.map((change) => (
                <div
                  key={change.id}
                  className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5 md:p-6 transition hover:border-emerald-700/60"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                    {/* Change Details */}
                    <div className="space-y-4">

                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-semibold text-white">
                          {change.technologyName}
                        </h3>

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${getChangeStyle(
                            change.changeType
                          )}`}
                        >
                          {getChangeIcon(change.changeType)}
                          {change.changeType}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="text-slate-300">
                          {change.domain}
                        </span>

                        <span className="text-slate-600">•</span>

                        <span className="text-slate-400">
                          {change.category}
                        </span>
                      </div>

                      {/* Evidence */}
                      <div>
                        <p className="text-xs uppercase tracking-wide text-slate-500 mb-2">
                          Evidence
                        </p>

                        <ul className="space-y-1">
                          {change.evidence.map((item, index) => (
                            <li
                              key={`${change.id}-${index}`}
                              className="text-sm text-slate-400"
                            >
                              • {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="text-xs text-slate-500">
                        Detected on: {change.detectedAt}
                      </p>
                    </div>

                    {/* Profile Link */}
                    <Link
                      href={`/dashboard/technology/profile?domain=${encodeURIComponent(
                        change.domain
                      )}`}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20"
                    >
                      View Tech Stack
                      <ArrowRight size={16} />
                    </Link>

                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Mock Data Notice */}
        <div className="rounded-xl border border-emerald-900/30 bg-[#05170d]/60 p-4">
          <p className="text-sm text-slate-500">
            This page currently uses illustrative mock data.
            Actual technology change tracking will be connected
            to the scanner later.
          </p>
        </div>

      </div>
    </TechnologyPageLayout>
  );
}
