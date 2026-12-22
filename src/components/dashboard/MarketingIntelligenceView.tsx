"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, Bell, ChevronDown,
  Globe2, Mail, MessageSquare, MousePointerClick,
  Search, Share2, Sparkles, TrendingUp, type LucideIcon,
} from "lucide-react";

type ViewKey = "social" | "mentions" | "offers" | "forms";
type Row = { company: string; domain: string; title: string; detail: string; tag: string; date: string; trend: "up" | "down" | "new"; initials: string; color: string };
type Insight = { title: string; text: string; tag: string };
type PageData = { title: string; eyebrow: string; description: string; icon: LucideIcon; metrics: { label: string; value: string; change: string; note: string }[]; rowsTitle: string; rowsSubtitle: string; rows: Row[]; insights: Insight[]; trendLabels: string[]; trendValues: number[]; searchPlaceholder: string };

const data: Record<ViewKey, PageData> = {
  social: {
    title: "Social Links", eyebrow: "Marketing Intelligence / Social presence", description: "Explore competitor social profiles, posting activity, and audience signals across the channels that shape their brand.", icon: Share2,
    metrics: [{ label: "Profiles discovered", value: "428", change: "+24", note: "Across tracked competitors" }, { label: "Active channels", value: "7", change: "+1", note: "Platforms with recent activity" }, { label: "Posts this week", value: "1,842", change: "+14.6%", note: "Estimated public activity" }, { label: "Fastest growing", value: "LinkedIn", change: "+22%", note: "Estimated follower growth" }],
    rowsTitle: "Competitor social profiles", rowsSubtitle: "Public accounts and recently observed activity", searchPlaceholder: "Search profiles or platforms",
    rows: [
      { company: "Notion", domain: "notion.so", title: "LinkedIn · @NotionHQ", detail: "Product launch · AI meeting notes", tag: "LinkedIn", date: "32 min ago", trend: "up", initials: "N", color: "violet" },
      { company: "Linear", domain: "linear.app", title: "X · @linear", detail: "Product update · Issue insights", tag: "X", date: "1 hr ago", trend: "new", initials: "L", color: "indigo" },
      { company: "Asana", domain: "asana.com", title: "Instagram · @asana", detail: "Brand story · Team collaboration", tag: "Instagram", date: "3 hrs ago", trend: "up", initials: "A", color: "rose" },
      { company: "ClickUp", domain: "clickup.com", title: "YouTube · ClickUp", detail: "Tutorial · Automate your workflow", tag: "YouTube", date: "Yesterday", trend: "up", initials: "C", color: "fuchsia" },
      { company: "Monday.com", domain: "monday.com", title: "TikTok · @mondaydotcom", detail: "Short video · Work management tips", tag: "TikTok", date: "Yesterday", trend: "down", initials: "M", color: "orange" },
    ],
    insights: [{ title: "LinkedIn is the most active B2B channel", text: "Tracked companies posted 31% more often on LinkedIn than in the prior period.", tag: "Channel shift" }, { title: "Video formats are spreading", text: "Short-form video appeared in 4 competitor profiles this week.", tag: "Creative signal" }, { title: "New accounts detected", text: "Three competitor YouTube channels added product content recently.", tag: "New activity" }],
    trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], trendValues: [42, 59, 47, 73, 56, 64, 88],
  },
  mentions: {
    title: "Brand Mentions", eyebrow: "Marketing Intelligence / Brand listening", description: "Monitor public conversations about competitor brands, products, and launches to understand how the market is responding.", icon: MessageSquare,
    metrics: [{ label: "Mentions monitored", value: "8,462", change: "+18.2%", note: "Across public sources" }, { label: "Positive sentiment", value: "64%", change: "+4 pts", note: "Estimated sentiment mix" }, { label: "Share of voice", value: "24.8%", change: "+2.1 pts", note: "Within tracked peer set" }, { label: "New conversations", value: "316", change: "+36", note: "Since the prior period" }],
    rowsTitle: "Recent brand conversations", rowsSubtitle: "Public mentions and notable discussion themes", searchPlaceholder: "Search brands or topics",
    rows: [
      { company: "Notion", domain: "notion.so", title: "Teams are rethinking their knowledge base", detail: "Community discussion · Positive", tag: "Community", date: "14 min ago", trend: "up", initials: "N", color: "violet" },
      { company: "Asana", domain: "asana.com", title: "A new review of work management tools", detail: "Industry publication · Neutral", tag: "Editorial", date: "48 min ago", trend: "new", initials: "A", color: "rose" },
      { company: "Linear", domain: "linear.app", title: "Product teams share launch workflows", detail: "Social discussion · Positive", tag: "Social", date: "2 hrs ago", trend: "up", initials: "L", color: "indigo" },
      { company: "ClickUp", domain: "clickup.com", title: "Users compare automation features", detail: "Forum thread · Mixed", tag: "Forum", date: "5 hrs ago", trend: "down", initials: "C", color: "fuchsia" },
      { company: "Monday.com", domain: "monday.com", title: "Small business tool shortlist", detail: "Newsletter · Positive", tag: "Newsletter", date: "Yesterday", trend: "up", initials: "M", color: "orange" },
    ],
    insights: [{ title: "AI features are driving conversation", text: "AI-related product mentions increased across the category in the latest sample.", tag: "Topic trend" }, { title: "Positive discussion is growing", text: "More users are sharing workflow examples and peer recommendations.", tag: "Sentiment" }, { title: "New comparison content found", text: "Several fresh product roundups mention tracked competitors.", tag: "Earned media" }],
    trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], trendValues: [38, 51, 69, 56, 75, 63, 91],
  },
  offers: {
    title: "Offer & CTA Analysis", eyebrow: "Marketing Intelligence / Conversion tactics", description: "Compare the promotions, calls to action, and conversion language competitors use across their public web experiences.", icon: MousePointerClick,
    metrics: [{ label: "Offers tracked", value: "214", change: "+19", note: "Across monitored pages" }, { label: "Free trial offers", value: "42%", change: "+3 pts", note: "Of observed offers" }, { label: "CTA variations", value: "386", change: "+28", note: "Unique calls to action" }, { label: "Urgency signals", value: "31", change: "+8", note: "New time-bound messages" }],
    rowsTitle: "Offer and CTA changes", rowsSubtitle: "Recently observed promotions and conversion patterns", searchPlaceholder: "Search offers or brands",
    rows: [
      { company: "ClickUp", domain: "clickup.com", title: "Save 30% on annual plans", detail: "Annual discount · Pricing page", tag: "Discount", date: "21 min ago", trend: "up", initials: "C", color: "fuchsia" },
      { company: "Notion", domain: "notion.so", title: "Try Notion AI for your team", detail: "Product trial · AI landing page", tag: "Free trial", date: "1 hr ago", trend: "new", initials: "N", color: "violet" },
      { company: "Asana", domain: "asana.com", title: "See how Asana can work for you", detail: "Demo request · Enterprise page", tag: "Book a demo", date: "3 hrs ago", trend: "up", initials: "A", color: "rose" },
      { company: "Linear", domain: "linear.app", title: "Start building for free", detail: "Self-serve signup · Homepage", tag: "Free plan", date: "Yesterday", trend: "down", initials: "L", color: "indigo" },
      { company: "Monday.com", domain: "monday.com", title: "Get started in minutes", detail: "Signup prompt · Campaign page", tag: "Get started", date: "Yesterday", trend: "new", initials: "M", color: "orange" },
    ],
    insights: [{ title: "Annual savings are a common hook", text: "More competitors are highlighting yearly-plan savings in primary CTAs.", tag: "Pricing pattern" }, { title: "Self-serve language is increasing", text: "“Start free” messaging is appearing more often on product landing pages.", tag: "CTA trend" }, { title: "Demo offers remain enterprise-focused", text: "Demo-led conversion paths cluster around enterprise and team pages.", tag: "Funnel signal" }],
    trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], trendValues: [48, 54, 46, 72, 63, 81, 76],
  },
  forms: {
    title: "Email Capture Forms", eyebrow: "Marketing Intelligence / Lead capture", description: "Review how competitors invite visitors to subscribe, register, and request follow-up—and where those forms appear in the journey.", icon: Mail,
    metrics: [{ label: "Forms discovered", value: "592", change: "+34", note: "Across tracked websites" }, { label: "Newsletter forms", value: "38%", change: "+2 pts", note: "Of observed captures" }, { label: "Gated assets", value: "126", change: "+11", note: "Reports, guides, and tools" }, { label: "Multi-step forms", value: "47", change: "+9", note: "Newly identified flows" }],
    rowsTitle: "Recently discovered forms", rowsSubtitle: "Public lead-capture experiences and their context", searchPlaceholder: "Search forms or companies",
    rows: [
      { company: "Notion", domain: "notion.so", title: "Get product updates in your inbox", detail: "Newsletter · Footer signup", tag: "Newsletter", date: "26 min ago", trend: "new", initials: "N", color: "violet" },
      { company: "Asana", domain: "asana.com", title: "Download the teamwork report", detail: "Gated report · Resource center", tag: "Gated content", date: "1 hr ago", trend: "up", initials: "A", color: "rose" },
      { company: "Linear", domain: "linear.app", title: "Join the product community", detail: "Community signup · Blog", tag: "Community", date: "2 hrs ago", trend: "up", initials: "L", color: "indigo" },
      { company: "ClickUp", domain: "clickup.com", title: "Get the productivity playbook", detail: "Lead magnet · Campaign page", tag: "Lead magnet", date: "4 hrs ago", trend: "new", initials: "C", color: "fuchsia" },
      { company: "Monday.com", domain: "monday.com", title: "Request a tailored walkthrough", detail: "Contact form · Enterprise page", tag: "Demo request", date: "Yesterday", trend: "down", initials: "M", color: "orange" },
    ],
    insights: [{ title: "Resource-led capture is expanding", text: "Guides and reports remain a frequent exchange for visitor contact details.", tag: "Lead magnet" }, { title: "Newsletter prompts are moving in-page", text: "More forms appear alongside editorial content rather than only in footers.", tag: "Placement" }, { title: "Enterprise flows ask for more context", text: "Multi-step forms are concentrated on higher-intent demo paths.", tag: "Form pattern" }],
    trendLabels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], trendValues: [32, 45, 59, 53, 74, 61, 86],
  },
};

