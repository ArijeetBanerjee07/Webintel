'use client';

import { useMemo, useState } from 'react';
import { ContentCategory } from '../content';
import { MOCK_CONTENT_DATA } from '../mockContentData';

const CARD_STYLE = 'rounded-xl bg-[#0b1813] border border-emerald-900/50 p-5';
const SUB_CARD_STYLE = 'rounded-lg bg-[#08120e] border border-emerald-950/90';

type PriorityFilter = 'ALL' | 'High' | 'Medium';
type FormatFilter = 'ALL' | ContentCategory;
type IdeaSort = 'volume_desc' | 'kd_asc' | 'priority_desc';

const PRIORITY_TABS: { label: string; value: PriorityFilter }[] = [
  { label: 'All Ideas', value: 'ALL' },
  { label: 'High Priority', value: 'High' },
  { label: 'Medium Priority', value: 'Medium' },
];

const FORMAT_TABS: { label: string; value: FormatFilter }[] = [
  { label: 'All Formats', value: 'ALL' },
  { label: 'Guide', value: 'Guide' },
  { label: 'Blog', value: 'Blog' },
  { label: 'Documentation', value: 'Documentation' },
];

const CONTENT_IDEAS = MOCK_CONTENT_DATA?.contentIdeas ?? [];

export default function ContentIdeasPage() {
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('ALL');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('ALL');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<IdeaSort>('volume_desc');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [queuedIds, setQueuedIds] = useState<string[]>([]);

  const domain = MOCK_CONTENT_DATA?.domain ?? 'stripe.com';
  const lastUpdated = MOCK_CONTENT_DATA?.lastUpdated ?? 'Nov 2026';
  const ideas = CONTENT_IDEAS;

  const summary = useMemo(() => {
    const totalVol = ideas.reduce((sum, item) => sum + item.monthlySearchVol, 0);
    const highCount = ideas.filter((item) => item.priority === 'High').length;
    const avgKd =
      ideas.length > 0
        ? Math.round(ideas.reduce((sum, item) => sum + item.keywordDifficulty, 0) / ideas.length)
        : 0;
    const lowCompCount = ideas.filter((item) => item.competitorCoverage.startsWith('Low')).length;

    return {
      totalVol,
      highCount,
      avgKd,
      lowCompCount,
    };
  }, [ideas]);

  const kpis = useMemo(
    () => [
      {
        label: 'Content Gap Ideas',
        icon: '✦',
        value: ideas.length.toString(),
        badge: `${summary.highCount} High Priority`,
        subtext: 'Topic opportunities based on peer coverage gaps',
        footerLeft: '✓ Low Peer Coverage',
        footerLeftClass: 'text-emerald-400',
        footerRight: `${summary.lowCompCount} topics`,
        footerRightClass: 'text-slate-300',
      },
      {
        label: 'Addressable Search Vol',
        icon: '↗',
        value: `${(summary.totalVol / 1000).toFixed(1)}K`,
        badge: 'Monthly Demand',
        subtext: 'Combined monthly search volume across suggested keywords',
        footerLeft: 'Target Domain',
        footerLeftClass: 'text-slate-400',
        footerRight: domain,
        footerRightClass: 'text-emerald-400',
      },
      {
        label: 'Avg Keyword Difficulty',
        icon: '◎',
        value: `${summary.avgKd} / 100`,
        badge: 'Low-Mid KD',
        subtext: 'Favorable ranking threshold for domain authority',
        footerLeft: '◎ Entry Barrier',
        footerLeftClass: 'text-emerald-400',
        footerRight: 'ACHIEVABLE',
        footerRightClass:
          'px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/50 text-[10px]',
      },
      {
        label: 'Briefs Queued',
        icon: '⚡',
        value: queuedIds.length.toString(),
        badge: queuedIds.length > 0 ? 'Ready' : 'None Selected',
        subtext: 'Ideas marked for editorial brief creation',
        footerLeft: '• Editorial Pipeline',
        footerLeftClass: 'text-emerald-400',
        footerRight: `${ideas.length - queuedIds.length} remaining`,
        footerRightClass: 'text-slate-400',
      },
    ],
    [ideas.length, summary, domain, queuedIds.length]
  );

  const formatMix = useMemo(() => {
    const total = Math.max(1, ideas.length);
    const formats: ContentCategory[] = ['Guide', 'Blog', 'Documentation'];
    return formats.map((fmt) => {
      const count = ideas.filter((i) => i.recommendedFormat === fmt).length;
      const vol = ideas
        .filter((i) => i.recommendedFormat === fmt)
        .reduce((sum, i) => sum + i.monthlySearchVol, 0);
      return {
        format: fmt,
        count,
        vol,
        pct: Math.round((count / total) * 100),
      };
    });
  }, [ideas]);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = ideas.filter((item) => {
      const prioMatch = priorityFilter === 'ALL' || item.priority === priorityFilter;
      const fmtMatch = formatFilter === 'ALL' || item.recommendedFormat === formatFilter;
      const queryMatch =
        !q ||
        item.suggestedTitle.toLowerCase().includes(q) ||
        item.targetKeyword.toLowerCase().includes(q) ||
        item.recommendedFormat.toLowerCase().includes(q);
      return prioMatch && fmtMatch && queryMatch;
    })

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'kd_asc':
          return a.keywordDifficulty - b.keywordDifficulty;
        case 'priority_desc':
          return (b.priority === 'High' ? 1 : 0) - (a.priority === 'High' ? 1 : 0);
        case 'volume_desc':
        default:
          return b.monthlySearchVol - a.monthlySearchVol;
      }
    });
  }, [ideas, priorityFilter, formatFilter, search, sortBy]);

  const activeIdea = useMemo(
    () => rows.find((item) => item.id === selectedId) ?? null,
    [rows, selectedId]
  )

  const toggleQueue = (id: string) => {
    setQueuedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <div className="min-h-screen bg-[#060e0b] text-slate-200 p-5 md:p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
            • Content Intelligence / {domain.toUpperCase()} / Content Ideas
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Content Ideas &amp; Competitor Theme Gaps
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Recommended titles, target keywords, and low-competition topic opportunities for {domain}
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono shrink-0">
          <span className={`${SUB_CARD_STYLE} px-3 py-1.5 text-slate-300`}>
            <span className="text-emerald-400 mr-1">•</span>
            Opportunities: {ideas.length} Topics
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
            <h2 className="text-base font-semibold text-white">Recommended Format Breakdown</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Distribution of suggested content briefs and addressable search demand
            </p>
          </div>

          <div className="space-y-4">
            {formatMix.map((item) => (
              <div key={item.format} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-xs bg-emerald-400 shrink-0" />
                    <span className="font-medium text-white">{item.format}</span>
                    <span className="text-slate-500 font-mono">({item.count} ideas)</span>
                  </div>
                  <div className="flex items-center gap-4 font-mono shrink-0">
                    <span className="text-slate-300">{item.vol.toLocaleString()} vol/mo</span>
                    <span className="text-emerald-400 font-semibold w-10 text-right">{item.pct}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#060e0b] rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className={`${SUB_CARD_STYLE} px-4 py-3 flex items-center gap-3 text-xs text-slate-300`}>
            <span className="text-emerald-400 shrink-0">⚡</span>
            <span>
              <strong className="text-emerald-400 font-semibold">Gap Advantage:</strong>{' '}
              <strong className="font-mono text-white">{summary.lowCompCount} of {ideas.length}</strong> suggested
              topics have low competitor coverage, offering fast ranking potential.
            </span>
          </div>
        </div>

        <div className={`lg:col-span-5 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div>
            <h2 className="text-base font-semibold text-white">Filter by Format</h2>
            <p className="text-xs text-slate-400 mt-0.5">Focus topic recommendations by deliverable type</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {FORMAT_TABS.map((tab) => {
              const active = formatFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFormatFilter(tab.value)}
                  className={`px-3 py-2 rounded-lg font-medium text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'bg-[#08120e] text-slate-400 hover:text-slate-200 border border-emerald-950'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="pt-3 border-t border-emerald-950/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Active Format</span>
            <span className="font-mono font-bold text-emerald-400">
              {formatFilter === 'ALL' ? 'All Formats' : formatFilter}
            </span>
          </div>
        </div>
      </div>

      <div className={`${CARD_STYLE} p-0 overflow-hidden`}>
        <div className="px-5 py-4 border-b border-emerald-950/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {PRIORITY_TABS.map((tab) => {
              const isActive = priorityFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setPriorityFilter(tab.value)}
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
              placeholder="Search title or keyword..."
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 w-48"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as IdeaSort)}
              aria-label="Sort content ideas"
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/60 cursor-pointer"
            >
              <option value="volume_desc">⇅ Search Volume</option>
              <option value="kd_asc">⇅ Lowest Difficulty</option>
              <option value="priority_desc">⇅ Highest Priority</option>
            </select>
          </div>
        </div>

        {activeIdea && (
          <div className="mx-5 mt-4 rounded-lg bg-[#08120e] border border-emerald-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-emerald-400 uppercase text-[10px] mr-2">Brief Preview</span>
              <span className="font-semibold text-white">{activeIdea.suggestedTitle}</span>
              <span className="text-slate-400 ml-2">· Target: &ldquo;{activeIdea.targetKeyword}&rdquo;</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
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
                <th className="px-6 py-3">Suggested Title &amp; Keyword</th>
                <th className="px-6 py-3">Format</th>
                <th className="px-6 py-3 text-right">Search Vol</th>
                <th className="px-6 py-3 text-right">Difficulty</th>
                <th className="px-6 py-3">Peer Coverage</th>
                <th className="px-6 py-3 text-right">Priority</th>
                <th className="px-6 py-3 text-right">Brief</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-950/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-slate-400">
                    No matching content ideas found.
                  </td>
                </tr>
              ) : (
                rows.map((idea) => {
                  const isSelected = idea.id === selectedId;
                  const isQueued = queuedIds.includes(idea.id);
                  const isHigh = idea.priority === 'High';

                  return (
                    <tr
                      key={idea.id}
                      onClick={() => setSelectedId(isSelected ? null : idea.id)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#0e241b]' : 'hover:bg-[#0e2019]/80'
                      }`}
                    >
                      <td className="px-6 py-3.5">
                        <div className="font-semibold text-white">{idea.suggestedTitle}</div>
                        <div className="text-xs font-mono text-emerald-400/90 mt-0.5">
                          kw: {idea.targetKeyword}
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="px-2.5 py-0.5 rounded bg-[#08120e] border border-emerald-950 text-xs text-slate-300">
                          {idea.recommendedFormat}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono font-bold text-white">
                        {idea.monthlySearchVol.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {idea.keywordDifficulty} / 100
                      </td>
                      <td className="px-6 py-3.5 font-mono text-xs text-slate-300">
                        {idea.competitorCoverage}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wide ${
                            isHigh
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                              : 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                          }`}
                        >
                          {idea.priority}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => toggleQueue(idea.id)}
                          className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                            isQueued
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-[#08120e] text-slate-300 hover:text-white border border-emerald-900/60'
                          }`}
                        >
                          {isQueued ? '✓ Queued' : '+ Queue'}
                        </button>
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
            <strong className="font-mono text-slate-200">{ideas.length}</strong> content gap ideas for{' '}
            <span className="font-mono text-slate-300">{domain}</span>
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            Queued: {queuedIds.length}
          </span>
        </div>
      </div>
    </div>
  )
}