
export type TechnologyCategory =
  | "CMS"
  | "E-commerce"
  | "Analytics"
  | "Tag Manager"
  | "Advertising"
  | "Framework"
  | "Hosting & CDN"
  | "Library";

export interface TechnologyDetection {
  id: string;
  name: string;
  category: TechnologyCategory;
  description: string;
  evidence: string[];
  firstDetected: string;
  lastSeen: string;
  confidence: "High" | "Medium" | "Low";
}

export interface TechnologyDomain {
  id: string;
  domain: string;
  lastScanned: string;
  technologies: TechnologyDetection[];
}

export interface TechnologyChange {
  id: string;
  domain: string;
  technologyName: string;
  category: TechnologyCategory;
  changeType: "Added" | "Removed" | "Updated";
  evidence: string[];
  detectedAt: string;
}

export interface TechnologyLead {
  id: string;
  domain: string;
  platform: string;
  missingTechnology: string;
  opportunity: string;
  lastAnalyzed: string;
}
