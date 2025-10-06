import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Save, Eye } from 'lucide-react';
import { BusinessPlan, SectionKey } from '../types';
import { store } from '../store';
import {
  SECTIONS,
  calculateProgress,
  getNextSection,
  getPreviousSection,
  getSectionIndex,
} from '../utils/planHelpers';
import { SectionForm } from './sections/SectionForm';

interface PlanBuilderProps {
  planId: string;
  onBack: () => void;
  onPreview: () => void;
}

export function PlanBuilder({ planId, onBack, onPreview }: PlanBuilderProps) {
  const [plan, setPlan] = useState<BusinessPlan | null>(null);
  const [currentSection, setCurrentSection] = useState<SectionKey>('ideaOverview');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    loadPlan();
  }, [planId]);

  useEffect(() => {
    if (!hasUnsavedChanges) return;

    const timer = setTimeout(() => {
      savePlan();
    }, 1000);

    return () => clearTimeout(timer);
  }, [plan, hasUnsavedChanges]);

  const loadPlan = () => {
    const loadedPlan = store.getPlan(planId);
    if (loadedPlan) {
      setPlan(loadedPlan);
      setCurrentSection(loadedPlan.lastEditedSection as SectionKey);
    }
  };

  const savePlan = useCallback(() => {
    if (!plan) return;

    const progress = calculateProgress(plan);
    const status = progress === 100 ? 'completed' : 'draft';

    store.updatePlan(plan.id, {
      ...plan,
      progress,
      status,
      lastEditedSection: currentSection,
    });

    setHasUnsavedChanges(false);
  }, [plan, currentSection]);

  const handleSectionUpdate = (updates: any) => {
    if (!plan) return;

    setPlan({
      ...plan,
      [currentSection]: updates,
    });
    setHasUnsavedChanges(true);
  };

  const handleNext = () => {
    const next = getNextSection(currentSection);
    if (next) {
      savePlan();
      setCurrentSection(next);
    }
  };

  const handlePrevious = () => {
    const prev = getPreviousSection(currentSection);
    if (prev) {
      savePlan();
      setCurrentSection(prev);
    }
  };

  const handleSectionClick = (sectionKey: SectionKey) => {
    savePlan();
    setCurrentSection(sectionKey);
  };

  if (!plan) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-slate-600">Loading plan...</div>
      </div>
    );
  }

  const currentSectionIndex = getSectionIndex(currentSection);
  const progress = ((currentSectionIndex + 1) / SECTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </button>
            <div className="flex items-center gap-3">
              {hasUnsavedChanges && (
                <span className="text-sm text-amber-600">Unsaved changes</span>
              )}
              <button
                onClick={savePlan}
                className="flex items-center px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </button>
              <button
                onClick={onPreview}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </button>
            </div>
          </div>

          <input
            type="text"
            value={plan.title}
            onChange={(e) => {
              setPlan({ ...plan, title: e.target.value });
              setHasUnsavedChanges(true);
            }}
            className="text-2xl font-bold text-slate-900 bg-transparent border-none outline-none w-full mb-4"
            placeholder="Business Plan Title"
          />

          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-32">
              <h3 className="font-semibold text-slate-900 mb-4">Sections</h3>
              <nav className="space-y-1">
                {SECTIONS.map((section, index) => (
                  <button
                    key={section.key}
                    onClick={() => handleSectionClick(section.key)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      currentSection === section.key
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="text-xs font-medium mr-2">{index + 1}</span>
                      <span className="text-sm">{section.title}</span>
                    </div>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">
                  {SECTIONS[currentSectionIndex].title}
                </h2>
                <p className="text-slate-600">{SECTIONS[currentSectionIndex].description}</p>
              </div>

              <SectionForm
                sectionKey={currentSection}
                data={plan[currentSection]}
                onChange={handleSectionUpdate}
              />

              <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
                <button
                  onClick={handlePrevious}
                  disabled={currentSectionIndex === 0}
                  className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                    currentSectionIndex === 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Previous
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentSectionIndex === SECTIONS.length - 1}
                  className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                    currentSectionIndex === SECTIONS.length - 1
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
