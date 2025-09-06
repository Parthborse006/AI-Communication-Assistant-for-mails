
export enum Sentiment {
  Positive = 'Positive',
  Negative = 'Negative',
  Neutral = 'Neutral',
}

export enum Priority {
  Urgent = 'Urgent',
  Normal = 'Normal',
}

export interface Email {
  id: string;
  sender: string;
  subject: string;
  body: string;
  receivedAt: string; // ISO 8601 string
  sentiment: Sentiment;
  priority: Priority;
  status: 'Pending' | 'Resolved';
  extractedInfo: {
    contact?: string;
    request?: string;
    keywords?: string[];
  };
  draftResponse: string;
}

export interface AnalyticsData {
  totalEmails: number;
  resolvedCount: number;
  pendingCount: number;
  sentimentDistribution: { name: Sentiment; value: number }[];
  priorityBreakdown: { name: Priority; value: number }[];
  trafficLast7Days: { day: string; emails: number }[];
}

export interface CommunicationData {
    emails: Email[];
    analytics: AnalyticsData;
}
