'use client';

import { useMemo, useState } from 'react';
import { ContentCategory, ContentStatus } from "../content"
import { MOCK_CONTENT_DATA } from '../mockContentData';

const CARD_STYLE = 'rounded-xl bg-[#0b1813] border border-emerald-900/50 p-5';
const SUB_CARD_STYLE = 'rounded-lg bg-[#08120e] border border-emerald-950/90';

type FilterTab = 'ALL' | ContentCategory;
type SortOption = 'visits_desc' | 'visits_asc' | 'trend_desc' | 'keywords_desc' | 'words_desc';

const FORMAT_ROWS = [
  { format: 'Documentation', countLabel: '8,650 URLs', visitsLabel: '13.1M visits', share: 58.4 },
  { format: 'Landing Pages', countLabel: '3,140 URLs', visitsLabel: '4.7M visits', share: 21.2 },
  { format: 'Technical Guides', countLabel: '1,810 URLs', visitsLabel: '2.7M visits', share: 12.2 },
  { format: 'Blog Articles', countLabel: '1,220 URLs', visitsLabel: '1.8M visits', share: 8.2 },
]

const FRESHNESS_ROWS = [
  {
    title: 'Updated < 90 Days',
    subtitle: 'Active maintenance & verified code',
    pct: 64,
    dotColor: 'bg-emerald-400',
    barColor: 'bg-emerald-400',
    textColor: 'text-emerald-400',
  },
  {
    title: '90–180 Days Since Edit',
    subtitle: 'Stable reference & evergreen patterns',
    pct: 24,
    dotColor: 'bg-teal-400',
    barColor: 'bg-teal-500',
    textColor: 'text-slate-200',
  },
  {
    title: 'Needs Refresh (> 180 Days)',
    subtitle: 'Requires API check & deprecation review',
    pct: 12,
    dotColor: 'bg-rose-400',
    barColor: 'bg-rose-400',
    textColor: 'text-rose-400',
  },
];

const CATEGORY_TABS: { label: string; value: FilterTab }[] = [
  { label: 'All Content', value: 'ALL' },
  { label: 'Documentation', value: 'Documentation' },
  { label: 'Guides', value: 'Guide' },
  { label: 'Blog', value: 'Blog' },
  { label: 'Landing Pages', value: 'Landing Page' },
];

function getStatusBadge(status: ContentStatus) {
  switch (status) {
    case 'Top Performer':
      return {
        cls: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
        text: '• TOP PERFORMER',
      };
    case 'Growing':
      return {
        cls: 'bg-teal-500/15 text-teal-300 border border-teal-500/30',
        text: '↗ GROWING',
      };
    case 'Needs Refresh':
    default:
      return {
        cls: 'bg-rose-500/15 text-rose-400 border border-rose-500/30',
        text: '! NEEDS REFRESH',
      };
  }
}

const EXPLORER_ITEMS = MOCK_CONTENT_DATA?.explorerItems ?? [];

