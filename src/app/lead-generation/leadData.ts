export type LeadType = "TECH" | "OPPORTUNITY";
export type Confidence = "HIGH" | "MEDIUM" | "LOW";
export type CrmProvider = "HubSpot" | "Salesforce" | "Pipedrive";
export type CrmStatus = "Not Pushed" | "Queued" | "Synced";

export interface Lead {
  id: string;
  company: string;
  domain: string;
  countrySignal: string;
  type: LeadType;
  signalCode: string;
  issue: string;
  evidence: string;
  contactRoute: string;
  pitch: string;
  fitScore: number;
  confidence: Confidence; 
  lastSeen: string;
  listName: string;
  owner: string;
  notes: string;
}

export const INITIAL_LISTS = ["Q1 Agency Outreach", "SEO Audits", "Stack Upgrades"];

export const LEADS: Lead[] = [
  {
    id: "LD-901",
    company: "Kerala Roasters",
    domain: "kerala-roasters.in",
    countrySignal: "IN",
    type: "TECH",
    signalCode: "MISSING_REVIEW_WIDGET",
    issue: "Shopify without review widget",
    evidence: "Shopify storefront detected; no Judge.me, Yotpo, or Trustpilot script in DOM",
    contactRoute: "/pages/contact",
    pitch: "Social Proof & Review Integration",
    fitScore: 92,
    confidence: "HIGH",
    lastSeen: "2026-12-18",
    listName: "Q1 Agency Outreach",
    owner: "Unassigned",
    notes: "Highlight 4.8★ local buyer trust angle.",
  },
  {
    id: "LD-902",
    company: "BuildCraft Exports",
    domain: "buildcraft-export.com",
    countrySignal: "IN",
    type: "OPPORTUNITY",
    signalCode: "MISSING_META_SLOW_LCP",
    issue: "Missing meta descriptions & slow LCP",
    evidence: "14 indexable pages missing meta descriptions; lab LCP 4.6s",
    contactRoute: "/contact-us",
    pitch: "Technical SEO & Speed Optimization",
    fitScore: 88,
    confidence: "HIGH",
    lastSeen: "2026-12-20",
    listName: "SEO Audits",
    owner: "Unassigned",
    notes: "Attach before/after Lighthouse snapshot.",
  },
  {
    id: "LD-903",
    company: "MediSync Clinic",
    domain: "medisync-clinic.org",
    countrySignal: "IN",
    type: "TECH",
    signalCode: "MISSING_GA4_GTM",
    issue: "WordPress without GA4/GTM container",
    evidence: "WP 6.1 signature detected; no Google Analytics or Tag Manager container",
    contactRoute: "/appointments",
    pitch: "Analytics Setup & Stack Modernization",
    fitScore: 81,
    confidence: "MEDIUM",
    lastSeen: "2026-12-15",
    listName: "Stack Upgrades",
    owner: "Unassigned",
    notes: "Confirm appointment booking funnel first.",
  },
  {
    id: "LD-904",
    company: "Nordic Pack",
    domain: "nordic-pack.io",
    countrySignal: "DE",
    type: "OPPORTUNITY",
    signalCode: "BROKEN_CANONICALS_404",
    issue: "Broken canonicals & 404 pricing links",
    evidence: "3 internal 404s from /pricing; self-referencing canonicals absent",
    contactRoute: "/company/contact",
    pitch: "Crawl Hygiene & Conversion Audit",
    fitScore: 85,
    confidence: "HIGH",
    lastSeen: "2026-12-21",
    listName: "SEO Audits",
    owner: "Unassigned",
    notes: "Lead with /pricing revenue leak.",
  },
];
