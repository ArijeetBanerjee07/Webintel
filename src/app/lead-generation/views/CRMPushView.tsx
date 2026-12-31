"use client";

import { useLeads } from "../LeadProvider";
import { CrmProvider } from"../leadData";

export function CrmPushView() {
  const { leads, query, crmProvider, crmStatusById, setCrmProvider, pushCrm } = useLeads();

  const q = query.trim().toLowerCase();
  const visible = leads.filter((lead) => {
    if (!q) return true;
    return (
      lead.company.toLowerCase().includes(q) ||
      lead.domain.toLowerCase().includes(q) ||
      lead.listName.toLowerCase().includes(q)
    );
  });

  const unsyncedIds = visible.filter((l) => crmStatusById[l.id] !== "Synced").map((l) => l.id);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/50 bg-[#0B1410] p-4">
        <div className="flex items-center gap-2 text-xs text-zinc-300">
          <span>Target CRM:</span>
          <select
            value={crmProvider}
            onChange={(e) => setCrmProvider(e.target.value as CrmProvider)}
            className="rounded-lg border border-emerald-900/60 bg-[#070B09] px-3 py-1.5 text-xs text-white"
          >
            <option value="HubSpot">HubSpot</option>
            <option value="Salesforce">Salesforce</option>
            <option value="Pipedrive">Pipedrive</option>
          </select>
        </div>

        <button
          disabled={!unsyncedIds.length}
          onClick={() => void pushCrm(unsyncedIds)}
          className="rounded-lg bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-[#070B09] disabled:opacity-45"
        >
          Push All Pending ({unsyncedIds.length})
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-emerald-900/50 bg-[#0B1410]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-emerald-950 bg-[#070B09]/60 text-[10px] uppercase text-zinc-400">
            <tr>
              <th className="p-3.5">Company</th>
              <th className="p-3.5">List &amp; Fit</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Sync</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-950/60">
            {visible.map((lead) => {
              const status = crmStatusById[lead.id] ?? "Not Pushed";
              return (
                <tr key={lead.id}>
                  <td className="p-3.5">
                    <div className="font-semibold text-white">{lead.company}</div>
                    <div className="font-mono text-[11px] text-emerald-400">{lead.domain}</div>
                  </td>
                  <td className="p-3.5 text-zinc-300">
                    {lead.listName} ·{" "}
                    <span className="font-mono text-emerald-400">{lead.fitScore}</span>
                  </td>
                  <td className="p-3.5 font-mono">
                    <span className={status === "Synced" ? "text-emerald-400" : "text-zinc-500"}>
                      {status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      disabled={status === "Synced"}
                      onClick={() => void pushCrm([lead.id])}
                      className="rounded-lg bg-emerald-500 px-3 py-1 text-[11px] font-semibold text-[#070B09] disabled:opacity-45"
                    >
                      {status === "Synced" ? "Synced" : `Push to ${crmProvider}`}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
