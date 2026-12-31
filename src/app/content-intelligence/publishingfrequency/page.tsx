'use client';

import { useMemo, useState } from 'react';
import { MOCK_CONTENT_DATA } from '../mockContentData';

const CARD_STYLE = 'rounded-xl bg-[#0b1813] border border-emerald-900/50 p-5';
const SUB_CARD_STYLE = 'rounded-lg bg-[#08120e] border border-emerald-950/90';

type CadenceSort = 'month_asc' | 'blogs_desc' | 'docs_desc' | 'lift_desc';

const WEEKLY_RHYTHM = [
  { day: 'Mon', posts: 4 },
  { day: 'Tue', posts: 6 },
  { day: 'Wed', posts: 5 },
  { day: 'Thu', posts: 4 },
  { day: 'Fri', posts: 2 },
  { day: 'Sat', posts: 1 },
  { day: 'Sun', posts: 1 },
];

const PUBLISHING_CADENCE = MOCK_CONTENT_DATA?.publishingCadence ?? [];

export default function PublishingFrequencyPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<CadenceSort>('month_asc');
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  const domain = MOCK_CONTENT_DATA?.domain ?? 'stripe.com';
  const lastUpdated = MOCK_CONTENT_DATA?.lastUpdated ?? 'Nov 2026';
  const overview = MOCK_CONTENT_DATA?.overview;
  const cadence = PUBLISHING_CADENCE;

  const totals = useMemo(() => {
    const blogs = cadence.reduce((sum, item) => sum + item.blogsPublished, 0);
    const docs = cadence.reduce((sum, item) => sum + item.docsUpdated, 0);
    const guides = cadence.reduce((sum, item) => sum + item.guidesShipped, 0);
    const latest = cadence[cadence.length - 1];

    return {
      blogs,
      docs,
      guides,
      latestBlogs: latest?.blogsPublished ?? overview?.publishingVelocityPerMonth ?? 18,
      latestDocs: latest?.docsUpdated ?? 88,
      latestGuides: latest?.guidesShipped ?? 4,
      latestLift: latest?.organicTrafficLiftPct ?? 5.4,
    };
  }, [cadence, overview?.publishingVelocityPerMonth]);

  const kpis = useMemo(
    () => [
      {
        label: 'Monthly Blog Velocity',
        icon: '✎',
        value: `${totals.latestBlogs} / mo`,
        badge: '+12.5%',
        subtext: 'New blog articles shipped in latest period',
        footerLeft: '✓ 6M Output',
        footerLeftClass: 'text-emerald-400',
        footerRight: `${totals.blogs} posts`,
        footerRightClass: 'text-slate-300',
      },
      {
        label: 'Docs Revision Cadence',
        icon: '⟳',
        value: `${totals.latestDocs} / mo`,
        badge: 'Active',
        subtext: 'API references, SDKs & endpoint updates',
        footerLeft: '6M Revisions',
        footerLeftClass: 'text-slate-400',
        footerRight: `${totals.docs} updates`,
        footerRightClass: 'text-emerald-400',
      },
      {
        label: 'Technical Guides Shipped',
        icon: '◈',
        value: `${totals.latestGuides} / mo`,
        badge: `+${totals.guides} (6M)`,
        subtext: 'Architecture & integration walkthroughs',
        footerLeft: '◎ Peak Day',
        footerLeftClass: 'text-emerald-400',
        footerRight: 'TUESDAY',
        footerRightClass:
          'px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/50 text-[10px]',
      },
      {
        label: 'Organic Lift Trend',
        icon: '↗',
        value: `+${totals.latestLift}%`,
        badge: 'Consistent',
        subtext: 'Cumulative organic content lift trajectory',
        footerLeft: '• Target Domain',
        footerLeftClass: 'text-emerald-400',
        footerRight: domain,
        footerRightClass: 'text-emerald-300',
      },
    ],
    [totals, domain]
  );

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = cadence.filter((item) => !q || item.month.toLowerCase().includes(q));

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'blogs_desc':
          return b.blogsPublished - a.blogsPublished;
        case 'docs_desc':
          return b.docsUpdated - a.docsUpdated;
        case 'lift_desc':
          return b.organicTrafficLiftPct - a.organicTrafficLiftPct;
        case 'month_asc':
        default:
          return 0;
      }
    });
  }, [cadence, search, sortBy]);

  const activePoint = useMemo(
    () => rows.find((item) => item.month === selectedMonth) ?? null,
    [rows, selectedMonth]
  );

  return (
    <div className="min-h-screen bg-[#060e0b] text-slate-200 p-5 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
            • Content Intelligence / {domain.toUpperCase()} / Publishing Frequency
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Publishing Frequency &amp; Output Velocity
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Monthly editorial output, documentation revisions, and publishing rhythm across {domain}
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono shrink-0">
          <span className={`${SUB_CARD_STYLE} px-3 py-1.5 text-slate-300`}>
            <span className="text-emerald-400 mr-1">•</span>
            Window: {cadence.length} Months
          </span>
          <span className={`${SUB_CARD_STYLE} px-3 py-1.5 text-slate-400`}>
            Updated {lastUpdated}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className={`${CARD_STYLE} flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </span>
                <span className="text-xs text-emerald-400 font-mono">{kpi.icon}</span>
              </div>

              <div className="mt-3 flex items-center gap-2.5 flex-wrap">
                <span className="text-2xl sm:text-3xl font-bold font-mono text-white">{kpi.value}</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  {kpi.badge}
                </span>
              </div>

              <p className="text-xs text-slate-400 mt-2">{kpi.subtext}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-950/80 flex items-center justify-between text-xs gap-2">
              <span className={`${kpi.footerLeftClass} shrink-0`}>{kpi.footerLeft}</span>
              <span className={`font-mono text-[11px] truncate ${kpi.footerRightClass}`}>{kpi.footerRight}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">Monthly Blog Output &amp; Lift</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Published articles, doc revisions, and organic lift across tracked months
              </p>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#08120e] text-slate-300 border border-emerald-950 shrink-0">
              {cadence.length} Periods
            </span>
          </div>

          <div className="space-y-3.5">
            {cadence.map((pt) => {
              const pct = Math.min(100, Math.round((pt.blogsPublished / 24) * 100));
              return (
                <div key={pt.month} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-xs bg-emerald-400 shrink-0" />
                      <span className="font-medium text-white truncate">{pt.month}</span>
                      <span className="text-slate-500 hidden sm:inline">
                        ({pt.docsUpdated} docs · {pt.guidesShipped} guides)
                      </span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-slate-300">{pt.blogsPublished} blogs</span>
                      <span className="text-emerald-400 font-semibold w-14 text-right">
                        +{pt.organicTrafficLiftPct}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-[#060e0b] rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className={`${SUB_CARD_STYLE} px-4 py-3 flex items-center gap-3 text-xs text-slate-300`}>
            <span className="text-emerald-400 shrink-0">⚡</span>
            <span>
              <strong className="text-emerald-400 font-semibold">Cadence Signal:</strong> Steady monthly output (
              <strong className="font-mono text-white">{totals.latestBlogs} blogs</strong> and{' '}
              <strong className="font-mono text-white">{totals.latestDocs} doc updates</strong> in {lastUpdated})
              supports sustained organic lift.
            </span>
          </div>
        </div>

        <div className={`lg:col-span-5 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div>
            <h2 className="text-base font-semibold text-white">Weekly Publishing Rhythm</h2>
            <p className="text-xs text-slate-400 mt-0.5">Typical release cadence across days of the week</p>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-40 pt-3">
            {WEEKLY_RHYTHM.map((d) => {
              const heightPct = Math.max(12, Math.round((d.posts / 6) * 100));
              return (
                <div key={d.day} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-mono text-emerald-400">{d.posts}</span>
                  <div className="w-full bg-[#060e0b] rounded-md h-24 flex items-end overflow-hidden p-0.5">
                    <div
                      className="w-full bg-emerald-500/85 rounded-sm"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">{d.day}</span>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-emerald-950/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Mid-Week Concentration</span>
            <span className="font-mono font-bold text-emerald-400">Tue–Thu Peak</span>
          </div>
        </div>
      </div>

      <div className={`${CARD_STYLE} p-0 overflow-hidden`}>
        <div className="px-5 py-4 border-b border-emerald-950/80 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-white">Publishing Cadence Ledger</h2>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter month (e.g. Nov)..."
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 w-48"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as CadenceSort)}
              aria-label="Sort publishing cadence"
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/60 cursor-pointer"
            >
              <option value="month_asc">⇅ Chronological</option>
              <option value="blogs_desc">⇅ Blogs Published</option>
              <option value="docs_desc">⇅ Docs Updated</option>
              <option value="lift_desc">⇅ Organic Lift</option>
            </select>
          </div>
        </div>

        {activePoint && (
          <div className="mx-5 mt-4 rounded-lg bg-[#08120e] border border-emerald-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-emerald-400 uppercase text-[10px] mr-2">Selected Period</span>
              <span className="font-semibold text-white">{activePoint.month}</span>
              <span className="text-slate-400 ml-3">
                Total Shipped: {activePoint.blogsPublished + activePoint.docsUpdated + activePoint.guidesShipped} items
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedMonth(null)}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              Close ×
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#08120e] text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-emerald-950/80">
              <tr>
                <th className="px-6 py-3">Month</th>
                <th className="px-6 py-3 text-right">Blogs Published</th>
                <th className="px-6 py-3 text-right">Docs Updated</th>
                <th className="px-6 py-3 text-right">Guides Shipped</th>
                <th className="px-6 py-3 text-right">Organic Traffic Lift</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-950/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-xs text-slate-400">
                    No matching cadence rows found.
                  </td>
                </tr>
              ) : (
                rows.map((row) => {
                  const isSelected = row.month === selectedMonth;
                  return (
                    <tr
                      key={row.month}
                      onClick={() => setSelectedMonth(isSelected ? null : row.month)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#0e241b]' : 'hover:bg-[#0e2019]/80'
                      }`}
                    >
                      <td className="px-6 py-3.5 font-mono font-semibold text-white">{row.month}</td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-medium text-white">
                        {row.blogsPublished}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {row.docsUpdated}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {row.guidesShipped}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-emerald-400">
                        ↗ +{row.organicTrafficLiftPct}%
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 bg-[#08120e] border-t border-emerald-950/80 flex items-center justify-between text-xs text-slate-400">
          <span>
            <span className="text-emerald-400 mr-1.5">•</span>
            Showing <strong className="font-mono text-white">{rows.length}</strong> of{' '}
            <strong className="font-mono text-slate-200">{cadence.length}</strong> monthly cadence snapshots for{' '}
            <span className="font-mono text-slate-300">{domain}</span>
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            6M Blogs: {totals.blogs} · Docs: {totals.docs}
          </span>
        </div>
      </div>
    </div>
  )
}