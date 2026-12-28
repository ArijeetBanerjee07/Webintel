
import type { NewPageActivity } from "./monitoringTypes";

export const newPagesMockData: NewPageActivity[] = [
  {
    id: 1,
    pageTitle: "AI-Powered Marketing Automation",
    website: "competitor-a.com",
    pageUrl: "https://competitor-a.com/products/marketing-automation",
    description:
      "A newly published product page introducing AI-powered marketing automation features.",
    category: "Product",
    date: "10 minutes ago",
    confidence: 98,
    status: "New",
  },
  {
    id: 2,
    pageTitle: "Enterprise Cloud Consulting",
    website: "competitor-b.com",
    pageUrl: "https://competitor-b.com/services/cloud-consulting",
    description:
      "A new service page describing enterprise cloud migration and consulting services.",
    category: "Service",
    date: "35 minutes ago",
    confidence: 96,
    status: "New",
  },
  {
    id: 3,
    pageTitle: "Top Digital Marketing Trends for 2027",
    website: "competitor-a.com",
    pageUrl: "https://competitor-a.com/blog/digital-marketing-trends-2027",
    description:
      "A newly discovered blog article discussing upcoming digital marketing trends.",
    category: "Blog",
    date: "2 hours ago",
    confidence: 94,
    status: "Reviewed",
  },
  {
    id: 4,
    pageTitle: "Black Friday Special Offers",
    website: "competitor-c.com",
    pageUrl: "https://competitor-c.com/offers/black-friday",
    description:
      "A new promotional landing page advertising seasonal discounts and special offers.",
    category: "Landing Page",
    date: "5 hours ago",
    confidence: 97,
    status: "New",
  },
  {
    id: 5,
    pageTitle: "Senior React Developer - Careers",
    website: "competitor-b.com",
    pageUrl: "https://competitor-b.com/careers/senior-react-developer",
    description:
      "A newly published recruitment page for a senior frontend development position.",
    category: "Careers",
    date: "1 day ago",
    confidence: 92,
    status: "Resolved",
  },
  {
    id: 6,
    pageTitle: "Customer Success Stories",
    website: "competitor-c.com",
    pageUrl: "https://competitor-c.com/customer-stories",
    description:
      "A newly discovered page showcasing customer case studies and success stories.",
    category: "Other",
    date: "2 days ago",
    confidence: 89,
    status: "Reviewed",
  },
  {
    id: 7,
    pageTitle: "AI Analytics Platform",
    website: "competitor-a.com",
    pageUrl: "https://competitor-a.com/products/ai-analytics",
    description:
      "A new product page highlighting AI-based analytics and reporting capabilities.",
    category: "Product",
    date: "3 days ago",
    confidence: 95,
    status: "New",
  },
  {
    id: 8,
    pageTitle: "Managed IT Support Services",
    website: "competitor-b.com",
    pageUrl: "https://competitor-b.com/services/managed-it-support",
    description:
      "A newly added service page outlining managed IT support packages.",
    category: "Service",
    date: "4 days ago",
    confidence: 91,
    status: "Reviewed",
  },
];