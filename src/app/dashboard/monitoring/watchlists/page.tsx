
"use client";

import {
  Bookmark,
  Globe,
} from "lucide-react";


import DashboardHeader from "@/components/dashboard/DashboardHeader";
import WatchlistStats from "@/components/monitoring/watchlists/WatchlistStats";
import WatchlistTable from "@/components/monitoring/watchlists/WatchlistTable";
import { useState } from "react";
import AddWebsiteModal from "@/components/monitoring/watchlists/AddWebsiteModal";
import type { Watchlist } from "@/data/monitoring/monitoringTypes";
import { watchlistMockData } from "@/data/monitoring/watchlistMockData";


export default function WatchlistsPage() {
    
const [isModalOpen, setIsModalOpen] = useState(false);
const [watchlists, setWatchlists] = useState<Watchlist[]>(watchlistMockData);
const [editingWebsite, setEditingWebsite] = useState<Watchlist | null>(null);

const handleAddWebsite = (website: {
  domain: string;
  urls: string[];
  schedule: "Daily" | "Weekly";

  // Alert settings
  alertSeverityThreshold: "High" | "Medium" | "Low";

  // Quiet hours settings
  quietHoursEnabled: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;

  // Crawling settings
  maxPagesPerScan: number;
}) => {
  const newWebsite: Watchlist = {
    id: Date.now(),
    domain: website.domain,
    urls: website.urls.length,
    urlList: website.urls,
    schedule: website.schedule,
    status: "Active",
    lastChecked: "Not checked yet",

    // Alert settings
    alertSeverityThreshold: website.alertSeverityThreshold,

    // Quiet hours settings
    quietHoursEnabled: website.quietHoursEnabled,
    quietHoursStart: website.quietHoursStart,
    quietHoursEnd: website.quietHoursEnd,

    // Crawling settings
    maxPagesPerScan: website.maxPagesPerScan,
  };

  setWatchlists((prev) => [...prev, newWebsite]);
  setIsModalOpen(false);
};
 
const handleToggleStatus = (id: number) => {
  setWatchlists((prev) =>
    prev.map((item) =>
      item.id === id
        ? {
            ...item,
            status: item.status === "Active" ? "Paused" : "Active",
          }
        : item
    )
  );
};

const handleDeleteWebsite = (id: number) => {
  setWatchlists((prev) =>
    prev.filter((item) => item.id !== id)
  );
};

const handleUpdateWebsite = (website: Watchlist) => {
  setWatchlists((prev) =>
    prev.map((item) =>
      item.id === website.id ? website : item
    )
  );

  setEditingWebsite(null);
};
  return (
    <div className="min-h-screen bg-[#020603] text-white selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
      <DashboardHeader />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="space-y-6">

          {/* Page Heading */}
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-2">
              <Bookmark size={14} />
              <span>Change Monitoring</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Watchlists
                </h1>

                <p className="mt-2 text-sm text-slate-400 max-w-2xl">
                  Monitor selected websites and public URLs to stay informed
                  about content, pricing, technology and other important changes.
                </p>
              </div>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#020603] transition hover:bg-emerald-400"
                onClick={() => setIsModalOpen(true)}
              >
                <Globe size={16} />
                Add Website
              </button>
            </div>
          </div>

        </section>

        {/* Watchlist Statistics */}
        <section className="mt-8 p-2">
            <WatchlistStats watchlists={watchlists}/>
            </section>

            {/* Watchlist Table */}
        <section className="mt-8 p-2">
            <WatchlistTable watchlists={watchlists}
             onToggleStatus={handleToggleStatus}
            onDelete={handleDeleteWebsite}
           
            onEdit={(website) => {
                               setEditingWebsite(website);
                                setIsModalOpen(true);
                                }}/>
            </section>
      </main>
     <AddWebsiteModal
  isOpen={isModalOpen}
  onClose={() => {
    setIsModalOpen(false);
    setEditingWebsite(null);
  }}
  onAddWebsite={handleAddWebsite}
  editingWebsite={editingWebsite}
  onUpdateWebsite={handleUpdateWebsite}
  existingWatchlists={watchlists}
/>
    </div>
  );
}
