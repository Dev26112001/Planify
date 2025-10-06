import { BusinessPlan, SectionKey } from '../types';

export const SECTIONS: Array<{
  key: SectionKey;
  title: string;
  description: string;
}> = [
  {
    key: 'ideaOverview',
    title: 'Idea Overview',
    description: 'Define your business concept and vision',
  },
  {
    key: 'problem',
    title: 'Problem',
    description: 'What problem are you solving?',
  },
  {
    key: 'solution',
    title: 'Solution',
    description: 'How does your business solve this problem?',
  },
  {
    key: 'targetMarket',
    title: 'Target Market',
    description: 'Who are your customers?',
  },
  {
    key: 'usp',
    title: 'Unique Selling Proposition',
    description: 'What makes you different?',
  },
  {
    key: 'businessModel',
    title: 'Business Model',
    description: 'How will you make money?',
  },
  {
    key: 'marketingStrategy',
    title: 'Marketing Strategy',
    description: 'How will you reach customers?',
  },
  {
    key: 'operationsPlan',
    title: 'Operations Plan',
    description: 'How will you run the business?',
  },
  {
    key: 'financials',
    title: 'Financials',
    description: 'Revenue, expenses, and projections',
  },
  {
    key: 'teamResources',
    title: 'Team & Resources',
    description: 'Who will help you succeed?',
  },
];

export const calculateProgress = (plan: BusinessPlan): number => {
  const sectionWeights: Record<SectionKey, number> = {
    ideaOverview: 10,
    problem: 10,
    solution: 10,
    targetMarket: 10,
    usp: 10,
    businessModel: 10,
    marketingStrategy: 10,
    operationsPlan: 10,
    financials: 10,
    teamResources: 10,
  };

  let completedWeight = 0;
  let totalWeight = 0;

  SECTIONS.forEach((section) => {
    const sectionData = plan[section.key];
    const weight = sectionWeights[section.key];
    totalWeight += weight;

    if (sectionData && Object.keys(sectionData).length > 0) {
      const hasContent = Object.values(sectionData).some((value) => {
        if (Array.isArray(value)) return value.length > 0;
        if (typeof value === 'string') return value.trim().length > 0;
        if (typeof value === 'object' && value !== null) return Object.keys(value).length > 0;
        return false;
      });

      if (hasContent) {
        completedWeight += weight;
      }
    }
  });

  return Math.round((completedWeight / totalWeight) * 100);
};

export const getSectionIndex = (sectionKey: SectionKey): number => {
  return SECTIONS.findIndex((s) => s.key === sectionKey);
};

export const getNextSection = (currentKey: SectionKey): SectionKey | null => {
  const currentIndex = getSectionIndex(currentKey);
  if (currentIndex === -1 || currentIndex === SECTIONS.length - 1) return null;
  return SECTIONS[currentIndex + 1].key;
};

export const getPreviousSection = (currentKey: SectionKey): SectionKey | null => {
  const currentIndex = getSectionIndex(currentKey);
  if (currentIndex <= 0) return null;
  return SECTIONS[currentIndex - 1].key;
};
