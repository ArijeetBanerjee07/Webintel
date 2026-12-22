"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowRight, ArrowUpRight, BadgePercent,
  Bell, ChevronDown, ExternalLink, Eye, Filter, Globe2,
  LayoutTemplate, Megaphone, MousePointerClick, Search,
  TrendingUp, Video, type LucideIcon,
} from "lucide-react";

const ads = [
  { brand: "Notion", domain: "notion.so", channel: "LinkedIn · Sponsored", format: "Single image", headline: "One workspace. Every team.", detail: "AI-powered work, all in one place.", seen: "18 min ago", reach: "High", color: "violet", initials: "N" },
  { brand: "Asana", domain: "asana.com", channel: "Google · Search", format: "Search ad", headline: "Work management that works for you", detail: "See how Asana helps teams move work forward.", seen: "42 min ago", reach: "High", color: "rose", initials: "A" },
  { brand: "Linear", domain: "linear.app", channel: "X · Promoted", format: "Video", headline: "The product development system", detail: "Plan, build, and ship better products.", seen: "1 hr ago", reach: "Medium", color: "indigo", initials: "L" },
  { brand: "Monday.com", domain: "monday.com", channel: "Meta · Sponsored", format: "Carousel", headline: "Make work flow with monday.com", detail: "Bring your teams and tools together.", seen: "3 hrs ago", reach: "Medium", color: "orange", initials: "M" },
];

const landings = [
  { brand: "Notion", title: "Meet your AI workspace", url: "notion.so/product/ai", change: "New AI-led hero and demo", date: "Today, 10:24 AM", type: "Messaging" },
  { brand: "Linear", title: "Purpose-built for product teams", url: "linear.app/teams", change: "New customer proof section", date: "Today, 8:51 AM", type: "Content" },
  { brand: "ClickUp", title: "The everything app for work", url: "clickup.com/teams", change: "CTA and annual offer updated", date: "Yesterday", type: "Offer" },
];

const channelShare = [
  { name: "Paid search", percent: 38, amount: "482 ads", color: "bg-emerald-400" },
  { name: "Paid social", percent: 31, amount: "391 ads", color: "bg-blue-400" },
  { name: "Display", percent: 19, amount: "246 ads", color: "bg-violet-400" },
  { name: "Video", percent: 12, amount: "152 ads", color: "bg-amber-400" },
];

const accent: Record<string, string> = {
  violet: "bg-violet-500/15 text-violet-300", rose: "bg-rose-500/15 text-rose-300",
  indigo: "bg-indigo-500/15 text-indigo-300", orange: "bg-orange-500/15 text-orange-300",
};

