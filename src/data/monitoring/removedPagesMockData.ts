
import type { RemovedPageActivity } from "./monitoringTypes";

export const removedPagesMockData: RemovedPageActivity[] = [
  {
    id: 1,
    pageTitle: "Enterprise SEO Services",
    website: "competitor-a.com",
    pageUrl: "https://competitor-a.com/services/enterprise-seo",
    description:
      "The enterprise SEO service page is no longer accessible on the competitor website.",
    category: "Service",
    lastSeen: "2 days ago",
    date: "15 minutes ago",
    confidence: 98,
    status: "New",
  },
  {
    id: 2,
    pageTitle: "AI Content Generator",
    website: "competitor-b.com",
    pageUrl: "https://competitor-b.com/products/ai-content-generator",
    description:
      "A previously available product page appears to have been removed.",
    category: "Product",
    lastSeen: "5 days ago",
    date: "45 minutes ago",
    confidence: 96,
    status: "New",
  },
  {
    id: 3,
    pageTitle: "Digital Marketing Trends 2026",
    website: "competitor-a.com",
    pageUrl: "https://competitor-a.com/blog/marketing-trends-2026",
    description:
      "This blog article was previously indexed but is no longer detected.",
    category: "Blog",
    lastSeen: "1 week ago",
    date: "3 hours ago",
    confidence: 94,
    status: "Reviewed",
  },
  {
    id: 4,
    pageTitle: "Summer Sale Campaign",
    website: "competitor-c.com",
    pageUrl: "https://competitor-c.com/campaigns/summer-sale",
    description:
      "A seasonal promotional landing page is no longer available.",
    category: "Landing Page",
    lastSeen: "3 weeks ago",
    date: "6 hours ago",
    confidence: 97,
    status: "New",
  },
  {
    id: 5,
    pageTitle: "Frontend Developer - Careers",
    website: "competitor-b.com",
    pageUrl: "https://competitor-b.com/careers/frontend-developer",
    description:
      "A previously published frontend developer job listing is no longer available.",
    category: "Careers",
    lastSeen: "4 days ago",
    date: "1 day ago",
    confidence: 92,
    status: "Resolved",
  },
  {
    id: 6,
    pageTitle: "Customer Support Documentation",
    website: "competitor-c.com",
    pageUrl: "https://competitor-c.com/resources/customer-support",
    description:
      "A resource page previously available on the website could not be found.",
    category: "Other",
    lastSeen: "2 weeks ago",
    date: "2 days ago",
    confidence: 89,
    status: "Reviewed",
  },
  {
    id: 7,
    pageTitle: "Cloud Migration Solutions",
    website: "competitor-a.com",
    pageUrl: "https://competitor-a.com/services/cloud-migration",
    description:
      "A cloud migration service page has disappeared from the monitored website.",
    category: "Service",
    lastSeen: "6 days ago",
    date: "3 days ago",
    confidence: 95,
    status: "New",
  },
  {
    id: 8,
    pageTitle: "Product Comparison Guide",
    website: "competitor-b.com",
    pageUrl: "https://competitor-b.com/resources/product-comparison",
    description:
      "A product comparison resource page is no longer detected.",
    category: "Other",
    lastSeen: "10 days ago",
    date: "4 days ago",
    confidence: 91,
    status: "Reviewed",
  },
];