export default function ContentExplorerPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('visits_desc');
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  const domain = MOCK_CONTENT_DATA?.domain ?? 'stripe.com';
  const lastUpdated = MOCK_CONTENT_DATA?.lastUpdated ?? 'Nov 2026';
  const overview = MOCK_CONTENT_DATA?.overview;
  const explorerItems = EXPLORER_ITEMS;

  const totalIndexed = overview?.totalIndexedPages ?? 14820;
  const organicVisits = overview?.monthlyOrganicContentVisits ?? 22413000;
  const organicChange = overview?.organicContentChange ?? 5.4;
  const avgWords = overview?.avgWordCount ?? 1840;
  const readMins = (avgWords / 225).toFixed(1);

  const kpis = useMemo(
    () => [
      {
        label: 'Total Indexed Content',
        icon: '📄',
        value: totalIndexed.toLocaleString(),
        badge: '+4.2%',
        subtext: 'Active indexable URLs across 4 formats',
        footerLeft: '✓ 98.7% Clean Index',
        footerLeftClass: 'text-emerald-400',
        footerRight: 'Health OK',
        footerRightClass: 'text-slate-400',
      },
      {
        label: 'Monthly Organic Visits',
        icon: '↗',
        value: `${(organicVisits / 1_000_000).toFixed(1)}M`,
        badge: `↗ +${organicChange}%`,
        subtext: 'Organic search & discovery sessions',
        footerLeft: 'Site Share: 46.5%',
        footerLeftClass: 'text-slate-400',
        footerRight: 'Rank #1 Global',
        footerRightClass: 'text-emerald-400',
      },
      {
        label: 'Average Content Depth',
        icon: '📖',
        value: `${avgWords.toLocaleString()} words`,
        badge: `${readMins}m read`,
        subtext: 'Long-form API docs & integration guides',
        footerLeft: '◎ Peer Benchmark',
        footerLeftClass: 'text-emerald-400',
        footerRight: 'TOP DECILE',
        footerRightClass:
          'px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/50 text-[10px]',
      },
      {
        label: 'Content Decay Rate',
        icon: '⚠',
        value: '3.8%',
        badge: '-0.6% MoM',
        subtext: 'Pages experiencing >5% MoM traffic drop',
        footerLeft: '• Refresh Queue',
        footerLeftClass: 'text-rose-400',
        footerRight: '14 URLs Flagged',
        footerRightClass: 'text-rose-400 underline underline-offset-2',
      },
    ],
    [totalIndexed, organicVisits, organicChange, avgWords, readMins]
  )

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = explorerItems.filter((item) => {
      const tabMatch = activeTab === 'ALL' || item.category === activeTab;
      const queryMatch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.url.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return tabMatch && queryMatch;
    })

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'visits_asc':
          return a.monthlyVisits - b.monthlyVisits;
        case 'trend_desc':
          return b.visitsChange - a.visitsChange;
        case 'keywords_desc':
          return b.rankingKeywords - a.rankingKeywords;
        case 'words_desc':
          return b.wordCount - a.wordCount;
        case 'visits_desc':
        default:
          return b.monthlyVisits - a.monthlyVisits;
      }
    });
  }, [explorerItems, activeTab, search, sortBy]);

  const activeRow = useMemo(
    () => rows.find((item) => item.url === selectedUrl) ?? null,
    [rows, selectedUrl]
  );

  return (
    <div className="min-h-screen bg-[#060e0b] text-slate-200 p-5 md:p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
            • Content Intelligence / {domain.toUpperCase()} / Content Explorer
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Content Ecosystem &amp; Editorial Performance
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Public page topics, format breakdown, update cadence, and ranking signals across {domain}
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono shrink-0">
          <span className={`${SUB_CARD_STYLE} px-3 py-1.5 text-slate-300`}>
            <span className="text-emerald-400 mr-1">•</span>
            Indexed: {totalIndexed.toLocaleString()} URLs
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

            <div className="mt-4 pt-3 border-t border-emerald-950/80 flex items-center justify-between text-xs">
              <span className={kpi.footerLeftClass}>{kpi.footerLeft}</span>
              <span className={`font-mono text-[11px] ${kpi.footerRightClass}`}>{kpi.footerRight}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">Content Format Distribution</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Breakdown of URLs and monthly organic traffic generated by content archetype
              </p>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#08120e] text-slate-300 border border-emerald-950 shrink-0">
              4 Core Segments
            </span>
          </div>

          <div className="space-y-4">
            {FORMAT_ROWS.map((row) => (
              <div key={row.format} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-xs bg-emerald-400 shrink-0" />
                    <span className="font-medium text-white truncate">{row.format}</span>
                    <span className="text-slate-500 font-mono hidden sm:inline">{row.countLabel}</span>
                  </div>
                  <div className="flex items-center gap-4 font-mono shrink-0">
                    <span className="text-slate-300">{row.visitsLabel}</span>
                    <span className="text-emerald-400 font-semibold w-12 text-right">{row.share}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#060e0b] rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${row.share}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className={`${SUB_CARD_STYLE} px-4 py-3 flex items-center gap-3 text-xs text-slate-300`}>
            <span className="text-emerald-400 shrink-0">⚡</span>
            <span>
              <strong className="text-emerald-400 font-semibold">Core Moat:</strong> Technical Documentation drives
              nearly 3 in 5 organic visits (<strong className="font-mono text-white">58.4%</strong> share), serving as
              the foundational acquisition vector across search indices.
            </span>
          </div>
        </div>

        <div className={`lg:col-span-5 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div>
            <h2 className="text-base font-semibold text-white">Content Freshness &amp; Health</h2>
            <p className="text-xs text-slate-400 mt-0.5">Cadence of editorial updates and code sample revisions</p>
          </div>

          <div className="space-y-4">
            {FRESHNESS_ROWS.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.dotColor}`} />
                    <div>
                      <div className="text-xs font-semibold text-white">{item.title}</div>
                      <div className="text-[11px] text-slate-400">{item.subtitle}</div>
                    </div>
                  </div>
                  <span className={`text-xs font-mono font-semibold ${item.textColor}`}>{item.pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#060e0b] rounded-full overflow-hidden">
                  <div className={`h-full ${item.barColor} rounded-full`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-emerald-950/80 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Editorial Freshness
              </div>
              <div className="text-[11px] text-slate-500">Automated audit</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold font-mono text-emerald-400">
                8.8<span className="text-xs text-slate-500 font-normal">/10</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                EXCELLENT
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={`${CARD_STYLE} p-0 overflow-hidden`}>
        <div className="px-5 py-4 border-b border-emerald-950/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveTab(tab.value)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'bg-[#08120e] text-slate-400 hover:text-slate-200 border border-emerald-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search URL or title..."
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 w-48"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort content rows"
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/60 cursor-pointer"
            >
              <option value="visits_desc">⇅ Visits Descending</option>
              <option value="visits_asc">⇅ Visits Ascending</option>
              <option value="trend_desc">⇅ MoM Trend</option>
              <option value="keywords_desc">⇅ Keywords</option>
              <option value="words_desc">⇅ Word Count</option>
            </select>
          </div>
        </div>

        {activeRow && (
          <div className="mx-5 mt-4 rounded-lg bg-[#08120e] border border-emerald-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-emerald-400 font-mono uppercase text-[10px] mr-2">Selected URL</span>
              <span className="font-semibold text-white">{activeRow.title}</span>
              <span className="font-mono text-slate-400 ml-2">{activeRow.url}</span>
            </div>
            <div className="flex items-center gap-4 font-mono">
              <span className="text-slate-300">
                Visits/Kw Ratio:{' '}
                <strong className="text-emerald-400">
                  {Math.round(activeRow.monthlyVisits / Math.max(1, activeRow.rankingKeywords)).toLocaleString()}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedUrl(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                Close ×
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#08120e] text-[11px] font-semibold uppercase tracking-wider text-slate-400 border-b border-emerald-950/80">
              <tr>
                <th className="px-6 py-3">Page URL &amp; Title</th>
                <th className="px-6 py-3">Format</th>
                <th className="px-6 py-3 text-right">Word Count</th>
                <th className="px-6 py-3 text-right">Monthly Visits</th>
                <th className="px-6 py-3 text-right">MoM Trend</th>
                <th className="px-6 py-3 text-right">Keywords</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-950/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-slate-400">
                    No matching URLs found. Try clearing your filter or search query.
                  </td>
                </tr>
              ) : (
                rows.map((item) => {
                  const badge = getStatusBadge(item.status);
                  const isNegative = item.visitsChange < 0;
                  const isSelected = item.url === selectedUrl;

                  return (
                    <tr
                      key={item.url}
                      onClick={() => setSelectedUrl(isSelected ? null : item.url)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#0e241b]' : 'hover:bg-[#0e2019]/80'
                      }`}
                    >
                      <td className="px-6 py-3.5">
                        <div className="font-semibold text-white">{item.title}</div>
                        <div className="text-xs font-mono text-emerald-400/90 mt-0.5">{item.url}</div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="px-2.5 py-0.5 rounded bg-[#08120e] border border-emerald-950 text-xs text-slate-300">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs">
                        <span className="text-white font-medium">{item.wordCount.toLocaleString()}</span>{' '}
                        <span className="text-slate-500">({item.readingTimeMin} min)</span>
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono font-bold text-white">
                        {item.monthlyVisits.toLocaleString()}
                      </td>
                      <td
                        className={`px-6 py-3.5 text-right font-mono text-xs font-medium ${
                          isNegative ? 'text-rose-400' : 'text-emerald-400'
                        }`}
                      >
                        {isNegative ? `↘ ${item.visitsChange}%` : `↗ +${item.visitsChange}%`}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {item.rankingKeywords.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wide ${badge.cls}`}
                        >
                          {badge.text}
                        </span>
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
            <strong className="font-mono text-slate-200">{totalIndexed.toLocaleString()}</strong> indexed entries
            across <span className="font-mono text-slate-300">{domain}</span>
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            Filtered: {activeTab === 'ALL' ? 'All Content' : activeTab}
          </span>
        </div>
      </div>
    </div>
  )
}