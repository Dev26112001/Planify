import { SectionKey } from '../../types';
import { IdeaOverviewForm } from './IdeaOverviewForm';
import { ProblemForm } from './ProblemForm';
import { SolutionForm } from './SolutionForm';
import { TargetMarketForm } from './TargetMarketForm';
import { USPForm } from './USPForm';
import { BusinessModelForm } from './BusinessModelForm';
import { MarketingStrategyForm } from './MarketingStrategyForm';
import { OperationsPlanForm } from './OperationsPlanForm';
import { FinancialsForm } from './FinancialsForm';
import { TeamResourcesForm } from './TeamResourcesForm';

interface SectionFormProps {
  sectionKey: SectionKey;
  data: any;
  onChange: (data: any) => void;
}

export function SectionForm({ sectionKey, data, onChange }: SectionFormProps) {
  switch (sectionKey) {
    case 'ideaOverview':
      return <IdeaOverviewForm data={data} onChange={onChange} />;
    case 'problem':
      return <ProblemForm data={data} onChange={onChange} />;
    case 'solution':
      return <SolutionForm data={data} onChange={onChange} />;
    case 'targetMarket':
      return <TargetMarketForm data={data} onChange={onChange} />;
    case 'usp':
      return <USPForm data={data} onChange={onChange} />;
    case 'businessModel':
      return <BusinessModelForm data={data} onChange={onChange} />;
    case 'marketingStrategy':
      return <MarketingStrategyForm data={data} onChange={onChange} />;
    case 'operationsPlan':
      return <OperationsPlanForm data={data} onChange={onChange} />;
    case 'financials':
      return <FinancialsForm data={data} onChange={onChange} />;
    case 'teamResources':
      return <TeamResourcesForm data={data} onChange={onChange} />;
    default:
      return <div>Section not found</div>;
  }
}
