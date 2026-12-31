export type ContentCategory = 'Documentation' | 'Landing Page' | 'Guide' | 'Blog';
export type ContentStatus = 'Top Performer' | 'Growing' | 'Needs Refresh';

export interface ContentOverviewMetrics {
  totalIndexedPages: number;
  monthlyOrganicContentVisits: number;
  organicContentChange: number;
  avgWordCount: number;
  totalBlogPosts: number;
  publishingVelocityPerMonth: number;
}

export interface ContentExplorerItem {
  url: string;
  title: string;
  category: ContentCategory;
  wordCount: number;
  readingTimeMin: number;
  monthlyVisits: number;
  visitsChange: number;
  rankingKeywords: number;
  status: ContentStatus;
  topic?: string;
  primaryHeading?: string;
  cadence?: string;
  ctaPath?: string;
  competitorGap?: string;
}

export interface BlogPostItem {
  slug: string;
  title: string;
  tag: 'Engineering' | 'Product' | 'Fintech Trends' | 'Case Study';
  publishedDate: string;
  authorTeam: string;
  wordCount: number;
  monthlyViews: number;
  avgReadTimeSec: number;
  conversionAssists: number;
}

export interface TopicClusterItem {
  id: string;
  clusterName: string;
  pillarUrl: string;
  supportingPages: number;
  monthlyTraffic: number;
  shareOfVoice: number;
  topKeyword: string;
  difficulty: number;
}

export interface PublishingCadencePoint {
  month: string;
  blogsPublished: number;
  docsUpdated: number;
  guidesShipped: number;
  organicTrafficLiftPct: number;
}

export interface ContentIdeaItem {
  id: string;
  suggestedTitle: string;
  targetKeyword: string;
  recommendedFormat: ContentCategory;
  monthlySearchVol: number;
  keywordDifficulty: number;
  competitorCoverage: string;
  priority: 'High' | 'Medium';
}

export interface ExtendedContentData {
  domain: string;
  lastUpdated: string;
  overview: ContentOverviewMetrics;
  explorerItems: ContentExplorerItem[];
  blogPosts: BlogPostItem[];
  topicClusters: TopicClusterItem[];
  publishingCadence: PublishingCadencePoint[];
  contentIdeas: ContentIdeaItem[];
}