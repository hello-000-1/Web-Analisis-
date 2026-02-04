
export interface SiteAnalysis {
  title: string;
  description: string;
  scores: {
    performance: number;
    seo: number;
    accessibility: number;
    ux: number;
    security: number;
  };
  techStack: string[];
  keyFeatures: string[];
  summary: string;
  colors: string[];
  competitors: string[];
  suggestions: string[];
  groundingSources: Array<{
    title: string;
    uri: string;
  }>;
}

export enum AppStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}
