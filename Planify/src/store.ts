import { BusinessPlan, ArchivedIdea } from './types';

const STORAGE_KEY = 'planify_data';

interface AppData {
  plans: BusinessPlan[];
  ideas: ArchivedIdea[];
}

const getStoredData = (): AppData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading data:', error);
  }
  return { plans: [], ideas: [] };
};

const saveData = (data: AppData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

export const store = {
  getPlans: (): BusinessPlan[] => {
    return getStoredData().plans;
  },

  getPlan: (id: string): BusinessPlan | undefined => {
    const data = getStoredData();
    return data.plans.find((p) => p.id === id);
  },

  createPlan: (title: string = 'Untitled Business Plan'): BusinessPlan => {
    const data = getStoredData();
    const newPlan: BusinessPlan = {
      id: crypto.randomUUID(),
      title,
      status: 'draft',
      progress: 0,
      lastEditedSection: 'ideaOverview',
      ideaOverview: {},
      problem: {},
      solution: {},
      targetMarket: {},
      usp: {},
      businessModel: {},
      marketingStrategy: {},
      operationsPlan: {},
      financials: {},
      teamResources: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    data.plans.push(newPlan);
    saveData(data);
    return newPlan;
  },

  updatePlan: (id: string, updates: Partial<BusinessPlan>): void => {
    const data = getStoredData();
    const index = data.plans.findIndex((p) => p.id === id);
    if (index !== -1) {
      data.plans[index] = {
        ...data.plans[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      saveData(data);
    }
  },

  deletePlan: (id: string): void => {
    const data = getStoredData();
    data.plans = data.plans.filter((p) => p.id !== id);
    saveData(data);
  },

  getIdeas: (): ArchivedIdea[] => {
    return getStoredData().ideas;
  },

  createIdea: (title: string, description: string, tags: string[] = []): ArchivedIdea => {
    const data = getStoredData();
    const newIdea: ArchivedIdea = {
      id: crypto.randomUUID(),
      title,
      description,
      tags,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    data.ideas.push(newIdea);
    saveData(data);
    return newIdea;
  },

  updateIdea: (id: string, updates: Partial<ArchivedIdea>): void => {
    const data = getStoredData();
    const index = data.ideas.findIndex((i) => i.id === id);
    if (index !== -1) {
      data.ideas[index] = {
        ...data.ideas[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      saveData(data);
    }
  },

  deleteIdea: (id: string): void => {
    const data = getStoredData();
    data.ideas = data.ideas.filter((i) => i.id !== id);
    saveData(data);
  },

  convertIdeaToPlan: (ideaId: string): BusinessPlan | undefined => {
    const data = getStoredData();
    const idea = data.ideas.find((i) => i.id === ideaId);
    if (!idea) return undefined;

    const newPlan = {
      id: crypto.randomUUID(),
      title: idea.title,
      status: 'draft' as const,
      progress: 0,
      lastEditedSection: 'ideaOverview' as const,
      ideaOverview: {
        title: idea.title,
        elevatorPitch: idea.description,
      },
      problem: {},
      solution: {},
      targetMarket: {},
      usp: {},
      businessModel: {},
      marketingStrategy: {},
      operationsPlan: {},
      financials: {},
      teamResources: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    data.plans.push(newPlan);

    const ideaIndex = data.ideas.findIndex((i) => i.id === ideaId);
    if (ideaIndex !== -1) {
      data.ideas[ideaIndex].convertedToPlanId = newPlan.id;
    }

    saveData(data);
    return newPlan;
  },
};
