
import { Globe, Link2, Eye, PauseCircle } from "lucide-react";

import type { Watchlist } from "@/data/monitoring/monitoringTypes";
interface WatchlistStatsProps {
  watchlists: Watchlist[];
}





export default function WatchlistStats( { watchlists,
}: WatchlistStatsProps) {

  const totalDomains = watchlists.length;

const totalUrls = watchlists.reduce(
  (total, item) => total + item.urls,
  0
);

const activeWatchlists = watchlists.filter(
  (item) => item.status === "Active"
).length;

const pausedWatchlists = watchlists.filter(
  (item) => item.status === "Paused"
).length;
const watchlistStats = [
  {
    id: 1,
    title: "Monitored Domains",
    value: totalDomains,
    description: "Total websites being monitored",
    icon: Globe,
  },
  {
    id: 2,
    title: "Monitored URLs",
    value: totalUrls,
    description: "Public URLs across all domains",
    icon: Link2,
  },
  {
    id: 3,
    title: "Active Watchlists",
    value: activeWatchlists,
    description: "Currently monitoring changes",
    icon: Eye,
  },
  {
    id: 4,
    title: "Paused Watchlists",
    value: pausedWatchlists,
    description: "Monitoring temporarily paused",
    icon: PauseCircle,
  },
];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {watchlistStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.id}
            className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5 transition hover:border-emerald-500/40 hover:bg-[#082012] hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-500/10 p-3">
                <Icon size={20} className="text-emerald-400" />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-slate-400">{stat.title}</p>
              <h3 className="mt-2 text-3xl font-bold text-white">
                {stat.value.toString().padStart(2, "0")}
              </h3>
              <p className="mt-2 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
