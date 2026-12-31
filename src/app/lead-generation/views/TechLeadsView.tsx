"use client";

import { useState } from "react";
import { useLeads } from "../LeadProvider";

export function TechLeadsView() {
  const { leads, query, savedIds, toggleSave } = useLeads();
  const [stackFilter, setStackFilter] = useState<string>("ALL");

  const q = query.trim().toLowerCase();
  const stackQuery = stackFilter.toLowerCase();
  const visible = leads.filter((lead) => {
    if (lead.type !== "TECH") return false;
    if (stackFilter !== "ALL") {
      const stackText = `${lead.issue} ${lead.evidence}`.toLowerCase();
      if (!stackText.includes(stackQuery)) {
        return false;
      }
    }
    if (!q) return true;
    return (
      lead.company.toLowerCase().includes(q) ||
      lead.domain.toLowerCase().includes(q) ||
      lead.signalCode.toLowerCase().includes(q) ||
      lead.issue.toLowerCase().includes(q) ||
      lead.evidence.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {["ALL", "Shopify", "WordPress"].map((stack) => (
          <button
            key={stack}
            onClick={() => setStackFilter(stack)}
            className={`rounded-lg border px-3 py-1 text-xs font-medium ${
              stackFilter === stack
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                : "border-zinc-800 bg-[#070B09] text-zinc-400"
            }`}
          >
            {stack === "ALL" ? "All Stacks" : stack}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-emerald-900/50 bg-[#0B1410]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-emerald-950 bg-[#070B09]/60 text-[10px] uppercase text-zinc-400">
            <tr>
              <th className="p-3.5">Company &amp; Route</th>
              <th className="p-3.5">Signal &amp; DOM Evidence</th>
              <th className="p-3.5">Confidence</th>
              <th className="p-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-950/60">
            {visible.map((lead) => {
              const saved = savedIds.includes(lead.id);
              return (
                <tr key={lead.id}>
                  <td className="p-3.5">
                    <div className="font-semibold text-white">{lead.company}</div>
                    <div className="font-mono text-[11px] text-emerald-400">{lead.domain}</div>
                    <div className="font-mono text-[10px] text-zinc-500">
                      {lead.contactRoute} · {lead.lastSeen}
                    </div>
                  </td>
                  <td className="p-3.5">
                    <div className="font-mono text-[10px] text-emerald-300">{lead.signalCode}</div>
                    <div className="text-zinc-200">{lead.issue}</div>
                    <div className="text-[11px] text-zinc-400">{lead.evidence}</div>
                  </td>
                  <td className="p-3.5 font-mono text-emerald-300">{lead.confidence}</td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => toggleSave(lead.id)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] ${
                        saved
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                          : "border-zinc-800 bg-[#070B09] text-zinc-300"
                      }`}
                    >
                      {saved ? "Saved" : "Save"}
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
