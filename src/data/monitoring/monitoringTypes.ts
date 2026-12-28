
export type ChangeCategory =
  | "Content Change"
  | "New Page"
  | "Removed Page"
  | "Pricing Change"
  | "Job Change"
  | "Technology Change"
  | "Contact Change"
  | "Technical Issue"
  | "Performance";

export type ChangeSeverity = "High" | "Medium" | "Low";

export type ChangeStatus = "New" | "Reviewed" | "Resolved";

export interface MonitoringActivity {
  id: number;
  website: string;
  title: string;
  description: string;
  type: ChangeCategory;
  severity: ChangeSeverity;
  date: string;

  sourceUrl: string;
  confidence: number;
  status: ChangeStatus;

  before?: string;
  after?: string;
}

export interface Watchlist {
  id: number;
  domain: string;
  urls: number;
  schedule: "Daily" | "Weekly";
  status: "Active" | "Paused";
  lastChecked: string;
  urlList?: string[];

  // Alert configuration
  alertSeverityThreshold?: "High" | "Medium" | "Low";

  // Quiet hours configuration
  quietHoursEnabled?: boolean;
  quietHoursStart?: string;
  quietHoursEnd?: string;

  // Crawling configuration
  maxPagesPerScan?: number;
}


export type PricingChangeType =
  | "Price Increase"
  | "Price Decrease"
  | "New Offer"
  | "Offer Removed"
  | "Pricing Copy Updated";

export type PricingChangeStatus =
  | "New"
  | "Reviewed"
  | "Resolved";

export interface PricingActivity {
  id: number;
  website: string;
  productName: string;
  description: string;
  changeType: PricingChangeType;
  previousPrice?: number;
  currentPrice?: number;
  currency: string;
  billingPeriod?: string;
  previousOffer?: string;
  currentOffer?: string;
  previousCopy?: string;
  currentCopy?: string;
  date: string;
  sourceUrl: string;
  confidence: number;
  status: PricingChangeStatus;
}

export type NewPageCategory =
  | "Product"
  | "Service"
  | "Blog"
  | "Landing Page"
  | "Careers"
  | "Other";

export interface NewPageActivity {
  id: number;
  pageTitle: string;
  website: string;
  pageUrl: string;
  description: string;
  category: NewPageCategory;
  date: string;
  confidence: number;
  status: ChangeStatus;
}

export type RemovedPageCategory =
  | "Product"
  | "Service"
  | "Blog"
  | "Landing Page"
  | "Careers"
  | "Other";

export interface RemovedPageActivity {
  id: number;
  pageTitle: string;
  website: string;
  pageUrl: string;
  description: string;
  category: RemovedPageCategory;
  lastSeen: string;
  date: string;
  confidence: number;
  status: ChangeStatus;
}


export type JobChangeType =
  | "New Job"
  | "Job Removed"
  | "Job Updated";

export type JobDepartment =
  | "Engineering"
  | "Marketing"
  | "Sales"
  | "Design"
  | "Operations"
  | "Human Resources"
  | "Other";

export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Internship"
  | "Freelance";

export interface JobActivity {
  id: number;
  jobTitle: string;
  website: string;
  department: JobDepartment;
  location: string;
  employmentType: EmploymentType;
  changeType: JobChangeType;
  description: string;
  jobUrl: string;
  date: string;
  confidence: number;
  status: ChangeStatus;
}
export type TechChangeType =
  | "Technology Added"
  | "Technology Removed"
  | "Technology Updated";

export type TechCategory =
  | "Frontend Framework"
  | "Backend Framework"
  | "Programming Language"
  | "Database"
  | "CMS"
  | "Analytics"
  | "Marketing & Tracking"
  | "Hosting & Infrastructure"
  | "Security"
  | "Other";

export interface TechChangeActivity {
  id: number;
  technology: string;
  website: string;
  category: TechCategory;
  changeType: TechChangeType;
  previousVersion?: string;
  currentVersion?: string;
  description: string;
  date: string;
  confidence: number;
  sourceUrl: string;
  status: ChangeStatus;
}