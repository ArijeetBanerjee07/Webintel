
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Tag,
  Globe,
  ChartNoAxesCombined,
  Filter,
  ArrowRight,
} from "lucide-react";

import TechnologyPageLayout from "@/components/technology/shared/TechnologyPageLayout";
import { technologyDomains } from "@/data/technology/technologyMockData";

const tagCategories = [
  "Analytics",
  "Tag Manager",
  "Advertising",
] as const;

export default function AnalyticsAdsTagsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDomain, setSelectedDomain] = useState("All");

  // Get domains that have analytics, tag manager,
  // or advertising technology detections.
  const tagDomains = technologyDomains.filter((domain) =>
    domain.technologies.some((technology) =>
      tagCategories.includes(
        technology.category as (typeof tagCategories)[number]
      )
    )
  );

  // Get all analytics and advertising detections.
  const allTags = tagDomains.flatMap((domain) =>
    domain.technologies
      .filter((technology) =>
        tagCategories.includes(
          technology.category as (typeof tagCategories)[number]
        )
      )
      .map((technology) => ({
        ...technology,
        domain: domain.domain,
      }))
  );

  // Filter by selected category and domain.
  const filteredTags = allTags.filter((technology) => {
    const categoryMatches =
      selectedCategory === "All" ||
      technology.category === selectedCategory;

    const domainMatches =
      selectedDomain === "All" ||
      technology.domain === selectedDomain;

    return categoryMatches && domainMatches;
  });

  const analyticsCount = allTags.filter(
    (technology) => technology.category === "Analytics"
  ).length;

  const tagManagerCount = allTags.filter(
    (technology) => technology.category === "Tag Manager"
  ).length;

  const advertisingCount = allTags.filter(
    (technology) => technology.category === "Advertising"
  ).length;

  const domainsWithTags = new Set(
    allTags.map((technology) => technology.domain)
  ).size;

  return (
    <TechnologyPageLayout>
      <div className="space-y-8">

        {/* Page Heading */}
        <div>
          <div className="flex items-center gap-2 text-emerald-400 mb-3">
            <Tag size={20} />

            <span className="text-sm font-medium">
              Technology Intelligence
            </span>
          </div>

          <h1 className="text-3xl font-semibold text-white">
            Analytics & Ads Tags
          </h1>

          <p className="text-slate-400 mt-2 max-w-2xl">
            Identify analytics tools, tag managers, and advertising
            technologies detected on websites.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Websites with Tags
              </p>

              <Globe size={20} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {domainsWithTags}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Analytics Tools
              </p>

              <ChartNoAxesCombined
                size={20}
                className="text-emerald-400"
              />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {analyticsCount}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Tag Managers
              </p>

              <Tag size={20} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {tagManagerCount}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Advertising Tags
              </p>

              <Filter size={20} className="text-emerald-400" />
            </div>

            <p className="text-3xl font-semibold text-white mt-3">
              {advertisingCount}
            </p>
          </div>

        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-6">
          <h2 className="text-lg font-semibold text-white mb-5">
            Filter Detected Tags
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Category Filter */}
            <div>
              <label
                htmlFor="tag-category"
                className="block text-sm text-slate-300 mb-2"
              >
                Technology Category
              </label>

              <select
                id="tag-category"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
                className="w-full rounded-xl border border-emerald-900/60 bg-[#020603] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option value="All">All Categories</option>

                {tagCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Domain Filter */}
            <div>
              <label
                htmlFor="tag-domain"
                className="block text-sm text-slate-300 mb-2"
              >
                Website Domain
              </label>

              <select
                id="tag-domain"
                value={selectedDomain}
                onChange={(event) =>
                  setSelectedDomain(event.target.value)
                }
                className="w-full rounded-xl border border-emerald-900/60 bg-[#020603] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option value="All">All Websites</option>

                {tagDomains.map((domain) => (
                  <option key={domain.id} value={domain.domain}>
                    {domain.domain}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        {/* Detected Tags */}
        <div className="space-y-4">

          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Detected Analytics & Ads Tags
              </h2>

              <p className="text-sm text-slate-400 mt-1">
                Technology detections grouped by website.
              </p>
            </div>

            <span className="text-sm text-emerald-400 shrink-0">
              {filteredTags.length} results
            </span>
          </div>

          {filteredTags.length === 0 ? (
            <div className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-8 text-center">
              <p className="text-slate-400">
                No tags found for the selected filters.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTags.map((technology) => (
                <div
                  key={`${technology.domain}-${technology.id}`}
                  className="rounded-2xl border border-emerald-900/40 bg-[#05170d] p-5 md:p-6 transition hover:border-emerald-700/60"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

                    {/* Technology Details */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-semibold text-white">
                          {technology.name}
                        </h3>

                        <span className="rounded-full border border-emerald-900/50 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                          {technology.category}
                        </span>
                      </div>

                      <p className="text-sm text-slate-300">
                        {technology.domain}
                      </p>

                      <p className="text-sm text-slate-400">
                        {technology.description}
                      </p>

                      <div>
                        <p className="text-xs uppercase tracking-wide text-slate-500">
                          Confidence
                        </p>

                        <p className="text-sm text-slate-300 mt-1">
                          {technology.confidence}
                        </p>
                      </div>

                      <p className="text-xs text-slate-500">
                        Last seen: {technology.lastSeen}
                      </p>
                    </div>

                    {/* Profile Link */}
                    <Link
                      href={`/dashboard/technology/profile?domain=${encodeURIComponent(
                        technology.domain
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
            Actual analytics and advertising tag detection will
            be connected to the scanner later.
          </p>
        </div>

      </div>
    </TechnologyPageLayout>
  );
}
