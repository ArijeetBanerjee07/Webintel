
"use client";

import { useMemo, useState } from "react";
import { FileX } from "lucide-react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import RemovedPagesStats from "@/components/monitoring/removed-pages/RemovedPagesStats";
import RemovedPagesFilters from "@/components/monitoring/removed-pages/RemovedPagesFilters";
import RemovedPagesTable from "@/components/monitoring/removed-pages/RemovedPagesTable";
import RemovedPagesDetails from "@/components/monitoring/removed-pages/RemovedPagesDetails";

import { removedPagesMockData } from "@/data/monitoring/removedPagesMockData";

import type {
  RemovedPageActivity,
  RemovedPageCategory,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";

export default function RemovedPagesPage() {
  const [activities, setActivities] = useState<RemovedPageActivity[]>(
    removedPagesMockData
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWebsite, setSelectedWebsite] = useState("All");

  const [selectedCategory, setSelectedCategory] = useState<
    RemovedPageCategory | "All"
  >("All");

  const [selectedStatus, setSelectedStatus] = useState<
    ChangeStatus | "All"
  >("All");

  const [selectedActivity, setSelectedActivity] =
    useState<RemovedPageActivity | null>(null);

  // Get unique websites
  const websites = useMemo(() => {
    return Array.from(
      new Set(activities.map((activity) => activity.website))
    ).sort();
  }, [activities]);

  // Filter removed pages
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

  // Update status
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

    // Keep modal data synchronized
    setSelectedActivity((previous) =>
      previous?.id === id
        ? { ...previous, status }
        : previous
    );
  };

  // Reset filters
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
              <FileX size={14} />
              <span>Change Monitoring</span>
            </div>

        <h1 className="text-2xl font-bold text-white">
          Removed Pages
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Track pages that are no longer available across your monitored competitors.
        </p>
      </div>

      <RemovedPagesStats activities={activities} />

      <RemovedPagesFilters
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

      <RemovedPagesTable
        activities={filteredActivities}
        onViewDetails={setSelectedActivity}
        onUpdateStatus={handleUpdateStatus}
      />

      <RemovedPagesDetails
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