const brandStyles: Record<string, string> = {
  violet: "bg-violet-500/15 text-violet-300", indigo: "bg-indigo-500/15 text-indigo-300",
  rose: "bg-rose-500/15 text-rose-300", fuchsia: "bg-fuchsia-500/15 text-fuchsia-300",
  orange: "bg-orange-500/15 text-orange-300",
};
const metricStyles = ["bg-emerald-400/10 text-emerald-300", "bg-blue-400/10 text-blue-300", "bg-violet-400/10 text-violet-300", "bg-amber-400/10 text-amber-300"];

export default function MarketingIntelligenceView({ view }: { view: ViewKey }) {
  const page = data[view];
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("Last 30 days");
  const [saved, setSaved] = useState<string[]>([]);
  const filteredRows = useMemo(() => page.rows.filter((row) => `${row.company} ${row.domain} ${row.title} ${row.detail} ${row.tag}`.toLowerCase().includes(query.toLowerCase())), [page.rows, query]);
  const Icon = page.icon;

  return (
    <div className="min-h-screen bg-[#020603] text-white">
      <header className="sticky top-0 z-10 flex h-[66px] items-center justify-between border-b border-emerald-950/80 bg-[#020603]/95 px-6 backdrop-blur-xl lg:px-9"><div className="flex items-center gap-2 text-xs text-slate-500"><span>Marketing Intelligence</span><span>/</span><span className="text-slate-200">{page.title}</span></div><div className="flex items-center gap-3"><span className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1.5 text-[10px] text-emerald-300 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/>Public signal tracker</span><button aria-label="Notifications" className="relative rounded-lg border border-white/[0.08] p-2 text-slate-400 hover:text-white"><Bell size={15}/><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400"/></button><div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-700 text-[10px] font-bold text-[#04100a]">AA</div></div></header>
      <main className="mx-auto max-w-[1450px] space-y-6 px-5 py-8 lg:px-9 lg:py-9">
        <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.18em] text-emerald-400"><Icon size={13}/>{page.eyebrow}</div><h1 className="text-3xl font-bold tracking-tight text-white sm:text-[38px]">{page.title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{page.description}</p></div><button onClick={() => setPeriod(period === "Last 30 days" ? "Last 90 days" : "Last 30 days")} className="flex items-center gap-2 self-start rounded-lg border border-white/[0.1] bg-white/[0.025] px-3.5 py-2.5 text-xs text-slate-300 hover:border-white/20 md:self-auto">{period}<ChevronDown size={14}/></button></section>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{page.metrics.map((metric, index) => <div key={metric.label} className="rounded-xl border border-white/[0.075] bg-[#080d0a] p-4 sm:p-5"><div className="flex items-start justify-between"><div><div className="text-[11px] text-slate-500">{metric.label}</div><div className="mt-2 text-[26px] font-semibold tracking-tight text-white">{metric.value}</div></div><span className={`rounded-lg p-2 ${metricStyles[index]}`}><BarChart3 size={16}/></span></div><div className="mt-3 flex items-center justify-between gap-2"><span className="text-[10px] text-slate-500">{metric.note}</span><span className="flex items-center gap-0.5 whitespace-nowrap text-[10px] font-medium text-emerald-400"><ArrowUpRight size={12}/>{metric.change.replace(/^\+/, "")}</span></div></div>)}</section>

        <section className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.75fr)]"><div className="rounded-xl border border-white/[0.075] bg-[#080d0a] p-5 sm:p-6"><div className="flex items-start justify-between gap-3"><div><div className="text-sm font-semibold text-white">Activity trend</div><p className="mt-1 text-xs text-slate-500">Weekly public activity signals in your tracked competitor set</p></div><span className="flex items-center gap-1.5 text-[10px] text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-400"/>Signals</span></div><div className="mt-6 grid h-[190px] grid-cols-7 items-end gap-3 border-b border-white/[0.07] px-2">{page.trendValues.map((value, index) => <div key={page.trendLabels[index]} className="flex h-full flex-col items-center justify-end gap-2"><div className={`w-full max-w-12 rounded-t-md transition hover:brightness-125 ${index === page.trendValues.length - 1 ? "bg-emerald-400" : "bg-emerald-500/45"}`} style={{ height: `${value}%` }} title={`${value} index points`}/><span className="translate-y-5 text-[9px] text-slate-600">{page.trendLabels[index]}</span></div>)}</div><div className="mt-8 flex items-center gap-2 rounded-lg border border-emerald-500/15 bg-emerald-500/[0.04] px-3.5 py-3 text-[11px] text-slate-400"><TrendingUp size={14} className="shrink-0 text-emerald-400"/><span><strong className="font-medium text-emerald-300">Activity is trending upward.</strong> The latest sample period shows more public signals than earlier in the month.</span></div></div>
          <div className="rounded-xl border border-white/[0.075] bg-[#080d0a] p-5 sm:p-6"><div className="flex items-center justify-between"><div><div className="text-sm font-semibold text-white">Insights to watch</div><p className="mt-1 text-xs text-slate-500">Patterns across tracked companies</p></div><Sparkles size={15} className="text-emerald-400"/></div><div className="mt-2 divide-y divide-white/[0.06]">{page.insights.map((insight) => <article key={insight.title} className="py-4"><div className="text-xs font-medium leading-5 text-slate-200">{insight.title}</div><p className="mt-1.5 text-[10px] leading-[1.7] text-slate-500">{insight.text}</p><span className="mt-2.5 inline-flex rounded border border-white/[0.07] px-1.5 py-1 text-[9px] text-slate-500">{insight.tag}</span></article>)}</div></div>
        </section>

        <section className="overflow-hidden rounded-xl border border-white/[0.075] bg-[#080d0a]"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4 sm:px-6"><div><div className="text-sm font-semibold text-white">{page.rowsTitle}</div><p className="mt-1 text-xs text-slate-500">{page.rowsSubtitle}</p></div><label className="flex h-8 items-center gap-2 rounded-md border border-white/[0.08] bg-black/20 px-2.5"><Search size={13} className="text-slate-500"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={page.searchPlaceholder} className="w-40 bg-transparent text-[11px] text-slate-200 outline-none placeholder:text-slate-600"/></label></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left"><thead><tr className="text-[9px] uppercase tracking-[.13em] text-slate-600"><th className="px-5 py-3 font-medium sm:px-6">Company</th><th className="px-4 py-3 font-medium">Observed signal</th><th className="px-4 py-3 font-medium">Type</th><th className="px-4 py-3 font-medium">Detected</th><th className="px-4 py-3"/></tr></thead><tbody>{filteredRows.map((row) => <tr key={`${row.company}-${row.title}`} className="border-t border-white/[0.045] hover:bg-white/[0.018]"><td className="px-5 py-3.5 sm:px-6"><div className="flex items-center gap-3"><span className={`grid h-8 w-8 place-items-center rounded-lg text-[11px] font-semibold ${brandStyles[row.color]}`}>{row.initials}</span><div><div className="text-xs font-medium text-slate-200">{row.company}</div><div className="mt-0.5 text-[10px] text-slate-600">{row.domain}</div></div></div></td><td className="max-w-[360px] px-4 py-3.5"><div className="text-[11px] text-slate-300">{row.title}</div><div className="mt-1 text-[10px] text-slate-600">{row.detail}</div></td><td className="px-4 py-3.5"><span className="rounded border border-white/[0.07] px-2 py-1 text-[9px] text-slate-500">{row.tag}</span></td><td className="px-4 py-3.5"><span className="flex items-center gap-1.5 whitespace-nowrap text-[10px] text-slate-500">{row.trend === "down" ? <ArrowDownRight size={12} className="text-rose-400"/> : row.trend === "new" ? <Sparkles size={11} className="text-amber-300"/> : <ArrowUpRight size={12} className="text-emerald-400"/>}{row.date}</span></td><td className="px-4 py-3.5"><button onClick={() => setSaved((current) => current.includes(row.title) ? current.filter((item) => item !== row.title) : [...current, row.title])} className={`rounded-md p-1.5 text-[9px] ${saved.includes(row.title) ? "text-emerald-300" : "text-slate-600 hover:text-slate-300"}`} aria-label={`${saved.includes(row.title) ? "Unsave" : "Save"} ${row.title}`}>{saved.includes(row.title) ? "Saved" : "Save"}</button></td></tr>)}</tbody></table>{filteredRows.length === 0 && <div className="py-10 text-center text-xs text-slate-500">No results match “{query}”.</div>}</div><button className="flex w-full items-center justify-center gap-2 border-t border-white/[0.06] py-3.5 text-[11px] text-slate-400 hover:text-emerald-300">Explore more {page.title.toLowerCase()} <ArrowRight size={13}/></button></section>
        <footer className="flex flex-wrap items-center justify-between gap-2 pb-5 text-[10px] text-slate-600"><span className="flex items-center gap-1.5"><Globe2 size={12}/> Public web signals · Illustrative sample data, not live measurements</span><span>Example market workspace</span></footer>
      </main>
    </div>
  );
}
