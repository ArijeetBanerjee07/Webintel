
"use client";

import { useMemo, useState } from "react";
import { FilePlus } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import NewPagesStats from "@/components/monitoring/new-pages/NewPagesStats";
import NewPagesFilters from "@/components/monitoring/new-pages/NewPagesFilters";
import NewPagesTable from "@/components/monitoring/new-pages/NewPagesTable";
import NewPageDetailsModal from "@/components/monitoring/new-pages/NewPagesDetails";

import { newPagesMockData } from "@/data/monitoring/newPagesMockData";

import type {
  NewPageActivity,
  NewPageCategory,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

export default function NewPagesPage() {
  const [activities, setActivities] = useState<NewPageActivity[]>(
    newPagesMockData
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWebsite, setSelectedWebsite] = useState("All");
  const [selectedCategory, setSelectedCategory] =
    useState<NewPageCategory | "All">("All");
  const [selectedStatus, setSelectedStatus] =
    useState<ChangeStatus | "All">("All");

  const [selectedActivity, setSelectedActivity] =
    useState<NewPageActivity | null>(null);

  // Get unique websites for the filter
  const websites = useMemo(() => {
    return Array.from(
      new Set(activities.map((activity) => activity.website))
    ).sort();
  }, [activities]);

  // Filter new page activities
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        activity.pageTitle.toLowerCase().includes(search) ||
        activity.website.toLowerCase().includes(search) ||
        activity.pageUrl.toLowerCase().includes(search) ||
        activity.description.toLowerCase().includes(search);

      const matchesWebsite =
        selectedWebsite === "All" ||
        activity.website === selectedWebsite;

      const matchesCategory =
        selectedCategory === "All" ||
        activity.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All" ||
        activity.status === selectedStatus;

      return (
        matchesSearch &&
        matchesWebsite &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [
    activities,
    searchTerm,
    selectedWebsite,
    selectedCategory,
    selectedStatus,
  ]);

  // Update activity status
  const handleUpdateStatus = (
    id: number,
    status: ChangeStatus
  ) => {
    setActivities((previous) =>
      previous.map((activity) =>
        activity.id === id
          ? { ...activity, status }
          : activity
      )
    );

    // Keep the selected modal data synchronized
    setSelectedActivity((previous) =>
      previous?.id === id
        ? { ...previous, status }
        : previous
    );
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedWebsite("All");
    setSelectedCategory("All");
    setSelectedStatus("All");
  };

  return (
    <div className="space-y-6 p-8">
      <DashboardHeader />

       {/* Page heading */}
      <div>

          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-2">
              <FilePlus size={14} />
              <span>Change Monitoring</span>
            </div>

        <h1 className="text-2xl font-bold text-white">
          New Pages
        </h1>

        <p className="mt-1 text-sm text-slate-400">
         Discover newly published pages across your monitored competitors.
        </p>
      </div>

      <NewPagesStats activities={activities} />

      <NewPagesFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedWebsite={selectedWebsite}
        onWebsiteChange={setSelectedWebsite}
        websites={websites}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        onReset={handleResetFilters}
      />

      <NewPagesTable
        activities={filteredActivities}
        onViewDetails={setSelectedActivity}
        onUpdateStatus={handleUpdateStatus}
      />

      <NewPageDetailsModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
