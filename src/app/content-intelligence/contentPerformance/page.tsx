'use client';

import { useMemo, useState } from 'react';
import { ContentCategory, ContentStatus } from '../content';
import { MOCK_CONTENT_DATA } from '../mockContentData';

const CARD_STYLE = 'rounded-xl bg-[#0b1813] border border-emerald-900/50 p-5';
const SUB_CARD_STYLE = 'rounded-lg bg-[#08120e] border border-emerald-950/90';

type StatusFilter = 'ALL' | ContentStatus;
type CategoryFilter = 'ALL' | ContentCategory;
type PerfSort = 'visits_desc' | 'trend_asc' | 'trend_desc' | 'keywords_desc';

const STATUS_TABS: { label: string; value: StatusFilter }[] = [
  { label: 'All URLs', value: 'ALL' },
  { label: 'Top Performer', value: 'Top Performer' },
  { label: 'Growing', value: 'Growing' },
  { label: 'Needs Refresh', value: 'Needs Refresh' },
];

const CATEGORY_OPTIONS: { label: string; value: CategoryFilter }[] = [
  { label: 'All Formats', value: 'ALL' },
  { label: 'Documentation', value: 'Documentation' },
  { label: 'Guide', value: 'Guide' },
  { label: 'Blog', value: 'Blog' },
  { label: 'Landing Page', value: 'Landing Page' },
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

export default function ContentPerformancePage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('ALL');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<PerfSort>('visits_desc');
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  const domain = MOCK_CONTENT_DATA?.domain ?? 'stripe.com';
  const lastUpdated = MOCK_CONTENT_DATA?.lastUpdated ?? 'Nov 2026';
  const items = EXPLORER_ITEMS;

  const summary = useMemo(() => {
    const topCount = items.filter((i) => i.status === 'Top Performer').length;
    const growingCount = items.filter((i) => i.status === 'Growing').length;
    const refreshCount = items.filter((i) => i.status === 'Needs Refresh').length;
    const totalVisits = items.reduce((sum, i) => sum + i.monthlyVisits, 0);
    const totalKeywords = items.reduce((sum, i) => sum + i.rankingKeywords, 0);
    const avgTrend =
      items.length > 0
        ? (items.reduce((sum, i) => sum + i.visitsChange, 0) / items.length).toFixed(1)
        : '0.0';

    return {
      topCount,
      growingCount,
      refreshCount,
      totalVisits,
      totalKeywords,
      avgTrend,
    };
  }, [items]);

  const kpis = useMemo(
    () => [
      {
        label: 'Tracked Content Visits',
        icon: '↗',
        value: `${(summary.totalVisits / 1_000_000).toFixed(2)}M`,
        badge: `+${summary.avgTrend}% avg`,
        subtext: 'Monthly visits across monitored core URLs',
        footerLeft: '✓ Monitored URLs',
        footerLeftClass: 'text-emerald-400',
        footerRight: `${items.length} pages`,
        footerRightClass: 'text-slate-300',
      },
      {
        label: 'Top & Growing URLs',
        icon: '★',
        value: `${summary.topCount + summary.growingCount}`,
        badge: `${summary.growingCount} Growing`,
        subtext: 'High-yield pages with positive momentum',
        footerLeft: 'Top Performers',
        footerLeftClass: 'text-slate-400',
        footerRight: `${summary.topCount} URLs`,
        footerRightClass: 'text-emerald-400',
      },
      {
        label: 'Needs Refresh Queue',
        icon: '⚠',
        value: `${summary.refreshCount}`,
        badge: summary.refreshCount > 0 ? 'Action Needed' : 'Clear',
        subtext: 'URLs showing negative MoM traffic trend',
        footerLeft: '• Decay Priority',
        footerLeftClass: 'text-rose-400',
        footerRight: 'Update & Re-link',
        footerRightClass: 'text-rose-400',
      },
      {
        label: 'Ranking Keywords',
        icon: '◎',
        value: summary.totalKeywords.toLocaleString(),
        badge: 'Indexed',
        subtext: 'Combined keyword footprint across tracked URLs',
        footerLeft: 'Target Domain',
        footerLeftClass: 'text-slate-400',
        footerRight: domain,
        footerRightClass: 'text-emerald-300',
      },
    ],
    [summary, items.length, domain]
  );

  const tierDistribution = useMemo(() => {
    const total = Math.max(1, items.length);
    return [
      {
        label: 'Top Performer',
        subtitle: 'Anchor documentation, landing & guide hubs',
        count: summary.topCount,
        pct: Math.round((summary.topCount / total) * 100),
        barClass: 'bg-emerald-400',
        textClass: 'text-emerald-400',
      },
      {
        label: 'Growing',
        subtitle: 'Rising editorial & technical traffic',
        count: summary.growingCount,
        pct: Math.round((summary.growingCount / total) * 100),
        barClass: 'bg-teal-400',
        textClass: 'text-teal-300',
      },
      {
        label: 'Needs Refresh',
        subtitle: 'Negative MoM trend requiring content update',
        count: summary.refreshCount,
        pct: Math.round((summary.refreshCount / total) * 100),
        barClass: 'bg-rose-400',
        textClass: 'text-rose-400',
      },
    ];
  }, [items.length, summary]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = items.filter((item) => {
      const statusMatch = statusFilter === 'ALL' || item.status === statusFilter;
      const catMatch = categoryFilter === 'ALL' || item.category === categoryFilter;
      const queryMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.topic ?? '').toLowerCase().includes(q);
      return statusMatch && catMatch && queryMatch;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'trend_asc':
          return a.visitsChange - b.visitsChange;
        case 'trend_desc':
          return b.visitsChange - a.visitsChange;
        case 'keywords_desc':
          return b.rankingKeywords - a.rankingKeywords;
        case 'visits_desc':
        default:
          return b.monthlyVisits - a.monthlyVisits;
      }
    });
  }, [items, statusFilter, categoryFilter, search, sortBy]);

  const activeItem = useMemo(
    () => rows.find((item) => item.url === selectedUrl) ?? null,
    [rows, selectedUrl]
  );

  return (
    <div className="min-h-screen bg-[#060e0b] text-slate-200 p-5 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
            • Content Intelligence / {domain.toUpperCase()} / Content Performance
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Content Performance &amp; Refresh Queue
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Spot top-performing URLs, growth momentum, and decaying pages needing updates on {domain}
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono shrink-0">
          <span className={`${SUB_CARD_STYLE} px-3 py-1.5 text-slate-300`}>
            <span className="text-rose-400 mr-1">•</span>
            Refresh Queue: {summary.refreshCount} URLs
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
          <div>
            <h2 className="text-base font-semibold text-white">Performance Tier Mix</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Share of monitored URLs by performance status and MoM trend
            </p>
          </div>

          <div className="space-y-4">
            {tierDistribution.map((tier) => (
              <div key={tier.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <div>
                    <span className="font-medium text-white">{tier.label}</span>
                    <span className="text-slate-500 ml-2 hidden sm:inline">{tier.subtitle}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono shrink-0">
                    <span className="text-slate-300">{tier.count} URLs</span>
                    <span className={`font-semibold w-10 text-right ${tier.textClass}`}>{tier.pct}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#060e0b] rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${tier.barClass}`} style={{ width: `${tier.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className={`${SUB_CARD_STYLE} px-4 py-3 flex items-center gap-3 text-xs text-slate-300`}>
            <span className="text-emerald-400 shrink-0">⚡</span>
            <span>
              <strong className="text-emerald-400 font-semibold">Refresh Focus:</strong> Prioritizing{' '}
              <strong className="font-mono text-white">{summary.refreshCount}</strong> decaying URL(s) helps protect
              high-intent organic traffic and keyword rankings.
            </span>
          </div>
        </div>

        <div className={`lg:col-span-5 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div>
            <h2 className="text-base font-semibold text-white">Format Filter</h2>
            <p className="text-xs text-slate-400 mt-0.5">Narrow performance rows by content format</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {CATEGORY_OPTIONS.map((opt) => {
              const active = categoryFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setCategoryFilter(opt.value)}
                  className={`px-3 py-2 rounded-lg font-medium text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'bg-[#08120e] text-slate-400 hover:text-slate-200 border border-emerald-950'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-emerald-950/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Active Format</span>
            <span className="font-mono font-bold text-emerald-400">
              {categoryFilter === 'ALL' ? 'All Formats' : categoryFilter}
            </span>
          </div>
        </div>
      </div>

      <div className={`${CARD_STYLE} p-0 overflow-hidden`}>
        <div className="px-5 py-4 border-b border-emerald-950/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {STATUS_TABS.map((tab) => {
              const isActive = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value)}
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
              onChange={(e) => setSortBy(e.target.value as PerfSort)}
              aria-label="Sort performance rows"
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/60 cursor-pointer"
            >
              <option value="visits_desc">⇅ Highest Visits</option>
              <option value="trend_asc">⇅ Steepest Decline First</option>
              <option value="trend_desc">⇅ Fastest Growth First</option>
              <option value="keywords_desc">⇅ Most Keywords</option>
            </select>
          </div>
        </div>

        {activeItem && (
          <div className="mx-5 mt-4 rounded-lg bg-[#08120e] border border-emerald-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-emerald-400 uppercase text-[10px] mr-2">Selected URL</span>
              <span className="font-semibold text-white">{activeItem.title}</span>
              <span className="text-slate-400 ml-2">{activeItem.url}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-300">
                Action:{' '}
                <strong className={activeItem.visitsChange < 0 ? 'text-rose-400' : 'text-emerald-400'}>
                  {activeItem.visitsChange < 0 ? 'Schedule Content Refresh' : 'Maintain & Interlink'}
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
                <th className="px-6 py-3 text-right">Monthly Visits</th>
                <th className="px-6 py-3 text-right">MoM Trend</th>
                <th className="px-6 py-3 text-right">Keywords</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-950/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-xs text-slate-400">
                    No matching content URLs found.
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
            <strong className="font-mono text-slate-200">{items.length}</strong> monitored URLs on{' '}
            <span className="font-mono text-slate-300">{domain}</span>
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            Status: {statusFilter === 'ALL' ? 'All URLs' : statusFilter}
          </span>
        </div>
      </div>
    </div>
  )
}