export default function AdsLandingPagesPage() {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("Last 30 days");
  const [channel, setChannel] = useState("All channels");
  const [saved, setSaved] = useState<string[]>([]);
  const filteredAds = useMemo(() => ads.filter((ad) => `${ad.brand} ${ad.channel} ${ad.headline} ${ad.format}`.toLowerCase().includes(query.toLowerCase()) && (channel === "All channels" || ad.channel.toLowerCase().includes(channel.toLowerCase()))), [query, channel]);
  const toggleSaved = (brand: string) => setSaved((items) => items.includes(brand) ? items.filter((item) => item !== brand) : [...items, brand]);

  return (
    <div className="min-h-screen bg-[#020603] text-white">
      <header className="sticky top-0 z-10 flex h-[66px] items-center justify-between border-b border-emerald-950/80 bg-[#020603]/95 px-6 backdrop-blur-xl lg:px-9">
        <div className="flex items-center gap-2 text-xs text-slate-500"><span>Marketing Intelligence</span><span>/</span><span className="text-slate-200">Ads &amp; Landing Pages</span></div>
        <div className="flex items-center gap-3"><span className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1.5 text-[10px] text-emerald-300 sm:flex"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"/>Monitoring active</span><button aria-label="Notifications" className="relative rounded-lg border border-white/[0.08] p-2 text-slate-400 hover:text-white"><Bell size={15}/><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400"/></button><div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-700 text-[10px] font-bold text-[#04100a]">AA</div></div>
      </header>

      <main className="mx-auto max-w-[1450px] space-y-6 px-5 py-8 lg:px-9 lg:py-9">
        <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.18em] text-emerald-400"><Megaphone size={13}/> Marketing Intelligence <span className="text-slate-700">/</span> Ad monitoring</div><h1 className="text-3xl font-bold tracking-tight text-white sm:text-[38px]">Ads &amp; Landing Pages</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">See how competitors attract and convert customers. Track paid campaigns, creative changes, and the landing pages behind them.</p></div><div className="flex flex-wrap gap-2"><button onClick={()=>setPeriod(period === "Last 30 days" ? "Last 90 days" : "Last 30 days")} className="flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.025] px-3.5 py-2.5 text-xs text-slate-300 hover:border-white/20">{period}<ChevronDown size={14}/></button><button onClick={()=>setChannel(channel === "All channels" ? "Google" : "All channels")} className="flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.025] px-3.5 py-2.5 text-xs text-slate-300 hover:border-white/20"><Filter size={13}/>{channel}</button></div></section>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Metric icon={Megaphone} label="Ads detected" value="1,271" delta="↑ 12.8%" caption="Across 126 competitors" tone="emerald"/>
          <Metric icon={LayoutTemplate} label="Landing pages tracked" value="384" delta="↑ 26 new" caption="Pages monitored this month" tone="blue"/>
          <Metric icon={MousePointerClick} label="New creatives" value="86" delta="↑ 18.2%" caption="First seen in this period" tone="violet"/>
          <Metric icon={Activity} label="Active advertisers" value="93" delta="↑ 7" caption="Competitors running campaigns" tone="amber"/>
        </section>

        <section className="grid gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.75fr)]">
          <div className="rounded-xl border border-white/[0.075] bg-[#080d0a] p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="text-sm font-semibold text-white">Paid activity over time</div><p className="mt-1 text-xs text-slate-500">Newly detected competitor ads, indexed by week</p></div><div className="flex items-center gap-2 text-[10px] text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-400"/>New ads</div></div><div className="mt-6 grid h-[210px] grid-cols-8 items-end gap-3 border-b border-white/[0.07] px-2 pb-0">{[{d:"Nov 25",v:38},{d:"Dec 02",v:52},{d:"Dec 09",v:43},{d:"Dec 16",v:69},{d:"Dec 23",v:60},{d:"Dec 30",v:81},{d:"Jan 06",v:73},{d:"Jan 13",v:94}].map((p,i)=><div key={p.d} className="flex h-full flex-col items-center justify-end gap-2"><div className={`w-full max-w-12 rounded-t-md transition hover:brightness-125 ${i===7?"bg-emerald-400":"bg-emerald-500/45"}`} style={{height:`${p.v}%`}} title={`${p.v} newly detected ads`}/><span className="translate-y-5 whitespace-nowrap text-[9px] text-slate-600">{p.d}</span></div>)}</div><div className="mt-8 flex items-center gap-2 rounded-lg border border-emerald-500/15 bg-emerald-500/[0.04] px-3.5 py-3 text-[11px] text-slate-400"><TrendingUp size={14} className="shrink-0 text-emerald-400"/><span><strong className="font-medium text-emerald-300">Ad volume is rising.</strong> Competitors launched 18% more new creatives than the prior period.</span></div></div>
          <div className="rounded-xl border border-white/[0.075] bg-[#080d0a] p-5 sm:p-6"><div className="flex items-center justify-between"><div><div className="text-sm font-semibold text-white">Channel mix</div><p className="mt-1 text-xs text-slate-500">Observed paid placements</p></div><Globe2 size={15} className="text-slate-600"/></div><div className="mt-6 flex h-2 overflow-hidden rounded-full bg-white/[0.06]">{channelShare.map((x)=><span key={x.name} className={x.color} style={{width:`${x.percent}%`}}/>)}</div><div className="mt-5 space-y-4">{channelShare.map((item)=><div key={item.name}><div className="flex items-center justify-between text-[11px]"><span className="flex items-center gap-2 text-slate-300"><i className={`h-2 w-2 rounded-full ${item.color}`}/>{item.name}</span><span className="text-slate-500">{item.amount}</span></div><div className="mt-2 h-1 rounded-full bg-white/[0.05]"><div className={`h-full rounded-full ${item.color}`} style={{width:`${item.percent}%`}}/></div></div>)}</div></div>
        </section>

        <section className="overflow-hidden rounded-xl border border-white/[0.075] bg-[#080d0a]"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4 sm:px-6"><div><div className="text-sm font-semibold text-white">Recently detected ads</div><p className="mt-1 text-xs text-slate-500">Review competitor messaging and creative formats</p></div><label className="flex h-8 items-center gap-2 rounded-md border border-white/[0.08] bg-black/20 px-2.5"><Search size={13} className="text-slate-500"/><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search ads or brands" className="w-36 bg-transparent text-[11px] text-slate-200 outline-none placeholder:text-slate-600"/></label></div><div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">{filteredAds.map((ad)=><article key={ad.brand} className="overflow-hidden rounded-lg border border-white/[0.07] bg-[#0a100c] transition hover:border-emerald-500/25"><div className="flex items-center justify-between border-b border-white/[0.05] px-3.5 py-3"><div className="flex items-center gap-2.5"><span className={`grid h-8 w-8 place-items-center rounded-lg text-xs font-semibold ${accent[ad.color]}`}>{ad.initials}</span><div><div className="text-[11px] font-medium text-slate-200">{ad.brand}</div><div className="mt-0.5 text-[9px] text-slate-600">{ad.domain}</div></div></div><button aria-label={`${saved.includes(ad.brand)?"Unsave":"Save"} ${ad.brand} ad`} onClick={()=>toggleSaved(ad.brand)} className={`rounded p-1 text-[10px] ${saved.includes(ad.brand)?"text-emerald-400":"text-slate-600 hover:text-slate-300"}`}>{saved.includes(ad.brand)?"Saved":"Save"}</button></div><div className="p-3.5"><div className="flex items-center justify-between gap-2"><span className="rounded border border-white/[0.07] px-1.5 py-1 text-[9px] text-slate-500">{ad.channel}</span><span className="flex items-center gap-1 text-[9px] text-slate-600">{ad.format === "Video"?<Video size={10}/>:<Eye size={10}/>} {ad.format}</span></div><div className="mt-3 rounded-md border border-white/[0.06] bg-[#060a07] p-3"><div className="text-[12px] font-medium leading-5 text-slate-200">{ad.headline}</div><p className="mt-1.5 line-clamp-2 text-[10px] leading-4 text-slate-500">{ad.detail}</p><div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-2 text-[9px] text-slate-600"><span>{ad.seen}</span><span className="flex items-center gap-1"><span className={`h-1.5 w-1.5 rounded-full ${ad.reach==="High"?"bg-emerald-400":"bg-amber-400"}`}/>{ad.reach} visibility</span></div></div></div></article>)}</div>{filteredAds.length===0&&<div className="py-10 text-center text-xs text-slate-500">No ads match your search or channel filter.</div>}<button className="flex w-full items-center justify-center gap-2 border-t border-white/[0.06] py-3.5 text-[11px] text-slate-400 hover:text-emerald-300">View all detected ads <ArrowRight size={13}/></button></section>

        <section className="overflow-hidden rounded-xl border border-white/[0.075] bg-[#080d0a]"><div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4 sm:px-6"><div><div className="text-sm font-semibold text-white">Landing page changes</div><p className="mt-1 text-xs text-slate-500">Recently updated competitor pages and what changed</p></div><button className="flex items-center gap-1.5 text-[10px] text-emerald-300 hover:text-emerald-200">Open page monitor <ExternalLink size={12}/></button></div><div className="divide-y divide-white/[0.05]">{landings.map((page)=><div key={page.url} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6"><div className="flex min-w-[230px] items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-500/10 bg-emerald-500/[0.06] text-emerald-300"><LayoutTemplate size={15}/></div><div><div className="text-[11px] font-medium text-slate-200">{page.title}</div><div className="mt-1 text-[10px] text-slate-600">{page.brand} · {page.url}</div></div></div><div className="flex flex-1 items-center gap-2 text-[10px] text-slate-400 sm:min-w-[180px]"><BadgePercent size={13} className="text-emerald-500"/>{page.change}</div><span className="rounded border border-white/[0.07] px-2 py-1 text-[9px] text-slate-500">{page.type}</span><span className="w-28 text-right text-[9px] text-slate-600">{page.date}</span></div>)}</div></section>

        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 text-[10px] text-slate-600"><span className="flex items-center gap-1.5"><Activity size={12}/>Monitoring public advertising and landing pages across tracked competitors</span><span>Last updated 8 minutes ago</span></div>
      </main>
    </div>
  );
}

function Metric({ icon: Icon, label, value, delta, caption, tone }: { icon: LucideIcon; label: string; value: string; delta: string; caption: string; tone: string }) {
  const style: Record<string,string> = { emerald:"bg-emerald-400/10 text-emerald-300", blue:"bg-blue-400/10 text-blue-300", violet:"bg-violet-400/10 text-violet-300", amber:"bg-amber-400/10 text-amber-300" };
  return <div className="rounded-xl border border-white/[0.075] bg-[#080d0a] p-4 sm:p-5"><div className="flex items-start justify-between"><div><div className="text-[11px] text-slate-500">{label}</div><div className="mt-2 text-[26px] font-semibold tracking-tight text-white">{value}</div></div><span className={`rounded-lg p-2 ${style[tone]}`}><Icon size={16}/></span></div><div className="mt-3 flex items-center justify-between gap-2"><span className="text-[10px] text-slate-500">{caption}</span><span className="flex items-center gap-0.5 text-[10px] font-medium text-emerald-400">{tone==="amber"?<ArrowUpRight size={12}/>:<ArrowUpRight size={12}/>} {delta.replace("↑ ","")}</span></div></div>;
}
