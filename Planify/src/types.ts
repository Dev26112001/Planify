export interface BusinessPlan {
  id: string;
  title: string;
  status: 'draft' | 'completed' | 'archived';
  progress: number;
  lastEditedSection: string;
  ideaOverview: {
    title?: string;
    elevatorPitch?: string;
    vision?: string;
  };
  problem: {
    problemStatement?: string;
    painPoints?: string[];
  };
  solution: {
    description?: string;
    uniqueApproach?: string;
    keyFeatures?: string[];
  };
  targetMarket: {
    customerSegments?: string[];
    marketSize?: string;
    demographics?: string;
  };
  usp: {
    uniqueSellingProposition?: string;
    competitiveAdvantages?: string[];
  };
  businessModel: {
    revenueStreams?: string[];
    pricing?: string;
    costStructure?: string;
  };
  marketingStrategy: {
    channels?: string[];
    customerAcquisition?: string;
    branding?: string;
  };
  operationsPlan: {
    keyActivities?: string[];
    resources?: string[];
    partnerships?: string[];
  };
  financials: {
    revenueProjections?: { month: string; revenue: number; expenses: number }[];
    breakEven?: string;
    fundingNeeded?: string;
  };
  teamResources: {
    teamMembers?: { name: string; role: string }[];
    advisors?: string[];
    keyHires?: string[];
  };
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface ArchivedIdea {
  id: string;
  title: string;
  description: string;
  tags: string[];
  convertedToPlanId?: string;
  createdAt: string;
  updatedAt: string;
}

export type SectionKey =
  | 'ideaOverview'
  | 'problem'
  | 'solution'
  | 'targetMarket'
  | 'usp'
  | 'businessModel'
  | 'marketingStrategy'
  | 'operationsPlan'
  | 'financials'
  | 'teamResources';
