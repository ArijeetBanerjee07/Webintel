
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Globe,
  Layers,
  ArrowRight,
  Search,
  Filter,
} from "lucide-react";

import TechnologyPageLayout from "@/components/technology/shared/TechnologyPageLayout";
import { technologyLeads } from "@/data/technology/technologyMockData";

export default function CmsEcommercePage() {
  const [selectedPlatform, setSelectedPlatform] = useState("All");

  // Get unique platforms from the existing mock data
  const platforms = Array.from(
    new Set(technologyLeads.map((lead) => lead.platform))
  );

  // Filter leads based on the selected platform
  const filteredLeads =
    selectedPlatform === "All"
      ? technologyLeads
      : technologyLeads.filter(
          (lead) => lead.platform === selectedPlatform
        );

  // Calculate summary metrics
  const totalDomains = new Set(
    technologyLeads.map((lead) => lead.domain)
  ).size;

  const totalPlatforms = platforms.length;

  return (
    <TechnologyPageLayout>
      <div className="space-y-8">

        {/* Page Heading */}
        <div>
          <div className="flex items-center gap-2 text-emerald-400 mb-3">
            <ShoppingCart size={20} />
            <span className="text-sm font-medium">
              Technology Intelligence
            </span>
          </div>

          <h1 className="text-3xl font-semibold text-white">
            CMS & E-commerce
          </h1>

          <p className="text-slate-400 mt-2 max-w-2xl">
            Discover websites using different CMS and e-commerce
            platforms and identify potential technology-based
            business opportunities.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Lead Opportunities
              </p>

              <Search size={20} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {technologyLeads.length}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Websites Analyzed
              </p>

              <Globe size={20} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {totalDomains}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Platforms
              </p>

              <Layers size={20} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {totalPlatforms}
            </p>
          </div>

        </div>

        {/* Platform Filter */}
        <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-6">
          <div className="flex items-center gap-3 mb-5">
            <Filter size={20} className="text-emerald-400" />

            <div>
              <h2 className="text-lg font-semibold text-white">
                Filter by Platform
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Select a platform to view related opportunities.
              </p>
            </div>
          </div>

          <select
            value={selectedPlatform}
            onChange={(event) =>
              setSelectedPlatform(event.target.value)
            }
            className="w-full sm:max-w-md rounded-xl border border-emerald-900/60 bg-[#020603] px-4 py-3 text-white outline-none transition focus:border-emerald-500"
          >
            <option value="All">All Platforms</option>

            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </div>

        {/* Lead Opportunities */}
        <div className="space-y-4">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Technology Lead Opportunities
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Websites with potential technology-related opportunities.
              </p>
            </div>

            <span className="text-sm text-emerald-400">
              {filteredLeads.length} results
            </span>
          </div>

          {filteredLeads.length === 0 ? (
            <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-8 text-center">
              <p className="text-slate-400">
                No opportunities found for this platform.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5 md:p-6 transition hover:border-emerald-700/60"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                    {/* Lead Information */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-semibold text-white">
                          {lead.domain}
                        </h3>

                        <span className="rounded-full border border-emerald-900/50 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                          {lead.platform}
                        </span>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wide text-slate-500">
                          Missing Technology
                        </p>

                        <p className="text-sm text-slate-300 mt-1">
                          {lead.missingTechnology}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-wide text-slate-500">
                          Opportunity
                        </p>

                        <p className="text-sm text-slate-400 mt-1">
                          {lead.opportunity}
                        </p>
                      </div>

                      <p className="text-xs text-slate-500">
                        Last analyzed: {lead.lastAnalyzed}
                      </p>
                    </div>

                    {/* Profile Link */}
                    <Link
                      href={`/dashboard/technology/profile?domain=${encodeURIComponent(
                        lead.domain
                      )}`}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20"
                    >
                      View Tech Stack
                      <ArrowRight size={16} />
                    </Link>

                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Mock Data Notice */}
        <div className="rounded-xl border border-emerald-900/30 bg-[#05170d]/60 p-4">
          <p className="text-sm text-slate-500">
            This page currently uses illustrative mock data.
            Platform detection and lead opportunities will be
            connected to the technology scanner later.
          </p>
        </div>

      </div>
    </TechnologyPageLayout>
  );
}
