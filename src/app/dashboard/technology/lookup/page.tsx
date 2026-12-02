
"use client";

import { useState } from "react";

import Link from "next/link";
import {
  SearchCode,
  Globe,
  ArrowRight,
  
} from "lucide-react";

import TechnologyPageLayout from "@/components/technology/shared/TechnologyPageLayout";
import { technologyDomains } from "@/data/technology/technologyMockData";

export default function TechnologyLookupPage() {
  const [selectedDomain, setSelectedDomain] = useState("");
  const [searchedDomain, setSearchedDomain] = useState("");

 const handleLookup = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (!selectedDomain) return;

  setSearchedDomain(selectedDomain);
};

  const selectedWebsite = technologyDomains.find(
    (website) => website.domain === searchedDomain
  );

  return (
    <TechnologyPageLayout>
      <div className="space-y-8">

        {/* Page Heading */}
        <div>
          <div className="flex items-center gap-2 text-emerald-400 mb-3">
            <SearchCode size={20} />
            <span className="text-sm font-medium">
              Technology Intelligence
            </span>
          </div>

          <h1 className="text-3xl font-semibold text-white">
            Technology Lookup
          </h1>

          <p className="text-slate-400 mt-2 max-w-2xl">
            Discover the technologies, platforms, frameworks,
            and analytics tools used by a website.
          </p>
        </div>

        {/* Website Dropdown */}
        <div className="rounded-2xl border border-emerald-900/50 bg-[#05170d] p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-emerald-500/10">
              <Globe className="text-emerald-400" size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                Select a Website
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Choose a domain to explore its technology stack.
              </p>
            </div>
          </div>

          <form onSubmit={handleLookup} className="space-y-5">
            <div>
              <label
                htmlFor="website"
                className="block text-sm text-slate-300 mb-2"
              >
                Website Domain
              </label>

              <select
                id="website"
                value={selectedDomain}
                onChange={(event) =>
                  setSelectedDomain(event.target.value)
                }
                className="w-full rounded-xl border border-emerald-900/60 bg-[#020603] px-4 py-3 text-white outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="">
                  Select a website
                </option>

                {technologyDomains.map((website) => (
                  <option key={website.id} value={website.domain}>
                    {website.domain}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={!selectedDomain}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-medium text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Lookup Technology
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

        {/* Technology Lookup Summary */}
        
{/* Technology Lookup Summary */}
{selectedWebsite && (
  <div className="rounded-2xl border border-emerald-900/50 bg-[#05170d] p-6 md:p-8 space-y-6">

    {/* Summary Heading */}
    <div>
      <p className="text-sm text-emerald-400 mb-2">
        Lookup Summary
      </p>

      <h2 className="text-2xl font-semibold text-white">
        {selectedWebsite.domain}
      </h2>
    </div>

    {/* Summary Metrics */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

      {/* Technologies Count */}
      <div className="rounded-xl border border-emerald-900/40 bg-[#020603]/70 p-5">
        <p className="text-sm text-slate-400">
         Technologies Detected
        </p>

        <p className="text-3xl font-semibold text-white mt-2">
          {selectedWebsite.technologies.length}
        </p>
      </div>

      {/* Categories Count */}
      <div className="rounded-xl border border-emerald-900/40 bg-[#020603]/70 p-5">
        <p className="text-sm text-slate-400">
          Categories
        </p>

        <p className="text-3xl font-semibold text-white mt-2">
          {
            new Set(
              selectedWebsite.technologies.map(
                (technology) => technology.category
              )
            ).size
          }
        </p>
      </div>

      {/* Last Scanned */}
      <div className="rounded-xl border border-emerald-900/40 bg-[#020603]/70 p-5">
        <p className="text-sm text-slate-400">
          Last Scanned
        </p>

        <p className="text-lg font-medium text-white mt-3">
           {selectedWebsite.lastScanned}
        </p>
      </div>

    </div>

    {/* View Tech Stack Button */}
    <div>
      <Link
        href={`/dashboard/technology/profile?domain=${encodeURIComponent(
          selectedWebsite.domain
        )}`}
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-medium text-black transition hover:bg-emerald-400"
      >
        View Tech Stack
        <ArrowRight size={18} />
      </Link>
    </div>

  </div>
)}


      </div>
    </TechnologyPageLayout>
  );
}
