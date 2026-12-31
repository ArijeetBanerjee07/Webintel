"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LeadsProvider, useLeads } from "./LeadProvider";

const NAV_ITEMS = [
  { label: "Technology Leads", href: "/lead-generation/pages/technology-leads" },
  { label: "Opportunity Leads", href: "/lead-generation/pages/opportunity-leads" },
  { label: "Lead Lists", href: "/lead-generation/pages/leadLists" },
  { label: "Push to CRM", href: "/lead-generation/pages/PushtoCRM" },
];

function LeadGenerationShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { leads, savedIds, crmStatusById, query, setQuery, resetDemoState } = useLeads();

  const syncedCount = Object.values(crmStatusById).filter((s) => s === "Synced").length;
  const avgFit = leads.length
    ? Math.round(leads.reduce((sum, lead) => sum + lead.fitScore, 0) / leads.length)
    : 0;

  return (
    <main className="min-h-screen bg-[#070B09] p-6 text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="space-y-4 rounded-2xl border border-emerald-500/20 bg-[#0B1410] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
                WebIntel · Lead Generation
              </p>
              <h1 className="text-xl font-bold text-white">Prospects, Lists &amp; CRM Sync</h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search company, domain, signal..."
                className="w-64 rounded-xl border border-emerald-900/60 bg-[#070B09] px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={resetDemoState}
                className="rounded-xl border border-zinc-800 bg-[#070B09] px-3 py-2 text-xs text-zinc-300 hover:border-emerald-500/40"
              >
                Reset
              </button>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-emerald-500 bg-emerald-500 text-[#070B09]"
                      : "border-emerald-900/60 bg-[#070B09] text-zinc-300 hover:border-emerald-500/40"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-emerald-900/50 bg-[#0B1410] p-4">
            <div className="text-xs text-zinc-400">Total Leads</div>
            <div className="mt-1 font-mono text-2xl font-bold text-white">{leads.length}</div>
          </div>
          <div className="rounded-xl border border-emerald-900/50 bg-[#0B1410] p-4">
            <div className="text-xs text-zinc-400">Avg Fit Score</div>
            <div className="mt-1 font-mono text-2xl font-bold text-emerald-400">{avgFit}</div>
          </div>
          <div className="rounded-xl border border-emerald-900/50 bg-[#0B1410] p-4">
            <div className="text-xs text-zinc-400">Saved to Lists</div>
            <div className="mt-1 font-mono text-2xl font-bold text-white">{savedIds.length}</div>
          </div>
          <div className="rounded-xl border border-emerald-900/50 bg-[#0B1410] p-4">
            <div className="text-xs text-zinc-400">Synced to CRM</div>
            <div className="mt-1 font-mono text-2xl font-bold text-emerald-400">{syncedCount}</div>
          </div>
        </section>

        {children}
      </div>
    </main>
  );
}

export default function LeadGenerationLayout({ children }: { children: React.ReactNode }) {
  return (
    <LeadsProvider>
      <LeadGenerationShell>{children}</LeadGenerationShell>
    </LeadsProvider>
  );
}
