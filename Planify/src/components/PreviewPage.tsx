import { useState, useEffect } from 'react';
import { ArrowLeft, Download, Share2 } from 'lucide-react';
import { BusinessPlan } from '../types';
import { store } from '../store';
import { FinancialChart } from './FinancialChart';

interface PreviewPageProps {
  planId: string;
  onBack: () => void;
}

export function PreviewPage({ planId, onBack }: PreviewPageProps) {
  const [plan, setPlan] = useState<BusinessPlan | null>(null);

  useEffect(() => {
    const loadedPlan = store.getPlan(planId);
    if (loadedPlan) {
      setPlan(loadedPlan);
    }
  }, [planId]);

  const handleExportPDF = () => {
    window.print();
  };

  const handleShare = () => {
    alert('Share functionality would generate a unique link to this plan. Available in Pro version.');
  };

  if (!plan) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-600">Loading plan...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 print:hidden">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            <div className="flex gap-3">
              <button
                onClick={handleShare}
                className="flex items-center px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </button>
              <button
                onClick={handleExportPDF}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-5xl">
        <div className="bg-white rounded-xl shadow-lg p-12 print:shadow-none print:p-0">
          <div className="text-center mb-12 pb-8 border-b-2 border-blue-600">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">{plan.title}</h1>
            <p className="text-slate-600">Business Plan</p>
          </div>

          {plan.ideaOverview?.elevatorPitch && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Executive Summary</h2>
              <p className="text-slate-700 leading-relaxed">{plan.ideaOverview.elevatorPitch}</p>
              {plan.ideaOverview.vision && (
                <div className="mt-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Vision</h3>
                  <p className="text-slate-700 leading-relaxed">{plan.ideaOverview.vision}</p>
                </div>
              )}
            </section>
          )}

          {plan.problem?.problemStatement && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Problem</h2>
              <p className="text-slate-700 leading-relaxed mb-4">{plan.problem.problemStatement}</p>
              {plan.problem.painPoints && plan.problem.painPoints.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Key Pain Points</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.problem.painPoints.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {plan.solution?.description && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Solution</h2>
              <p className="text-slate-700 leading-relaxed mb-4">{plan.solution.description}</p>
              {plan.solution.uniqueApproach && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Unique Approach</h3>
                  <p className="text-slate-700 leading-relaxed">{plan.solution.uniqueApproach}</p>
                </div>
              )}
              {plan.solution.keyFeatures && plan.solution.keyFeatures.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Key Features</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.solution.keyFeatures.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {plan.targetMarket?.demographics && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Target Market</h2>
              {plan.targetMarket.customerSegments && plan.targetMarket.customerSegments.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Customer Segments</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.targetMarket.customerSegments.map((segment, i) => (
                      <li key={i}>{segment}</li>
                    ))}
                  </ul>
                </div>
              )}
              {plan.targetMarket.marketSize && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Market Size</h3>
                  <p className="text-slate-700 leading-relaxed">{plan.targetMarket.marketSize}</p>
                </div>
              )}
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Demographics</h3>
                <p className="text-slate-700 leading-relaxed">{plan.targetMarket.demographics}</p>
              </div>
            </section>
          )}

          {plan.usp?.uniqueSellingProposition && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Unique Selling Proposition</h2>
              <p className="text-slate-700 leading-relaxed mb-4">{plan.usp.uniqueSellingProposition}</p>
              {plan.usp.competitiveAdvantages && plan.usp.competitiveAdvantages.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Competitive Advantages</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.usp.competitiveAdvantages.map((advantage, i) => (
                      <li key={i}>{advantage}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {plan.businessModel?.pricing && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Business Model</h2>
              {plan.businessModel.revenueStreams && plan.businessModel.revenueStreams.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Revenue Streams</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.businessModel.revenueStreams.map((stream, i) => (
                      <li key={i}>{stream}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mb-4">
                <h3 className="font-semibold text-slate-900 mb-2">Pricing</h3>
                <p className="text-slate-700 leading-relaxed">{plan.businessModel.pricing}</p>
              </div>
              {plan.businessModel.costStructure && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Cost Structure</h3>
                  <p className="text-slate-700 leading-relaxed">{plan.businessModel.costStructure}</p>
                </div>
              )}
            </section>
          )}

          {plan.marketingStrategy?.customerAcquisition && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Marketing Strategy</h2>
              {plan.marketingStrategy.channels && plan.marketingStrategy.channels.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Channels</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.marketingStrategy.channels.map((channel, i) => (
                      <li key={i}>{channel}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mb-4">
                <h3 className="font-semibold text-slate-900 mb-2">Customer Acquisition</h3>
                <p className="text-slate-700 leading-relaxed">{plan.marketingStrategy.customerAcquisition}</p>
              </div>
              {plan.marketingStrategy.branding && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Branding</h3>
                  <p className="text-slate-700 leading-relaxed">{plan.marketingStrategy.branding}</p>
                </div>
              )}
            </section>
          )}

          {(plan.operationsPlan?.keyActivities?.length || plan.operationsPlan?.resources?.length || plan.operationsPlan?.partnerships?.length) && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Operations Plan</h2>
              {plan.operationsPlan.keyActivities && plan.operationsPlan.keyActivities.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Key Activities</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.operationsPlan.keyActivities.map((activity, i) => (
                      <li key={i}>{activity}</li>
                    ))}
                  </ul>
                </div>
              )}
              {plan.operationsPlan.resources && plan.operationsPlan.resources.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Resources</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.operationsPlan.resources.map((resource, i) => (
                      <li key={i}>{resource}</li>
                    ))}
                  </ul>
                </div>
              )}
              {plan.operationsPlan.partnerships && plan.operationsPlan.partnerships.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Partnerships</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.operationsPlan.partnerships.map((partnership, i) => (
                      <li key={i}>{partnership}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {plan.financials?.revenueProjections && plan.financials.revenueProjections.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Financial Projections</h2>
              <div className="mb-6">
                <FinancialChart data={plan.financials.revenueProjections} />
              </div>
              {plan.financials.breakEven && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Break-Even Analysis</h3>
                  <p className="text-slate-700 leading-relaxed">{plan.financials.breakEven}</p>
                </div>
              )}
              {plan.financials.fundingNeeded && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Funding Requirements</h3>
                  <p className="text-slate-700 leading-relaxed">{plan.financials.fundingNeeded}</p>
                </div>
              )}
            </section>
          )}

          {(plan.teamResources?.teamMembers?.length || plan.teamResources?.advisors?.length || plan.teamResources?.keyHires?.length) && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Team & Resources</h2>
              {plan.teamResources.teamMembers && plan.teamResources.teamMembers.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Team Members</h3>
                  <ul className="space-y-1 text-slate-700">
                    {plan.teamResources.teamMembers.map((member, i) => (
                      <li key={i}>
                        <strong>{member.name}</strong> - {member.role}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {plan.teamResources.advisors && plan.teamResources.advisors.length > 0 && (
                <div className="mb-4">
                  <h3 className="font-semibold text-slate-900 mb-2">Advisors</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.teamResources.advisors.map((advisor, i) => (
                      <li key={i}>{advisor}</li>
                    ))}
                  </ul>
                </div>
              )}
              {plan.teamResources.keyHires && plan.teamResources.keyHires.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Key Hires Needed</h3>
                  <ul className="list-disc list-inside space-y-1 text-slate-700">
                    {plan.teamResources.keyHires.map((hire, i) => (
                      <li key={i}>{hire}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          <div className="mt-16 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
            <p>Created with Planify Business Planner</p>
            <p className="mt-1">{new Date(plan.updatedAt).toLocaleDateString()}</p>
            <p className="mt-2">
              © {new Date().getFullYear()}{' '}
              <a
                href="https://quasitek.gumroad.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                Quasitek Solutions
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
