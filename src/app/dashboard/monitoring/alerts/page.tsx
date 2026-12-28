
"use client";
import { BellRing } from "lucide-react";
import { useMemo, useState } from "react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";

import AlertStats from "@/components/monitoring/alerts/AlertStats";
import AlertFilters from "@/components/monitoring/alerts/AlertFilters";
import AlertsTable from "@/components/monitoring/alerts/AlertsTable";
import AlertDetailsModal from "@/components/monitoring/alerts/AlertDetailsModal";

import { monitoringMockData } from "@/data/monitoring/monitoringMockData";

import type {
  MonitoringActivity,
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

export default function PageChangeAlertsPage() {
  const [activities, setActivities] =
    useState<MonitoringActivity[]>(monitoringMockData);

  const [search, setSearch] = useState("");

  const [severity, setSeverity] =
    useState<"All" | ChangeSeverity>("All");

  const [status, setStatus] =
    useState<"All" | ChangeStatus>("All");

  const [category, setCategory] =
    useState<"All" | ChangeCategory>("All");

  const [selectedActivity, setSelectedActivity] =
    useState<MonitoringActivity | null>(null);

    const [sortBy, setSortBy] =
  useState<AlertSortOption>("newest");

 // Convert relative date strings into timestamps for sorting
const getAlertTimestamp = (date: string) => {
  const match = date.match(
    /^(\d+)\s+(minute|minutes|hour|hours|day|days)\s+ago$/i
  );

  if (match) {
    const amount = Number(match[1]);
    const unit = match[2].toLowerCase();

    const milliseconds =
      unit.startsWith("minute")
        ? 60 * 1000
        : unit.startsWith("hour")
        ? 60 * 60 * 1000
        : 24 * 60 * 60 * 1000;

    // Return relative duration instead of current timestamp
    return amount * milliseconds;
  }

  if (date.toLowerCase() === "yesterday") {
    return 24 * 60 * 60 * 1000;
  }

  return 0;
};

// Filter and sort alerts
const filteredActivities = useMemo(() => {
  const filtered = activities.filter((activity) => {
   const searchTerm = search.trim().toLowerCase();

const matchesSearch =
  activity.title.toLowerCase().includes(searchTerm) ||
  activity.website.toLowerCase().includes(searchTerm) ||
  activity.description.toLowerCase().includes(searchTerm) ||
  activity.sourceUrl.toLowerCase().includes(searchTerm);
    const matchesSeverity =
      severity === "All" || activity.severity === severity;

    const matchesStatus =
      status === "All" || activity.status === status;

    const matchesCategory =
      category === "All" || activity.type === category;

    return (
      matchesSearch &&
      matchesSeverity &&
      matchesStatus &&
      matchesCategory
    );
  });

  const severityRank = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return getAlertTimestamp(b.date) - getAlertTimestamp(a.date);

      case "oldest":
        return getAlertTimestamp(a.date) - getAlertTimestamp(b.date);

      case "highest-severity":
        return severityRank[b.severity] - severityRank[a.severity];

      case "lowest-severity":
        return severityRank[a.severity] - severityRank[b.severity];

      case "highest-confidence":
        return b.confidence - a.confidence;

      case "lowest-confidence":
        return a.confidence - b.confidence;

      default:
        return 0;
    }
  });
}, [activities, search, severity, status, category, sortBy]);

  // Update alert status
  const handleUpdateStatus = (
    id: number,
    newStatus: ChangeStatus
  ) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id
          ? { ...activity, status: newStatus }
          : activity
      )
    );

    // Keep modal data synchronized
    setSelectedActivity((prev) =>
      prev?.id === id
        ? { ...prev, status: newStatus }
        : prev
    );
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearch("");
    setSeverity("All");
    setStatus("All");
    setCategory("All");
      setSortBy("newest");
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#020603] p-4 md:p-6">

      <DashboardHeader />

      {/* Page heading */}
      <div>

        <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-2">
              <BellRing size={14} />
              <span>Change Monitoring</span>
            </div>
        <h1 className="text-2xl font-bold text-white">
          Page Change Alerts
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Track and review changes detected across your monitored websites.
        </p>
      </div>

      {/* Statistics */}
      <AlertStats activities={activities} />

      {/* Filters */}
      <AlertFilters
        search={search}
        onSearchChange={setSearch}
        severity={severity}
        onSeverityChange={setSeverity}
        status={status}
        onStatusChange={setStatus}
        category={category}
        onCategoryChange={setCategory}
        onReset={handleResetFilters}
        sortBy={sortBy}
onSortChange={setSortBy}
      />

      {/* Alerts table */}
      {/* Alert Results Count */}
<div className="flex flex-wrap items-center justify-between gap-2">
  <p className="text-sm text-slate-400">
    Showing{" "}
    <span className="font-semibold text-emerald-400">
      {filteredActivities.length}
    </span>{" "}
    of{" "}
    <span className="font-semibold text-white">
      {activities.length}
    </span>{" "}
    alerts
  </p>

  {(search || severity !== "All" || status !== "All" || category !== "All") && (
    <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
      Filters applied
    </span>
  )}
</div>

{/* Alerts table */}
{activities.length === 0 ? (
  <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] px-6 py-16 text-center">
    <h3 className="text-lg font-semibold text-white">
      No alerts detected yet
    </h3>

    <p className="mt-2 text-sm text-slate-400">
      Changes detected across your monitored websites will appear here.
    </p>
  </div>
) : (
  <AlertsTable
    activities={filteredActivities}
    onViewDetails={setSelectedActivity}
    onUpdateStatus={handleUpdateStatus}
  />
)}
      {/* Details modal */}
      <AlertDetailsModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
         onUpdateStatus={handleUpdateStatus}
      />

    </div>
  );
}
