'use client';

import { useMemo, useState } from 'react';
import { BlogPostItem } from '../content';
import { MOCK_CONTENT_DATA } from '../mockContentData';

const CARD_STYLE = 'rounded-xl bg-[#0b1813] border border-emerald-900/50 p-5';
const SUB_CARD_STYLE = 'rounded-lg bg-[#08120e] border border-emerald-950/90';

type TagFilter = 'ALL' | BlogPostItem['tag'];
type SortOption = 'views_desc' | 'assists_desc' | 'read_desc' | 'words_desc';

const CATEGORY_BREAKDOWN = [
  { name: 'Engineering Deep Dives', countLabel: '248 posts', viewsLabel: '758K views', share: 41.2 },
  { name: 'Product Releases', countLabel: '184 posts', viewsLabel: '543K views', share: 29.5 },
  { name: 'Fintech & Economic Trends', countLabel: '118 posts', viewsLabel: '328K views', share: 17.8 },
  { name: 'Customer Case Studies', countLabel: '92 posts', viewsLabel: '211K views', share: 11.5 },
];

const LENGTH_BUCKETS = [
  {
    range: '< 1,000 Words',
    subtitle: 'Product changelogs & release notes',
    readTime: '2m 10s',
    pct: 14,
    barColor: 'bg-teal-500',
  },
  {
    range: '1,000–2,000 Words',
    subtitle: 'Feature launches & customer stories',
    readTime: '3m 55s',
    pct: 38,
    barColor: 'bg-emerald-400',
  },
  {
    range: '2,000–3,500 Words',
    subtitle: 'Architecture & engineering deep dives',
    readTime: '5m 24s',
    pct: 36,
    barColor: 'bg-emerald-500',
  },
  {
    range: '3,500+ Words',
    subtitle: 'Annual economic & payment research',
    readTime: '6m 45s',
    pct: 12,
    barColor: 'bg-teal-400',
  },
];

const TAG_TABS: { label: string; value: TagFilter }[] = [
  { label: 'All Posts', value: 'ALL' },
  { label: 'Engineering', value: 'Engineering' },
  { label: 'Product', value: 'Product' },
  { label: 'Fintech Trends', value: 'Fintech Trends' },
  { label: 'Case Study', value: 'Case Study' },
];

