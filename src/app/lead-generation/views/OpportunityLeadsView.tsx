"use client";

import { Fragment, useState } from "react";
import { useLeads } from "../LeadProvider";

export function OpportunityLeadsView() {
  const { leads, query, savedIds, toggleSave, updateNote, pushCrm } = useLeads();
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const visible = leads.filter((lead) => {
    if (lead.type !== "OPPORTUNITY") return false;
    if (!q) return true;
    return (
      lead.company.toLowerCase().includes(q) ||
      lead.domain.toLowerCase().includes(q) ||
      lead.issue.toLowerCase().includes(q) ||
      lead.pitch.toLowerCase().includes(q)
    );
  });

  return (
    <div className="overflow-x-auto rounded-2xl border border-emerald-900/50 bg-[#0B1410]">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-emerald-950 bg-[#070B09]/60 text-[10px] uppercase text-zinc-400">
          <tr>
            <th className="p-3.5">Company</th>
            <th className="p-3.5">Issue &amp; Pitch</th>
            <th className="p-3.5">Fit / Conf.</th>
            <th className="p-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-emerald-950/60">
          {visible.map((lead) => (
            <Fragment key={lead.id}>
              <tr>
                <td className="p-3.5">
                  <div className="font-semibold text-white">{lead.company}</div>
                  <div className="font-mono text-[11px] text-emerald-400">
                    {lead.domain} · {lead.countrySignal}
                  </div>
                </td>
                <td className="p-3.5">
                  <div className="text-zinc-100">{lead.issue}</div>
                  <div className="text-[11px] text-emerald-300/90">Pitch: {lead.pitch}</div>
                </td>
                <td className="p-3.5 font-mono">
                  <div className="font-bold text-white">{lead.fitScore}/100</div>
                  <div className="text-[10px] text-emerald-300">{lead.confidence}</div>
                </td>
                <td className="p-3.5 text-right space-x-1.5">
                  <button
                    onClick={() => setOpenNoteId((curr) => (curr === lead.id ? null : lead.id))}
                    className="rounded-lg border border-zinc-800 bg-[#070B09] px-2.5 py-1 text-[11px] text-zinc-300"
                  >
                    Notes
                  </button>
                  <button
                    onClick={() => toggleSave(lead.id)}
                    className="rounded-lg border border-emerald-900/60 bg-[#070B09] px-2.5 py-1 text-[11px] text-emerald-300"
                  >
                    {savedIds.includes(lead.id) ? "Saved" : "Save"}
                  </button>
                  <button
                    onClick={() => void pushCrm([lead.id])}
                    className="rounded-lg bg-emerald-500 px-2.5 py-1 text-[11px] font-semibold text-[#070B09]"
                  >
                    Push CRM
                  </button>
                </td>
              </tr>
              {openNoteId === lead.id && (
                <tr className="bg-[#070B09]/70">
                  <td colSpan={4} className="px-4 py-3">
                    <input
                      value={lead.notes}
                      onChange={(e) => updateNote(lead.id, e.target.value)}
                      placeholder="Outreach brief / follow-up note..."
                      className="w-full rounded-lg border border-zinc-800 bg-[#0B1410] px-3 py-1.5 text-xs text-white outline-none focus:border-emerald-500"
                    />
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
