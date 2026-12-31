'use client';

import { useMemo, useState } from 'react';
import { MOCK_CONTENT_DATA } from '../mockContentData';

const CARD_STYLE = 'rounded-xl bg-[#0b1813] border border-emerald-900/50 p-5';
const SUB_CARD_STYLE = 'rounded-lg bg-[#08120e] border border-emerald-950/90';

type ClusterSort = 'traffic_desc' | 'sov_desc' | 'pages_desc' | 'difficulty_asc';

const PEER_SHARE_ROWS = [
  { brand: 'stripe.com (Target)', share: 51.2, active: true },
  { brand: 'adyen.com', share: 21.8, active: false },
  { brand: 'paypal.com', share: 16.4, active: false },
  { brand: 'braintree', share: 10.6, active: false },
];

const TOPIC_CLUSTERS = MOCK_CONTENT_DATA?.topicClusters ?? [];

export default function TopicClustersPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<ClusterSort>('traffic_desc');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const domain = MOCK_CONTENT_DATA?.domain ?? 'stripe.com';
  const lastUpdated = MOCK_CONTENT_DATA?.lastUpdated ?? 'Nov 2026';
  const topicClusters = TOPIC_CLUSTERS;

  const summary = useMemo(() => {
    const totalPages = topicClusters.reduce((acc, c) => acc + c.supportingPages, 0);
    const totalTraffic = topicClusters.reduce((acc, c) => acc + c.monthlyTraffic, 0);
    const avgSov =
      topicClusters.length > 0
        ? (topicClusters.reduce((acc, c) => acc + c.shareOfVoice, 0) / topicClusters.length).toFixed(1)
        : '0.0';
    const topCluster = [...topicClusters].sort((a, b) => b.monthlyTraffic - a.monthlyTraffic)[0];

    return {
      totalPages,
      totalTraffic,
      avgSov,
      topClusterName: topCluster?.clusterName ?? 'Payment APIs & Developer SDKs',
    };
  }, [topicClusters]);

  const kpis = useMemo(
    () => [
      {
        label: 'Active Topic Clusters',
        icon: '❖',
        value: topicClusters.length.toString(),
        badge: `${topicClusters.length} Pillars`,
        subtext: 'Grouped semantic hubs & supporting URLs',
        footerLeft: '✓ Cluster Pages',
        footerLeftClass: 'text-emerald-400',
        footerRight: `${summary.totalPages.toLocaleString()} URLs`,
        footerRightClass: 'text-slate-300',
      },
      {
        label: 'Cluster Monthly Traffic',
        icon: '↗',
        value: `${(summary.totalTraffic / 1_000_000).toFixed(1)}M`,
        badge: '↗ +6.1%',
        subtext: 'Combined organic visits across pillar hubs',
        footerLeft: 'Leading Hub',
        footerLeftClass: 'text-slate-400',
        footerRight: summary.topClusterName,
        footerRightClass: 'text-emerald-400',
      },
      {
        label: 'Avg Share of Voice',
        icon: '◎',
        value: `${summary.avgSov}%`,
        badge: '+2.3%',
        subtext: 'Category keyword visibility across tracked terms',
        footerLeft: 'Target Domain',
        footerLeftClass: 'text-slate-400',
        footerRight: domain,
        footerRightClass: 'text-emerald-300',
      },
      {
        label: 'Internal Link Density',
        icon: '⚡',
        value: '8.9 / 10',
        badge: 'Optimal',
        subtext: 'Spoke-to-pillar anchor reinforcement score',
        footerLeft: '• Orphan Pages',
        footerLeftClass: 'text-emerald-400',
        footerRight: '< 1.2%',
        footerRightClass: 'text-emerald-400',
      },
    ],
    [topicClusters.length, summary, domain]
  );

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = topicClusters.filter(
      (c) =>
        !q ||
        c.clusterName.toLowerCase().includes(q) ||
        c.pillarUrl.toLowerCase().includes(q) ||
        c.topKeyword.toLowerCase().includes(q)
    );

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'sov_desc':
          return b.shareOfVoice - a.shareOfVoice;
        case 'pages_desc':
          return b.supportingPages - a.supportingPages;
        case 'difficulty_asc':
          return a.difficulty - b.difficulty;
        case 'traffic_desc':
        default:
          return b.monthlyTraffic - a.monthlyTraffic;
      }
    });
  }, [topicClusters, search, sortBy]);

  const activeCluster = useMemo(
    () => rows.find((c) => c.id === selectedId) ?? null,
    [rows, selectedId]
  );

  return (
    <div className="min-h-screen bg-[#060e0b] text-slate-200 p-5 md:p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
            • Content Intelligence / {domain.toUpperCase()} / Topic Clusters
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Topic Clusters &amp; Share of Voice
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Pillar hubs, supporting page depth, and theme visibility across {domain}
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono shrink-0">
          <span className={`${SUB_CARD_STYLE} px-3 py-1.5 text-slate-300`}>
            <span className="text-emerald-400 mr-1">•</span>
            Clusters: {topicClusters.length}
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
            <h2 className="text-base font-semibold text-white">Pillar Traffic &amp; Share of Voice</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Monthly organic traffic and share of voice across semantic topic clusters
            </p>
          </div>

          <div className="space-y-4">
            {topicClusters.map((cluster) => (
              <div key={cluster.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-xs bg-emerald-400 shrink-0" />
                    <span className="font-medium text-white truncate">{cluster.clusterName}</span>
                    <span className="text-slate-500 font-mono hidden sm:inline">
                      ({cluster.supportingPages.toLocaleString()} URLs)
                    </span>
                  </div>
                  <div className="flex items-center gap-4 font-mono shrink-0">
                    <span className="text-slate-300">
                      {(cluster.monthlyTraffic / 1_000_000).toFixed(2)}M
                    </span>
                    <span className="text-emerald-400 font-semibold w-12 text-right">{cluster.shareOfVoice}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#060e0b] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${Math.min(100, cluster.shareOfVoice)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className={`${SUB_CARD_STYLE} px-4 py-3 flex items-center gap-3 text-xs text-slate-300`}>
            <span className="text-emerald-400 shrink-0">⚡</span>
            <span>
              <strong className="text-emerald-400 font-semibold">Semantic Hub:</strong>{' '}
              <strong className="font-mono text-white">{summary.topClusterName}</strong> anchors the largest cluster
              traffic footprint across <span className="font-mono text-white">{domain}</span>.
            </span>
          </div>
        </div>

        <div className={`lg:col-span-5 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div>
            <h2 className="text-base font-semibold text-white">Competitor Theme Share</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Relative visibility across core payment &amp; billing topics
            </p>
          </div>

          <div className="space-y-3.5">
            {PEER_SHARE_ROWS.map((item) => (
              <div key={item.brand} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className={item.active ? 'font-semibold text-emerald-400' : 'text-slate-300'}>
                    {item.brand}
                  </span>
                  <span className="font-semibold text-white">{item.share}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#060e0b] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.active ? 'bg-emerald-400' : 'bg-teal-700/80'}`}
                    style={{ width: `${item.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-emerald-950/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Lead vs. #2 Peer</span>
            <span className="font-mono font-bold text-emerald-400">+29.4 pts</span>
          </div>
        </div>
      </div>

      <div className={`${CARD_STYLE} p-0 overflow-hidden`}>
        <div className="px-5 py-4 border-b border-emerald-950/80 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-white">Topic Cluster Ledger</h2>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cluster or keyword..."
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 w-52"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as ClusterSort)}
              aria-label="Sort topic clusters"
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/60 cursor-pointer"
            >
              <option value="traffic_desc">⇅ Monthly Traffic</option>
              <option value="sov_desc">⇅ Share of Voice</option>
              <option value="pages_desc">⇅ Supporting Pages</option>
              <option value="difficulty_asc">⇅ Lowest Difficulty</option>
            </select>
          </div>
        </div>

        {activeCluster && (
          <div className="mx-5 mt-4 rounded-lg bg-[#08120e] border border-emerald-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-emerald-400 font-mono uppercase text-[10px] mr-2">Selected Cluster</span>
              <span className="font-semibold text-white">{activeCluster.clusterName}</span>
              <span className="font-mono text-slate-400 ml-2">{activeCluster.pillarUrl}</span>
            </div>
            <div className="flex items-center gap-4 font-mono">
              <span className="text-slate-300">
                Avg Visits/Page:{' '}
                <strong className="text-emerald-400">
                  {Math.round(activeCluster.monthlyTraffic / Math.max(1, activeCluster.supportingPages)).toLocaleString()}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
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
                <th className="px-6 py-3">Cluster &amp; Pillar URL</th>
                <th className="px-6 py-3 text-right">Supporting Pages</th>
                <th className="px-6 py-3 text-right">Monthly Traffic</th>
                <th className="px-6 py-3 text-right">Share of Voice</th>
                <th className="px-6 py-3">Top Keyword</th>
                <th className="px-6 py-3 text-right">Difficulty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-950/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-xs text-slate-400">
                    No matching topic clusters found. Try clearing your search query.
                  </td>
                </tr>
              ) : (
                rows.map((cluster) => {
                  const isSelected = cluster.id === selectedId;
                  return (
                    <tr
                      key={cluster.id}
                      onClick={() => setSelectedId(isSelected ? null : cluster.id)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#0e241b]' : 'hover:bg-[#0e2019]/80'
                      }`}
                    >
                      <td className="px-6 py-3.5">
                        <div className="font-semibold text-white">{cluster.clusterName}</div>
                        <div className="text-xs font-mono text-emerald-400/90 mt-0.5">{cluster.pillarUrl}</div>
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {cluster.supportingPages.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono font-bold text-white">
                        {cluster.monthlyTraffic.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-emerald-400">
                        {cluster.shareOfVoice}%
                      </td>
                      <td className="px-6 py-3.5 font-mono text-xs text-slate-200">{cluster.topKeyword}</td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {cluster.difficulty} / 100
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
            <strong className="font-mono text-slate-200">{topicClusters.length}</strong> topic clusters across{' '}
            <span className="font-mono text-slate-300">{domain}</span>
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            Pages: {summary.totalPages.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  )
}