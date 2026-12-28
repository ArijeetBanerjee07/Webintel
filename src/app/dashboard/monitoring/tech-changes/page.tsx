"use client";

import { useMemo, useState } from "react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";

import TechChangesStats from "@/components/monitoring/tech-changes/TechChangesStats";
import TechChangesFilters from "@/components/monitoring/tech-changes/TechChangesFilters";
import TechChangesTable from "@/components/monitoring/tech-changes/TechChangesTable";
import TechChangeDetailsModal from "@/components/monitoring/tech-changes/TechChangeDetailsModal";

import { techChangesMockData } from "@/data/monitoring/techChangesMockData";
import { GitCommit } from "lucide-react";
import type {
  TechChangeActivity,
  TechCategory,
  TechChangeType,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

export default function TechChangesPage() {
  const [activities, setActivities] =
    useState<TechChangeActivity[]>(techChangesMockData);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWebsite, setSelectedWebsite] = useState("All");

  const [selectedCategory, setSelectedCategory] =
    useState<TechCategory | "All">("All");

  const [selectedChangeType, setSelectedChangeType] =
    useState<TechChangeType | "All">("All");

  const [selectedStatus, setSelectedStatus] =
    useState<ChangeStatus | "All">("All");

  const [selectedActivity, setSelectedActivity] =
    useState<TechChangeActivity | null>(null);

  // Dynamic website options
  const websites = useMemo(
    () => [...new Set(activities.map((activity) => activity.website))].sort(),
    [activities]
  );

  // Search and filters
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        activity.technology.toLowerCase().includes(search) ||
        activity.website.toLowerCase().includes(search) ||
        activity.description.toLowerCase().includes(search) ||
        activity.category.toLowerCase().includes(search);

      const matchesWebsite =
        selectedWebsite === "All" ||
        activity.website === selectedWebsite;

      const matchesCategory =
        selectedCategory === "All" ||
        activity.category === selectedCategory;

      const matchesChangeType =
        selectedChangeType === "All" ||
        activity.changeType === selectedChangeType;

      const matchesStatus =
        selectedStatus === "All" ||
        activity.status === selectedStatus;

      return (
        matchesSearch &&
        matchesWebsite &&
        matchesCategory &&
        matchesChangeType &&
        matchesStatus
      );
    });
  }, [
    activities,
    searchTerm,
    selectedWebsite,
    selectedCategory,
    selectedChangeType,
    selectedStatus,
  ]);

  // Update activity status
  const handleUpdateStatus = (
    id: number,
    status: ChangeStatus
  ) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id
          ? { ...activity, status }
          : activity
      )
    );

    setSelectedActivity((prev) =>
      prev?.id === id
        ? { ...prev, status }
        : prev
    );
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedWebsite("All");
    setSelectedCategory("All");
    setSelectedChangeType("All");
    setSelectedStatus("All");
  };

  return (
    <div className="space-y-6 p-8">
      <DashboardHeader />
    

         {/* Page heading */}
      <div>

         <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-2">
              <GitCommit size={14} />
              <span>Change Monitoring</span>
            </div>

        <h1 className="text-2xl font-bold text-white">
          Technology Changes
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Track technologies added, removed, and updated across monitored competitor websites.
        </p>
      </div>
      {/* Statistics */}
      <TechChangesStats activities={activities} />

      {/* Filters */}
      <TechChangesFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedWebsite={selectedWebsite}
        onWebsiteChange={setSelectedWebsite}
        websites={websites}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedChangeType={selectedChangeType}
        onChangeTypeChange={setSelectedChangeType}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        onReset={handleResetFilters}
      />

      {/* Technology Changes Table */}
      <TechChangesTable
        activities={filteredActivities}
        onViewDetails={setSelectedActivity}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* Details Modal */}
      <TechChangeDetailsModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}