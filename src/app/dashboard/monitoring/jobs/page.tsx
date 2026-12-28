
"use client";

import { useMemo, useState } from "react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import JobStats from "@/components/monitoring/jobs/JobStats";
import JobFilters from "@/components/monitoring/jobs/JobFilters";
import JobsTable from "@/components/monitoring/jobs/JobsTable";
import JobDetailsModal from "@/components/monitoring/jobs/JobDetailsModal";

import { jobsMockData } from "@/data/monitoring/jobsMockData";

import type {
  JobActivity,
  JobChangeType,
  JobDepartment,
  EmploymentType,
  ChangeStatus,
} from "@/data/monitoring/monitoringTypes";
import { Briefcase } from "lucide-react";

export default function JobsPage() {
  const [activities, setActivities] = useState<JobActivity[]>(jobsMockData);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWebsite, setSelectedWebsite] = useState("All");
  const [selectedChangeType, setSelectedChangeType] =
    useState<JobChangeType | "All">("All");
  const [selectedDepartment, setSelectedDepartment] =
    useState<JobDepartment | "All">("All");
  const [selectedEmploymentType, setSelectedEmploymentType] =
    useState<EmploymentType | "All">("All");
  const [selectedStatus, setSelectedStatus] =
    useState<ChangeStatus | "All">("All");

  const [selectedActivity, setSelectedActivity] =
    useState<JobActivity | null>(null);

  // Get unique website names for the website filter.
  const websites = useMemo(() => {
    return [...new Set(activities.map((activity) => activity.website))].sort();
  }, [activities]);

  // Apply search and filters.
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        activity.jobTitle.toLowerCase().includes(search) ||
        activity.website.toLowerCase().includes(search) ||
        activity.location.toLowerCase().includes(search) ||
        activity.description.toLowerCase().includes(search) ||
        activity.jobUrl.toLowerCase().includes(search);

      const matchesWebsite =
        selectedWebsite === "All" ||
        activity.website === selectedWebsite;

      const matchesChangeType =
        selectedChangeType === "All" ||
        activity.changeType === selectedChangeType;

      const matchesDepartment =
        selectedDepartment === "All" ||
        activity.department === selectedDepartment;

      const matchesEmploymentType =
        selectedEmploymentType === "All" ||
        activity.employmentType === selectedEmploymentType;

      const matchesStatus =
        selectedStatus === "All" ||
        activity.status === selectedStatus;

      return (
        matchesSearch &&
        matchesWebsite &&
        matchesChangeType &&
        matchesDepartment &&
        matchesEmploymentType &&
        matchesStatus
      );
    });
  }, [
    activities,
    searchTerm,
    selectedWebsite,
    selectedChangeType,
    selectedDepartment,
    selectedEmploymentType,
    selectedStatus,
  ]);

  // Update the status in the table and selected details modal.
  const handleUpdateStatus = (id: number, status: ChangeStatus) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id ? { ...activity, status } : activity
      )
    );

    setSelectedActivity((prev) =>
      prev && prev.id === id ? { ...prev, status } : prev
    );
  };

  // Reset all filters.
  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedWebsite("All");
    setSelectedChangeType("All");
    setSelectedDepartment("All");
    setSelectedEmploymentType("All");
    setSelectedStatus("All");
  };

  return (
    <div className="space-y-6 p-8">
      <DashboardHeader />

      
         {/* Page heading */}
      <div>

          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-2">
              <Briefcase size={14} />
              <span>Change Monitoring</span>
            </div>
        <h1 className="text-2xl font-bold text-white">
          Job/Hiring Changes
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Track newly published, updated, and removed job listings across monitored competitors.
        </p>
      </div>

      <JobStats activities={activities} />

      <JobFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedWebsite={selectedWebsite}
        onWebsiteChange={setSelectedWebsite}
        websites={websites}
        selectedChangeType={selectedChangeType}
        onChangeTypeChange={setSelectedChangeType}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        selectedEmploymentType={selectedEmploymentType}
        onEmploymentTypeChange={setSelectedEmploymentType}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        onReset={handleResetFilters}
      />

      <JobsTable
        activities={filteredActivities}
        onViewDetails={setSelectedActivity}
        onUpdateStatus={handleUpdateStatus}
      />

      <JobDetailsModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
