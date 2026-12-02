
import Link from "next/link";
import { ArrowLeft, Globe, Layers, Clock3, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import TechnologyPageLayout from "@/components/technology/shared/TechnologyPageLayout";
import { technologyDomains } from "@/data/technology/technologyMockData";
import type { TechnologyCategory } from "@/data/technology/technologyTypes";

interface TechStackProfilePageProps {
  searchParams: Promise<{
    domain?: string;
  }>;
}

const technologyCategories: TechnologyCategory[] = [
  "CMS",
  "E-commerce",
  "Analytics",
  "Tag Manager",
  "Advertising",
  "Framework",
  "Hosting & CDN",
  "Library",
];
async function TechStackProfileContent({
  searchParams,
}: TechStackProfilePageProps) {
  const { domain } = await searchParams;

  const selectedDomain = technologyDomains.find(
    (item) => item.domain === domain
  );

  if (!selectedDomain) {
    return (
      <TechnologyPageLayout>
        <section className="space-y-5 py-8">
          <h1 className="text-2xl font-bold text-white">
            Tech Stack Profile
          </h1>

          <p className="text-sm text-slate-400">
            Please select a domain from Technology Lookup to view its profile.
          </p>

          <Link
            href="/dashboard/technology/lookup"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 px-4 py-2.5 text-sm text-emerald-300 transition hover:bg-emerald-500/10"
          >
            <ArrowLeft size={16} />
            Go to Technology Lookup
          </Link>
        </section>
      </TechnologyPageLayout>
    );
  }

  return (
    <TechnologyPageLayout>
      <section className="space-y-8 py-6">
        {/* Page Heading */}
        <div>
          <Link
            href="/dashboard/technology/lookup"
            className="mb-4 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-emerald-400"
          >
            <ArrowLeft size={16} />
            Back to Technology Lookup
          </Link>

          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <Layers size={15} />
            Technology Intelligence
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tech Stack Profile
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <Globe size={16} className="text-emerald-400" />
            {selectedDomain.domain}
          </div>
        </div>

        {/* Profile Summary */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5">
            <p className="text-sm text-slate-400">
              Detected Technologies
            </p>
            <p className="mt-2 text-2xl font-bold text-white">
              {selectedDomain.technologies.length}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5">
            <p className="text-sm text-slate-400">
              Technology Categories
            </p>
            <p className="mt-2 text-2xl font-bold text-white">
              {
                new Set(
                  selectedDomain.technologies.map(
                    (technology) => technology.category
                  )
                ).size
              }
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5">
            <p className="text-sm text-slate-400">
              Last Scanned
            </p>
            <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-white">
              <Clock3 size={16} className="text-emerald-400" />
              {selectedDomain.lastScanned}
            </p>
          </div>
        </div>

        {/* Technology Categories */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Technology Breakdown
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Technologies grouped by their detected category.
            </p>
          </div>

          {technologyCategories.map((category) => {
            const categoryTechnologies =
              selectedDomain.technologies.filter(
                (technology) => technology.category === category
              );

            if (categoryTechnologies.length === 0) {
              return null;
            }

            return (
              <div key={category} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                    {category}
                  </h3>

                  <span className="text-xs text-slate-500">
                    {categoryTechnologies.length} detected
                  </span>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {categoryTechnologies.map((technology) => (
                    <div
                      key={technology.id}
                      className="rounded-2xl border border-emerald-500/20 bg-[#05170d] p-5 transition hover:border-emerald-500/40"
                    >
                      {/* Technology Name */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-base font-semibold text-white">
                            {technology.name}
                          </h4>

                          <p className="mt-1 text-sm text-slate-400">
                            {technology.description}
                          </p>
                        </div>

                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-300">
                          {technology.confidence} confidence
                        </span>
                      </div>

                      {/* Evidence */}
                      <div className="mt-5 border-t border-emerald-500/10 pt-4">
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                          <ShieldCheck
                            size={15}
                            className="text-emerald-400"
                          />
                          Detection Evidence
                        </div>

                        <ul className="space-y-2">
                          {technology.evidence.map((evidence, index) => (
                            <li
                              key={index}
                              className="text-sm text-slate-400"
                            >
                              • {evidence}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Detection Dates */}
                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-emerald-500/10 pt-4">
                        <div>
                          <p className="text-xs text-slate-500">
                            First detected
                          </p>
                          <p className="mt-1 text-xs text-slate-300">
                            {technology.firstDetected}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">
                            Last seen
                          </p>
                          <p className="mt-1 text-xs text-slate-300">
                            {technology.lastSeen}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-500">
          This profile currently displays illustrative mock data. Detection
          evidence and confidence values will be supplied by the scanner
          when the API is connected.
        </p>
      </section>
    </TechnologyPageLayout>
  );
}
export default function TechStackProfilePage({
  searchParams,
}: TechStackProfilePageProps) {
  return (
    <Suspense
      fallback={
        <TechnologyPageLayout>
          <div className="flex min-h-[50vh] items-center justify-center">
            <p className="text-emerald-400">
              Loading technology profile...
            </p>
          </div>
        </TechnologyPageLayout>
      }
    >
      <TechStackProfileContent searchParams={searchParams} />
    </Suspense>
  );
}