
"use client";

import { useMemo, useState } from "react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";

import PricingStats from "@/components/monitoring/pricing/PricingStats";
import PricingFilters from "@/components/monitoring/pricing/Pricingfilters";
import PricingChangesTable from "@/components/monitoring/pricing/PricingChangesTable";
import PricingDetailsModal from "@/components/monitoring/pricing/PricingDetailsModal";

import { pricingMockData } from "@/data/monitoring/pricingMockData";

import type {
  PricingActivity,
  PricingChangeType,
  PricingChangeStatus,
} from "@/data/monitoring/monitoringTypes";
import { BadgeDollarSign } from "lucide-react";

export default function PricingChangesPage() {
  const [activities, setActivities] =
    useState<PricingActivity[]>(pricingMockData);

  const [search, setSearch] = useState("");
  const [website, setWebsite] = useState("All");

  const [changeType, setChangeType] =
    useState<"All" | PricingChangeType>("All");

  const [status, setStatus] =
    useState<"All" | PricingChangeStatus>("All");

  const [selectedActivity, setSelectedActivity] =
    useState<PricingActivity | null>(null);

  // Get unique competitor websites for the dropdown.
  const websites = useMemo(
    () => [...new Set(activities.map((item) => item.website))],
    [activities]
  );

  // Apply search and filters.
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const searchTerm = search.toLowerCase().trim();

      const matchesSearch =
        !searchTerm ||
        activity.productName.toLowerCase().includes(searchTerm) ||
        activity.website.toLowerCase().includes(searchTerm) ||
        activity.description.toLowerCase().includes(searchTerm) ||
        activity.sourceUrl.toLowerCase().includes(searchTerm);

      const matchesWebsite =
        website === "All" || activity.website === website;

      const matchesChangeType =
        changeType === "All" ||
        activity.changeType === changeType;

      const matchesStatus =
        status === "All" || activity.status === status;

      return (
        matchesSearch &&
        matchesWebsite &&
        matchesChangeType &&
        matchesStatus
      );
    });
  }, [activities, search, website, changeType, status]);

  // Update an activity's status.
  const handleUpdateStatus = (
    id: number,
    newStatus: PricingChangeStatus
  ) => {
    setActivities((previousActivities) =>
      previousActivities.map((activity) =>
        activity.id === id
          ? { ...activity, status: newStatus }
          : activity
      )
    );

    setSelectedActivity((previousActivity) =>
      previousActivity?.id === id
        ? { ...previousActivity, status: newStatus }
        : previousActivity
    );
  };

  // Reset all filters.
  const handleResetFilters = () => {
    setSearch("");
    setWebsite("All");
    setChangeType("All");
    setStatus("All");
  };

  return (
    <div className="min-h-screen space-y-6 bg-[#020603] p-4 text-white sm:p-6 lg:p-8">
      <DashboardHeader/>

      {/* Page heading */}
      <div>

          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-2">
              <BadgeDollarSign size={14} />
              <span>Change Monitoring</span>
            </div>
        <h1 className="text-2xl font-bold text-white">
          Pricing Alerts
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Monitor competitor pricing updates, discounts and promotional changes.
        </p>
      </div>

      <PricingStats activities={activities} />

      <PricingFilters
        search={search}
        onSearchChange={setSearch}
        website={website}
        onWebsiteChange={setWebsite}
        websites={websites}
        changeType={changeType}
        onChangeTypeChange={setChangeType}
        status={status}
        onStatusChange={setStatus}
        onReset={handleResetFilters}
      />

      <PricingChangesTable
        activities={filteredActivities}
        onViewDetails={setSelectedActivity}
        onUpdateStatus={handleUpdateStatus}
      />

      <PricingDetailsModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
