
import {
  Globe,
  MoreHorizontal,
  Clock3,
  ExternalLink,
  Trash2,
  Pencil,
   PauseCircle,
  PlayCircle,
} from "lucide-react";


import type { Watchlist } from "@/data/monitoring/monitoringTypes";
import { useState } from "react";

interface WatchlistTableProps {
  watchlists: Watchlist[];
   onToggleStatus: (id: number) => void;
  onDelete: (id: number) => void;
    onEdit: (website: Watchlist) => void;
}

export default function WatchlistTable({
  watchlists,
   onToggleStatus,
  onDelete,
  onEdit
}: WatchlistTableProps) {

  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [deleteWebsiteId, setDeleteWebsiteId] = useState<number | null>(null);
  
  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] overflow-hidden">

      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-emerald-500/10 p-5">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Monitored Websites
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Manage your monitored domains and their monitoring schedules.
          </p>
        </div>

        <span className="text-xs text-slate-400">
          {watchlists.length} websites
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead>
            <tr className="border-b border-emerald-500/10 text-xs uppercase tracking-wider text-slate-500">
              <th className="px-5 py-4 font-medium">Website</th>
              <th className="px-5 py-4 font-medium">URLs</th>
              <th className="px-5 py-4 font-medium">Schedule</th>
              <th className="px-5 py-4 font-medium">Settings</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Last Checked</th>
              <th className="px-5 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {watchlists.length === 0 ? (
            <tr>
            <td colSpan={7} className="px-5 py-16 text-center">
      <div className="flex flex-col items-center">
        <div className="rounded-xl bg-emerald-500/10 p-4">
          <Globe size={28} className="text-emerald-400" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-white">
          No websites added yet
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Add your first website to start monitoring changes.
        </p>
      </div>
    </td>
  </tr>
) : (
  watchlists.map((item) => (
              <tr
                key={item.id}
                className="border-b border-emerald-500/10 last:border-0 transition hover:bg-[#082012]"
              >
                {/* Website */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-emerald-500/10 p-2">
                      <Globe size={16} className="text-emerald-400" />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.domain}
                      </p>
                      <p className="text-xs text-slate-500">
                        Website monitoring
                      </p>
                    </div>
                  </div>
                </td>

                {/* URLs */}
                <td className="px-5 py-4 text-sm text-slate-300">
                  {item.urls} URLs
                </td>

                {/* Schedule */}
                <td className="px-5 py-4">
                  <span className="flex items-center gap-2 text-sm text-slate-300">
                    <Clock3 size={14} className="text-emerald-400" />
                    {item.schedule}
                  </span>
                </td>
                {/* Monitoring Settings */}
{/* Monitoring Settings */}
<td className="px-5 py-4">
  <div className="space-y-2">
    {/* Alert Threshold */}
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-500">Alert</span>

      <span
        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
          (item.alertSeverityThreshold ?? "Medium") === "High"
            ? "bg-red-500/10 text-red-400"
            : (item.alertSeverityThreshold ?? "Medium") === "Medium"
            ? "bg-yellow-500/10 text-yellow-400"
            : "bg-emerald-500/10 text-emerald-400"
        }`}
      >
        {item.alertSeverityThreshold ?? "Medium"}
      </span>
    </div>

    {/* Quiet Hours */}
    <div className="flex items-center gap-2 text-xs">
      <span className="text-slate-500">Quiet hours</span>

      <span
        className={
          item.quietHoursEnabled
            ? "text-emerald-400"
            : "text-slate-500"
        }
      >
        {item.quietHoursEnabled
          ? `${item.quietHoursStart ?? "22:00"} – ${item.quietHoursEnd ?? "08:00"}`
          : "Off"}
      </span>
    </div>

    {/* Maximum Pages */}
    <div className="flex items-center gap-2 text-xs">
      <span className="text-slate-500">Max pages</span>
      <span className="text-slate-300">
        {item.maxPagesPerScan ?? 50}
      </span>
    </div>
  </div>
</td>
                {/* Status */}
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                      item.status === "Active"
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                        : "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* Last Checked */}
                <td className="px-5 py-4 text-sm text-slate-400">
                  {item.lastChecked}
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <a
                         href={`https://${item.domain}`}
                         target="_blank"
                         rel="noopener noreferrer"
                         title="Open website"
                         className="rounded-lg p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
>
  <ExternalLink size={16} />
</a>

                    <div className="relative" >
  <button
    type="button"
    title="More actions"
    onClick={() =>
      setOpenMenuId(openMenuId === item.id ? null : item.id)
    }
    className="rounded-lg p-2 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-400"
  >
    <MoreHorizontal size={18} />
  </button>

  {openMenuId === item.id && (
    <div className="absolute right-0 top-full z-20 mt-2 w-44 rounded-xl border border-emerald-500/20 bg-[#071b10] p-1 shadow-xl">

      {/* Pause / Resume */}
      <button
        type="button"
        onClick={() => {
          onToggleStatus(item.id);
          setOpenMenuId(null);
        }}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-400"
      >
        {item.status === "Active" ? 
        <>
        <PauseCircle size={15} />
        Pause 
        </>:
        <>
        <PlayCircle size={15} />
      Resume 
        </>}
      </button>
      {/*Edit button*/}
        <button
  type="button"
  onClick={() => {
    onEdit(item);
    setOpenMenuId(null);
  }}
  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-emerald-500/10 hover:text-emerald-400"
>
  <Pencil size={15} />
  Edit website
</button>
      {/* Delete */}
      <button
        type="button"
      
          onClick={() => {
  setDeleteWebsiteId(item.id);
  setOpenMenuId(null);
}}
        
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
      >
        <Trash2 size={15} />
        Delete website
      </button>

    </div>
  )}
</div>
                  </div>
                </td>
              </tr>
            )))}
          </tbody>
         
        </table>
         {deleteWebsiteId !== null && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">

    <div className="w-full max-w-md rounded-2xl border border-emerald-500/20 bg-[#071b10] p-6 shadow-2xl">

      <div className="flex items-center justify-center">
        <div className="rounded-full bg-red-500/10 p-4">
          <Trash2 size={26} className="text-red-400" />
        </div>
      </div>

      <div className="mt-5 text-center">
        <h2 className="text-lg font-semibold text-white">
          Delete Website?
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Are you sure you want to remove this website
          from your watchlist? This action cannot be undone.
        </p>
      </div>

      <div className="mt-6 flex justify-center gap-3">

        <button
          type="button"
          onClick={() => setDeleteWebsiteId(null)}
          className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm text-slate-300 transition hover:bg-slate-800"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={() => {
            onDelete(deleteWebsiteId);
            setDeleteWebsiteId(null);
          }}
          className="rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-400"
        >
          Delete Website
        </button>

      </div>
    </div>
  </div>
)}
      </div>
    </div>
  );
}