function formatReadTime(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

const DEFAULT_DOMAIN = MOCK_CONTENT_DATA?.domain ?? 'stripe.com';
const DEFAULT_LAST_UPDATED = MOCK_CONTENT_DATA?.lastUpdated ?? 'Nov 2026';
const DEFAULT_OVERVIEW = MOCK_CONTENT_DATA?.overview;
const BLOG_POSTS = MOCK_CONTENT_DATA?.blogPosts ?? [];

export default function BlogAnalysisPage() {
  const [activeTag, setActiveTag] = useState<TagFilter>('ALL');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('views_desc');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const domain = DEFAULT_DOMAIN;
  const lastUpdated = DEFAULT_LAST_UPDATED;
  const overview = DEFAULT_OVERVIEW;
  const blogPosts = BLOG_POSTS;

  const totalPosts = overview?.totalBlogPosts ?? 642;
  const velocityPerMonth = overview?.publishingVelocityPerMonth ?? 18;

  const sampleStats = useMemo(() => {
    const totalAssists = blogPosts.reduce((sum, post) => sum + post.conversionAssists, 0);
    const avgSec =
      blogPosts.length > 0
        ? Math.round(blogPosts.reduce((sum, post) => sum + post.avgReadTimeSec, 0) / blogPosts.length)
        : 300;
    const avgWords =
      blogPosts.length > 0
        ? Math.round(blogPosts.reduce((sum, post) => sum + post.wordCount, 0) / blogPosts.length)
        : 2455;

    return {
      totalAssists,
      avgReadLabel: formatReadTime(avgSec),
      avgWords,
    }
  }, [blogPosts]);

  const kpis = useMemo(
    () => [
      {
        label: 'Total Blog Articles',
        icon: '📰',
        value: totalPosts.toLocaleString(),
        badge: `+${velocityPerMonth} / mo`,
        subtext: 'Published across Engineering, Product & Trends',
        footerLeft: '✓ Weekly Cadence',
        footerLeftClass: 'text-emerald-400',
        footerRight: `${(velocityPerMonth / 4).toFixed(1)} posts / wk`,
        footerRightClass: 'text-slate-300',
      },
      {
        label: 'Monthly Blog Traffic',
        icon: '↗',
        value: '1.84M',
        badge: '↗ +7.2%',
        subtext: 'Organic search, newsletter & developer reads',
        footerLeft: 'Content Share: 8.2%',
        footerLeftClass: 'text-slate-400',
        footerRight: 'High Engagement',
        footerRightClass: 'text-emerald-400',
      },
      {
        label: 'Avg Article Read Time',
        icon: '⏱',
        value: sampleStats.avgReadLabel,
        badge: '+18s MoM',
        subtext: 'Sustained reading depth on long-form posts',
        footerLeft: '◎ Sample Depth',
        footerLeftClass: 'text-emerald-400',
        footerRight: `${sampleStats.avgWords.toLocaleString()} words`,
        footerRightClass:
          'px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/50 text-[10px]',
      },
      {
        label: 'Conversion Assists',
        icon: '⚡',
        value: sampleStats.totalAssists.toLocaleString(),
        badge: '↗ +11.4%',
        subtext: 'Dashboard signups & sandbox activations assisted',
        footerLeft: '• Top Tag',
        footerLeftClass: 'text-emerald-400',
        footerRight: 'Product Releases',
        footerRightClass: 'text-emerald-300',
      },
    ],
    [totalPosts, velocityPerMonth, sampleStats]
  );

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = blogPosts.filter((post) => {
      const tagMatch = activeTag === 'ALL' || post.tag === activeTag;
      const queryMatch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.slug.toLowerCase().includes(query) ||
        post.authorTeam.toLowerCase().includes(query);
      return tagMatch && queryMatch;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'assists_desc':
          return b.conversionAssists - a.conversionAssists;
        case 'read_desc':
          return b.avgReadTimeSec - a.avgReadTimeSec;
        case 'words_desc':
          return b.wordCount - a.wordCount;
        case 'views_desc':
        default:
          return b.monthlyViews - a.monthlyViews;
      }
    });
  }, [blogPosts, activeTag, search, sortBy]);

  const activePost = useMemo(
    () => rows.find((post) => post.slug === selectedSlug) ?? null,
    [rows, selectedSlug]
  );

  return (
    <div className="min-h-screen bg-[#060e0b] text-slate-200 p-5 md:p-6 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
            • Content Intelligence / {domain.toUpperCase()} / Blog Analysis
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Blog Analysis &amp; Editorial Readership
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Editorial verticals, article word-count engagement, and conversion assists across {domain}/blog
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs font-mono shrink-0">
          <span className={`${SUB_CARD_STYLE} px-3 py-1.5 text-slate-300`}>
            <span className="text-emerald-400 mr-1">•</span>
            Published: {totalPosts.toLocaleString()} Posts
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
              <h2 className="text-base font-semibold text-white">Editorial Category Distribution</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Article volume and monthly readership share across blog categories
              </p>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#08120e] text-slate-300 border border-emerald-950 shrink-0">
              4 Verticals
            </span>
          </div>

          <div className="space-y-4">
            {CATEGORY_BREAKDOWN.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-xs bg-emerald-400 shrink-0" />
                    <span className="font-medium text-white truncate">{cat.name}</span>
                    <span className="text-slate-500 font-mono hidden sm:inline">{cat.countLabel}</span>
                  </div>
                  <div className="flex items-center gap-4 font-mono shrink-0">
                    <span className="text-slate-300">{cat.viewsLabel}</span>
                    <span className="text-emerald-400 font-semibold w-12 text-right">{cat.share}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-[#060e0b] rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${cat.share}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className={`${SUB_CARD_STYLE} px-4 py-3 flex items-center gap-3 text-xs text-slate-300`}>
            <span className="text-emerald-400 shrink-0">⚡</span>
            <span>
              <strong className="text-emerald-400 font-semibold">Editorial Flywheel:</strong> Engineering Deep Dives
              capture <strong className="font-mono text-white">41.2%</strong> of total blog readership while Product
              Releases convert readers into active sandbox signups.
            </span>
          </div>
        </div>

        <div className={`lg:col-span-5 ${CARD_STYLE} p-6 flex flex-col justify-between space-y-5`}>
          <div>
            <h2 className="text-base font-semibold text-white">Article Length vs. Read Depth</h2>
            <p className="text-xs text-slate-400 mt-0.5">Average read time across word-count brackets</p>
          </div>

          <div className="space-y-3.5">
            {LENGTH_BUCKETS.map((bucket) => (
              <div key={bucket.range} className="space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-white">{bucket.range}</div>
                    <div className="text-[11px] text-slate-400">{bucket.subtitle}</div>
                  </div>
                  <div className="text-right font-mono shrink-0">
                    <span className="text-xs font-semibold text-emerald-400">{bucket.readTime}</span>
                    <span className="text-[11px] text-slate-500 ml-2">({bucket.pct}%)</span>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-[#060e0b] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${bucket.barColor} rounded-full`}
                    style={{ width: `${Math.min(100, bucket.pct * 2.2)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-emerald-950/80 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Optimal Engagement Tier
              </div>
              <div className="text-[11px] text-slate-500">Highest completion &amp; backlink yield</div>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              2,000–3,500 WORDS
            </span>
          </div>
        </div>
      </div>

      <div className={`${CARD_STYLE} p-0 overflow-hidden`}>
        <div className="px-5 py-4 border-b border-emerald-950/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {TAG_TABS.map((tab) => {
              const isActive = activeTag === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveTag(tab.value)}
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
              placeholder="Search title, slug, team..."
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 w-52"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort blog posts"
              className="bg-[#08120e] border border-emerald-900/60 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/60 cursor-pointer"
            >
              <option value="views_desc">⇅ Monthly Views</option>
              <option value="assists_desc">⇅ Conversion Assists</option>
              <option value="read_desc">⇅ Avg Read Time</option>
              <option value="words_desc">⇅ Word Count</option>
            </select>
          </div>
        </div>

        {activePost && (
          <div className="mx-5 mt-4 rounded-lg bg-[#08120e] border border-emerald-800/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-emerald-400 font-mono uppercase text-[10px] mr-2">Selected Post</span>
              <span className="font-semibold text-white">{activePost.title}</span>
              <span className="font-mono text-slate-400 ml-2">· Team: {activePost.authorTeam}</span>
            </div>
            <div className="flex items-center gap-4 font-mono">
              <span className="text-slate-300">
                Assist Rate:{' '}
                <strong className="text-emerald-400">
                  {((activePost.conversionAssists / Math.max(1, activePost.monthlyViews)) * 100).toFixed(2)}%
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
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
                <th className="px-6 py-3">Article Title &amp; Slug</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Published</th>
                <th className="px-6 py-3 text-right">Words</th>
                <th className="px-6 py-3 text-right">Monthly Views</th>
                <th className="px-6 py-3 text-right">Avg Read</th>
                <th className="px-6 py-3 text-right">Assists</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-950/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-xs text-slate-400">
                    No matching blog posts found. Try clearing your filter or search query.
                  </td>
                </tr>
              ) : (
                rows.map((post) => {
                  const isSelected = post.slug === selectedSlug;
                  return (
                    <tr
                      key={post.slug}
                      onClick={() => setSelectedSlug(isSelected ? null : post.slug)}
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#0e241b]' : 'hover:bg-[#0e2019]/80'
                      }`}
                    >
                      <td className="px-6 py-3.5">
                        <div className="font-semibold text-white">{post.title}</div>
                        <div className="text-xs font-mono text-emerald-400/90 mt-0.5">{post.slug}</div>
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="px-2.5 py-0.5 rounded bg-[#08120e] border border-emerald-950 text-xs text-emerald-300">
                          {post.tag}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 font-mono text-xs text-slate-400">{post.publishedDate}</td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {post.wordCount.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono font-bold text-white">
                        {post.monthlyViews.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs text-slate-300">
                        {formatReadTime(post.avgReadTimeSec)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-semibold text-emerald-400">
                        {post.conversionAssists.toLocaleString()}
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
            <strong className="font-mono text-slate-200">{totalPosts.toLocaleString()}</strong> published articles
            on <span className="font-mono text-slate-300">{domain}/blog</span>
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            Filtered: {activeTag === 'ALL' ? 'All Posts' : activeTag}
          </span>
        </div>
      </div>
    </div>
  )
}