
import type {
  TechnologyDomain,
  TechnologyChange,
  TechnologyLead,
} from "./technologyTypes";

// Websites available in the Technology Intelligence section
export const technologyDomains: TechnologyDomain[] = [
  {
    id: "1",
    domain: "stampora.com",
    lastScanned: "Nov 30, 2026",
    technologies: [
      {
        id: "tech-1",
        name: "Shopify",
        category: "E-commerce",
        description: "E-commerce platform",
        evidence: ["Example storefront platform signal"],
        firstDetected: "Nov 20, 2026",
        lastSeen: "Nov 30, 2026",
        confidence: "High",
      },
      {
        id: "tech-2",
        name: "Google Analytics",
        category: "Analytics",
        description: "Website analytics platform",
        evidence: ["Example analytics script signal"],
        firstDetected: "Nov 20, 2026",
        lastSeen: "Nov 30, 2026",
        confidence: "High",
      },
      {
        id: "tech-3",
        name: "Google Tag Manager",
        category: "Tag Manager",
        description: "Tag management system",
        evidence: ["Example tag manager container signal"],
        firstDetected: "Nov 20, 2026",
        lastSeen: "Nov 30, 2026",
        confidence: "Medium",
      },
    ],
  },
  {
    id: "2",
    domain: "example.com",
    lastScanned: "Nov 29, 2026",
    technologies: [
      {
        id: "tech-4",
        name: "WordPress",
        category: "CMS",
        description: "Content management system",
        evidence: ["Example WordPress resource path"],
        firstDetected: "Nov 15, 2026",
        lastSeen: "Nov 29, 2026",
        confidence: "High",
      },
      {
        id: "tech-5",
        name: "Cloudflare",
        category: "Hosting & CDN",
        description: "Content delivery and security network",
        evidence: ["Example CDN response header"],
        firstDetected: "Nov 15, 2026",
        lastSeen: "Nov 29, 2026",
        confidence: "Medium",
      },
    ],
  },
  {
    id: "3",
    domain: "demostore.com",
    lastScanned: "Nov 28, 2026",
    technologies: [
      {
        id: "tech-6",
        name: "React",
        category: "Framework",
        description: "JavaScript UI library",
        evidence: ["Example React application signal"],
        firstDetected: "Nov 10, 2026",
        lastSeen: "Nov 28, 2026",
        confidence: "High",
      },
      {
        id: "tech-7",
        name: "Google Analytics",
        category: "Analytics",
        description: "Website analytics platform",
        evidence: ["Example analytics script signal"],
        firstDetected: "Nov 10, 2026",
        lastSeen: "Nov 28, 2026",
        confidence: "Medium",
      },
    ],
  },
];

// Technology changes detected during previous scans
export const technologyChanges: TechnologyChange[] = [
  {
    id: "change-1",
    domain: "stampora.com",
    technologyName: "Google Analytics",
    category: "Analytics",
    changeType: "Added",
    evidence: ["Example analytics script signal"],
    detectedAt: "Nov 30, 2026",
  },
  {
    id: "change-2",
    domain: "example.com",
    technologyName: "Cloudflare",
    category: "Hosting & CDN",
    changeType: "Added",
    evidence: ["Example CDN response header"],
    detectedAt: "Nov 29, 2026",
  },
  {
    id: "change-3",
    domain: "demostore.com",
    technologyName: "React",
    category: "Framework",
    changeType: "Updated",
    evidence: ["Example framework version signal"],
    detectedAt: "Nov 28, 2026",
  },
];

// Example technology-based lead opportunities
export const technologyLeads: TechnologyLead[] = [
  {
    id: "lead-1",
    domain: "stampora.com",
    platform: "Shopify",
    missingTechnology: "Review tool",
    opportunity: "Review tool not detected",
    lastAnalyzed: "Nov 30, 2026",
  },
  {
    id: "lead-2",
    domain: "example.com",
    platform: "WordPress",
    missingTechnology: "Plugin update signal",
    opportunity: "Potential outdated plugin signal",
    lastAnalyzed: "Nov 29, 2026",
  },
  {
    id: "lead-3",
    domain: "demostore.com",
    platform: "React",
    missingTechnology: "Analytics",
    opportunity: "Analytics tag not detected",
    lastAnalyzed: "Nov 28, 2026",
  },
];
