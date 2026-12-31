"use client";

import { useState } from "react";
import { useLeads } from "../LeadProvider";

export function LeadListsView() {
  const {
    leads,
    lists,
    activeList,
    query,
    setActiveList,
    createList,
    assignList,
    updateOwner,
  } = useLeads();
  const [draft, setDraft] = useState("");

  const q = query.trim().toLowerCase();
  const rows = leads.filter((lead) => {
    if (lead.listName !== activeList) return false;
    if (!q) return true;
    return (
      lead.company.toLowerCase().includes(q) ||
      lead.domain.toLowerCase().includes(q) ||
      lead.owner.toLowerCase().includes(q)
    );
  });

  const handleAdd = () => {
    const clean = draft.trim();
    if (!clean) return;
    createList(clean);
    setDraft("");
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/50 bg-[#0B1410] p-4">
        <div className="flex flex-wrap gap-2">
          {lists.map((name) => (
            <button
              key={name}
              onClick={() => setActiveList(name)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                activeList === name
                  ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                  : "border-zinc-800 bg-[#070B09] text-zinc-300"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="New campaign list..."
            className="rounded-lg border border-zinc-800 bg-[#070B09] px-3 py-1.5 text-xs text-white outline-none focus:border-emerald-500"
          />
          <button
            onClick={handleAdd}
            className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-[#070B09]"
          >
            Create
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-emerald-900/50 bg-[#0B1410]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-emerald-950 bg-[#070B09]/60 text-[10px] uppercase text-zinc-400">
            <tr>
              <th className="p-3.5">Lead</th>
              <th className="p-3.5">Owner</th>
              <th className="p-3.5">Notes</th>
              <th className="p-3.5 text-right">Move List</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-950/60">
            {rows.map((lead) => (
              <tr key={lead.id}>
                <td className="p-3.5">
                  <div className="font-semibold text-white">{lead.company}</div>
                  <div className="font-mono text-[11px] text-emerald-400">{lead.domain}</div>
                </td>
                <td className="p-3.5">
                  <input
                    value={lead.owner}
                    onChange={(e) => updateOwner(lead.id, e.target.value)}
                    className="w-28 rounded-lg border border-zinc-800 bg-[#070B09] px-2 py-1 text-xs text-zinc-200"
                  />
                </td>
                <td className="p-3.5 text-zinc-300">{lead.notes || "—"}</td>
                <td className="p-3.5 text-right">
                  <select
                    value={lead.listName}
                    onChange={(e) => assignList(lead.id, e.target.value)}
                    className="rounded-lg border border-zinc-800 bg-[#070B09] px-2 py-1 text-xs text-zinc-200"
                  >
                    {lists.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
